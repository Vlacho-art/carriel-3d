import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';

import { formatDate } from '@/shared/utils/format';

import { average } from '../services/localReviews';

const stars = (value) => `${value} de 5 estrellas`;

function origin(review) {
  if (review.is_demo) return 'DEMO';
  return review.source === 'local' ? 'local, solo en este navegador' : review.source;
}

/** Reseñas con promedio; cada una dice de dónde viene (RN-07). */
export default function ReviewList({ reviews }) {
  if (!reviews.length) {
    return <Typography>Todavía no hay reseñas de este hospedaje.</Typography>;
  }
  const counted = reviews.filter((review) => !review.is_demo).length;
  const mean = average(reviews)?.toLocaleString('es-CO', { maximumFractionDigits: 1 });
  return (
    <>
      <Typography role="status">
        {mean
          ? `Promedio: ${mean} de 5 (${counted === 1 ? '1 reseña' : `${counted} reseñas`})`
          : 'Solo hay reseñas DEMO, sin promedio.'}
      </Typography>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {reviews.map((review) => (
          <Box
            component="li"
            key={review.id}
            sx={{ py: 1, borderBottom: 1, borderColor: 'divider' }}
          >
            <Rating value={review.rating} readOnly size="small" getLabelText={stars} />
            <Typography sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
              {review.text}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {review.author_alias} · {formatDate(review.date)} · Fuente: {origin(review)}
            </Typography>
          </Box>
        ))}
      </Box>
    </>
  );
}
