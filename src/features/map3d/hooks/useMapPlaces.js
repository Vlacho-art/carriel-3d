'use client';

import { useCallback, useEffect, useState } from 'react';

import { loadAllPlaces, placeParams } from '@/shared/services/placesApi';

const NONE = [];

/** Todos los marcadores que cumplen los filtros. */
export function useMapPlaces(state) {
  const key = JSON.stringify(placeParams(state));
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({});
  const request = `${key}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();
    loadAllPlaces(JSON.parse(key), controller.signal).then(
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
