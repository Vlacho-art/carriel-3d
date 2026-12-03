import { renderHook } from '@testing-library/react';

import { initialState, mapReducer } from '@/shared/contexts/mapState';
import { apiGet } from '@/shared/services/apiClient';

import { placeParams } from '../hooks/useMapPlaces';
import { STORAGE_KEY, useStoredLayers } from '../hooks/useStoredLayers';
import { cellSize, clusterPoints } from './clusters';
import { createProjection } from './geo';
import { boxAt, freeLabels } from './labelLayout';
import { heightLookup } from './terrainMesh';

const point = (x, z, type = 'lodging') => ({ x, y: 0, z, type });

describe('agrupación', () => {
  const points = [point(0.1, 0.1), point(0.4, 0.3), point(5, 5)];

  it('agrupa lo cercano y deja solo lo aislado', () => {
    const { singles, groups } = clusterPoints(points, 1);
    expect(singles).toHaveLength(1);
    expect(groups).toEqual([{ x: 0.25, y: 0, z: 0.2, count: 2 }]);
  });

  it('al acercar (celda menor) los grupos se separan (CP-05)', () => {
    expect(clusterPoints(points, 0.2).groups).toHaveLength(0);
    expect(cellSize(0.01)).toBeLessThan(cellSize(0.1));
    expect(cellSize(0.1)).toBe(cellSize(0.1001)); // no reagrupa por cambios mínimos
  });
});

describe('sin montarse', () => {
  it('une celdas vecinas cuyos centros quedarían encima', () => {
    const { groups, singles } = clusterPoints([point(0.95, 0.5), point(1.05, 0.5)], 1);
    expect(singles).toHaveLength(0);
    expect(groups[0].count).toBe(2);
  });

  it('descarta los nombres que chocan', () => {
    const candidates = [0, 10, 200].map((x) => ({ x, box: boxAt(x, 0, 80, 20) }));
    expect(freeLabels(candidates, [], 5).map((item) => item.x)).toEqual([0, 200]);
    expect(freeLabels(candidates, [boxAt(0, 0, 4, 4)], 1).map((item) => item.x)).toEqual([200]);
  });
});

describe('alturas y consulta', () => {
  it('lee la altura de la celda y sigue la exageración', () => {
    const projection = createProjection([-77, 5, -73, 9]);
    let factor = 4;
    const heightAt = heightLookup(
      new Int16Array([100, 200, -50, 400]),
      2,
      2,
      projection,
      () => factor,
    );
    const north = heightAt(-76, 8);
    expect(heightAt(-76, 6)).toBe(0); // bajo el nivel del mar
    factor = 2;
    expect(heightAt(-76, 8)).toBeCloseTo(north / 2);
  });

  it('pide marcadores con los filtros del estado', () => {
    const params = placeParams({ ...initialState, type: 'lodging', subregionId: 'oriente' });
    expect(params).toMatchObject({
      view: 'map',
      page_size: 2000,
      type: 'lodging',
      subregion: 'oriente',
    });
    expect(typeof apiGet).toBe('function');
  });
});

describe('capas guardadas', () => {
  afterEach(() => window.localStorage.clear());

  it('restaura sin pisar lo guardado y descarta valores raros', () => {
    window.localStorage.setItem(STORAGE_KEY, '{"markers":false}');
    const dispatch = jest.fn();
    renderHook(() => useStoredLayers(initialState.layers, dispatch));
    expect(dispatch).toHaveBeenCalledWith({ type: 'setLayers', layers: { markers: false } });
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('{"markers":false}');
    const state = mapReducer(initialState, {
      type: 'setLayers',
      layers: { markers: false, labels: 'no', otra: true },
    });
    expect(state.layers).toEqual({ ...initialState.layers, markers: false });
  });
});
