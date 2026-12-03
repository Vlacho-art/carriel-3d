'use client';

import { useEffect, useRef } from 'react';

import { initialFilters, stateFromParams, stateToParams } from '@/shared/contexts/mapState';
import { useMapState } from '@/shared/contexts/MapStateContext';

export function countActive(state) {
  return Object.entries(initialFilters).filter(([name, empty]) =>
    Array.isArray(empty) ? state[name].length > 0 : state[name] !== empty,
  ).length;
}

/** Filtros del estado compartido, guardados en la URL para poder compartirla. */
export function useFilters() {
  const { state, dispatch } = useMapState();
  const restored = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    dispatch({ type: 'hydrate', state: stateFromParams(params) });
  }, [dispatch]);

  const query = stateToParams(state).toString();
  useEffect(() => {
    // La primera pasada trae el estado inicial: no debe borrar la URL recibida.
    if (!restored.current) {
      restored.current = true;
      return;
    }
    const url = `${window.location.pathname}${query ? `?${query}` : ''}`;
    window.history.replaceState(null, '', url);
  }, [query]);

  return {
    state,
    dispatch,
    active: countActive(state),
    setFilter: (name, value) => dispatch({ type: 'setFilter', name, value }),
    clear: () => dispatch({ type: 'clearFilters' }),
  };
}
