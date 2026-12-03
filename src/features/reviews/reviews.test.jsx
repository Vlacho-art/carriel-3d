import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { apiGet } from '@/shared/services/apiClient';

import { formatAgo } from '@/shared/utils/format';

import PlaceReviews from './components/PlaceReviews';

jest.mock('@/shared/services/apiClient', () => ({ apiGet: jest.fn() }));

beforeEach(() => apiGet.mockResolvedValue({ results: [], count: 0, average: null }));

describe('reseñas del servidor', () => {
  it('las muestra con su fuente y no promedia las DEMO', async () => {
    const base = { place_id: 'osm:node/1', author_alias: 'Equipo', date: '2026-12-01' };
    apiGet.mockResolvedValue({
      results: [{ ...base, id: 'd', rating: 1, text: 'Ejemplo.', source: 'x', is_demo: true }],
    });
    render(<PlaceReviews place={{ id: 'osm:node/1' }} />);
    expect(await screen.findByText(/Fuente: DEMO/)).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('sin promedio');
  });
});

describe('calificación pública, solo lectura (CP-11)', () => {
  it('muestra calificación, reseñas y fuente, sin formulario', () => {
    const public_rating = {
      rating: 4.6,
      reviews: 1062,
      price_cop: 93068,
      check_in: '2027-02-02',
      as_of: '2026-12-03',
      source: 'Google (vía SearchApi)',
    };
    render(<PlaceReviews place={{ id: 'osm:node/1', public_rating }} />);
    expect(screen.getByText('4,6')).toBeInTheDocument();
    expect(screen.getByText(/1\.062 reseñas/)).toBeInTheDocument();
    expect(screen.getByText(/vía SearchApi/)).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('reseñas públicas de hoteles', () => {
  it('muestra fragmentos con su fuente y sin promedio propio', async () => {
    apiGet.mockResolvedValue({
      results: [
        {
          id: 'g',
          rating: 5,
          text: 'Muy limpio y tranquilo.',
          author_alias: 'Ana P.',
          date: '2020-11-01',
          source: 'Google (vía SearchApi)',
          is_demo: false,
        },
      ],
    });
    render(<PlaceReviews place={{ id: 'osm:node/1' }} />);
    expect(await screen.findByText('Muy limpio y tranquilo.')).toBeInTheDocument();
    expect(screen.getByText(/4 y 5 estrellas/)).toBeInTheDocument();
    expect(screen.getByText('Ana P.')).toBeInTheDocument();
    expect(screen.getByText(/^hace /)).toBeInTheDocument();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('si no hay, lo dice', async () => {
    render(<PlaceReviews place={{ id: 'osm:node/2' }} />);
    expect(await screen.findByText('No hay reseñas públicas disponibles.')).toBeInTheDocument();
  });
});

describe('fecha relativa', () => {
  it('cuenta en la unidad mayor que quepa', () => {
    const now = Date.parse('2026-12-03');
    expect(formatAgo('2026-12-03', now)).toBe('hoy');
    expect(formatAgo('2026-11-12', now)).toBe('hace 3 semanas');
    expect(formatAgo('2026-08-01', now)).toBe('hace 4 meses');
    expect(formatAgo('x', now)).toBeNull();
  });
});
