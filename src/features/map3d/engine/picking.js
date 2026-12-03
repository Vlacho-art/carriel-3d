/** De la pantalla al municipio: rayo sobre el terreno y punto en polígono. */
import { Raycaster, Vector2 } from 'three';

import { featuresOf, rings } from './boundaries';
import { boundsOf, pointInRings } from './geo';

const CLICK_SLOP = 6; // px: más que esto es un arrastre, no un clic

export function municipalityIndex(collection) {
  const entries = featuresOf(collection, 'municipality').map(({ geometry, properties }) => {
    const ringList = rings(geometry);
    return { ...properties, rings: ringList, bounds: boundsOf(ringList) };
  });
  return {
    byId: new Map(entries.map((entry) => [entry.id, entry])),
    find: (lon, lat) =>
      entries.find(
        ({ bounds: [west, south, east, north], rings: ringList }) =>
          lon >= west &&
          lon <= east &&
          lat >= south &&
          lat <= north &&
          pointInRings(lon, lat, ringList),
      ) ?? null,
  };
}

export function createPicker(element, camera, mesh, projection, index) {
  const raycaster = new Raycaster();
  const pointer = new Vector2();
  return (clientX, clientY) => {
    const box = element.getBoundingClientRect();
    pointer.set(
      ((clientX - box.left) / box.width) * 2 - 1,
      -((clientY - box.top) / box.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObject(mesh, false)[0];
    if (!hit) return null;
    const { lon, lat } = projection.toLonLat(hit.point.x, hit.point.z);
    return index.find(lon, lat);
  };
}

/** Clic o toque sin arrastre selecciona; el cursor encima informa el municipio. */
export function attachPicking(element, pick, { onSelect, onHover }) {
  let start = null;
  let fingers = 0;
  let frame = null;

  const down = (event) => {
    fingers += 1;
    start = fingers === 1 && event.button === 0 ? { x: event.clientX, y: event.clientY } : null;
    onHover(null);
  };
  const up = (event) => {
    fingers = Math.max(fingers - 1, 0);
    if (!start) return;
    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    start = null;
    if (moved > CLICK_SLOP) return;
    const found = pick(event.clientX, event.clientY);
    if (found) onSelect(found);
  };
  const cancel = () => {
    fingers = 0;
    start = null;
  };
  const hover = (event) => {
    if (event.pointerType === 'touch' || event.buttons) return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => onHover(pick(clientX, clientY), clientX, clientY));
  };
  const leave = () => {
    cancelAnimationFrame(frame);
    onHover(null);
  };

  const events = [
    ['pointerdown', down],
    ['pointerup', up],
    ['pointercancel', cancel],
    ['pointermove', hover],
    ['pointerleave', leave],
  ];
  events.forEach(([name, handler]) => element.addEventListener(name, handler));
  return () => {
    cancelAnimationFrame(frame);
    events.forEach(([name, handler]) => element.removeEventListener(name, handler));
  };
}
