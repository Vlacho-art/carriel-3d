/** Resalta el lugar buscado: su disco más grande y su nombre, aunque esté agrupado. */
import { Group, Sprite, SpriteMaterial } from 'three';

import { labelTexture, typeTexture } from './markerTextures';
import { MARKER_TYPES } from './markerTypes';

const DISC_PX = 40;
const LABEL_PX = 26;

export function createFocusMarker({ projection, heightAt, canvas }) {
  const root = new Group();
  let place = null;

  const clear = () => {
    root.children.forEach((child) => {
      child.material.map.dispose();
      child.material.dispose();
    });
    root.clear();
  };
  const add = (texture, order) => {
    const sprite = new Sprite(
      new SpriteMaterial({ map: texture, depthTest: false, transparent: true }),
    );
    sprite.renderOrder = order;
    root.add(sprite);
    return sprite;
  };
  const position = () => {
    const { x, z } = projection.toScene(place.lon, place.lat);
    root.children.forEach((sprite) =>
      sprite.position.set(x, heightAt(place.lon, place.lat) + 0.25, z),
    );
  };

  root.userData.dispose = clear;
  return {
    object: root,
    set(next) {
      clear();
      place = next && MARKER_TYPES[next.place_type] ? next : null;
      if (!place) return;
      add(typeTexture(place.place_type), 4);
      add(labelTexture(place.name), 5).center.set(0.5, -0.9);
      position();
    },
    refreshHeights() {
      if (place) position();
    },
    update(camera) {
      const perPixel =
        (2 * Math.tan((camera.fov * Math.PI) / 360)) / Math.max(canvas.clientHeight, 1);
      root.children.forEach((sprite) => {
        const unit = camera.position.distanceTo(sprite.position) * perPixel;
        const { aspect } = sprite.material.map.userData;
        if (aspect) sprite.scale.set(unit * LABEL_PX * aspect, unit * LABEL_PX, 1);
        else sprite.scale.setScalar(unit * DISC_PX);
      });
    },
  };
}
