'use client';

import { useApi } from '@/shared/hooks/useApi';

const HOUR = 60 * 60 * 1000;

/** Nota cultural y platos; las dos pestañas comparten la misma respuesta en caché. */
export function useCulture(municipalityId) {
  return useApi(`municipalities/${municipalityId}/culture/`, undefined, { ttl: HOUR });
}
