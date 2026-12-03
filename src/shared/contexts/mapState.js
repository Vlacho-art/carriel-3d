/** Estado del mapa y de los filtros (PROJECT_SPEC §14), sin React para poder probarlo. */
export const PLACE_TYPES = ['lodging', 'attraction', 'activity', 'restaurant'];
export const INTERESTS = ['nature', 'culture', 'gastronomy', 'adventure', 'relax'];

export const initialFilters = {
  subregionId: null,
  type: null,
  query: '',
  priceMin: null,
  priceMax: null,
  scoreMin: null,
  interests: [],
};

export const initialState = {
  municipalityId: null,
  placeId: null,
  focusKey: 0, // cambia cada vez que se pide enfocar, aunque sea el mismo municipio
  ...initialFilters,
  layers: { boundaries: true, markers: true, labels: true, exaggeratedRelief: true },
};

export function mapReducer(state, action) {
  switch (action.type) {
    case 'selectMunicipality':
      return { ...state, municipalityId: action.id, placeId: null, focusKey: state.focusKey + 1 };
    case 'selectPlace':
      return { ...state, placeId: action.id };
    case 'setFilter':
      if (!Object.hasOwn(initialFilters, action.name)) return state;
      return { ...state, [action.name]: action.value };
    case 'hydrate': {
      // Solo lo que viaja en la URL; las capas y el lugar elegido no cambian.
      const shared = ['municipalityId', ...Object.keys(initialFilters)];
      return { ...state, ...Object.fromEntries(shared.map((name) => [name, action.state[name]])) };
    }
    case 'clearFilters':
      return { ...state, ...initialFilters };
    case 'setLayers': {
      const known = Object.entries(action.layers ?? {}).filter(
        ([name, value]) => Object.hasOwn(state.layers, name) && typeof value === 'boolean',
      );
      return { ...state, layers: { ...state.layers, ...Object.fromEntries(known) } };
    }
    case 'toggleLayer':
      if (!Object.hasOwn(state.layers, action.name)) return state;
      return {
        ...state,
        layers: { ...state.layers, [action.name]: !state.layers[action.name] },
      };
    default:
      return state;
  }
}

// Nombres en la URL, para compartir: /mapa?m=medellin&tipo=lodging
const URL_NAMES = {
  municipalityId: 'm',
  subregionId: 'sub',
  type: 'tipo',
  query: 'q',
  priceMin: 'min',
  priceMax: 'max',
  scoreMin: 'info',
  interests: 'interes',
};
const NUMBERS = new Set(['priceMin', 'priceMax', 'scoreMin']);
const SLUG = /^[a-z0-9-]{1,60}$/;

function readValue(name, raw) {
  if (NUMBERS.has(name)) return /^\d{1,9}$/.test(raw) ? Number(raw) : null;
  if (name === 'type') return PLACE_TYPES.includes(raw) ? raw : null;
  if (name === 'interests') return raw.split(',').filter((item) => INTERESTS.includes(item));
  if (name === 'query') return raw.slice(0, 80);
  return SLUG.test(raw) ? raw : null;
}

/** Lee la URL y descarta lo que no sea válido. */
export function stateFromParams(params) {
  const state = { ...initialState };
  Object.entries(URL_NAMES).forEach(([name, short]) => {
    const raw = params.get(short);
    const value = raw ? readValue(name, raw) : null;
    if (value !== null) state[name] = value;
  });
  return state;
}

export function stateToParams(state) {
  const params = new URLSearchParams();
  Object.entries(URL_NAMES).forEach(([name, short]) => {
    const value = Array.isArray(state[name]) ? state[name].join(',') : state[name];
    if (value !== null && value !== '') params.set(short, value);
  });
  return params;
}
