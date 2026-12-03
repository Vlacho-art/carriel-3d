'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import DataFreshnessBadge from '@/shared/components/DataFreshnessBadge';
import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';

import { usePlaces } from '../hooks/usePlaces';
import PlaceCard from './PlaceCard';

/** Lista de una pestaña, con los filtros activos y su contador. */
export default function PlaceList({ filters, municipality, type, filtered, onOpen }) {
  const { data, error, loading, loadMore, retry } = usePlaces(filters, municipality.id, type);

  if (error) return <ErrorState message={error.message} onRetry={retry} />;
  if (!data) return <LoadingState message="Cargando lugares…" />;
  if (!data.count) {
    return (
      <EmptyState title="No hay lugares para mostrar" headingLevel="h3">
        {filtered
          ? 'Ningún lugar de este municipio cumple los filtros. Prueba con «Limpiar».'
          : 'OpenStreetMap todavía no registra lugares de este tipo aquí.'}
      </EmptyState>
    );
  }
  const shown = data.results.length;
  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 1.5, pt: 1 }}>
        <Typography role="status" variant="body2">
          {data.count === 1 ? '1 lugar' : `${data.count.toLocaleString('es-CO')} lugares`}
        </Typography>
        <DataFreshnessBadge dataStatus={data.data_status} asOf={data.as_of} />
      </Box>
      {data.results.map((place, index) => (
        <PlaceCard
          key={place.id}
          index={index}
          place={place}
          municipalityName={municipality.name}
          onOpen={onOpen}
        />
      ))}
      {shown < data.count && (
        <Button variant="outlined" disabled={loading} onClick={loadMore} sx={{ mt: 2 }}>
          {loading ? 'Cargando…' : `Ver más (${shown} de ${data.count})`}
        </Button>
      )}
    </Box>
  );
}
