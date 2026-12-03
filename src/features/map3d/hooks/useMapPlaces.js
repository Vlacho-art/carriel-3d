'use client';

import { useCallback, useEffect, useState } from 'react';

import { apiGet } from '@/shared/services/apiClient';

const PAGE_SIZE = 2000; // PLAN D-27
const NONE = [];

/** Parámetros del API a partir de los filtros del estado. */
export function placeParams(state) {
  return {
    view: 'map',
    page_size: PAGE_SIZE,
    subregion: state.subregionId,
    type: state.type,
    q: state.query,
    price_min: state.priceMin,
    price_max: state.priceMax,
    score_min: state.scoreMin,
    interests: state.interests,
  };
}

async function loadAll(params, signal) {
  const first = await apiGet('places/', { params: { ...params, page: 1 }, signal });
  const pages = Math.ceil(first.count / PAGE_SIZE);
  const rest = await Promise.all(
    Array.from({ length: Math.max(pages - 1, 0) }, (_, index) =>
      apiGet('places/', { params: { ...params, page: index + 2 }, signal }),
    ),
  );
  return [first, ...rest].flatMap((page) => page.results);
}

/** Todos los marcadores que cumplen los filtros. */
export function useMapPlaces(state) {
  const key = JSON.stringify(placeParams(state));
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({});
  const request = `${key}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();
    loadAll(JSON.parse(key), controller.signal).then(
      (places) => !controller.signal.aborted && setResult({ request, places }),
      (error) => !controller.signal.aborted && setResult({ request, error }),
    );
    return () => controller.abort();
  }, [key, request]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  const current = result.request === request ? result : {};
  return {
    places: current.places ?? NONE,
    loading: !current.places && !current.error,
    error: current.error ?? null,
    retry,
  };
}
