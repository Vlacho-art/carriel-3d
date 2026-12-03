/**
 * Agrupa lo que quede a menos de una celda: primero por celdas del suelo y luego uniendo
 * las vecinas cuyos centros se montarían en pantalla.
 */
export function clusterPoints(points, cell) {
  const keyOf = (x, z) => `${Math.floor(x / cell)}:${Math.floor(z / cell)}`;
  const cells = new Map();
  points.forEach((point) => {
    const key = keyOf(point.x, point.z);
    const found = cells.get(key);
    if (found) found.push(point);
    else cells.set(key, [point]);
  });

  const mean = (members, axis) =>
    members.reduce((sum, item) => sum + item[axis], 0) / members.length;
  const kept = new Map(); // celda -> grupos ya aceptados cuyo centro cae en ella
  const near = ({ x, z }) => {
    for (let dx = -1; dx <= 1; dx += 1) {
      for (let dz = -1; dz <= 1; dz += 1) {
        const found = kept
          .get(keyOf(x + dx * cell, z + dz * cell))
          ?.find((other) => Math.hypot(other.x - x, other.z - z) < cell);
        if (found) return found;
      }
    }
    return null;
  };
  const accepted = [];
  [...cells.values()]
    .sort((a, b) => b.length - a.length)
    .forEach((members) => {
      const centre = { x: mean(members, 'x'), z: mean(members, 'z') };
      const host = near(centre);
      if (host) {
        host.members.push(...members);
        return;
      }
      const item = { ...centre, members };
      accepted.push(item);
      const key = keyOf(item.x, item.z);
      kept.set(key, [...(kept.get(key) ?? []), item]);
    });

  const singles = [];
  const groups = [];
  accepted.forEach(({ members }) => {
    if (members.length === 1) singles.push(members[0]);
    else {
      groups.push({
        x: mean(members, 'x'),
        y: mean(members, 'y'),
        z: mean(members, 'z'),
        count: members.length,
      });
    }
  });
  return { singles, groups };
}

/** Tamaño de celda según el zoom, en escalones para no reagrupar a cada cuadro. */
export function cellSize(worldPerPixel, pixels = 42) {
  const step = 1.3;
  return step ** Math.round(Math.log(worldPerPixel * pixels) / Math.log(step));
}
