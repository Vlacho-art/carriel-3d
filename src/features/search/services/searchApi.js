/** Índice local de municipios y lugares para el autocompletado (RF-06). */
import { apiGet } from '@/shared/services/apiClient';
import { loadAllPlaces, MAP_PAGE_SIZE } from '@/shared/services/placesApi';
import { normalizeText } from '@/shared/utils/text';

export const MIN_LETTERS = 2;

export function buildIndex(municipalities, places) {
  const names = new Map(municipalities.map((item) => [item.id, item.name]));
  return [
    ...municipalities.map((item) => ({
      kind: 'municipality',
      id: item.id,
      name: item.name,
      municipalityId: item.id,
      detail: 'Municipio',
    })),
    ...places.map((item) => ({
      kind: 'place',
      id: item.id,
      name: item.name,
      municipalityId: item.municipality_id,
      detail: names.get(item.municipality_id) ?? '',
    })),
  ].map((entry) => ({ ...entry, key: normalizeText(entry.name) }));
}

/** Municipios antes que lugares; dentro de cada grupo, primero los que empiezan así. */
export function suggest(index, text, limit = 6) {
  const wanted = normalizeText(text);
  if (wanted.length < MIN_LETTERS) return [];
  return ['municipality', 'place'].flatMap((kind) => {
    const found = index.filter((entry) => entry.kind === kind && entry.key.includes(wanted));
    const rank = (entry) => (entry.key.startsWith(wanted) ? 0 : 1);
    return found.sort((a, b) => rank(a) - rank(b) || a.key.localeCompare(b.key)).slice(0, limit);
  });
}

export async function loadIndex() {
  const [municipalities, places] = await Promise.all([
    apiGet('municipalities/'),
    loadAllPlaces({ view: 'map', page_size: MAP_PAGE_SIZE }),
  ]);
  return buildIndex(municipalities.results, places);
}
