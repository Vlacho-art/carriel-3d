/** Anillos de un Polygon o MultiPolygon de GeoJSON. */
export function rings(geometry) {
  if (geometry.type === 'Polygon') return geometry.coordinates;
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
  return [];
}

export const featuresOf = (collection, kind) =>
  collection.features.filter((feature) => feature.properties.kind === kind);
