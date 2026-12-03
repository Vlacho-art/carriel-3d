'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';

import { galleryPhoto } from '@/shared/utils/gallery';

import { useCulture } from '../hooks/useCulture';
import Source from './Source';

const isRegional = (dish) => !dish.municipality_id && !dish.subregion_id;

/** Platos típicos con su foto (RF-10, RF-19). */
export default function DishList({ municipality }) {
  const { status, data, error, retry } = useCulture(municipality.id);
  if (status === 'error') return <ErrorState message={error.message} onRetry={retry} />;
  if (status !== 'success') return <LoadingState message="Cargando los platos…" />;
  const { dishes } = data;
  if (!dishes.length) return null;
  const regional = dishes.every(isRegional);

  return (
    <Box component="section" aria-labelledby="platos" sx={{ pt: 2 }}>
      <Typography id="platos" variant="h3" component="h3">
        Platos típicos
      </Typography>
      {regional && (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          De toda Antioquia; no hay platos registrados solo para {municipality.name}.
        </Typography>
      )}
      {dishes.map((dish) => (
        <Box component="article" key={dish.id} sx={{ py: 1.5 }}>
          {galleryPhoto(`dish-${dish.id}`) && (
            <Box
              component="img"
              src={galleryPhoto(`dish-${dish.id}`)}
              alt={dish.name}
              loading="lazy"
              sx={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 2 }}
            />
          )}
          <Typography variant="h3" component="h4" sx={{ mt: 0.5 }}>
            {dish.name}
          </Typography>
          <Typography
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {dish.description}
          </Typography>
          <Source url={dish.source} license={dish.license} />
        </Box>
      ))}
    </Box>
  );
}
