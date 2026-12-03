'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';

import { useCulture } from '../hooks/useCulture';
import Source from './Source';

const isRegional = (dish) => !dish.municipality_id && !dish.subregion_id;

/** Platos típicos: se despliegan de a uno para no tapar la lista de restaurantes. */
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
      {dishes.map((dish, position) => (
        <Box
          component="details"
          key={dish.id}
          open={position === 0}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Box
            component="summary"
            sx={{ minHeight: 44, display: 'list-item', py: 1.25, cursor: 'pointer' }}
          >
            {dish.name}
          </Box>
          <Box sx={{ pb: 1.5 }}>
            <Typography>{dish.description}</Typography>
            <Source url={dish.source} license={dish.license} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
