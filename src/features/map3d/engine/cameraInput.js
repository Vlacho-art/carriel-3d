/** Ratón, táctil y teclado sobre el lienzo. Devuelve la función que quita los eventos. */
const ROTATE_PER_PIXEL = 0.006;
const KEY_ROTATE = Math.PI / 18;
const KEY_ZOOM = 0.85;

export const KEY_ACTIONS = {
  ArrowLeft: (rig, step) => rig.pan(-step, 0),
  ArrowRight: (rig, step) => rig.pan(step, 0),
  ArrowUp: (rig, step) => rig.pan(0, step),
  ArrowDown: (rig, step) => rig.pan(0, -step),
  '+': (rig) => rig.zoom(KEY_ZOOM),
  '=': (rig) => rig.zoom(KEY_ZOOM),
  '-': (rig) => rig.zoom(1 / KEY_ZOOM),
  q: (rig) => rig.rotate(-KEY_ROTATE),
  e: (rig) => rig.rotate(KEY_ROTATE),
  w: (rig) => rig.rotate(0, KEY_ROTATE / 2),
  s: (rig) => rig.rotate(0, -KEY_ROTATE / 2),
  r: (rig) => rig.reset(),
};

export function attachCameraInput(element, rig, onChange) {
  const pointers = new Map();
  const unitsPerPixel = () => rig.goal.distance / Math.max(element.clientHeight, 1);

  const down = (event) => {
    element.setPointerCapture?.(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  };
  const up = (event) => pointers.delete(event.pointerId);

  const move = (event) => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const next = { x: event.clientX, y: event.clientY };
    const dx = next.x - previous.x;
    const dy = next.y - previous.y;
    const other = [...pointers].find(([id]) => id !== event.pointerId)?.[1];
    if (other) {
      // Dos dedos: pellizcar acerca y arrastrar desplaza.
      const before = Math.hypot(previous.x - other.x, previous.y - other.y);
      const after = Math.hypot(next.x - other.x, next.y - other.y);
      if (before > 0 && after > 0) rig.zoom(before / after);
      rig.pan((-dx / 2) * unitsPerPixel(), (dy / 2) * unitsPerPixel());
    } else if (event.buttons === 2 || event.shiftKey) {
      rig.pan(-dx * unitsPerPixel(), dy * unitsPerPixel());
    } else {
      rig.rotate(-dx * ROTATE_PER_PIXEL, dy * ROTATE_PER_PIXEL);
    }
    pointers.set(event.pointerId, next);
    onChange();
  };

  const wheel = (event) => {
    event.preventDefault();
    rig.zoom(Math.exp(event.deltaY * 0.0012));
    onChange();
  };

  const key = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const action = KEY_ACTIONS[event.key.length === 1 ? event.key.toLowerCase() : event.key];
    if (!action) return;
    event.preventDefault();
    action(rig, rig.goal.distance * 0.08);
    onChange();
  };

  const menu = (event) => event.preventDefault();
  const events = [
    ['pointerdown', down],
    ['pointermove', move],
    ['pointerup', up],
    ['pointercancel', up],
    ['lostpointercapture', up],
    ['keydown', key],
    ['contextmenu', menu],
  ];
  events.forEach(([name, handler]) => element.addEventListener(name, handler));
  element.addEventListener('wheel', wheel, { passive: false });
  return () => {
    events.forEach(([name, handler]) => element.removeEventListener(name, handler));
    element.removeEventListener('wheel', wheel);
  };
}
