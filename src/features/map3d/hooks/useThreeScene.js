'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { createProjection, decodeElevations } from '../engine/geo';
import { paintRegions } from '../engine/regionTexture';
import { createScene } from '../engine/sceneSetup';
import { createTerrain, terrainGeometry } from '../engine/terrainMesh';

/** Monta la escena cuando llegan los datos y libera todo al desmontar. */
export function useThreeScene(containerRef, terrain, boundaries) {
  const [status, setStatus] = useState('waiting');
  const viewRef = useRef(null);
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
    let view = null;
    // Un cuadro de espera para que la barra de progreso alcance a pintarse.
    const frame = requestAnimationFrame(() => {
      try {
        const projection = createProjection(terrain.bbox);
        view = createScene(container, projection);
        const geometry = terrainGeometry(
          decodeElevations(terrain),
          terrain.width,
          terrain.height,
          projection,
        );
        const canvas = paintRegions(document.createElement('canvas'), boundaries, projection);
        const anisotropy = view.renderer.capabilities.getMaxAnisotropy();
        view.scene.add(createTerrain(geometry, canvas, anisotropy));
        view.resize();
        viewRef.current = view;
        container.dataset.readyMs = String(Math.round(performance.now()));
        setStatus('ready');
      } catch (error) {
        console.error(error);
        setStatus('unsupported');
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      viewRef.current = null;
      view?.dispose();
    };
  }, [containerRef, terrain, boundaries]);

  return { status, command };
}
