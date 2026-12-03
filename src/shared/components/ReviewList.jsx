import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';

import { formatAgo } from '@/shared/utils/format';

/** Promedio sin contar las reseñas DEMO; null si no queda ninguna. */
function average(reviews) {
  const real = reviews.filter((review) => !review.is_demo);
  return real.length ? real.reduce((sum, review) => sum + review.rating, 0) / real.length : null;
}

const stars = (value) => `${value} de 5 estrellas`;

function origin(review) {
  return review.is_demo ? 'DEMO' : review.source;
}

/** Reseñas con promedio; cada una dice de dónde viene (RN-07). */
export default function ReviewList({ reviews }) {
  const counted = reviews.filter((review) => !review.is_demo).length;
  const mean = average(reviews)?.toLocaleString('es-CO', { maximumFractionDigits: 1 });
  // Con fragmentos filtrados un promedio engañaría: manda la calificación publicada.
  const partial = reviews.some((review) => review.source.startsWith('Google'));
  return (
    <>
      {!partial && (
        <Typography role="status">
          {mean
            ? `Promedio: ${mean} de 5 (${counted === 1 ? '1 reseña' : `${counted} reseñas`})`
            : 'Solo hay reseñas DEMO, sin promedio.'}
        </Typography>
      )}
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {reviews.map((review) => (
          <Box
            component="li"
            key={review.id}
            sx={{ py: 1, borderBottom: 1, borderColor: 'divider' }}
          >
            <Typography sx={{ fontWeight: 700 }}>{review.author_alias}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Rating value={review.rating} readOnly size="small" getLabelText={stars} />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {formatAgo(review.date)}
              </Typography>
            </Box>
            <Typography sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
              {review.text}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Fuente: {origin(review)}
            </Typography>
          </Box>
        ))}
      </Box>
    </>
  );
}
