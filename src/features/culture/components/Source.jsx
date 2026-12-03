import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

/** Fuente y licencia junto a cada texto ajeno (RN-07). */
export default function Source({ url, license, name = 'Wikipedia' }) {
  return (
    <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
      Fuente:{' '}
      <Link href={url} target="_blank" rel="noopener noreferrer">
        {name}
      </Link>
      {license && ` · ${license}`}
    </Typography>
  );
}
