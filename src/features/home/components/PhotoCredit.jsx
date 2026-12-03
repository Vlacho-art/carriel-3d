import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

const external = { target: '_blank', rel: 'noopener noreferrer' };

/** Autor, licencia y origen de cada foto (condición de las licencias libres). */
export default function PhotoCredit({ place }) {
  return (
    <Typography variant="body2" sx={{ color: 'text.secondary', overflowWrap: 'anywhere' }}>
      Foto: {place.author},{' '}
      {place.license_url ? (
        <Link href={place.license_url} {...external}>
          {place.license}
        </Link>
      ) : (
        place.license
      )}
      , en{' '}
      <Link href={place.photo_url} {...external} aria-label={`Foto original de ${place.name}`}>
        Wikimedia Commons
      </Link>{' '}
      (reducida).
    </Typography>
  );
}
