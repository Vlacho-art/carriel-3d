'use client';

import { useEffect, useRef } from 'react';

export const STORAGE_KEY = 'carriel:capas';

function read() {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {}; // almacenamiento bloqueado o dañado: se usan los valores iniciales
  }
}

/** Recuerda en este navegador qué capas están encendidas. */
export function useStoredLayers(layers, dispatch) {
  const restored = useRef(false);

  useEffect(() => {
    dispatch({ type: 'setLayers', layers: read() });
  }, [dispatch]);

  useEffect(() => {
    // La primera pasada trae los valores iniciales: no deben pisar lo guardado.
    if (!restored.current) {
      restored.current = true;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(layers));
    } catch {
      // sin almacenamiento no se recuerda la preferencia
    }
  }, [layers]);
}
