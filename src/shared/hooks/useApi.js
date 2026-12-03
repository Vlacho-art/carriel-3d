'use client';

import { useCallback, useEffect, useState } from 'react';

import { apiGet } from '@/shared/services/apiClient';

/** Estado de una consulta al API. Con `path` nulo no consulta. */
export function useApi(path, params, { ttl } = {}) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: null });
  const query = JSON.stringify(params ?? {});
  const key = path === null ? null : `${path}|${query}|${attempt}`;

  useEffect(() => {
    if (key === null) return undefined;
    const controller = new AbortController();
    apiGet(path, { params: JSON.parse(query), ttl, signal: controller.signal }).then(
      (data) => !controller.signal.aborted && setResult({ key, data }),
      (error) => !controller.signal.aborted && setResult({ key, error }),
    );
    return () => controller.abort();
  }, [key, path, query, ttl]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  const current = result.key === key ? result : {};
  let status = 'loading';
  if (key === null) status = 'idle';
  else if (current.error) status = 'error';
  else if (current.data) status = 'success';
  return { status, data: current.data ?? null, error: current.error ?? null, retry };
}
