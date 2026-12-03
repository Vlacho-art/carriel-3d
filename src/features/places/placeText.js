import { formatCop } from '@/shared/utils/format';

export const TYPE_LABELS = {
  lodging: 'Hospedaje',
  attraction: 'Sitio',
  activity: 'Actividad',
  restaurant: 'Restaurante o café',
};

/** Nunca presenta un precio como tarifa real (RN-06). */
export function priceText({ price_min: low, price_max: high }) {
  if (!formatCop(low) || !formatCop(high)) return 'Precio estimado: aún no disponible';
  const range = low === high ? formatCop(low) : `${formatCop(low)} a ${formatCop(high)}`;
  return `Estimado: ${range}`;
}

/** Ficha del elemento en OpenStreetMap, o null si el id no tiene esa forma. */
export function osmUrl(id) {
  const match = /^osm:(node|way|relation)\/(\d+)$/.exec(id ?? '');
  return match ? `https://www.openstreetmap.org/${match[1]}/${match[2]}` : null;
}
