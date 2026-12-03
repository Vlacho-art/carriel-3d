'use client';

import ImageNotSupportedOutlinedIcon from '@mui/icons-material/ImageNotSupportedOutlined';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import data from '@/shared/data/municipalityPhotos.json';

const muted = { color: 'text.secondary' };

/**
 * Foto libre de un municipio, alojada en nuestro sitio (RF-18), con su crédito.
 * `note` aclara que es del municipio cuando acompaña a un lugar sin foto propia.
 */
export default function TownPhoto({ id, name, height = 160, note }) {
  const [broken, setBroken] = useState(null);
  const photo = data.photos[id];
  const frame = { width: '100%', height, display: 'block', bgcolor: 'action.hover' };

  if (!photo || broken === id) {
    return (
      <Box sx={{ ...frame, height: 56, display: 'flex', alignItems: 'center', px: 2, gap: 1 }}>
        <ImageNotSupportedOutlinedIcon aria-hidden="true" fontSize="small" sx={muted} />
        <Typography variant="body2" sx={muted}>
          Sin foto disponible
        </Typography>
      </Box>
    );
  }
  return (
    <Box component="figure" sx={{ m: 0 }}>
      <Box
        component="img"
        src={`/municipios/${id}.webp`}
        alt={`Vista de ${name}`}
        loading="lazy"
        onError={() => setBroken(id)}
        sx={{ ...frame, objectFit: 'cover' }}
      />
      <Typography component="figcaption" variant="body2" sx={{ ...muted, px: 0.5 }}>
        {note && `${note} `}
        {photo.author}, {photo.license},{' '}
        <Link href={photo.photo_url} target="_blank" rel="noopener noreferrer">
          Wikimedia Commons
        </Link>
      </Typography>
    </Box>
  );
}
