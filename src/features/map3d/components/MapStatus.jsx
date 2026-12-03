import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';

import ErrorState from '@/shared/components/ErrorState';

function Overlay({ children }) {
  return (
    <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', p: 2 }}>
      <Box sx={{ width: 'min(420px, 100%)', bgcolor: 'background.paper' }}>{children}</Box>
    </Box>
  );
}

/** Carga y error del mapa. */
export default function MapStatus({ failed, status, steps }) {
  if (failed.length > 0) {
    return (
      <Overlay>
        <ErrorState
          message={failed[0].error.message}
          onRetry={() => failed.forEach((query) => query.retry())}
        />
      </Overlay>
    );
  }
  if (status !== 'waiting') return null;
  // Aviso pequeño en una esquina: no tapa ni bloquea la vista.
  return (
    <Box
      sx={{
        position: 'absolute',
        left: 8,
        top: 8,
        width: 160,
        pointerEvents: 'none',
        bgcolor: 'background.paper',
        p: 1,
      }}
    >
      <Typography id="cargando-mapa" variant="body2">
        Cargando mapa…
      </Typography>
      <LinearProgress
        aria-labelledby="cargando-mapa"
        variant="determinate"
        value={(steps / 3) * 100}
        sx={{ mt: 0.5 }}
      />
    </Box>
  );
}

/** Cuántos marcadores hay, o qué pasó al pedirlos, sin tapar el mapa. */
export function PlacesStatus({ places, loading, error, retry, hidden }) {
  let text = `${places.length.toLocaleString('es-CO')} lugares en el mapa`;
  if (loading) text = 'Cargando lugares…';
  else if (!places.length) text = 'Ningún lugar cumple los filtros';
  return (
    <Box
      sx={{
        position: 'absolute',
        left: 8,
        top: { xs: 8, md: 'auto' },
        bottom: { md: 8 },
        maxWidth: 320,
      }}
    >
      {error ? (
        <Alert
          severity="error"
          variant="outlined"
          sx={{ bgcolor: 'background.paper' }}
          action={<Button onClick={retry}>Reintentar</Button>}
        >
          No pudimos cargar los lugares.
        </Alert>
      ) : (
        <Typography
          role="status"
          variant="body2"
          sx={{ bgcolor: 'background.paper', border: 1, borderColor: 'divider', px: 1, py: 0.5 }}
        >
          {hidden ? 'Marcadores ocultos' : text}
        </Typography>
      )}
    </Box>
  );
}
