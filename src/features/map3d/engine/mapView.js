/** Arma el mapa completo y expone lo que React puede pedirle. */
import { createFocusMarker } from './focusMarker';
import { createProjection, decodeElevations } from './geo';
import { createMarkers } from './markers';
import { attachPicking, createPicker, municipalityIndex } from './picking';
import { paintRegions } from './regionTexture';
import { createScene } from './sceneSetup';
import { createSelection } from './selection';
import {
  createTerrain,
  EXAGGERATION,
  FLAT_EXAGGERATION,
  heightLookup,
  setExaggeration,
  terrainGeometry,
} from './terrainMesh';

const PLACE_DISTANCE = 9;

export function createMapView(container, terrain, boundaries, handlers) {
  const projection = createProjection(terrain.bbox);
  const view = createScene(container, projection);
  const grid = decodeElevations(terrain);
  const geometry = terrainGeometry(grid, terrain.width, terrain.height, projection);
  const canvas = paintRegions(document.createElement('canvas'), boundaries, projection);
  const mesh = createTerrain(geometry, canvas, view.renderer.capabilities.getMaxAnisotropy());
  view.scene.add(mesh);

  let exaggeration = EXAGGERATION;
  const heightAt = heightLookup(
    grid,
    terrain.width,
    terrain.height,
    projection,
    () => exaggeration,
  );
  const markers = createMarkers({ projection, heightAt, canvas: view.renderer.domElement });
  view.scene.add(markers.object);
  view.beforeRender.push(markers.update);
  const focus = createFocusMarker({ projection, heightAt, canvas: view.renderer.domElement });
  view.scene.add(focus.object);
  view.beforeRender.push(focus.update);
  view.resize();

  const index = municipalityIndex(boundaries);
  const pick = createPicker(container, view.camera, mesh, projection, index);
  const detach = attachPicking(container, pick, handlers);
  const selection = createSelection({ view, mesh, index, boundaries, projection });

  let borders = true;
  let relief = true;
  const setLayers = (layers) => {
    markers.setVisible(layers.markers);
    markers.setLabels(layers.labels);
    if (layers.boundaries !== borders) {
      borders = layers.boundaries;
      selection.setBorders(borders);
    }
    if (layers.exaggeratedRelief !== relief) {
      relief = layers.exaggeratedRelief;
      exaggeration = relief ? EXAGGERATION : FLAT_EXAGGERATION;
      setExaggeration(geometry, grid, projection, exaggeration);
      markers.refreshHeights();
      focus.refreshHeights();
    }
    view.render();
  };

  return {
    rig: view.rig,
    render: view.render,
    index,
    select: selection.select,
    setLayers,
    focusPlace(place) {
      focus.set(place);
      if (place) {
        const { x, z } = projection.toScene(place.lon, place.lat);
        view.rig.flyTo(x, z, PLACE_DISTANCE);
      }
      view.render();
    },
    setPlaces(places) {
      markers.setPlaces(places);
      view.render();
    },
    dispose() {
      detach();
      view.dispose();
    },
  };
}
