import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

import AttributionFooter from '@/shared/components/AttributionFooter';
import theme from '@/shared/styles/theme';

export const metadata = {
  title: 'Carriel 3D · Atlas turístico de Antioquia',
  description: 'Planea un viaje por Antioquia explorando sus municipios en un mapa 3D.',
  icons: { icon: 'data:,' },
};

/** Estructura común de las dos pantallas (NN-03). */
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
            <AttributionFooter />
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
