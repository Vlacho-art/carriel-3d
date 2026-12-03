import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import LinkButton from '@/shared/components/LinkButton';

import MapCanvas from '../components/MapCanvas';

/** Pantalla Mapa 3D. La búsqueda y la ficha se componen desde app/mapa (PLAN D-13). */
export default function MapPage({ toolbar, panel }) {
  return (
    <Box
      component="main"
      sx={{ height: { md: '100dvh' }, display: 'flex', flexDirection: 'column' }}
    >
      <Box
        component="header"
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          px: 2,
          py: 0.75,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        }}
      >
        <Typography variant="h3" component="h1">
          Mapa 3D de Antioquia
        </Typography>
        <LinkButton
          href="/"
          color="inherit"
          startIcon={<ArrowBackIcon />}
          sx={{ '&.Mui-focusVisible': { outlineColor: 'currentColor' } }}
        >
          Volver a Inicio
        </LinkButton>
      </Box>
      {toolbar}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          // Ocupa todo lo que dejan el encabezado y el buscador.
          flex: { md: 1 },
          minHeight: { md: 480 },
        }}
      >
        <MapCanvas />
        {panel}
      </Box>
    </Box>
  );
}
