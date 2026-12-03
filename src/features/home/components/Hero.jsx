import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import LinkButton from '@/shared/components/LinkButton';

import AntioquiaMap from './AntioquiaMap';

export default function Hero() {
  return (
    <Container
      maxWidth="lg"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 6fr) minmax(0, 5fr)' },
        gap: { xs: 5, md: 8 },
        alignItems: 'center',
        py: { xs: 4, md: 5 },
      }}
    >
      <Box>
        <Typography variant="h1">Antioquia, puerta por puerta</Typography>
        <Typography sx={{ mt: 3, maxWidth: '48ch', fontSize: '1.25rem' }}>
          Carriel 3D es un atlas turístico en 3D para planear un viaje por Antioquia.
        </Typography>
        <Typography sx={{ mt: 1.5, maxWidth: '54ch' }}>
          Elige uno de sus 125 municipios y mira dónde dormir, qué visitar, qué hacer, qué comer, su
          cultura, el clima y un presupuesto estimado. Es un proyecto académico: no vende ni
          reserva.
        </Typography>
        <LinkButton
          href="/mapa"
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{ mt: 4, minHeight: 52, px: 3.5, fontSize: '1.0625rem' }}
        >
          Explorar el mapa 3D
        </LinkButton>
      </Box>
      <AntioquiaMap />
    </Container>
  );
}
