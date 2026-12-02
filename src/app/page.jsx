import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import LinkButton from '@/shared/components/LinkButton';

/** Inicio (RF-01, base). El contenido completo llega en T16. */
export default function HomePage() {
  return (
    <Container component="main" maxWidth="md" sx={{ py: { xs: 6, md: 12 } }}>
      <Typography variant="h1">Carriel 3D</Typography>
      <Typography sx={{ mt: 3, mb: 4, maxWidth: '60ch', fontSize: '1.125rem' }}>
        Un atlas turístico de Antioquia para planear tu viaje: elige un municipio en un mapa 3D y
        consulta dónde hospedarte, qué conocer, qué comer y cuánto puede costar.
      </Typography>
      <LinkButton href="/mapa" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>
        Explorar el mapa 3D
      </LinkButton>
      <Typography variant="body2" sx={{ mt: 6, maxWidth: '60ch', color: 'text.secondary' }}>
        En construcción: todavía no hay mapa ni datos disponibles.
      </Typography>
    </Container>
  );
}
