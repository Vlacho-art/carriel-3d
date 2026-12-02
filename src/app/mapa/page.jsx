import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import LinkButton from '@/shared/components/LinkButton';

export const metadata = { title: 'Mapa 3D · Carriel 3D' };

/** Mapa 3D (base). Aquí se compondrán las features (PLAN D-13). */
export default function MapRoute() {
  return (
    <Container component="main" maxWidth="md" sx={{ py: { xs: 6, md: 12 } }}>
      <Typography variant="h1">Mapa 3D de Antioquia</Typography>
      <Typography sx={{ mt: 3, mb: 4, maxWidth: '60ch', fontSize: '1.125rem' }}>
        El mapa todavía no está disponible. Estamos preparando el relieve, los municipios y los
        lugares.
      </Typography>
      <LinkButton href="/" variant="outlined" startIcon={<ArrowBackIcon />}>
        Volver a Inicio
      </LinkButton>
    </Container>
  );
}
