'use client';

import { useCallback, useEffect, useState } from 'react';

import { apiGet } from '@/shared/services/apiClient';
import { placeParams } from '@/shared/services/placesApi';

export const CARDS_PER_PAGE = 20;

/** Los mismos filtros del mapa, acotados al municipio y al tipo de la pestaña. */
export function cardParams(filters, municipalityId, type) {
  return {
    ...placeParams(filters),
    municipality: municipalityId,
    type,
    view: 'card',
    page_size: CARDS_PER_PAGE,
  };
}

async function loadPages(params, pages, signal) {
  const answers = await Promise.all(
    Array.from({ length: pages }, (_, index) =>
      apiGet('places/', { params: { ...params, page: index + 1 }, signal }),
    ),
  );
  return { ...answers[0], results: answers.flatMap((answer) => answer.results) };
}

/** Tarjetas de una pestaña, de 20 en 20. */
export function usePlaces(filters, municipalityId, type) {
  const query = JSON.stringify(cardParams(filters, municipalityId, type));
  const [more, setMore] = useState({ query, pages: 1 });
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({});
  const pages = more.query === query ? more.pages : 1;
  const request = `${query}|${pages}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();
    loadPages(JSON.parse(query), pages, controller.signal).then(
      (data) => !controller.signal.aborted && setResult({ request, query, data }),
      (error) => !controller.signal.aborted && setResult({ request, query, error }),
    );
    return () => controller.abort();
  }, [query, pages, request]);

  const loadMore = useCallback(() => setMore({ query, pages: pages + 1 }), [query, pages]);
  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  const same = result.query === query ? result : {};
  return {
    data: same.data ?? null,
    error: result.request === request ? (result.error ?? null) : null,
    loading: result.request !== request,
    loadMore,
    retry,
  };
}
