import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import EmblemCarousel from '../components/EmblemCarousel';
import Hero from '../components/Hero';
import TownGallery from '../components/TownGallery';

/** Pantalla Inicio (RF-01). */
export default function HomePage() {
  return (
    <>
      <Box component="header" sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
        <Container maxWidth="lg" sx={{ py: 1.5 }}>
          <Typography variant="h3" component="p">
            Carriel 3D
          </Typography>
        </Container>
      </Box>
      <main>
        <Hero />
        <EmblemCarousel />
        <TownGallery />
      </main>
      <Container maxWidth="lg" sx={{ pb: 2, color: 'text.secondary' }}>
        <Typography variant="body2" sx={{ textAlign: 'center' }}>
          Proyecto académico: no vende ni reserva. Precios y calificaciones son de referencia.
        </Typography>
      </Container>
    </>
  );
}
