import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';

import { apiGet } from '@/shared/services/apiClient';

import BudgetPanel from './components/BudgetPanel';
import { validate } from './hooks/useBudget';

jest.mock('@/shared/services/apiClient', () => ({ apiGet: jest.fn() }));

const part = {
  status: 'estimated',
  min: 100000,
  max: 200000,
  unit_median: 25000,
  units: 18,
  assumption: '3 platos por persona al día',
  scope: 'department',
  records: 26,
};
const estimate = {
  days: 3,
  people: 2,
  total_min: 300000,
  total_max: 600000,
  excluded: ['lodging'],
  model_version: 'referencia-2026-12-02',
  breakdown: {
    lodging: { status: 'unavailable', reason: 'Sin modelo.' },
    food: part,
    activities: part,
    transport: part,
  },
};

describe('presupuesto', () => {
  beforeEach(() => apiGet.mockReset().mockResolvedValue({ results: [] }));

  it('valida días y personas y no consulta si están mal', () => {
    expect(Object.keys(validate({ days: '0', people: '2.5' }))).toEqual(['days', 'people']);
    expect(validate({ days: '30', people: '20' })).toEqual({});
    render(<BudgetPanel municipality={{ id: 'jardin' }} />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Días' }), { target: { value: '99' } });
    fireEvent.click(screen.getByRole('button', { name: 'Calcular presupuesto' }));
    expect(screen.getByText('Entre 1 y 30 días.')).toBeInTheDocument();
    expect(apiGet.mock.calls.map(([path]) => path)).not.toContain('budget/estimate/');
  });

  it('muestra el rango rotulado Estimado y avisa lo que falta (CP-12)', async () => {
    apiGet.mockImplementation((path) =>
      Promise.resolve(path === 'budget/lodging-options/' ? { results: [] } : estimate),
    );
    render(<BudgetPanel municipality={{ id: 'jardin' }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Calcular presupuesto' }));
    expect(await screen.findByRole('heading', { name: /^Estimado:/ })).toHaveTextContent('300.000');
    expect(screen.getByText('El total no incluye alojamiento.')).toBeInTheDocument();
    expect(screen.getByText('No incluido')).toBeInTheDocument();
    expect(apiGet.mock.calls.find(([path]) => path === 'budget/estimate/')[1].params).toEqual({
      municipality: 'jardin',
      days: 3,
      people: 2,
      level: 'standard',
      lodging: '',
    });
  });

  it('suma el hospedaje elegido y quita el aviso (RF-12)', async () => {
    const option = {
      id: 'osm:node/1',
      name: 'Hotel Jardín',
      municipality_name: 'Jardín',
      rating: 4.5,
      reviews: 382,
      price_cop: 200000,
      check_in: '2027-02-02',
      source: 'Google (vía SearchApi)',
    };
    const lodging = { status: 'estimated', min: 400000, max: 400000, lodging: option };
    apiGet.mockImplementation((path, { params }) => {
      if (path === 'budget/lodging-options/') return Promise.resolve({ results: [option] });
      if (!params.lodging) return Promise.resolve(estimate);
      return Promise.resolve({
        ...estimate,
        total_min: 700000,
        total_max: 1000000,
        excluded: [],
        breakdown: {
          ...estimate.breakdown,
          lodging: { ...lodging, unit_price: 200000, nights: 2, rooms: 1 },
        },
      });
    });
    render(<BudgetPanel municipality={{ id: 'jardin' }} />);
    await screen.findByRole('option', { name: /Hotel Jardín/ });
    fireEvent.click(screen.getByRole('button', { name: 'Calcular presupuesto' }));
    expect(await screen.findByText('El total no incluye alojamiento.')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('combobox', { name: 'Hospedaje' }), {
      target: { value: option.id },
    });
    expect(await screen.findByText(/× 2 noches × 1 habitación/)).toBeInTheDocument();
    expect(screen.queryByText(/El total no incluye/)).toBeNull();
    expect(
      screen.getByText('$ 200.000 por noche', { normalizer: (s) => s.replace(/\s/g, ' ') }),
    ).toBeInTheDocument();
  });
});
