import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import ErrorBoundary from '@/shared/components/ErrorBoundary';
import { MapStateProvider } from '@/shared/contexts/MapStateContext';
import { apiGet } from '@/shared/services/apiClient';

import SimilarPlaces from './components/SimilarPlaces';

jest.mock('@/shared/services/apiClient', () => ({ apiGet: jest.fn(), apiUrl: (path) => path }));

const results = (count) =>
  Array.from({ length: count }, (_, i) => ({ place_id: `osm:node/${i}`, reason: `Motivo ${i}.` }));

const show = () =>
  render(
    <MapStateProvider>
      <SimilarPlaces placeId="osm:node/99" />
    </MapStateProvider>,
  );

describe('lugares parecidos', () => {
  it('muestra al menos tres con su motivo (CP-13)', async () => {
    apiGet.mockImplementation((path) =>
      Promise.resolve(
        path.endsWith('/similar/') ? { results: results(3) } : { name: path, municipality_id: 'a' },
      ),
    );
    show();
    expect(await screen.findByText('Motivo 2.')).toBeInTheDocument();
    expect(await screen.findAllByRole('button')).toHaveLength(3);
  });

  it('con menos de tres no recomienda (RN-10)', async () => {
    apiGet.mockResolvedValue({ results: results(2) });
    show();
    expect(await screen.findByText(/No hay suficientes/)).toBeInTheDocument();
  });
});

describe('ErrorBoundary', () => {
  it('contiene el fallo de una parte', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const Broken = () => {
      throw new Error('x');
    };
    render(
      <ErrorBoundary name="la ficha">
        <Broken />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos mostrar la ficha.');
    console.error.mockRestore();
  });
});
