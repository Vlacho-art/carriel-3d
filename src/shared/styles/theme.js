'use client';

import { createTheme } from '@mui/material/styles';

/*
 * Tema provisional y neutro: la dirección visual aún no está aprobada (no hay DESIGN.md).
 * Lo estable son las reglas de interacción: foco visible, respuesta al presionar y
 * movimiento reducido.
 */
export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

const theme = createTheme({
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
    MuiLink: { styleOverrides: { root: { textUnderlineOffset: '0.2em' } } },
  },
});

export default theme;
