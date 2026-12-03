'use client';

import { createTheme } from '@mui/material/styles';

/*
 * Dirección visual «Puertas y balcones de Jardín» (PLAN D-28). La tipografía propia llega
 * con Inicio (T16); DESIGN.md se genera a partir de la primera interfaz construida.
 */
export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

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

const theme = createTheme({
  palette: {
    primary: { main: colors.door, contrastText: '#ffffff' },
    secondary: { main: colors.shutter },
    error: { main: colors.red },
    warning: { main: colors.amber },
    info: { main: colors.shutter },
    background: { default: colors.wall, paper: colors.paper },
    text: { primary: colors.ink, secondary: colors.muted },
    divider: colors.line,
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1 },
    h2: { fontSize: '1.375rem', fontWeight: 650, lineHeight: 1.3 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  transitions: { easing: { easeOut: EASE_OUT, easeInOut: EASE_IN_OUT } },
  components: {
    MuiCssBaseline: {
      styleOverrides: (current) => ({
        // El pie con las atribuciones queda abajo aunque la pantalla tenga poco contenido.
        body: { display: 'flex', flexDirection: 'column', minHeight: '100dvh' },
        'h1, h2, h3': { textWrap: 'balance' },
        '::selection': {
          background: current.palette.primary.main,
          color: current.palette.primary.contrastText,
        },
        ':focus-visible': {
          outline: `3px solid ${current.palette.primary.main}`,
          outlineOffset: 3,
        },
      }),
    },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: ({ theme: current }) => ({
          minHeight: 44,
          transition: `transform 140ms ${EASE_OUT}, background-color 140ms ease`,
          '&:active': { transform: 'scale(0.97)' },
          // Sin ripple, el anillo de foco es la única señal para el teclado. No usar
          // currentColor: en el botón relleno es blanco y no se ve sobre el fondo.
          '&.Mui-focusVisible': {
            outline: `3px solid ${current.palette.primary.main}`,
            outlineOffset: 3,
          },
          // Movimiento reducido: se quita el desplazamiento, no el cambio de color.
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'background-color 140ms ease',
            '&:active': { transform: 'none' },
          },
        }),
        outlined: { borderColor: 'currentColor' },
      },
    },
    MuiLink: {
      defaultProps: { color: 'secondary' },
      styleOverrides: { root: { textUnderlineOffset: '0.2em' } },
    },
  },
});

export default theme;
