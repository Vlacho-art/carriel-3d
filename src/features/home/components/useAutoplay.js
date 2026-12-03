'use client';

import { useEffect, useState } from 'react';

const DELAY = 4000;

/**
 * Avanza una tarjeta cada pocos segundos y vuelve al inicio. Se detiene mientras se
 * sostiene (cursor, foco o dedo), con la pestaña oculta o con movimiento reducido.
 */
export function useAutoplay(trackRef) {
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => {
      const track = trackRef.current;
      const slide = track?.firstElementChild?.getBoundingClientRect().width;
      if (document.hidden || !slide) return;
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + slide, behavior: 'smooth' });
    }, DELAY);
    return () => clearInterval(timer);
  }, [held, trackRef]);

  return setHeld;
}
