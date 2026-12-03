'use client';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { useState } from 'react';

import emblematic from '@/shared/data/emblematic.json';
import gallery from '@/shared/data/gallery.json';
import towns from '@/shared/data/municipalityPhotos.json';

const CREDITS = [
  ...emblematic.places.map((p) => ({ ...p, label: p.name, text: p.article_url })),
  ...Object.entries(towns.photos).map(([id, p]) => ({ ...p, label: id.replaceAll('-', ' ') })),
  ...Object.values(gallery)
    .flat()
    .map((p) => ({ ...p, label: 'ilustrativa' })),
];

/** Autor y licencia de todas las fotos, reunidos y plegados (exigencia de las licencias). */
export default function PhotoCredits() {
  // La lista (más de cien enlaces) solo se dibuja al abrirla.
  const [open, setOpen] = useState(false);
  return (
    <Box
      component="details"
      onToggle={(event) => setOpen(event.currentTarget.open)}
      sx={{ fontSize: '0.8125rem', textAlign: 'center' }}
    >
      <Box component="summary" sx={{ cursor: 'pointer', py: 0.5 }}>
        Créditos de fotos y textos
      </Box>
      <Box component="p" sx={{ my: 0.5 }}>
        En las tarjetas sin foto propia, la imagen es de la categoría y no del lugar.
      </Box>
      <Box
        component="ul"
        sx={{ maxHeight: 200, overflow: 'auto', textAlign: 'left', m: 0, columnWidth: 280 }}
      >
        {(open ? CREDITS : []).map((credit, index) => (
          <li key={index}>
            {credit.label}: {credit.author}, {credit.license},{' '}
            <Link href={credit.photo_url} target="_blank" rel="noopener noreferrer">
              Wikimedia Commons
            </Link>
            {credit.text && (
              <>
                {' · '}
                <Link href={credit.text} target="_blank" rel="noopener noreferrer">
                  texto de Wikipedia (CC BY-SA 4.0)
                </Link>
              </>
            )}
          </li>
        ))}
      </Box>
    </Box>
  );
}
