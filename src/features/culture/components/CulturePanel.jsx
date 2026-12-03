'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import DataFreshnessBadge from '@/shared/components/DataFreshnessBadge';
import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';

import { useCulture } from '../hooks/useCulture';
import Source from './Source';

/** Resumen cultural del municipio (RF-10). */
export default function CulturePanel({ municipality }) {
  const { status, data, error, retry } = useCulture(municipality.id);
  if (status === 'error') return <ErrorState message={error.message} onRetry={retry} />;
  if (status !== 'success') return <LoadingState message="Cargando la cultura…" />;
  const { note } = data;
  if (!note) {
    return (
      <Box sx={{ pt: 2 }}>
        <EmptyState title="Sin resumen cultural" headingLevel="h3">
          No hay un artículo disponible para este municipio.
        </EmptyState>
      </Box>
    );
  }
  return (
    <Box component="article" sx={{ pt: 2 }}>
      <Typography variant="h3" component="h3">
        {note.title}
      </Typography>
      <Typography sx={{ mt: 1, whiteSpace: 'pre-line', maxWidth: '65ch' }}>
        {note.extract}
      </Typography>
      <Source url={note.source_url} license={note.license} />
      <DataFreshnessBadge dataStatus={data.data_status} asOf={data.as_of} />
    </Box>
  );
}
