import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { apiGet } from '@/shared/services/apiClient';

import CulturePanel from './components/CulturePanel';
import DishList from './components/DishList';
import WeatherPanel from './components/WeatherPanel';
import { dayName, degrees, rain, timeOf } from './weatherText';

jest.mock('@/shared/services/apiClient', () => ({ apiGet: jest.fn() }));

const medellin = { id: 'medellin', name: 'Medellín', elevation_m: 1500 };
const culture = {
  note: {
    title: 'Medellín',
    extract: 'Capital de Antioquia.',
    source_url: 'https://es.wikipedia.org/wiki/Medell%C3%ADn',
    license: 'CC BY-SA 4.0',
  },
  dishes: [
    {
      id: 'bandeja-paisa',
      name: 'Bandeja paisa',
      description: 'Plato insignia.',
      source: 'https://es.wikipedia.org/wiki/Bandeja_paisa',
      license: 'CC BY-SA 4.0',
      municipality_id: null,
      subregion_id: null,
    },
  ],
};

describe('cultura y platos', () => {
  beforeEach(() => apiGet.mockResolvedValue(culture));

  it('incluye bandeja paisa con descripción y fuente (CP-10)', async () => {
    render(<DishList municipality={medellin} />);
    expect(await screen.findByText('Bandeja paisa')).toBeInTheDocument();
    expect(screen.getByText('Plato insignia.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Wikipedia' })).toBeInTheDocument();
    expect(screen.getByText(/De toda Antioquia/)).toBeInTheDocument();
  });

  it('muestra el resumen con fuente y licencia', async () => {
    render(<CulturePanel municipality={medellin} />);
    expect(await screen.findByText('Capital de Antioquia.')).toBeInTheDocument();
    expect(screen.getByText(/CC BY-SA 4.0/)).toBeInTheDocument();
  });
});

describe('clima', () => {
  it('muestra el pronóstico con atribución', async () => {
    apiGet.mockResolvedValue({
      temp_c: 21.4,
      precip_prob: 60,
      fetched_at: '2026-12-02T14:05-05:00',
      data_status: 'live',
      forecast_7d: [{ date: '2026-12-03', temp_min_c: 16, temp_max_c: 26, precip_prob: null }],
    });
    render(<WeatherPanel municipality={medellin} />);
    expect(await screen.findByText('21 °C')).toBeInTheDocument();
    expect(screen.getByText(/a las 14:05/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open-Meteo' })).toBeInTheDocument();
  });

  it('avisa si falla y no inventa datos', async () => {
    apiGet.mockRejectedValue(new Error('El clima no está disponible.'));
    render(<WeatherPanel municipality={medellin} />);
    expect(await screen.findByRole('alert')).toHaveTextContent('El clima no está disponible.');
    expect([degrees(null), rain(undefined), timeOf('')]).toEqual([
      'sin dato',
      'sin dato',
      'hora desconocida',
    ]);
    expect(dayName('2026-12-03')).toMatch(/3/);
  });
});
