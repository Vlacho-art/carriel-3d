import { fireEvent } from '@testing-library/react';

import { boundsOf, pointInRings } from './geo';
import { attachPicking, municipalityIndex } from './picking';

const square = (x, y, size) => [
  [x, y],
  [x + size, y],
  [x + size, y + size],
  [x, y + size],
  [x, y],
];
const feature = (id, ringList) => ({
  properties: { kind: 'municipality', id, name: id },
  geometry: { type: 'Polygon', coordinates: ringList },
});

describe('punto en polígono', () => {
  it('distingue dentro, fuera y huecos', () => {
    const donut = [square(0, 0, 10), square(4, 4, 2)];
    expect(pointInRings(2, 2, donut)).toBe(true);
    expect(pointInRings(5, 5, donut)).toBe(false);
    expect(pointInRings(20, 5, donut)).toBe(false);
    expect(boundsOf(donut)).toEqual([0, 0, 10, 10]);
  });

  it('encuentra el municipio y devuelve null fuera de Antioquia', () => {
    const index = municipalityIndex({
      features: [feature('a', [square(0, 0, 1)]), feature('b', [square(1, 0, 1)])],
    });
    expect(index.find(1.5, 0.5).id).toBe('b');
    expect(index.find(5, 5)).toBeNull();
    expect(index.byId.get('a').bounds).toEqual([0, 0, 1, 1]);
  });
});

describe('clic frente a arrastre', () => {
  // jsdom no crea PointerEvent con coordenadas: se usan eventos de ratón con el mismo nombre.
  const send = (element, type, x) =>
    fireEvent(element, new MouseEvent(type, { clientX: x, clientY: 0, button: 0, bubbles: true }));

  it('selecciona con un clic, no con un arrastre', () => {
    const element = document.createElement('div');
    const onSelect = jest.fn();
    const pick = jest.fn(() => ({ id: 'jardin' }));
    const detach = attachPicking(element, pick, { onSelect, onHover: () => {} });
    send(element, 'pointerdown', 10);
    send(element, 'pointerup', 12);
    send(element, 'pointerdown', 10);
    send(element, 'pointerup', 80);
    expect(onSelect).toHaveBeenCalledTimes(1);
    detach();
    send(element, 'pointerdown', 10);
    send(element, 'pointerup', 10);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
