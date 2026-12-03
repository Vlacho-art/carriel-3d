/** Dibujos en lienzo para marcadores, grupos y etiquetas. */
import { CanvasTexture, SRGBColorSpace } from 'three';

import { colors } from '@/shared/styles/colors';

import { MARKER_TYPES } from './markerTypes';

const SIZE = 96;

function textureFrom(width, height, draw) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  draw(canvas.getContext('2d'));
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function disc(context, fill, ring) {
  context.beginPath();
  context.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 5, 0, Math.PI * 2);
  context.fillStyle = fill;
  context.fill();
  context.lineWidth = 8;
  context.strokeStyle = ring;
  context.stroke();
}

export const typeTexture = (type) =>
  textureFrom(SIZE, SIZE, (context) => {
    disc(context, MARKER_TYPES[type].color, colors.paper);
    context.translate(SIZE * 0.23, SIZE * 0.23);
    context.scale((SIZE * 0.54) / 24, (SIZE * 0.54) / 24);
    context.fillStyle = '#ffffff';
    context.fill(new Path2D(MARKER_TYPES[type].path));
  });

export const countTexture = (count) =>
  textureFrom(SIZE, SIZE, (context) => {
    disc(context, colors.paper, colors.ink);
    context.fillStyle = colors.ink;
    context.font = `700 ${count > 999 ? 28 : 36}px system-ui, sans-serif`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(String(count), SIZE / 2, SIZE / 2 + 2);
  });

export function labelTexture(text) {
  const name = text.length > 28 ? `${text.slice(0, 27)}…` : text;
  const font = '700 30px system-ui, sans-serif';
  const measure = document.createElement('canvas').getContext('2d');
  measure.font = font;
  const width = Math.ceil(measure.measureText(name).width) + 24;
  const texture = textureFrom(width, 48, (context) => {
    context.fillStyle = colors.paper;
    context.fillRect(0, 0, width, 48);
    context.fillStyle = colors.ink;
    context.font = font;
    context.textBaseline = 'middle';
    context.fillText(name, 12, 26);
  });
  texture.userData.aspect = width / 48;
  return texture;
}
