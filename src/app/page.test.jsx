import { render, screen } from '@testing-library/react';

import HomePage from './page';
import MapRoute from './mapa/page';

describe('rutas base', () => {
  it('Inicio lleva al mapa (CP-01)', () => {
    render(<HomePage />);
    const link = screen.getByRole('link', { name: 'Explorar el mapa 3D' });
    expect(link.getAttribute('href')).toBe('/mapa');
  });

  it('el mapa permite volver a Inicio', () => {
    render(<MapRoute />);
    expect(screen.getByRole('link', { name: 'Volver a Inicio' }).getAttribute('href')).toBe('/');
  });
});
