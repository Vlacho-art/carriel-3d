import { render, screen, act, fireEvent } from '@testing-library/react';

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
  it('dice para qué es y el carrusel avanza solo y se puede pausar (RF-16)', () => {
    jest.useFakeTimers();
    const scrollTo = jest.fn();
    HTMLElement.prototype.scrollTo = scrollTo;
    const size = jest
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({ width: 300 });
    render(<HomePage />);
    expect(screen.getByText(/atlas turístico en 3D para planear un viaje/)).toBeTruthy();
    act(() => jest.advanceTimersByTime(5000));
    expect(scrollTo).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Pausar el carrusel' }));
    act(() => jest.advanceTimersByTime(20000));
    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Reanudar el carrusel' })).toBeTruthy();
    size.mockRestore();
    jest.useRealTimers();
  });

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
