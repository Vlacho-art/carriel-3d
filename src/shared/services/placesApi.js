/** Consultas de lugares que comparten el mapa y el buscador. */
import { apiGet } from '@/shared/services/apiClient';

export const MAP_PAGE_SIZE = 2000; // PLAN D-27

/** Parámetros del API a partir de los filtros del estado. */
export function placeParams(filters) {
  return {
    view: 'map',
    page_size: MAP_PAGE_SIZE,
    subregion: filters.subregionId,
    type: filters.type,
    q: filters.query,
    price_min: filters.priceMin,
    price_max: filters.priceMax,
    score_min: filters.scoreMin,
    interests: filters.interests,
  };
}

/** Todas las páginas de lugares que cumplen los parámetros. */
export async function loadAllPlaces(params, signal) {
  const first = await apiGet('places/', { params: { ...params, page: 1 }, signal });
  const pages = Math.ceil(first.count / MAP_PAGE_SIZE);
  const rest = await Promise.all(
    Array.from({ length: Math.max(pages - 1, 0) }, (_, index) =>
      apiGet('places/', { params: { ...params, page: index + 2 }, signal }),
    ),
  );
  return [first, ...rest].flatMap((page) => page.results);
}
