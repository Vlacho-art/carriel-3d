'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useRef } from 'react';

import { emblems } from '../places';
import PhotoTile from './PhotoTile';
import { useAutoplay } from './useAutoplay';

/** Carrusel que avanza solo (RF-16). Se detiene con el cursor, el foco o el dedo encima. */
export default function EmblemCarousel() {
  const trackRef = useRef(null);
  const setHeld = useAutoplay(trackRef);
  const hold = () => setHeld(true);
  const release = () => setHeld(false);

  return (
    <Box component="section" aria-labelledby="emblematicos" sx={{ py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        <Typography id="emblematicos" variant="h2" sx={{ mb: 3 }}>
          Lugares emblemáticos
        </Typography>
        <Box
          component="ul"
          ref={trackRef}
          aria-label="Carrusel de lugares emblemáticos"
          onMouseEnter={hold}
          onMouseLeave={release}
          onFocus={hold}
          onBlur={release}
          onTouchStart={hold}
          onTouchEnd={release}
          sx={{
            display: 'flex',
            gap: 2.5,
            m: 0,
            p: 0.5,
            listStyle: 'none',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
            // Sin movimiento automático ni barra, se muestran todas a la vez.
            '@media (prefers-reduced-motion: reduce)': { flexWrap: 'wrap' },
          }}
        >
          {emblems.map((place) => (
            <Box
              component="li"
              key={place.id}
              sx={{
                flex: { xs: '0 0 80%', sm: '0 0 45%', md: '0 0 31%' },
                scrollSnapAlign: 'start',
              }}
            >
              <PhotoTile
                href={`/mapa?m=${place.municipality_id}`}
                image={place.image}
                name={place.name}
                text={place.description}
                sizes="(max-width: 600px) 80vw, (max-width: 900px) 45vw, 360px"
              />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
