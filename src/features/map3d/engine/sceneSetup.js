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

const FOV = 35;
const TILT = (52 * Math.PI) / 180; // ángulo sobre el horizonte, mirando desde el sur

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
  return distance;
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

  const render = () => renderer.render(scene, camera);
  const resize = () => {
    const { clientWidth, clientHeight } = container;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight);
    camera.aspect = clientWidth / clientHeight;
    fitCamera(camera, size.width, size.depth);
    render();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  const dispose = () => {
    observer.disconnect();
    scene.children.forEach((child) => child.userData.dispose?.());
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
  return { renderer, scene, camera, resize, render, dispose };
}
