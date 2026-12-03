import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';

import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';

function Overlay({ children }) {
  return (
    <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', p: 2 }}>
      <Box sx={{ width: 'min(420px, 100%)', bgcolor: 'background.paper' }}>{children}</Box>
    </Box>
  );
}

/** Carga, error y falta de WebGL del mapa. */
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
  if (status === 'unsupported') {
    return (
      <Overlay>
        <EmptyState title="No pudimos mostrar el mapa 3D">
          Tu navegador no tiene WebGL activo. Prueba con una versión reciente de Chrome, Edge,
          Firefox o Safari.
        </EmptyState>
      </Overlay>
    );
  }
  if (status !== 'waiting') return null;
  return (
    <Overlay>
      <Box sx={{ p: 3 }}>
        <Typography id="cargando-mapa">Cargando el relieve de Antioquia…</Typography>
        <LinearProgress
          aria-labelledby="cargando-mapa"
          variant="determinate"
          value={(steps / 3) * 100}
          sx={{ mt: 2 }}
        />
        <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
          La primera visita puede tardar hasta un minuto mientras despierta el servidor.
        </Typography>
      </Box>
    </Overlay>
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
