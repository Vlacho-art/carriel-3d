'use client';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import { useApi } from '@/shared/hooks/useApi';

import { addReview, loadReviews } from '../services/localReviews';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';

/** Reseñas de un hospedaje: las del servidor (con fuente) y las propias. */
export default function PlaceReviews({ placeId }) {
  const [reviews, setReviews] = useState(() => loadReviews(placeId));
  const [notice, setNotice] = useState(null);
  const server = useApi(`places/${placeId}/reviews/`);

  const save = (values) => {
    const { persisted } = addReview(placeId, values);
    setReviews(loadReviews(placeId));
    setNotice(persisted);
  };

  return (
    <Box component="section" aria-labelledby="resenas" sx={{ mt: 2 }}>
      <Typography id="resenas" variant="h3" component="h3">
        Reseñas
      </Typography>
      <ReviewList reviews={[...reviews, ...(server.data?.results ?? [])]} />
      {server.status === 'error' && (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          No pudimos consultar las reseñas publicadas; se muestran solo las de este navegador.
        </Typography>
      )}
      {notice !== null && (
        <Alert severity={notice ? 'success' : 'warning'} variant="outlined" sx={{ mt: 2 }}>
          {notice
            ? 'Reseña guardada en este navegador.'
            : 'Tu navegador no permite guardar: la reseña se perderá al cerrar o recargar.'}
        </Alert>
      )}
      <ReviewForm onSubmit={save} />
    </Box>
  );
}
