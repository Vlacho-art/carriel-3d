import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';

import { initialState } from '@/shared/contexts/mapState';
import { MapStateProvider } from '@/shared/contexts/MapStateContext';
import { apiGet } from '@/shared/services/apiClient';

import PlaceCard from './components/PlaceCard';
import PlacePanel from './components/PlacePanel';
import { cardParams } from './hooks/usePlaces';
import { osmUrl, priceText } from './placeText';

jest.mock('@/shared/services/apiClient', () => ({ apiGet: jest.fn(), apiUrl: (path) => path }));

const place = {
  id: 'osm:node/7',
  name: 'Hostal El Zaguán',
  place_type: 'lodging',
  category: 'Hostal',
  score: 50,
  freshness: 'verify',
  source: 'OpenStreetMap',
  description: null,
  price_min: null,
  price_max: null,
};

describe('tarjeta', () => {
  it('muestra fuente, vigencia y precio estimado (CA-06, CP-08)', () => {
    const priced = { ...place, price_min: 80000, price_max: 120000 };
    render(<PlaceCard place={priced} municipalityName="Medellín" />);
    expect(screen.getByRole('heading', { name: 'Hostal El Zaguán' })).toBeInTheDocument();
    expect(screen.getByText(/^Estimado:/)).toHaveTextContent('80.000');
    expect(screen.getByText('Verificar vigencia')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'OpenStreetMap' })).toHaveAttribute(
      'href',
      'https://www.openstreetmap.org/node/7',
    );
  });

  it('no inventa precios ni enlaces', () => {
    expect(priceText(place)).toBe('Precio estimado: aún no disponible');
    expect(osmUrl('javascript:alert(1)')).toBeNull();
  });
});

describe('ficha del municipio', () => {
  it('tiene siete pestañas, con contenido o mensaje de vacío (CP-09)', async () => {
    apiGet.mockImplementation((path, { params } = {}) => {
      if (path === 'municipalities/medellin/') {
        return Promise.resolve({
          id: 'medellin',
          name: 'Medellín',
          subregion_id: 'valle-de-aburra',
        });
      }
      const results = params.type === 'lodging' ? [place] : [];
      return Promise.resolve({ count: results.length, results });
    });
    render(
      <MapStateProvider initial={{ ...initialState, municipalityId: 'medellin' }}>
        <PlacePanel />
      </MapStateProvider>,
    );
    expect(await screen.findByText('Hostal El Zaguán')).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(7);
    fireEvent.click(screen.getByRole('tab', { name: 'Sitios' }));
    expect(await screen.findByText('No hay lugares para mostrar')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Clima' }));
    expect(screen.getByText('Clima: todavía no disponible')).toBeInTheDocument();
  });

  it('las tarjetas usan los mismos filtros que el mapa (CA-05)', () => {
    const filters = { ...initialState, priceMax: 90000, query: 'finca' };
    expect(cardParams(filters, 'medellin', 'lodging')).toMatchObject({
      municipality: 'medellin',
      type: 'lodging',
      view: 'card',
      price_max: 90000,
      q: 'finca',
      page_size: 20,
    });
  });
});
