import { apiGet, clearCache } from './apiClient';

const reply = (status, body) => ({
  ok: status < 300,
  status,
  json: () => Promise.resolve(body),
});
const noWait = { delays: [0, 0, 0] };

describe('apiClient', () => {
  beforeEach(() => {
    clearCache();
    global.fetch = jest.fn();
  });

  it('arma la URL sin parámetros vacíos y guarda en caché', async () => {
    fetch.mockResolvedValue(reply(200, { count: 1 }));
    const params = { municipality: 'jardin', q: '', interests: ['nature', 'relax'] };
    await apiGet('places/', { params });
    await apiGet('places/', { params });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0]).toBe(
      'http://localhost:8000/api/v1/places/?interests=nature%2Crelax&municipality=jardin',
    );
  });

  it('reintenta mientras el servidor arranca', async () => {
    fetch
      .mockRejectedValueOnce(new TypeError('sin red'))
      .mockResolvedValueOnce(reply(503, null))
      .mockResolvedValueOnce(reply(200, { ok: true }));
    await expect(apiGet('health/', noWait)).resolves.toEqual({ ok: true });
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it('se rinde tras tres reintentos', async () => {
    fetch.mockRejectedValue(new TypeError('sin red'));
    await expect(apiGet('health/', noWait)).rejects.toMatchObject({ code: 'network' });
    expect(fetch).toHaveBeenCalledTimes(4);
  });

  it('no reintenta un error del cliente y conserva el mensaje del API', async () => {
    const error = { code: 'not_found', message: 'El municipio no existe.' };
    fetch.mockResolvedValue(reply(404, { error }));
    await expect(apiGet('municipalities/x/', noWait)).rejects.toMatchObject({
      ...error,
      status: 404,
    });
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});
