'use client';

import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';

export const SLOW_AFTER = 4000;

/** Carga, con aviso si el servidor está arrancando en frío. */
export default function LoadingState({ message = 'Cargando…' }) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box role="status" sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 3 }}>
      <CircularProgress size={24} aria-hidden="true" />
      <Box>
        <Typography>{message}</Typography>
        {slow && (
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            El servidor está despertando; puede tardar hasta un minuto.
          </Typography>
        )}
      </Box>
    </Box>
  );
}
