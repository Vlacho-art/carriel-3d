'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { createMapView } from '../engine/mapView';

/** Monta la escena cuando llegan los datos y libera todo al desmontar. */
export function useThreeScene(containerRef, terrain, boundaries, options) {
  const { selectedId, focusKey, focused, layers, places, ...handlers } = options;
  const [status, setStatus] = useState('waiting');
  const viewRef = useRef(null);
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  });

  /** Aplica una orden a la cámara y vuelve a dibujar. */
  const command = useCallback((action) => {
    const view = viewRef.current;
    if (!view) return;
    action(view.rig);
    view.render();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !terrain || !boundaries) return undefined;
    // Un cuadro de espera para que la barra de progreso alcance a pintarse.
    const frame = requestAnimationFrame(() => {
      try {
        viewRef.current = createMapView(container, terrain, boundaries, {
          onSelect: (found) => handlersRef.current.onSelect(found),
          onHover: (...args) => handlersRef.current.onHover(...args),
        });
        container.dataset.readyMs = String(Math.round(performance.now()));
        setStatus('ready');
      } catch (error) {
        console.error(error);
        setStatus('unsupported');
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      viewRef.current?.dispose();
      viewRef.current = null;
    };
  }, [containerRef, terrain, boundaries]);

  useEffect(() => {
    if (status === 'ready') viewRef.current?.select(selectedId);
  }, [status, selectedId, focusKey]);

  useEffect(() => {
    if (status === 'ready') viewRef.current?.focusPlace(focused);
  }, [status, focused]);

  useEffect(() => {
    if (status === 'ready') viewRef.current?.setLayers(layers);
  }, [status, layers]);

  useEffect(() => {
    if (status === 'ready') viewRef.current?.setPlaces(places);
  }, [status, places]);

  return { status, command };
}
