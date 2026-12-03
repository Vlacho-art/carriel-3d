'use client';

import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import { useRef, useState } from 'react';

import EmptyState from '@/shared/components/EmptyState';
import ErrorState from '@/shared/components/ErrorState';
import { useMapState } from '@/shared/contexts/MapStateContext';
import { useApi } from '@/shared/hooks/useApi';

import { useThreeScene } from '../hooks/useThreeScene';
import CameraControls from './CameraControls';
import MunicipalityPanel from './MunicipalityPanel';

export const MAP_HELP =
  'Mapa 3D de Antioquia con sus nueve subregiones. Arrastra para girar; con Mayúsculas o el ' +
  'botón derecho, desplaza. Teclado: flechas para desplazar, más y menos para acercar, ' +
  'Q y E para girar, W y S para inclinar, R para reiniciar. Toca un municipio para elegirlo.';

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
  const tooltipRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const { state, dispatch } = useMapState();
  const select = (id) => dispatch({ type: 'selectMunicipality', id });

  /** El nombre sigue al cursor sin volver a renderizar React. */
  const showName = (found, x, y) => {
    const tip = tooltipRef.current;
    if (!tip) return;
    tip.hidden = !found;
    if (!found) return;
    const box = containerRef.current.getBoundingClientRect();
    tip.textContent = found.name;
    tip.style.transform = `translate(${x - box.left + 14}px, ${y - box.top + 14}px)`;
  };

  const { status, command } = useThreeScene(containerRef, terrain.data, boundaries.data, {
    selectedId: state.municipalityId,
    onSelect: (found) => {
      setSelected(found);
      select(found.id);
    },
    onHover: showName,
  });
  const close = () => {
    select(null);
    containerRef.current?.focus();
  };
  const panel = selected?.id === state.municipalityId ? selected : null;
  const failed = [terrain, boundaries].filter((query) => query.status === 'error');
  const steps = [terrain.data, boundaries.data, status === 'ready'].filter(Boolean).length;

  return (
    <Box
      sx={{ position: 'relative', flex: 1, minHeight: { xs: 360, md: 520 } }}
      onKeyDown={(event) => event.key === 'Escape' && panel && close()}
    >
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
      <Box
        ref={tooltipRef}
        hidden
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          bgcolor: 'text.primary',
          color: 'background.paper',
          borderRadius: 1,
          px: 1,
          py: 0.25,
          fontSize: '0.875rem',
          whiteSpace: 'nowrap',
          '&[hidden]': { display: 'none' },
        }}
      />
      <div aria-live="polite">
        {panel && <MunicipalityPanel municipality={panel} onClose={close} />}
      </div>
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
