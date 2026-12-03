import { act, fireEvent, render, screen } from '@testing-library/react';

import { MapStateProvider, useMapState } from '@/shared/contexts/MapStateContext';
import { useApi } from '@/shared/hooks/useApi';
import { clearCache } from '@/shared/services/apiClient';

import AttributionFooter from './AttributionFooter';
import DataFreshnessBadge from './DataFreshnessBadge';
import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import LoadingState, { SLOW_AFTER } from './LoadingState';

describe('estados de interfaz', () => {
  it('avisa cuando el servidor tarda en despertar', () => {
    jest.useFakeTimers();
    render(<LoadingState />);
    expect(screen.queryByText(/despertando/)).toBeNull();
    act(() => jest.advanceTimersByTime(SLOW_AFTER));
    expect(screen.getByRole('status').textContent).toMatch(/despertando/);
    jest.useRealTimers();
  });

  it('permite reintentar tras un error', () => {
    const retry = jest.fn();
    render(<ErrorState onRetry={retry} />);
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(retry).toHaveBeenCalled();
  });

  it('explica un vacío con su encabezado', () => {
    render(<EmptyState title="Sin hospedaje registrado">Prueba otro municipio.</EmptyState>);
    expect(screen.getByRole('heading', { name: 'Sin hospedaje registrado' })).toBeTruthy();
  });

  it('marca la vigencia y la fecha de los datos', () => {
    const { rerender, container } = render(<DataFreshnessBadge freshness="verify" />);
    expect(screen.getByText('Verificar vigencia')).toBeTruthy();
    rerender(<DataFreshnessBadge dataStatus="snapshot" asOf="2026-12-02" />);
    expect(container.textContent).toBe('Datos del 2 de diciembre de 2026');
    rerender(<DataFreshnessBadge freshness="current" />);
    expect(container.textContent).toBe('');
  });

  it('muestra las cuatro atribuciones (RN-08)', () => {
    render(<AttributionFooter />);
    expect(screen.getAllByRole('link')).toHaveLength(4);
  });
});

function Probe() {
  const { state } = useMapState();
  const { status, data, retry } = useApi(state.municipalityId ? 'health/' : 'places/');
  return (
    <button type="button" onClick={retry}>
      {status} {data?.name}
    </button>
  );
}

describe('contexto y useApi', () => {
  it('carga datos a través del contexto', async () => {
    clearCache();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ name: 'listo' }),
    });
    render(
      <MapStateProvider>
        <Probe />
      </MapStateProvider>,
    );
    expect(await screen.findByRole('button', { name: 'success listo' })).toBeTruthy();
  });
});
