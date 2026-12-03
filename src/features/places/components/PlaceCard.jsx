import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import DataFreshnessBadge from '@/shared/components/DataFreshnessBadge';
import TownPhoto from '@/shared/components/TownPhoto';
import { apiUrl } from '@/shared/services/apiClient';

import { osmUrl, priceText, TYPE_LABELS } from '../placeText';
import PlacePhoto from './PlacePhoto';

const muted = { color: 'text.secondary' };

/** Datos esenciales de un lugar (RF-08). La usan la lista y la ficha. */
export default function PlaceCard({
  place,
  municipalityName,
  onOpen,
  headingLevel = 'h3',
  townFallback,
}) {
  const url = osmUrl(place.id);
  return (
    <Box component="article" sx={{ py: 1.5, borderBottom: 1, borderColor: 'divider' }}>
      {/* Sin foto, el respaldo es bajo para no alargar la lista. */}
      {townFallback && !place.photo ? (
        <Box sx={{ mb: 1 }}>
          <TownPhoto
            id={place.municipality_id}
            name={municipalityName}
            note={`Foto de ${municipalityName}, no del lugar.`}
          />
        </Box>
      ) : (
        <Box sx={{ mb: 1 }}>
          <PlacePhoto
            src={apiUrl(place.photo?.url)}
            alt={`Foto de ${place.name}`}
            height={place.photo ? 160 : 56}
          />
          {place.photo && (
            <Typography variant="body2" sx={muted}>
              Foto: {place.photo.author}, {place.photo.license},{' '}
              <Link href={place.photo.photo_url} target="_blank" rel="noopener noreferrer">
                Wikimedia Commons
              </Link>
            </Typography>
          )}
        </Box>
      )}
      <Typography variant="h3" component={headingLevel} sx={{ overflowWrap: 'anywhere' }}>
        {place.name}
      </Typography>
      <Typography variant="body2" sx={muted}>
        {place.category || TYPE_LABELS[place.place_type]} · {municipalityName}
      </Typography>
      {place.description && <Typography sx={{ mt: 0.5 }}>{place.description}</Typography>}
      <Typography sx={{ mt: 0.5 }}>{priceText(place)}</Typography>
      <Typography variant="body2" sx={muted}>
        Información disponible: {place.score} de 100
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1.5 }}>
        <Typography variant="body2" sx={muted}>
          Fuente:{' '}
          {url ? (
            <Link href={url} target="_blank" rel="noopener noreferrer">
              {place.source}
            </Link>
          ) : (
            place.source
          )}
        </Typography>
        <DataFreshnessBadge freshness={place.freshness} />
      </Box>
      {onOpen && (
        <Button
          variant="outlined"
          size="small"
          onClick={(event) => onOpen(place.id, event.currentTarget)}
          aria-label={`Ver en el mapa: ${place.name}`}
          sx={{ mt: 1 }}
        >
          Ver en el mapa
        </Button>
      )}
    </Box>
  );
}
