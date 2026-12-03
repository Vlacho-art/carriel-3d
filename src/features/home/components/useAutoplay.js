'use client';

import { useCallback, useEffect, useState } from 'react';

const DELAY = 5000;

/**
 * Avanza el carrusel solo. Se detiene con el cursor encima, con el foco dentro, con la
 * pestaña oculta o al pulsar «Pausar»; con movimiento reducido empieza detenido.
 */
export function useAutoplay(trackRef) {
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- la preferencia solo existe en el navegador
      setPlaying(false);
    }
  }, []);

  /** Mueve una diapositiva y da la vuelta en los extremos. */
  const move = useCallback(
    (step, smooth = true) => {
      const track = trackRef.current;
      const slide = track?.firstElementChild?.getBoundingClientRect().width;
      if (!slide) return;
      const end = track.scrollWidth - track.clientWidth;
      let left = track.scrollLeft + step * slide;
      if (step > 0 && track.scrollLeft >= end - 4) left = 0;
      if (step < 0 && track.scrollLeft <= 4) left = end;
      const still = !smooth || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left, behavior: still ? 'auto' : 'smooth' });
    },
    [trackRef],
  );

  useEffect(() => {
    if (!playing || held) return undefined;
    const timer = setInterval(() => !document.hidden && move(1), DELAY);
    return () => clearInterval(timer);
  }, [playing, held, move]);

  return { playing, setPlaying, setHeld, move };
}
