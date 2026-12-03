import { render, screen } from '@testing-library/react';

import HomePage from './page';
import MapRoute from './mapa/page';

// El lienzo 3D necesita WebGL y datos; se prueba aparte.
jest.mock('@/features/map3d/components/MapCanvas', () => () => null);

describe('rutas base', () => {
  it('Inicio lleva al mapa (CP-01)', () => {
    render(<HomePage />);
    const link = screen.getByRole('link', { name: 'Explorar el mapa 3D' });
    expect(link.getAttribute('href')).toBe('/mapa');
  });

  it('Inicio explica qué incluye y cómo se usa (RF-01)', () => {
    render(<HomePage />);
    ['Lo que guarda cada municipio', 'Cómo se usa', 'Cómo leer los datos'].forEach((name) => {
      expect(screen.getByRole('heading', { level: 2, name })).toBeTruthy();
    });
    expect(screen.getByRole('img', { name: /125 municipios/ })).toBeTruthy();
  });

  it('el mapa permite volver a Inicio', () => {
    render(<MapRoute />);
    expect(screen.getByRole('link', { name: 'Volver a Inicio' }).getAttribute('href')).toBe('/');
  });
});

describe('Inicio con imágenes', () => {
  it('muestra carrusel y galería con foto, descripción y créditos (RF-16)', () => {
    render(<HomePage />);
    ['Lugares emblemáticos', 'Pueblos para empezar'].forEach((name) => {
      expect(screen.getByRole('heading', { level: 2, name })).toBeTruthy();
    });
    expect(screen.getByRole('img', { name: 'Piedra del Peñol' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Jardín' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Lugar siguiente' })).toBeTruthy();
    expect(screen.getAllByText(/Wikimedia Commons/).length).toBeGreaterThanOrEqual(6);
  });
});
