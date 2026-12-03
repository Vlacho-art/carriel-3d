import { formatCop, formatDate } from '@/shared/utils/format';

export const NAMES = {
  lodging: 'Alojamiento',
  food: 'Comida',
  activities: 'Actividades',
  transport: 'Transporte',
};

const SCOPES = {
  municipality: 'del municipio',
  subregion: 'de la subregión',
  department: 'de toda Antioquia',
};

export const range = (low, high) =>
  low === high ? formatCop(low) : `${formatCop(low)} a ${formatCop(high)}`;

/** De dónde sale cada cifra, en palabras. */
export const basis = (part) =>
  part.lodging
    ? `${part.lodging.name}: ${formatCop(part.unit_price)} × ${part.nights} ` +
      `${part.nights === 1 ? 'noche' : 'noches'} × ${part.rooms} ` +
      `${part.rooms === 1 ? 'habitación' : 'habitaciones'} (2 personas por habitación).`
    : `Mediana ${formatCop(part.unit_median)} × ${part.units} (${part.assumption}); ` +
      `${part.records} tarifas ${SCOPES[part.scope]}.`;

/** `referencia-2026-12-02` -> «2 de diciembre de 2026». */
export const modelDate = (version) => formatDate(String(version).replace('referencia-', ''));
