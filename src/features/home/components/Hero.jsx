import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Image from 'next/image';

import LinkButton from '@/shared/components/LinkButton';

/** Portada: una foto grande, para qué sirve y la entrada al mapa. */
export default function Hero() {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: '70dvh', md: '76dvh' },
        display: 'flex',
        alignItems: 'flex-end',
        color: 'common.white',
      }}
    >
      <Image
        src="/emblematicos/jardin.webp"
        alt="El pueblo de Jardín entre montañas verdes"
        fill
        preload
        sizes="100vw"
        style={{ objectFit: 'cover' }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(rgba(10,20,18,0.15) 20%, rgba(10,20,18,0.85))',
        }}
      />
      <Container maxWidth="lg" sx={{ position: 'relative', py: { xs: 5, md: 8 } }}>
        <Typography variant="h1" sx={{ color: 'inherit' }}>
          Antioquia, puerta por puerta
        </Typography>
        <Typography sx={{ mt: 2, maxWidth: '44ch', fontSize: '1.25rem' }}>
          Tu atlas en 3D para planear el viaje: dónde dormir, qué ver, qué hacer y qué comer en 125
          municipios.
        </Typography>
        <LinkButton
          href="/mapa"
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{ mt: 3, minHeight: 52, px: 3.5, fontSize: '1.0625rem' }}
        >
          Explorar el mapa 3D
        </LinkButton>
      </Container>
    </Box>
  );
}
