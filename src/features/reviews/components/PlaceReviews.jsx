'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import PublicRating from '@/shared/components/PublicRating';
import { useApi } from '@/shared/hooks/useApi';

import ReviewList from '@/shared/components/ReviewList';

/** Calificación y opiniones públicas de un hotel o sitio. Solo lectura. */
export default function PlaceReviews({ place }) {
  const server = useApi(`places/${place.id}/reviews/`);
  const reviews = server.data?.results ?? [];

  return (
    <Box component="section" aria-labelledby="resenas" sx={{ mt: 2 }}>
      <Typography id="resenas" variant="h3" component="h3">
        Calificaciones y reseñas
      </Typography>
      <PublicRating rating={place.public_rating} detailed />
      {!place.public_rating && <Typography>Sin calificación pública disponible.</Typography>}
      {reviews.some((review) => review.source.startsWith('Google')) && (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Opiniones de 4 y 5 estrellas; la calificación incluye todas.
        </Typography>
      )}
      {reviews.length > 0 && <ReviewList reviews={reviews} />}
      {server.status === 'success' && !reviews.length && (
        <Typography>No hay reseñas públicas disponibles.</Typography>
      )}
    </Box>
  );
}
