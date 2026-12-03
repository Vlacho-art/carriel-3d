'use client';

import ImageNotSupportedOutlinedIcon from '@mui/icons-material/ImageNotSupportedOutlined';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

/** Foto de un lugar o, si no hay, una de su categoría (aclarado en los créditos). */
export default function PlacePhoto({ src, fallback, alt, height = 150 }) {
  const [broken, setBroken] = useState(false);
  const shown = src && !broken ? src : fallback;
  const frame = { width: '100%', height, borderRadius: 2, bgcolor: 'action.hover' };
  if (!shown) {
    return (
      <Box
        sx={{ ...frame, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}
      >
        <ImageNotSupportedOutlinedIcon aria-hidden="true" fontSize="small" />
        <Typography variant="body2">Sin foto disponible</Typography>
      </Box>
    );
  }
  return (
    <Box
      component="img"
      src={shown}
      // Una imagen que no es del lugar es decorativa: no se anuncia como su foto.
      alt={shown === src ? alt : ''}
      loading="lazy"
      onError={() => setBroken(true)}
      sx={{ ...frame, display: 'block', objectFit: 'cover' }}
    />
  );
}
