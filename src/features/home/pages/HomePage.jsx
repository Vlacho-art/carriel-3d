import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Compartments from '../components/Compartments';
import EmblemCarousel from '../components/EmblemCarousel';
import Hero from '../components/Hero';
import Steps from '../components/Steps';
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
        <Compartments />
        <TownGallery />
        <Steps />
      </main>
    </>
  );
}
