import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import LinkButton from '@/shared/components/LinkButton';

import PhotoCredit from './PhotoCredit';

/** Nombre, descripción con su fuente, crédito de la foto y acceso al mapa. */
export default function PlaceText({ place }) {
  return (
    <Box sx={{ pt: 1.5 }}>
      <Typography variant="h3" component="h3">
        {place.name}
      </Typography>
      <Typography sx={{ mt: 0.5 }}>{place.description}</Typography>
      <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
        Texto:{' '}
        <Link href={place.article_url} target="_blank" rel="noopener noreferrer">
          Wikipedia
        </Link>
        , CC BY-SA 4.0.
      </Typography>
      <PhotoCredit place={place} />
      <LinkButton
        href={`/mapa?m=${place.municipality_id}`}
        variant="outlined"
        aria-label={`Ver en el mapa: ${place.name}`}
        sx={{ mt: 1.5 }}
      >
        Ver en el mapa
      </LinkButton>
    </Box>
  );
}
