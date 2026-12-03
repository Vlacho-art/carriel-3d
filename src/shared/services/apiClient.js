const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';
const RETRY_STATUSES = new Set([429, 502, 503, 504]);
const RETRY_DELAYS = [1000, 3000, 8000]; // arranque en frío del servidor (PROJECT_SPEC §17)
const DEFAULT_TTL = 5 * 60 * 1000;
const cache = new Map();

export class ApiError extends Error {
  constructor(code, message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

export const clearCache = () => cache.clear();

/** Dirección completa de un recurso del API (p. ej. una foto), o null. */
export const apiUrl = (path) => (path ? new URL(`/api/v1/${path}`, BASE_URL).toString() : null);

function buildUrl(path, params) {
  const url = new URL(`/api/v1/${path}`, BASE_URL);
  Object.entries(params ?? {}).forEach(([key, value]) => {
    const text = Array.isArray(value) ? value.join(',') : value;
    if (text !== undefined && text !== null && text !== '') url.searchParams.set(key, text);
  });
  url.searchParams.sort();
  return url.toString();
}

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    const cancel = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    signal?.addEventListener('abort', cancel, { once: true });
  });
}

async function attempt(url, signal) {
  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiError('network', 'No pudimos conectar con el servidor.');
  }
  const body = await response.json().catch(() => null);
  if (response.ok && body) return body;
  throw new ApiError(
    body?.error?.code ?? 'bad_response',
    body?.error?.message ?? 'El servidor respondió con un error.',
    response.status,
  );
}

const canRetry = (error) =>
  error instanceof ApiError && (error.code === 'network' || RETRY_STATUSES.has(error.status));

/** GET al API con caché en memoria y hasta 3 reintentos con espera creciente. */
export async function apiGet(path, { params, signal, ttl = DEFAULT_TTL, delays } = {}) {
  const url = buildUrl(path, params);
  const hit = cache.get(url);
  if (hit && hit.expires > Date.now()) return hit.data;
  const pauses = delays ?? RETRY_DELAYS;
  for (let tries = 0; ; tries += 1) {
    try {
      const data = await attempt(url, signal);
      cache.set(url, { data, expires: Date.now() + ttl });
      return data;
    } catch (error) {
      if (!canRetry(error) || tries >= pauses.length) throw error;
      await wait(pauses[tries], signal);
    }
  }
}
