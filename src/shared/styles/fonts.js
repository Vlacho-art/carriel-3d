import { Alegreya, Alegreya_Sans } from 'next/font/google';

// Familia de Juan Pablo del Peral (Argentina), hecha para leer en español. Next la descarga
// al compilar y la sirve desde el propio sitio: el navegador no llama a terceros (P2).
export const display = Alegreya({ subsets: ['latin'], weight: ['700', '800'], display: 'swap' });
export const body = Alegreya_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});
