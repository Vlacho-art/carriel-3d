/** Conversión entre lat/lon y la escena. El oeste es -x y el norte es -z. */
export const SCENE_WIDTH = 100;
const METERS_PER_DEGREE = 111320;

export function createProjection([west, south, east, north]) {
  const stretch = Math.cos((((north + south) / 2) * Math.PI) / 180);
  const width = SCENE_WIDTH;
  const depth = (width * (north - south)) / ((east - west) * stretch);
  const unitsPerMeter = width / ((east - west) * stretch * METERS_PER_DEGREE);
  return {
    width,
    depth,
    unitsPerMeter,
    toScene: (lon, lat) => ({
      x: ((lon - west) / (east - west) - 0.5) * width,
      z: ((north - lat) / (north - south) - 0.5) * depth,
    }),
    toLonLat: (x, z) => ({
      lon: west + (x / width + 0.5) * (east - west),
      lat: north - (z / depth + 0.5) * (north - south),
    }),
    /** Posición 0-1 dentro de la caja: u hacia el este, v hacia el sur. */
    toUv: (lon, lat) => [(lon - west) / (east - west), (north - lat) / (north - south)],
  };
}

/** Rejilla Int16 little-endian en base64; la fila 0 es el norte. */
export function decodeElevations({ elevations, width, height }) {
  const raw = atob(elevations);
  if (raw.length !== width * height * 2) throw new Error('Rejilla de relieve incompleta');
  const grid = new Int16Array(width * height);
  for (let i = 0; i < grid.length; i += 1) {
    grid[i] = raw.charCodeAt(2 * i) | (raw.charCodeAt(2 * i + 1) << 8);
  }
  return grid;
}
