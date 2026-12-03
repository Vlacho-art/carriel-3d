/** Marcadores instanciados por tipo, grupos con su número y etiquetas cercanas. */
import {
  Group,
  InstancedMesh,
  Matrix4,
  MeshBasicMaterial,
  PlaneGeometry,
  Sprite,
  SpriteMaterial,
  Vector3,
} from 'three';

import { cellSize, clusterPoints } from './clusters';
import { boxAt, freeLabels } from './labelLayout';
import { countTexture, labelTexture, typeTexture } from './markerTextures';
import { MARKER_TYPES } from './markerTypes';

const MARKER_PX = 28;
const GROUP_PX = 36;
const LABEL_PX = 20;
const MAX_LABELS = 14;
const LABEL_DISTANCE = 45;

const spriteOf = (texture) => {
  const sprite = new Sprite(
    new SpriteMaterial({ map: texture, depthTest: false, transparent: true }),
  );
  sprite.renderOrder = 3;
  return sprite;
};

export function createMarkers({ projection, heightAt, canvas }) {
  const root = new Group();
  const plane = new PlaneGeometry(1, 1);
  const materials = {};
  const meshes = {};
  const groupSprites = new Group();
  const labelSprites = new Group();
  root.add(groupSprites, labelSprites);
  const cache = new Map(); // texturas de números y nombres
  let points = [];
  let clusters = { singles: [], groups: [] };
  let cell = 0;
  let labels = true;

  const cached = (key, make) => {
    if (!cache.has(key)) cache.set(key, make());
    return cache.get(key);
  };
  const clear = (group) => {
    group.children.forEach((child) => child.material.dispose());
    group.clear();
  };

  const rebuildMeshes = () => {
    Object.keys(MARKER_TYPES).forEach((type) => {
      if (meshes[type]) {
        root.remove(meshes[type]);
        meshes[type].dispose();
      }
      materials[type] ??= new MeshBasicMaterial({
        map: typeTexture(type),
        transparent: true,
        depthTest: false,
      });
      const count = clusters.singles.filter((point) => point.type === type).length;
      const mesh = new InstancedMesh(plane, materials[type], Math.max(count, 1));
      mesh.count = count;
      mesh.renderOrder = 2;
      mesh.frustumCulled = false;
      meshes[type] = mesh;
      root.add(mesh);
    });
    clear(groupSprites);
    clusters.groups.forEach((group) => {
      const texture = cached(`n${group.count}`, () => countTexture(group.count));
      const sprite = spriteOf(texture);
      sprite.position.set(group.x, group.y, group.z);
      groupSprites.add(sprite);
    });
  };

  const nameTexture = (name) => cached(`l${name}`, () => labelTexture(name));

  const placeLabels = (camera, rig) => {
    clear(labelSprites);
    if (!labels || rig.distance > LABEL_DISTANCE) return;
    const { clientWidth: width, clientHeight: height } = canvas;
    const onScreen = (point) => {
      const seen = new Vector3(point.x, point.y, point.z).project(camera);
      return [((seen.x + 1) / 2) * width, ((1 - seen.y) / 2) * height];
    };
    const away = (point) => Math.hypot(point.x - rig.x, point.z - rig.z);
    const obstacles = [
      ...clusters.singles.map((point) => boxAt(...onScreen(point), MARKER_PX, MARKER_PX)),
      ...clusters.groups.map((group) => boxAt(...onScreen(group), GROUP_PX, GROUP_PX)),
    ];
    const candidates = [...clusters.singles]
      .sort((a, b) => away(a) - away(b))
      .slice(0, MAX_LABELS * 4)
      .map((point) => {
        const [x, y] = onScreen(point);
        const long = nameTexture(point.name).userData.aspect * LABEL_PX;
        return { point, box: boxAt(x, y - LABEL_PX * 1.4, long, LABEL_PX) };
      });
    freeLabels(candidates, obstacles, MAX_LABELS).forEach(({ point }) => {
      const sprite = spriteOf(nameTexture(point.name));
      sprite.position.set(point.x, point.y, point.z);
      sprite.center.set(0.5, -0.9); // encima del marcador
      labelSprites.add(sprite);
    });
  };

  const matrix = new Matrix4();
  const position = new Vector3();
  const scale = new Vector3();

  /** Se llama antes de cada cuadro: tamaño constante en pantalla y siempre de frente. */
  const update = (camera, rig) => {
    if (!points.length) return;
    const perPixel =
      (2 * Math.tan((camera.fov * Math.PI) / 360)) / Math.max(canvas.clientHeight, 1);
    const next = cellSize(rig.distance * perPixel);
    if (next !== cell) {
      cell = next;
      clusters = clusterPoints(points, cell);
      rebuildMeshes();
    }
    const used = {};
    clusters.singles.forEach((point) => {
      position.set(point.x, point.y, point.z);
      const size = camera.position.distanceTo(position) * perPixel * MARKER_PX;
      matrix.compose(position, camera.quaternion, scale.setScalar(size));
      used[point.type] ??= 0;
      meshes[point.type].setMatrixAt(used[point.type], matrix);
      used[point.type] += 1;
    });
    Object.values(meshes).forEach((mesh) => {
      mesh.instanceMatrix.needsUpdate = true;
    });
    groupSprites.children.forEach((sprite) => {
      sprite.scale.setScalar(camera.position.distanceTo(sprite.position) * perPixel * GROUP_PX);
    });
    placeLabels(camera, rig);
    labelSprites.children.forEach((sprite) => {
      const height = camera.position.distanceTo(sprite.position) * perPixel * LABEL_PX;
      sprite.scale.set(height * sprite.material.map.userData.aspect, height, 1);
    });
  };

  const locate = (place) => {
    const { x, z } = projection.toScene(place.lon, place.lat);
    return { x, z, y: heightAt(place.lon, place.lat) + 0.2, type: place.place_type, ...place };
  };
  let places = [];
  const refresh = () => {
    points = places.filter((place) => MARKER_TYPES[place.place_type]).map(locate);
    cell = 0; // obliga a reagrupar en el siguiente cuadro
    root.userData.empty = !points.length;
    if (!points.length) {
      clusters = { singles: [], groups: [] };
      rebuildMeshes();
      clear(labelSprites);
    }
  };

  root.userData.dispose = () => {
    clear(groupSprites);
    clear(labelSprites);
    Object.values(meshes).forEach((mesh) => mesh.dispose());
    Object.values(materials).forEach((material) => {
      material.map.dispose();
      material.dispose();
    });
    cache.forEach((texture) => texture.dispose());
    plane.dispose();
  };

  return {
    object: root,
    update,
    setPlaces(list) {
      places = list;
      refresh();
    },
    /** El relieve cambió de escala: vuelve a calcular las alturas. */
    refreshHeights: refresh,
    setVisible(visible) {
      root.visible = visible;
    },
    setLabels(visible) {
      labels = visible;
      cell = 0;
    },
  };
}
