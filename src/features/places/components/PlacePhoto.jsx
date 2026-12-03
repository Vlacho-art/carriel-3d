'use client';

import ImageNotSupportedOutlinedIcon from '@mui/icons-material/ImageNotSupportedOutlined';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

/** Foto de un lugar; si no hay o no carga, un respaldo que lo dice. */
export default function PlacePhoto({ src, alt, height = 160 }) {
  const [broken, setBroken] = useState(false);
  const frame = { width: '100%', height, display: 'block', bgcolor: 'action.hover' };
  if (src && !broken) {
    return (
      <Box
        component="img"
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setBroken(true)}
        sx={{ ...frame, objectFit: 'cover' }}
      />
    );
  }
  return (
    <Box
      sx={{
        ...frame,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1,
        color: 'text.secondary',
      }}
    >
      <ImageNotSupportedOutlinedIcon aria-hidden="true" fontSize="small" />
      <Typography variant="body2">Sin foto disponible</Typography>
    </Box>
  );
}
