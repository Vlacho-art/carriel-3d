import { PerspectiveCamera, Vector3 } from 'three';

import { featuresOf, rings } from './boundaries';
import { createProjection, decodeElevations, SCENE_WIDTH } from './geo';
import { fitCamera } from './sceneSetup';
import { terrainGeometry } from './terrainMesh';

const BBOX = [-77, 5.4, -73.8, 8.9];
const encode = (values) => {
  const bytes = new Uint8Array(new Int16Array(values).buffer);
  return btoa(String.fromCharCode(...bytes));
};

describe('geo', () => {
  const projection = createProjection(BBOX);

  it('pone el norte y el oeste en negativo y vuelve a lat/lon', () => {
    const corner = projection.toScene(-77, 8.9);
    expect(corner.x).toBeCloseTo(-SCENE_WIDTH / 2);
    expect(corner.z).toBeCloseTo(-projection.depth / 2);
    const point = projection.toScene(-75.57, 6.25);
    const back = projection.toLonLat(point.x, point.z);
    expect(back.lon).toBeCloseTo(-75.57);
    expect(back.lat).toBeCloseTo(6.25);
  });

  it('decodifica enteros con signo y rechaza una rejilla incompleta', () => {
    const terrain = { elevations: encode([-507, 0, 1500, 3785]), width: 2, height: 2 };
    expect(Array.from(decodeElevations(terrain))).toEqual([-507, 0, 1500, 3785]);
    expect(() => decodeElevations({ ...terrain, width: 3 })).toThrow();
  });
});

describe('terreno', () => {
  const projection = createProjection(BBOX);

  it('crea un vértice por celda y deja el mar en cero', () => {
    const geometry = terrainGeometry(new Int16Array([-500, 0, 1000, 2000]), 2, 2, projection);
    const position = geometry.getAttribute('position');
    expect(position.count).toBe(4);
    expect(position.getY(0)).toBe(0);
    expect(position.getY(3)).toBeGreaterThan(position.getY(2));
    expect(position.getZ(0)).toBeLessThan(position.getZ(2)); // la fila 0 es el norte
  });

  it('encuadra el mapa completo en pantallas anchas y angostas', () => {
    [0.5, 1.9].forEach((aspect) => {
      const camera = new PerspectiveCamera(35, aspect, 1, 2000);
      fitCamera(camera, 100, 107);
      [-50, 50].forEach((x) => {
        [-53.5, 53.5].forEach((z) => {
          const point = new Vector3(x, 0, z).project(camera);
          expect(Math.abs(point.x)).toBeLessThanOrEqual(1);
          expect(Math.abs(point.y)).toBeLessThanOrEqual(1);
        });
      });
    });
  });
});

describe('límites', () => {
  it('lee polígonos simples y múltiples', () => {
    const ring = [
      [0, 0],
      [1, 0],
      [1, 1],
    ];
    expect(rings({ type: 'Polygon', coordinates: [ring] })).toHaveLength(1);
    expect(rings({ type: 'MultiPolygon', coordinates: [[ring], [ring]] })).toHaveLength(2);
    const collection = { features: [{ properties: { kind: 'subregion' } }] };
    expect(featuresOf(collection, 'municipality')).toHaveLength(0);
  });
});
