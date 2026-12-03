'use client';

import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import { useRef } from 'react';

import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import { useApi } from '@/shared/hooks/useApi';

import { useThreeScene } from '../hooks/useThreeScene';
import CameraControls from './CameraControls';

export const MAP_HELP =
  'Mapa 3D de Antioquia con sus nueve subregiones. Arrastra para girar; con Mayúsculas o el ' +
  'botón derecho, desplaza. Teclado: flechas para desplazar, más y menos para acercar, ' +
  'Q y E para girar, W y S para inclinar, R para reiniciar.';

const DAY = 24 * 60 * 60 * 1000;

function Overlay({ children }) {
  return (
    <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', p: 2 }}>
      <Box sx={{ width: 'min(420px, 100%)', bgcolor: 'background.paper' }}>{children}</Box>
    </Box>
  );
}

/** Mapa 3D con relieve real y las nueve subregiones (RF-02). */
export default function MapCanvas() {
  const containerRef = useRef(null);
  const terrain = useApi('terrain/', undefined, { ttl: DAY });
  const boundaries = useApi('boundaries/', undefined, { ttl: DAY });
  const { status, command } = useThreeScene(containerRef, terrain.data, boundaries.data);
  const failed = [terrain, boundaries].filter((query) => query.status === 'error');
  const steps = [terrain.data, boundaries.data, status === 'ready'].filter(Boolean).length;

  return (
    <Box sx={{ position: 'relative', flex: 1, minHeight: { xs: 360, md: 520 } }}>
      <Box
        ref={containerRef}
        role="application"
        aria-label={MAP_HELP}
        tabIndex={0}
        sx={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          touchAction: 'none',
          cursor: 'grab',
          '&:active': { cursor: 'grabbing' },
          '&:focus-visible': { outlineOffset: -4 },
        }}
      />
      {status === 'ready' && <CameraControls onCommand={command} />}
      {failed.length > 0 && (
        <Overlay>
          <ErrorState
            message={failed[0].error.message}
            onRetry={() => failed.forEach((query) => query.retry())}
          />
        </Overlay>
      )}
      {status === 'unsupported' && (
        <Overlay>
          <EmptyState title="No pudimos mostrar el mapa 3D">
            Tu navegador no tiene WebGL activo. Prueba con una versión reciente de Chrome, Edge,
            Firefox o Safari.
          </EmptyState>
        </Overlay>
      )}
      {failed.length === 0 && status === 'waiting' && (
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
      )}
    </Box>
  );
}
