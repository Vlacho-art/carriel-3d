'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { createProjection, decodeElevations } from '../engine/geo';
import { attachPicking, createPicker, municipalityIndex } from '../engine/picking';
import { paintRegions } from '../engine/regionTexture';
import { createScene } from '../engine/sceneSetup';
import { createSelection } from '../engine/selection';
import { createTerrain, terrainGeometry } from '../engine/terrainMesh';

function build(container, terrain, boundaries, handlers) {
  const projection = createProjection(terrain.bbox);
  const view = createScene(container, projection);
  const grid = decodeElevations(terrain);
  const geometry = terrainGeometry(grid, terrain.width, terrain.height, projection);
  const canvas = paintRegions(document.createElement('canvas'), boundaries, projection);
  const mesh = createTerrain(geometry, canvas, view.renderer.capabilities.getMaxAnisotropy());
  view.scene.add(mesh);
  view.resize();
  const index = municipalityIndex(boundaries);
  const pick = createPicker(container, view.camera, mesh, projection, index);
  const detach = attachPicking(container, pick, handlers);
  const select = createSelection({ view, mesh, index, projection });
  const dispose = () => {
    detach();
    view.dispose();
  };
  return { rig: view.rig, render: view.render, index, select, dispose };
}

/** Monta la escena cuando llegan los datos y libera todo al desmontar. */
export function useThreeScene(containerRef, terrain, boundaries, { selectedId, ...handlers }) {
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
        viewRef.current = build(container, terrain, boundaries, {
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
  }, [status, selectedId]);

  return { status, command };
}
