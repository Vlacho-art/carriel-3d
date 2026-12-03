'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import PublicRating from '@/shared/components/PublicRating';
import { useApi } from '@/shared/hooks/useApi';

import ReviewList from './ReviewList';

/** Calificación pública y reseñas publicadas de un hospedaje. Solo lectura. */
export default function PlaceReviews({ place }) {
  const server = useApi(`places/${place.id}/reviews/`);
  const reviews = server.data?.results ?? [];

  return (
    <Box component="section" aria-labelledby="resenas" sx={{ mt: 2 }}>
      <Typography id="resenas" variant="h3" component="h3">
        Calificaciones
      </Typography>
      <PublicRating rating={place.public_rating} detailed />
      {reviews.length > 0 && <ReviewList reviews={reviews} />}
      {!place.public_rating && !reviews.length && (
        <Typography>Sin calificaciones públicas disponibles.</Typography>
      )}
    </Box>
  );
}
