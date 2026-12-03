import StarIcon from '@mui/icons-material/Star';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { formatCop, formatDate } from '@/shared/utils/format';

/** Calificación y precio públicos de referencia, de solo lectura (RF-11). */
export default function PublicRating({ rating, detailed }) {
  if (!rating?.rating) return null;
  const price = formatCop(rating.price_cop);
  return (
    <Box sx={{ my: 0.5 }}>
      <Typography sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <StarIcon aria-hidden="true" fontSize="small" sx={{ color: 'warning.main' }} />
        <strong>{rating.rating.toLocaleString('es-CO', { maximumFractionDigits: 1 })}</strong>
        {` de 5 · ${rating.reviews.toLocaleString('es-CO')} reseñas`}
      </Typography>
      {price && (
        <Typography>
          {price}{' '}
          <Box component="span" sx={{ color: 'text.secondary' }}>
            por noche, ref.
          </Box>
        </Typography>
      )}
      {detailed && (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Google (vía SerpApi), consultado el {formatDate(rating.as_of)}
          {price && `; precio de la noche del ${formatDate(rating.check_in)}`}.
        </Typography>
      )}
    </Box>
  );
}
