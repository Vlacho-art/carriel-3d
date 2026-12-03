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
  beforeEach(() => apiGet.mockReset());

  it('valida días y personas y no consulta si están mal', () => {
    expect(Object.keys(validate({ days: '0', people: '2.5' }))).toEqual(['days', 'people']);
    expect(validate({ days: '30', people: '20' })).toEqual({});
    render(<BudgetPanel municipality={{ id: 'jardin' }} />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Días' }), { target: { value: '99' } });
    fireEvent.click(screen.getByRole('button', { name: 'Calcular presupuesto' }));
    expect(screen.getByText('Entre 1 y 30 días.')).toBeInTheDocument();
    expect(apiGet).not.toHaveBeenCalled();
  });

  it('muestra el rango rotulado Estimado y avisa lo que falta (CP-12)', async () => {
    apiGet.mockResolvedValue(estimate);
    render(<BudgetPanel municipality={{ id: 'jardin' }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Calcular presupuesto' }));
    expect(await screen.findByRole('heading', { name: /^Estimado:/ })).toHaveTextContent('300.000');
    expect(screen.getByText('El total no incluye alojamiento.')).toBeInTheDocument();
    expect(screen.getByText('No incluido')).toBeInTheDocument();
    expect(apiGet.mock.calls[0][1].params).toEqual({
      municipality: 'jardin',
      days: 3,
      people: 2,
      level: 'standard',
    });
  });
});
