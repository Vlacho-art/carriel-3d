import { fireEvent, render, renderHook, screen } from '@testing-library/react';

import { initialState, mapReducer } from '@/shared/contexts/mapState';
import { MapStateProvider } from '@/shared/contexts/MapStateContext';

import SearchBar from './components/SearchBar';
import { countActive, useFilters } from './hooks/useFilters';
import { buildIndex, loadIndex, suggest } from './services/searchApi';

jest.mock('./services/searchApi', () => ({
  ...jest.requireActual('./services/searchApi'),
  loadIndex: jest.fn(),
}));

const index = buildIndex(
  [
    { id: 'guatape', name: 'Guatapé' },
    { id: 'medellin', name: 'Medellín' },
  ],
  [{ id: 'osm:node/1', name: 'Hostal de Guatapé', municipality_id: 'guatape' }],
);

describe('autocompletado', () => {
  it('ignora tildes y mayúsculas y pone primero el municipio (CP-06)', () => {
    expect(suggest(index, 'GUATAPE').map((entry) => entry.name)).toEqual([
      'Guatapé',
      'Hostal de Guatapé',
    ]);
    expect(suggest(index, 'medellin')[0].id).toBe('medellin'); // CA-04
    expect(suggest(index, 'g')).toEqual([]);
  });

  it('elige una sugerencia y avisa qué enfocar', async () => {
    loadIndex.mockResolvedValue(index);
    const onChoose = jest.fn();
    render(<SearchBar query="" onQuery={() => {}} onChoose={onChoose} />);
    const input = screen.getByRole('combobox');
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'guatape' } });
    fireEvent.click(await screen.findByText('Municipio'));
    expect(onChoose).toHaveBeenCalledWith(expect.objectContaining({ id: 'guatape' }));
  });
});

describe('filtros', () => {
  it('cuenta, combina y limpia', () => {
    let state = mapReducer(initialState, { type: 'setFilter', name: 'type', value: 'restaurant' });
    state = mapReducer(state, { type: 'setFilter', name: 'subregionId', value: 'oriente' });
    expect(countActive(state)).toBe(2);
    expect(countActive(mapReducer(state, { type: 'clearFilters' }))).toBe(0);
  });

  it('lee la URL recibida sin borrarla', () => {
    window.history.replaceState(null, '', '/mapa?tipo=restaurant&sub=oriente&m=guatape');
    const { result } = renderHook(() => useFilters(), { wrapper: MapStateProvider });
    expect(result.current.state).toMatchObject({
      type: 'restaurant',
      subregionId: 'oriente',
      municipalityId: 'guatape',
    });
    expect(window.location.search).toContain('tipo=restaurant');
  });
});
