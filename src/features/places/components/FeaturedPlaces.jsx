'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import TownPhoto from '@/shared/components/TownPhoto';
import { useMapState } from '@/shared/contexts/MapStateContext';
import { useApi } from '@/shared/hooks/useApi';
import { apiUrl } from '@/shared/services/apiClient';
import { formatCop, formatDate } from '@/shared/utils/format';

import PlacePhoto from './PlacePhoto';

const muted = { color: 'text.secondary' };

function FeaturedCard({ place, checkIn, onOpen }) {
  const { state } = useMapState();
  // Sin ficha propia solo queda ir a su municipio; si ya estamos en él, no hay botón.
  const canOpen = place.place_id || place.municipality_id !== state.municipalityId;
  const price = formatCop(place.price_cop);
  return (
    <Box component="li" sx={{ flex: '0 0 80%', scrollSnapAlign: 'start', minWidth: 0 }}>
      {place.image ? (
        <>
          <PlacePhoto src={apiUrl(place.image)} alt={`Foto de ${place.name}`} height={140} />
          {place.photo && (
            <Typography variant="body2" sx={muted}>
              Foto: {place.photo.author}, {place.photo.license}, Wikimedia Commons
            </Typography>
          )}
        </>
      ) : place.municipality_id === state.municipalityId ? (
        // La foto de este municipio ya está arriba: no se repite en cada tarjeta.
        <PlacePhoto alt="" height={56} />
      ) : (
        <TownPhoto
          id={place.municipality_id}
          name={place.municipality_name}
          height={140}
          note={`Foto de ${place.municipality_name}, no del lugar.`}
        />
      )}
      <Typography variant="h3" component="h4" sx={{ mt: 1, overflowWrap: 'anywhere' }}>
        {place.name}
      </Typography>
      <Typography variant="body2" sx={muted}>
        {place.municipality_name}
        {place.rating &&
          ` · ${place.rating.toLocaleString('es-CO', { maximumFractionDigits: 1 })} de 5`}
        {` · ${place.reviews.toLocaleString('es-CO')} reseñas en Google`}
      </Typography>
      {price && (
        <Typography variant="body2">
          Referencia: {price} la noche del {formatDate(checkIn)}
        </Typography>
      )}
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
      </Box>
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
          gap: 2,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          listStyle: 'none',
          m: 0,
          p: 0,
          py: 1,
        }}
      >
        {places.map((place) => (
          <FeaturedCard key={place.name} place={place} checkIn={data.check_in} onOpen={open} />
        ))}
      </Box>
      <Typography variant="body2" sx={muted}>
        Calificaciones y precios de Google (vía SerpApi), consultados el {formatDate(data.as_of)}.
        Los precios cambian.
      </Typography>
    </Box>
  );
}
