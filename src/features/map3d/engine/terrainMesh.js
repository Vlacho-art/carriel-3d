import {
  BufferAttribute,
  CanvasTexture,
  Mesh,
  MeshLambertMaterial,
  PlaneGeometry,
  SRGBColorSpace,
} from 'three';

export const EXAGGERATION = 4;
export const FLAT_EXAGGERATION = 1.5;

/** Un vértice por celda; el mar queda en el nivel 0 (PLAN D-21). */
export function terrainGeometry(grid, columns, rows, projection, exaggeration = EXAGGERATION) {
  const geometry = new PlaneGeometry(
    (projection.width * (columns - 1)) / columns,
    (projection.depth * (rows - 1)) / rows,
    columns - 1,
    rows - 1,
  );
  geometry.rotateX(-Math.PI / 2);
  const position = geometry.getAttribute('position');
  const uv = geometry.getAttribute('uv');
  const shade = new Float32Array(position.count * 3);
  const highest = grid.reduce((top, value) => Math.max(top, value), 1);

  for (let i = 0; i < position.count; i += 1) {
    const meters = Math.max(grid[i], 0);
    position.setY(i, meters * projection.unitsPerMeter * exaggeration);
    const column = i % columns;
    const row = Math.floor(i / columns);
    uv.setXY(i, (column + 0.5) / columns, 1 - (row + 0.5) / rows);
    // Color por altura: las cumbres un poco más claras que los valles.
    shade.fill(0.78 + 0.32 * (meters / highest), i * 3, i * 3 + 3);
  }
  geometry.setAttribute('color', new BufferAttribute(shade, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function createTerrain(geometry, canvas, anisotropy = 1) {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = anisotropy;
  const material = new MeshLambertMaterial({ map: texture, vertexColors: true });
  const mesh = new Mesh(geometry, material);
  mesh.userData.dispose = () => {
    geometry.dispose();
    material.dispose();
    texture.dispose();
  };
  return mesh;
}

/** Cambia la exageración del relieve sin reconstruir la malla. */
export function setExaggeration(geometry, grid, projection, exaggeration) {
  const position = geometry.getAttribute('position');
  for (let i = 0; i < position.count; i += 1) {
    position.setY(i, Math.max(grid[i], 0) * projection.unitsPerMeter * exaggeration);
  }
  position.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
}

/** Altura en la escena del punto, según la celda de la rejilla. */
export function heightLookup(grid, columns, rows, projection, getExaggeration) {
  const clamp = (value, top) => Math.min(Math.max(Math.floor(value), 0), top);
  return (lon, lat) => {
    const [u, v] = projection.toUv(lon, lat);
    const meters = grid[clamp(v * rows, rows - 1) * columns + clamp(u * columns, columns - 1)];
    return Math.max(meters, 0) * projection.unitsPerMeter * getExaggeration();
  };
}
