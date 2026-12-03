import { initialState, mapReducer, stateFromParams, stateToParams } from './mapState';

describe('estado del mapa', () => {
  it('elegir municipio limpia el lugar seleccionado', () => {
    const state = { ...initialState, placeId: 'osm:node/1' };
    const next = mapReducer(state, { type: 'selectMunicipality', id: 'jardin' });
    expect(next).toMatchObject({ municipalityId: 'jardin', placeId: null });
  });

  it('«Limpiar» quita filtros y conserva municipio y capas', () => {
    let state = mapReducer(initialState, { type: 'selectMunicipality', id: 'jardin' });
    state = mapReducer(state, { type: 'setFilter', name: 'type', value: 'lodging' });
    state = mapReducer(state, { type: 'toggleLayer', name: 'markers' });
    state = mapReducer(state, { type: 'clearFilters' });
    expect(state).toMatchObject({ municipalityId: 'jardin', type: null });
    expect(state.layers.markers).toBe(false);
  });

  it('ignora filtros y capas desconocidos', () => {
    expect(mapReducer(initialState, { type: 'setFilter', name: 'otro', value: 1 })).toBe(
      initialState,
    );
    expect(mapReducer(initialState, { type: 'toggleLayer', name: 'otra' })).toBe(initialState);
  });

  it('va y vuelve por la URL', () => {
    const params = new URLSearchParams('m=medellin&tipo=lodging&interes=nature,relax&max=200000');
    const state = stateFromParams(params);
    expect(state).toMatchObject({ municipalityId: 'medellin', type: 'lodging', priceMax: 200000 });
    expect(stateFromParams(stateToParams(state))).toEqual(state);
  });

  it('descarta valores inválidos de la URL', () => {
    const state = stateFromParams(
      new URLSearchParams('m=<script>&tipo=avion&min=-5&interes=playa'),
    );
    expect(state).toEqual(initialState);
  });
});
