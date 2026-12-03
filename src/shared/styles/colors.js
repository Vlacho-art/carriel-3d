// Sin 'use client': los componentes de servidor también leen la paleta.
export const colors = {
  door: '#0f6b5c', // verde: barra y acciones principales
  shutter: '#1f4e9c', // azul: enlaces e información
  ochre: '#e2a31b', // solo fondos y adornos: no alcanza contraste como texto
  red: '#b4342b',
  amber: '#8a5a00', // avisos de vigencia
  wall: '#f4f6f2',
  paper: '#fbfcfa',
  ink: '#14231f',
  muted: '#47594f',
  line: '#c9d5cd',
};

/** Nombre y tono de cada subregión, iguales en Inicio y en el mapa 3D. */
export const SUBREGIONS = {
  uraba: ['Urabá', '#4a7fc1'],
  'bajo-cauca': ['Bajo Cauca', colors.ochre],
  norte: ['Norte', '#4f9a84'],
  nordeste: ['Nordeste', colors.red],
  'magdalena-medio': ['Magdalena Medio', colors.shutter],
  occidente: ['Occidente', '#d9793a'],
  'valle-de-aburra': ['Valle de Aburrá', colors.ink],
  oriente: ['Oriente', colors.door],
  suroeste: ['Suroeste', '#8c2f3d'],
};
