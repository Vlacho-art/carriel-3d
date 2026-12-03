import {
  Color,
  DirectionalLight,
  HemisphereLight,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';

import { colors } from '@/shared/styles/colors';

import { attachCameraInput } from './cameraInput';
import { createRig, HOME_TILT } from './cameraRig';

const FOV = 35;
const TILT = HOME_TILT; // ángulo sobre el horizonte, mirando desde el sur

const FILL = 0.95; // fracción de la vista que ocupa el mapa

/** Coloca la cámara para que las cuatro esquinas del mapa queden dentro de la vista. */
export function fitCamera(camera, width, depth) {
  const corners = [-1, 1].flatMap((x) =>
    [-1, 1].map((z) => new Vector3((x * width) / 2, 0, (z * depth) / 2)),
  );
  let distance = width + depth;
  let targetZ = 0;
  for (let step = 0; step < 24; step += 1) {
    camera.position.set(0, distance * Math.sin(TILT), targetZ + distance * Math.cos(TILT));
    camera.lookAt(0, 0, targetZ);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const seen = corners.map((corner) => corner.clone().project(camera));
    const ys = seen.map((point) => point.y);
    const middle = (Math.max(...ys) + Math.min(...ys)) / 2;
    const extent = Math.max(
      ...seen.map((point) => Math.abs(point.x)),
      (Math.max(...ys) - Math.min(...ys)) / 2,
    );
    if (step < 23) {
      targetZ -= middle * depth * 0.4;
      distance *= extent / FILL;
    }
  }
  return { distance, targetZ };
}

/** Escena que solo dibuja cuando algo cambia. Lanza un error si no hay WebGL. */
export function createScene(container, size) {
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const scene = new Scene();
  scene.background = new Color(colors.wall);
  scene.add(new HemisphereLight(0xffffff, 0x8a9a90, 1.9));
  const sun = new DirectionalLight(0xffffff, 1.6); // luz del noroeste, como en los mapas
  sun.position.set(-60, 55, -40);
  scene.add(sun);
  const camera = new PerspectiveCamera(FOV, 1, 1, 2000);

  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const rig = createRig({ width: size.width, depth: size.depth, instant: still });
  let frame = null;
  let last = 0;
  const beforeRender = [];

  const draw = (time) => {
    const moving = rig.step(last ? Math.min(time - last, 64) : 16);
    last = moving ? time : 0;
    rig.place(camera);
    camera.updateMatrixWorld();
    beforeRender.forEach((task) => task(camera, rig.current));
    renderer.render(scene, camera);
    container.dataset.camera = JSON.stringify(rig.current);
    frame = moving ? requestAnimationFrame(draw) : null;
  };
  /** Dibuja en el próximo cuadro; solo sigue mientras la cámara se mueva. */
  const render = () => {
    frame ??= requestAnimationFrame(draw);
  };
  const resize = () => {
    const { clientWidth, clientHeight } = container;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight);
    camera.aspect = clientWidth / clientHeight;
    const { distance, targetZ } = fitCamera(camera, size.width, size.depth);
    rig.setHome(distance, targetZ);
    rig.place(camera);
    camera.updateProjectionMatrix();
    render();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  const detach = attachCameraInput(container, rig, render);

  const dispose = () => {
    observer.disconnect();
    detach();
    cancelAnimationFrame(frame);
    scene.children.forEach((child) => child.userData.dispose?.());
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
  return { renderer, scene, camera, rig, beforeRender, resize, render, dispose };
}
