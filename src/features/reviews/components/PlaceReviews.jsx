'use client';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import { addReview, loadReviews } from '../services/localReviews';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';

/**
 * Reseñas de un hospedaje. Se monta en el cliente al abrir la ficha. Las reseñas con
 * fuente del servidor se sumarán aquí cuando exista `places/{id}/reviews/` (T12).
 */
export default function PlaceReviews({ placeId }) {
  const [reviews, setReviews] = useState(() => loadReviews(placeId));
  const [notice, setNotice] = useState(null);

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
      <ReviewList reviews={reviews} />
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
