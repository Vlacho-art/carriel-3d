import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Image from 'next/image';

import { towns } from '../places';
import PlaceText from './PlaceText';

/** Galería de pueblos con foto real y descripción breve (RF-16). */
export default function TownGallery() {
  return (
    <Box component="section" aria-labelledby="pueblos" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography id="pueblos" variant="h2">
          Pueblos para empezar
        </Typography>
        <Box
          component="ul"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
            gap: 4,
            listStyle: 'none',
            p: 0,
            mt: 3,
            mb: 0,
          }}
        >
          {towns.map((place) => (
            <li key={place.id}>
              <Box sx={{ position: 'relative', aspectRatio: '4 / 3' }}>
                <Image
                  src={place.image}
                  alt={place.name}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 370px"
                  style={{ objectFit: 'cover' }}
                />
              </Box>
              <PlaceText place={place} />
            </li>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
