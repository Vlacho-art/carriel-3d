'use client';

import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

/** Dice qué falló y cómo recuperarse. */
export default function ErrorState({ message = 'No pudimos cargar los datos.', onRetry }) {
  return (
    <Box sx={{ p: 2 }}>
      <Alert severity="error" variant="outlined">
        {message}
      </Alert>
      {onRetry && (
        <Button variant="outlined" onClick={onRetry} sx={{ mt: 2 }}>
          Reintentar
        </Button>
      )}
    </Box>
  );
}
