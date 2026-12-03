import { colors, SUBREGIONS } from '@/shared/styles/colors';

import { featuresOf, rings } from './boundaries';

export const TEXTURE_WIDTH = 2048;
const OUTSIDE = '#dfe6df'; // terreno fuera de Antioquia

function trace(context, geometry, projection, width, height) {
  context.beginPath();
  rings(geometry).forEach((ring) => {
    ring.forEach(([lon, lat], index) => {
      const [u, v] = projection.toUv(lon, lat);
      context[index ? 'lineTo' : 'moveTo'](u * width, v * height);
    });
    context.closePath();
  });
}

/** Pinta las subregiones y, si se piden, los límites. */
export function paintRegions(canvas, collection, projection, { borders = true } = {}) {
  const width = TEXTURE_WIDTH;
  const height = Math.round((width * projection.depth) / projection.width);
  Object.assign(canvas, { width, height });
  const context = canvas.getContext('2d');
  context.fillStyle = OUTSIDE;
  context.fillRect(0, 0, width, height);
  context.lineJoin = 'round';

  featuresOf(collection, 'municipality').forEach(({ geometry, properties }) => {
    trace(context, geometry, projection, width, height);
    context.fillStyle = SUBREGIONS[properties.subregion_id]?.[1] ?? colors.muted;
    context.fill();
    if (!borders) return;
    context.strokeStyle = 'rgba(251, 252, 250, 0.75)';
    context.lineWidth = 2;
    context.stroke();
  });
  if (!borders) return canvas;
  context.strokeStyle = colors.paper;
  context.lineWidth = 7;
  featuresOf(collection, 'subregion').forEach(({ geometry }) => {
    trace(context, geometry, projection, width, height);
    context.stroke();
  });
  return canvas;
}

/** Repinta la copia base con el municipio elegido aclarado y con doble contorno. */
export function paintSelection(canvas, base, entry, projection) {
  const context = canvas.getContext('2d');
  context.drawImage(base, 0, 0);
  if (!entry) return;
  const geometry = { type: 'Polygon', coordinates: entry.rings };
  trace(context, geometry, projection, canvas.width, canvas.height);
  context.fillStyle = 'rgba(251, 252, 250, 0.78)';
  context.fill();
  context.lineJoin = 'round';
  // Doble contorno: se distingue sobre cualquier color de subregión.
  [
    [colors.ink, 18],
    [colors.ochre, 8],
  ].forEach(([color, lineWidth]) => {
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.stroke();
  });
}
