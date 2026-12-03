'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import ReviewList from '@/shared/components/ReviewList';
import PublicRating from '@/shared/components/PublicRating';
import { useMapState } from '@/shared/contexts/MapStateContext';
import { useApi } from '@/shared/hooks/useApi';
import { apiUrl } from '@/shared/services/apiClient';
import { formatDate } from '@/shared/utils/format';
import { galleryPhoto } from '@/shared/utils/gallery';

import PlacePhoto from './PlacePhoto';

const muted = { color: 'text.secondary' };

function FeaturedCard({ place, index, onOpen }) {
  const { state } = useMapState();
  // Sin ficha propia solo queda ir a su municipio; si ya estamos en él, no hay botón.
  const canOpen = place.place_id || place.municipality_id !== state.municipalityId;
  const comments = place.comments ?? [];
  const [open, setOpen] = useState(false);
  return (
    <Box component="li" sx={{ flex: '0 0 80%', scrollSnapAlign: 'start', minWidth: 0 }}>
      <PlacePhoto
        src={apiUrl(place.image)}
        fallback={galleryPhoto(place.place_type, index)}
        alt={`Foto de ${place.name}`}
        height={140}
      />
      <Typography variant="h3" component="h4" sx={{ mt: 1, overflowWrap: 'anywhere' }}>
        {place.name}
      </Typography>
      <Typography variant="body2" sx={muted}>
        {place.municipality_name}
      </Typography>
      <PublicRating rating={place} />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mt: 1 }}>
        {canOpen && (
          <Button
            variant="outlined"
            size="small"
            onClick={(event) => onOpen(place, event.currentTarget)}
            aria-label={`${place.place_id ? 'Ver ficha de' : 'Ir al municipio de'} ${place.name}`}
          >
            {place.place_id ? 'Ver ficha' : 'Ir al municipio'}
          </Button>
        )}
        {comments.length > 0 && (
          <Button size="small" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Ocultar opiniones' : `Ver opiniones (${comments.length})`}
          </Button>
        )}
      </Box>
      {open && <ReviewList reviews={comments} />}
    </Box>
  );
}

/** Los lugares más reseñados de la subregión (RF-17). Si no hay datos, no ocupa espacio. */
export default function FeaturedPlaces({ subregionId, type, onOpen }) {
  const { dispatch } = useMapState();
  const { data } = useApi('featured/', { subregion: subregionId });
  const places = (data?.results ?? []).filter((place) => place.place_type === type);
  if (!places.length) return null;

  const open = (place, button) => {
    dispatch({ type: 'selectMunicipality', id: place.municipality_id });
    if (place.place_id) onOpen(place.place_id, button);
  };

  return (
    <Box component="section" aria-labelledby="destacados" sx={{ pt: 2 }}>
      <Typography id="destacados" variant="h3" component="h3">
        Destacados de la subregión
      </Typography>
      <Box
        component="ul"
        tabIndex={0}
        aria-label="Lista de destacados"
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 2,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          listStyle: 'none',
          m: 0,
          p: 0,
          py: 1,
        }}
      >
        {places.map((place, index) => (
          <FeaturedCard key={place.name} place={place} index={index} onOpen={open} />
        ))}
      </Box>
      <Typography variant="body2" sx={muted}>
        Calificaciones, precios, fotos y opiniones (solo de 4 y 5 estrellas): Google (vía SerpApi y
        SearchApi), {formatDate(data.as_of)}.
        {type === 'lodging' && ` Precios de la noche del ${formatDate(data.check_in)}.`}
      </Typography>
    </Box>
  );
}
