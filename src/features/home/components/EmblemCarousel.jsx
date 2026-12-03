'use client';

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import { useRef } from 'react';

import { landmarks } from '../places';
import PlaceText from './PlaceText';

const arrow = {
  width: 48,
  height: 48,
  border: 2,
  borderColor: 'primary.main',
  color: 'primary.main',
  '&:active': { transform: 'scale(0.97)' },
  '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: 2 },
};

/** Carrusel de lugares emblemáticos (RF-16). No avanza solo: lo mueve la persona. */
export default function EmblemCarousel() {
  const trackRef = useRef(null);

  const move = (step, event) => {
    const track = trackRef.current;
    const width = track?.firstElementChild?.getBoundingClientRect().width ?? 0;
    // Con teclado o movimiento reducido salta sin animar.
    const still =
      event.detail === 0 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    track?.scrollBy({ left: step * width, behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <Box component="section" aria-labelledby="emblematicos" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Typography id="emblematicos" variant="h2" sx={{ flex: 1 }}>
            Lugares emblemáticos
          </Typography>
          <IconButton aria-label="Lugar anterior" onClick={(e) => move(-1, e)} sx={arrow}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton aria-label="Lugar siguiente" onClick={(e) => move(1, e)} sx={arrow}>
            <ChevronRightIcon />
          </IconButton>
        </Box>
        <Box
          component="ul"
          ref={trackRef}
          tabIndex={0}
          aria-label="Carrusel de lugares emblemáticos; desplázalo con las flechas"
          sx={{
            display: 'flex',
            gap: 3,
            m: 0,
            mt: 3,
            p: 0,
            pb: 2,
            listStyle: 'none',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
          }}
        >
          {landmarks.map((place) => (
            <Box
              component="li"
              key={place.id}
              sx={{ flex: { xs: '0 0 88%', md: '0 0 62%' }, scrollSnapAlign: 'start' }}
            >
              <Box sx={{ position: 'relative', aspectRatio: '4 / 3', border: '6px double' }}>
                <Image
                  src={place.image}
                  alt={place.name}
                  fill
                  sizes="(max-width: 900px) 88vw, 700px"
                  style={{ objectFit: 'cover' }}
                />
              </Box>
              <PlaceText place={place} />
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
