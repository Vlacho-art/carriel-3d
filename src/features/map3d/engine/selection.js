/** Resaltado, vuelo hacia un municipio y capa de límites. */
import { paintRegions, paintSelection } from './regionTexture';

const MIN_FLIGHT = 24;

export function createSelection({ view, mesh, index, boundaries, projection }) {
  const texture = mesh.material.map;
  const canvas = texture.image;
  const base = document.createElement('canvas');
  let selected = null;

  const repaint = () => {
    paintSelection(canvas, base, index.byId.get(selected) ?? null, projection);
    texture.needsUpdate = true;
    view.render();
  };

  const setBorders = (borders) => {
    paintRegions(base, boundaries, projection, { borders });
    repaint();
  };
  paintRegions(base, boundaries, projection);

  const select = (id) => {
    selected = id;
    const entry = index.byId.get(id);
    if (entry) {
      const [west, south, east, north] = entry.bounds;
      const low = projection.toScene(west, south);
      const high = projection.toScene(east, north);
      const size = Math.max(high.x - low.x, low.z - high.z);
      view.rig.flyTo((low.x + high.x) / 2, (low.z + high.z) / 2, Math.max(size * 3.2, MIN_FLIGHT));
    }
    repaint();
  };

  return { select, setBorders };
}
