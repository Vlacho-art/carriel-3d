'use client';

import ImageNotSupportedOutlinedIcon from '@mui/icons-material/ImageNotSupportedOutlined';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

/** Foto de un lugar o, si no hay, una ilustrativa de su categoría, siempre rotulada. */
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
  const real = shown === src;
  return (
    <Box sx={{ position: 'relative' }}>
      <Box
        component="img"
        src={shown}
        alt={real ? alt : ''}
        loading="lazy"
        onError={() => setBroken(true)}
        sx={{ ...frame, display: 'block', objectFit: 'cover' }}
      />
      {!real && (
        <Typography
          variant="body2"
          sx={{
            position: 'absolute',
            right: 6,
            bottom: 6,
            px: 1,
            borderRadius: 1,
            bgcolor: 'rgba(10, 20, 18, 0.75)',
            color: 'common.white',
          }}
        >
          Imagen ilustrativa
        </Typography>
      )}
    </Box>
  );
}
