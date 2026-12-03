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

  it('Inicio dice para qué es y muestra portada (RF-01)', () => {
    render(<HomePage />);
    expect(screen.getByText(/atlas en 3D para planear el viaje/)).toBeTruthy();
    expect(screen.getByRole('img', { name: /Jardín entre montañas/ })).toBeTruthy();
    expect(screen.queryByText('Cómo se usa')).toBeNull();
  });

  it('el mapa permite volver a Inicio', () => {
    render(<MapRoute />);
    expect(screen.getByRole('link', { name: 'Volver a Inicio' }).getAttribute('href')).toBe('/');
  });
});

describe('Inicio con imágenes', () => {
  it('el carrusel avanza solo, sin botones, y se detiene con el cursor (RF-16)', () => {
    jest.useFakeTimers();
    const scrollTo = jest.fn();
    HTMLElement.prototype.scrollTo = scrollTo;
    const size = jest
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({ width: 300 });
    render(<HomePage />);
    act(() => jest.advanceTimersByTime(4000));
    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('button')).toBeNull();
    fireEvent.mouseEnter(screen.getByRole('list', { name: 'Carrusel de lugares emblemáticos' }));
    act(() => jest.advanceTimersByTime(20000));
    expect(scrollTo).toHaveBeenCalledTimes(1);
    size.mockRestore();
    jest.useRealTimers();
  });

  it('muestra emblemáticos y pueblos con enlace al mapa (RF-16)', () => {
    render(<HomePage />);
    expect(screen.getByRole('img', { name: 'Piedra del Peñol' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Jericó/ }).getAttribute('href')).toBe(
      '/mapa?m=jerico',
    );
  });
});
