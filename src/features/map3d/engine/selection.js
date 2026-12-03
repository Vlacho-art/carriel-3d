/** Resaltado y vuelo hacia un municipio. */
import { paintSelection } from './regionTexture';

const MIN_FLIGHT = 24;

export function createSelection({ view, mesh, index, projection }) {
  const texture = mesh.material.map;
  const canvas = texture.image;
  const base = Object.assign(document.createElement('canvas'), {
    width: canvas.width,
    height: canvas.height,
  });
  base.getContext('2d').drawImage(canvas, 0, 0);

  return (id) => {
    const entry = index.byId.get(id) ?? null;
    paintSelection(canvas, base, entry, projection);
    texture.needsUpdate = true;
    if (entry) {
      const [west, south, east, north] = entry.bounds;
      const low = projection.toScene(west, south);
      const high = projection.toScene(east, north);
      const size = Math.max(high.x - low.x, low.z - high.z);
      view.rig.flyTo((low.x + high.x) / 2, (low.z + high.z) / 2, Math.max(size * 3.2, MIN_FLIGHT));
    }
    view.render();
  };
}
