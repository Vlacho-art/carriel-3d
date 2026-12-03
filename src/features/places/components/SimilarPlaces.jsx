'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';
import { useMapState } from '@/shared/contexts/MapStateContext';
import { useApi } from '@/shared/hooks/useApi';

const MINIMUM = 3; // RN-10

/** Nombre y municipio de una recomendación, que solo trae el identificador. */
function Suggestion({ item }) {
  const { dispatch } = useMapState();
  const place = useApi(`places/${item.place_id}/`);
  if (!place.data) return null;
  const open = () => {
    dispatch({ type: 'selectMunicipality', id: place.data.municipality_id });
    dispatch({ type: 'selectPlace', id: item.place_id });
  };
  return (
    <Box component="li" sx={{ py: 1, borderBottom: 1, borderColor: 'divider' }}>
      <Button onClick={open} sx={{ px: 0, textAlign: 'left' }}>
        {place.data.name}
      </Button>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {item.reason}
      </Typography>
    </Box>
  );
}

/** Lugares parecidos, cada uno con su motivo (RF-13). */
export default function SimilarPlaces({ placeId }) {
  const { status, data, error, retry } = useApi(`places/${placeId}/similar/`);
  // «not_found»: ese lugar no está en el modelo; no es un fallo que reintentar.
  if (status === 'error' && error.code !== 'not_found') {
    return <ErrorState message={error.message} onRetry={retry} />;
  }
  if (status === 'loading') return <LoadingState message="Buscando lugares parecidos…" />;
  const results = data?.results ?? [];
  return (
    <Box component="section" aria-labelledby="parecidos" sx={{ mt: 2 }}>
      <Typography id="parecidos" variant="h3" component="h3">
        Lugares parecidos
      </Typography>
      {results.length < MINIMUM ? (
        <Typography>No hay suficientes lugares parecidos para recomendar.</Typography>
      ) : (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {results.slice(0, 5).map((item) => (
            <Suggestion key={item.place_id} item={item} />
          ))}
        </Box>
      )}
    </Box>
  );
}
