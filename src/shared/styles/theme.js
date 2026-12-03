'use client';

import { createTheme } from '@mui/material/styles';

import { colors } from './colors';
import { body, display } from './fonts';

/*
 * Dirección visual «Puertas y balcones de Jardín» (PLAN D-28). Ver DESIGN.md.
 */
export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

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
    fontFamily: `${body.style.fontFamily}, system-ui, sans-serif`,
    fontSize: 15,
    h1: {
      fontFamily: `${display.style.fontFamily}, Georgia, serif`,
      fontSize: 'clamp(2.5rem, 6vw, 4.25rem)',
      fontWeight: 800,
      lineHeight: 1.05,
      letterSpacing: '-0.015em',
    },
    h2: {
      fontFamily: `${display.style.fontFamily}, Georgia, serif`,
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h3: {
      fontFamily: `${display.style.fontFamily}, Georgia, serif`,
      fontSize: '1.3125rem',
      fontWeight: 700,
      lineHeight: 1.3,
    },
    body1: { fontSize: '1.0625rem', lineHeight: 1.55 },
    button: { textTransform: 'none', fontWeight: 700, fontSize: '1rem' },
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
