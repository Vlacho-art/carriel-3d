import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';

import { MapStateProvider } from '@/shared/contexts/MapStateContext';
import TownPhoto from '@/shared/components/TownPhoto';
import { apiGet } from '@/shared/services/apiClient';

import FeaturedPlaces from './components/FeaturedPlaces';
import PlacePhoto from './components/PlacePhoto';

jest.mock('@/shared/services/apiClient', () => ({ apiGet: jest.fn(), apiUrl: (path) => path }));

const hotel = {
  name: 'Hotel La Casona',
  place_type: 'lodging',
  place_id: 'osm:node/1',
  municipality_id: 'jardin',
  municipality_name: 'Jardín',
  rating: 4.5,
  reviews: 517,
  price_cop: 200000,
  image: null,
};

describe('destacados', () => {
  it('muestra la referencia fechada y la fuente, y abre la ficha (RF-17)', async () => {
    apiGet.mockResolvedValue({ results: [hotel], as_of: '2026-12-03', check_in: '2027-02-09' });
    const onOpen = jest.fn();
    render(
      <MapStateProvider>
        <FeaturedPlaces subregionId="suroeste" type="lodging" onOpen={onOpen} />
      </MapStateProvider>,
    );
    expect(await screen.findByText(/noche del 9 de febrero de 2027/)).toBeInTheDocument();
    expect(screen.getByText(/517 reseñas/)).toBeInTheDocument();
    expect(screen.getByText(/vía SerpApi/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver ficha de Hotel La Casona' }));
    expect(onOpen).toHaveBeenCalledWith('osm:node/1', expect.anything());
  });

  it('si la foto falla usa la de la categoría sin rótulo, o dice que no hay', () => {
    const { rerender } = render(
      <PlacePhoto src="https://example.com/x.jpg" fallback="/galeria/y.webp" alt="Foto de X" />,
    );
    fireEvent.error(screen.getByRole('img', { name: 'Foto de X' }));
    expect(screen.queryByText('Imagen ilustrativa')).toBeNull();
    expect(document.querySelector('img')).toHaveAttribute('src', '/galeria/y.webp');
    rerender(<PlacePhoto alt="" />);
    expect(screen.getByText('Sin foto disponible')).toBeInTheDocument();
  });

  it('muestra la foto del municipio o lo dice si no hay (RF-18)', () => {
    const { rerender } = render(<TownPhoto id="jardin" name="Jardín" />);
    expect(screen.getByRole('img', { name: 'Vista de Jardín' })).toHaveAttribute(
      'src',
      '/municipios/jardin.webp',
    );
    rerender(<TownPhoto id="narino" name="Nariño" />);
    expect(screen.getByText('Sin foto disponible')).toBeInTheDocument();
  });
});
