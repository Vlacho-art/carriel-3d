'use client';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect, useRef } from 'react';

import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';
import { useApi } from '@/shared/hooks/useApi';
import { formatDate } from '@/shared/utils/format';

import PlaceCard from './PlaceCard';
import SimilarPlaces from './SimilarPlaces';

/** Ficha de un lugar elegido en una tarjeta o en el buscador. */
export default function PlaceDetail({ placeId, municipalityName, onBack, renderExtra }) {
  const place = useApi(`places/${placeId}/`);
  const backRef = useRef(null);

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true });
  }, [placeId]);

  const checked = formatDate(place.data?.last_check);
  return (
    <Box sx={{ px: 2, pb: 2 }}>
      <Button ref={backRef} startIcon={<ArrowBackIcon />} onClick={onBack}>
        Volver a la lista
      </Button>
      {place.status === 'loading' && <LoadingState message="Cargando el lugar…" />}
      {place.status === 'error' && (
        <ErrorState message={place.error.message} onRetry={place.retry} />
      )}
      {place.data && (
        <>
          <PlaceCard
            place={place.data}
            municipalityName={municipalityName}
            // La misma ficha muestra siempre la misma imagen ilustrativa.
            index={[...placeId].reduce((sum, char) => sum + char.charCodeAt(0), 0)}
          />
          {checked && (
            <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
              Última actualización en OpenStreetMap: {checked}
            </Typography>
          )}
          {renderExtra?.(place.data)}
          <SimilarPlaces key={placeId} placeId={placeId} />
        </>
      )}
    </Box>
  );
}
