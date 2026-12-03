import { render, screen, act, fireEvent } from '@testing-library/react';

import MapInfo from '@/features/map3d/components/MapInfo';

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

describe('mapa sin franja inferior', () => {
  it('la leyenda y los créditos se abren desde un botón (RN-08)', () => {
    render(<MapInfo />);
    expect(screen.queryByRole('list', { name: 'Subregiones' })).toBeNull();
    expect(screen.getByRole('link', { name: '© OpenStreetMap' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Leyenda y créditos' }));
    expect(screen.getByRole('list', { name: 'Marcadores' })).toBeTruthy();
    expect(screen.getByRole('list', { name: 'Subregiones' })).toBeTruthy();
    expect(screen.getByText('Créditos de fotos y textos')).toBeTruthy();
  });
});

describe('Inicio con imágenes', () => {
  it('el carrusel avanza solo cada 3,5 s sin botones, aun con el cursor o «reducir movimiento» (RF-16)', () => {
    jest.useFakeTimers();
    const scrollTo = jest.fn();
    HTMLElement.prototype.scrollTo = scrollTo;
    const size = jest
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({ width: 300 });
    window.matchMedia = jest.fn().mockReturnValue({ matches: true });
    render(<HomePage />);
    act(() => jest.advanceTimersByTime(3500));
    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(scrollTo.mock.calls[0][0].behavior).toBe('auto');
    expect(screen.queryByRole('button')).toBeNull();
    fireEvent.mouseEnter(screen.getByRole('list', { name: 'Carrusel de lugares emblemáticos' }));
    act(() => jest.advanceTimersByTime(3500));
    expect(scrollTo).toHaveBeenCalledTimes(2);
    delete window.matchMedia;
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
