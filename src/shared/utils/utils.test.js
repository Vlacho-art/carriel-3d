import { formatCop, formatDate } from './format';
import { normalizeText } from './text';

describe('utilidades', () => {
  it('normaliza tildes, mayúsculas y espacios', () => {
    expect(normalizeText('  Jardín  ')).toBe('jardin');
    expect(normalizeText('PEÑOL')).toBe('penol');
    expect(normalizeText(null)).toBe('');
  });

  it('da formato en pesos sin inventar valores', () => {
    expect(formatCop(150000).replace(/\s/g, ' ')).toBe('$ 150.000');
    expect(formatCop(null)).toBeNull();
    expect(formatCop(NaN)).toBeNull();
  });

  it('escribe la fecha en español sin correrse de día', () => {
    expect(formatDate('2026-12-02')).toBe('2 de diciembre de 2026');
    expect(formatDate('')).toBeNull();
  });
});
