'use client';

import { useEffect, useState } from 'react';

const DELAY = 3500;

/**
 * Avanza una tarjeta cada 3,5 s desde que carga y vuelve al inicio (PLAN D-43). Se detiene
 * con el foco del teclado o el dedo encima y con la pestaña oculta. Con «reducir
 * movimiento» también avanza, pero cambia de golpe, sin deslizar.
 */
export function useAutoplay(trackRef) {
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held) return undefined;
    const timer = setInterval(() => {
      const track = trackRef.current;
      const slide = track?.firstElementChild?.getBoundingClientRect().width;
      if (document.hidden || !slide) return;
      const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      track.scrollTo({
        left: atEnd ? 0 : track.scrollLeft + slide,
        behavior: still ? 'auto' : 'smooth',
      });
    }, DELAY);
    return () => clearInterval(timer);
  }, [held, trackRef]);

  return setHeld;
}
