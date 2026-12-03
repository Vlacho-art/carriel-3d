'use client';

import { createContext, useContext, useMemo, useReducer } from 'react';

import { initialState, mapReducer } from './mapState';

const MapStateContext = createContext(null);

export function MapStateProvider({ children, initial = initialState }) {
  const [state, dispatch] = useReducer(mapReducer, initial);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <MapStateContext.Provider value={value}>{children}</MapStateContext.Provider>;
}

export function useMapState() {
  const value = useContext(MapStateContext);
  if (!value) throw new Error('useMapState requiere MapStateProvider');
  return value;
}
