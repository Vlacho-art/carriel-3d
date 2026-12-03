'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import Link from 'next/link';

/** Tarjeta de viaje: la foto manda, con el nombre encima. Toda ella lleva al mapa. */
export default function PhotoTile({ href, image, name, text, ratio = '4 / 5', sizes }) {
  return (
    <Box
      component={Link}
      href={href}
      sx={{
        display: 'block',
        position: 'relative',
        aspectRatio: ratio,
        borderRadius: 3,
        overflow: 'hidden',
        color: 'common.white',
        textDecoration: 'none',
        '& img': { transition: 'transform 400ms cubic-bezier(0.23, 1, 0.32, 1)' },
        '@media (hover: hover) and (prefers-reduced-motion: no-preference)': {
          '&:hover img': { transform: 'scale(1.04)' },
        },
        '&:focus-visible': { outline: '3px solid', outlineColor: 'primary.main', outlineOffset: 2 },
      }}
    >
      <Image src={image} alt={name} fill sizes={sizes} style={{ objectFit: 'cover' }} />
      <Box
        sx={{
          position: 'absolute',
          inset: 'auto 0 0 0',
          p: 2,
          pt: 6,
          background: 'linear-gradient(transparent, rgba(10, 20, 18, 0.88))',
        }}
      >
        <Typography variant="h3" component="h3" sx={{ color: 'inherit' }}>
          {name}
        </Typography>
        {text && (
          <Typography
            variant="body2"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {text}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
