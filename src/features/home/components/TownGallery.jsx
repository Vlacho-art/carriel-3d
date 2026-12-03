import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { towns } from '../places';
import PhotoTile from './PhotoTile';

/** Galería de pueblos (RF-16). */
export default function TownGallery() {
  return (
    <Box component="section" aria-labelledby="pueblos" sx={{ pb: { xs: 6, md: 9 } }}>
      <Container maxWidth="lg">
        <Typography id="pueblos" variant="h2" sx={{ mb: 3 }}>
          Pueblos para visitar
        </Typography>
        <Box
          component="ul"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(3, 1fr)' },
            gap: 2.5,
            listStyle: 'none',
            p: 0,
            m: 0,
          }}
        >
          {towns.map((town) => (
            <li key={town.id}>
              <PhotoTile
                href={`/mapa?m=${town.id}`}
                image={town.image}
                name={town.name}
                text={town.region}
                ratio="4 / 3"
                sizes="(max-width: 900px) 50vw, 370px"
              />
            </li>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
