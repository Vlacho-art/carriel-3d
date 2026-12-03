import { PerspectiveCamera } from 'three';

import { attachCameraInput } from './cameraInput';
import { createRig, LIMITS } from './cameraRig';

const settle = (rig) => {
  for (let i = 0; i < 400 && rig.step(16); i += 1);
};
const ready = (options) => {
  const rig = createRig({ width: 100, depth: 100, ...options });
  rig.setHome(180, 5);
  return rig;
};

describe('cámara', () => {
  it('se mueve poco a poco, sin saltos', () => {
    const rig = ready();
    rig.zoom(0.5);
    rig.step(16);
    expect(rig.current.distance).toBeLessThan(180);
    expect(rig.current.distance).toBeGreaterThan(150);
    settle(rig);
    expect(rig.current.distance).toBe(90);
  });

  it('respeta los límites de distancia, inclinación y área', () => {
    const rig = ready();
    rig.zoom(0.0001);
    rig.rotate(0, 10);
    rig.pan(1000, 1000);
    expect(rig.goal.distance).toBe(LIMITS.minDistance);
    expect(rig.goal.tilt).toBe(LIMITS.maxTilt);
    expect(rig.goal.x).toBe(50);
    expect(rig.goal.z).toBe(-50);
  });

  it('«Reiniciar» vuelve a la vista inicial por el giro más corto', () => {
    const rig = ready();
    rig.flyTo(10, -20, 40);
    rig.rotate(4 * Math.PI + 1);
    settle(rig);
    rig.reset();
    expect(Math.abs(rig.current.azimuth)).toBeLessThan(Math.PI);
    settle(rig);
    expect(rig.current).toMatchObject({ x: 0, z: 5, distance: 180, azimuth: 0 });
  });

  it('cambiar el tamaño no mueve a quien ya navegó', () => {
    const rig = ready();
    rig.zoom(0.5);
    rig.setHome(250, 0);
    expect(rig.goal.distance).toBe(90);
  });

  it('con movimiento reducido salta directo al destino', () => {
    const rig = ready({ instant: true });
    rig.zoom(0.5);
    expect(rig.current.distance).toBe(90);
  });

  it('coloca la cámara mirando al objetivo', () => {
    const rig = ready();
    const camera = new PerspectiveCamera();
    rig.place(camera);
    expect(camera.position.y).toBeGreaterThan(0);
    expect(camera.position.z).toBeGreaterThan(5);
  });

  it('teclado y rueda mueven la cámara y los eventos se retiran', () => {
    const rig = ready();
    const element = document.createElement('div');
    const onChange = jest.fn();
    const detach = attachCameraInput(element, rig, onChange);
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'E' }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
    element.dispatchEvent(new WheelEvent('wheel', { deltaY: -200, cancelable: true }));
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'r', ctrlKey: true }));
    expect(rig.goal.azimuth).toBeGreaterThan(0);
    expect(rig.goal.z).toBeLessThan(5);
    expect(rig.goal.distance).toBeLessThan(180);
    expect(onChange).toHaveBeenCalledTimes(3);
    detach();
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'r' }));
    expect(onChange).toHaveBeenCalledTimes(3);
  });
});
