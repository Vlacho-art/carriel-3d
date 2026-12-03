'use client';

import { useEffect } from 'react';

import { apiGet } from '@/shared/services/apiClient';

const DAY = 24 * 60 * 60 * 1000;

/** Pide desde Inicio el relieve y los límites: el mapa abre sin esperar al servidor. */
export default function Prewarm() {
  useEffect(() => {
    ['terrain/', 'boundaries/'].forEach((path) => {
      apiGet(path, { params: {}, ttl: DAY })?.catch(() => {});
    });
  }, []);
  return null;
}
