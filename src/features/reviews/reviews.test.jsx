import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';

import { apiGet } from '@/shared/services/apiClient';

import PlaceReviews from './components/PlaceReviews';
import {
  addReview,
  average,
  loadReviews,
  resetSession,
  STORAGE_KEY,
  validate,
} from './services/localReviews';

jest.mock('@/shared/services/apiClient', () => ({ apiGet: jest.fn() }));

beforeEach(() => apiGet.mockResolvedValue({ results: [], count: 0, average: null }));

const good = { rating: 4, text: 'Muy tranquilo y limpio.', alias: '' };

afterEach(() => {
  jest.restoreAllMocks();
  window.localStorage.clear();
  resetSession();
});

describe('localReviews', () => {
  it('guarda por lugar, con alias por defecto y fuente local', () => {
    expect(addReview('osm:node/1', good)).toEqual({ persisted: true });
    const [saved] = loadReviews('osm:node/1');
    expect(saved).toMatchObject({ rating: 4, author_alias: 'Anónimo', source: 'local' });
    expect(loadReviews('osm:node/2')).toEqual([]);
    expect(average([saved, { rating: 5 }])).toBe(4.5);
  });

  it('valida estrellas y texto', () => {
    expect(Object.keys(validate({ rating: null, text: 'corto', alias: '' }))).toEqual([
      'rating',
      'text',
    ]);
    expect(validate(good)).toEqual({});
  });

  it('sin almacenamiento conserva la reseña en la sesión y lo avisa', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado');
    });
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado');
    });
    expect(addReview('osm:node/1', good)).toEqual({ persisted: false });
    expect(loadReviews('osm:node/1')).toHaveLength(1);
  });

  it('ignora datos dañados', () => {
    window.localStorage.setItem(STORAGE_KEY, '[{"rating": 99}]');
    expect(loadReviews('osm:node/1')).toEqual([]);
    window.localStorage.setItem(STORAGE_KEY, 'no es json');
    expect(loadReviews('osm:node/1')).toEqual([]);
  });
});

describe('reseñas del servidor', () => {
  it('las muestra con su fuente y no promedia las DEMO', async () => {
    const base = { place_id: 'osm:node/1', author_alias: 'Equipo', date: '2026-12-01' };
    apiGet.mockResolvedValue({
      results: [{ ...base, id: 'd', rating: 1, text: 'Ejemplo.', source: 'x', is_demo: true }],
    });
    render(<PlaceReviews placeId="osm:node/1" />);
    expect(await screen.findByText(/Fuente: DEMO/)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('sin promedio');
  });
});

describe('reseña propia (CP-11)', () => {
  it('se añade, persiste al volver a abrir y se rotula local', () => {
    const view = render(<PlaceReviews placeId="osm:node/1" />);
    fireEvent.click(screen.getByRole('button', { name: 'Guardar reseña' }));
    expect(screen.getByText('Elige de 1 a 5 estrellas.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: '4 estrellas' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Tu experiencia' }), {
      target: { value: good.text },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar reseña' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Reseña guardada');
    view.unmount();
    render(<PlaceReviews placeId="osm:node/1" />);
    expect(screen.getByText(good.text)).toBeInTheDocument();
    expect(screen.getByText(/Fuente: local/)).toBeInTheDocument();
  });
});
