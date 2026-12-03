'use client';

import Box from '@mui/material/Box';
import { useRef } from 'react';

import { useMapState } from '@/shared/contexts/MapStateContext';
import { useApi } from '@/shared/hooks/useApi';

import { useMapPlaces } from '../hooks/useMapPlaces';
import { useStoredLayers } from '../hooks/useStoredLayers';
import { useThreeScene } from '../hooks/useThreeScene';
import CameraControls from './CameraControls';
import LayersPanel from './LayersPanel';
import MapStatus, { PlacesStatus } from './MapStatus';
import MunicipalityPanel from './MunicipalityPanel';

export const MAP_HELP =
  'Mapa 3D de Antioquia con sus nueve subregiones. Arrastra para girar; con Mayúsculas o el ' +
  'botón derecho, desplaza. Teclado: flechas para desplazar, más y menos para acercar, ' +
  'Q y E para girar, W y S para inclinar, R para reiniciar. Toca un municipio para elegirlo.';

const DAY = 24 * 60 * 60 * 1000;

/** Mapa 3D con relieve real y las nueve subregiones (RF-02). */
export default function MapCanvas() {
  const containerRef = useRef(null);
  const terrain = useApi('terrain/', undefined, { ttl: DAY });
  const boundaries = useApi('boundaries/', undefined, { ttl: DAY });
  const tooltipRef = useRef(null);
  const { state, dispatch } = useMapState();
  const select = (id) => dispatch({ type: 'selectMunicipality', id });
  const places = useMapPlaces(state);
  useStoredLayers(state.layers, dispatch);
  const place = useApi(state.placeId ? `places/${state.placeId}/` : null);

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
    focusKey: state.focusKey,
    focused: place.data,
    layers: state.layers,
    places: places.places,
    onSelect: (found) => select(found.id),
    onHover: showName,
  });
  const close = () => {
    select(null);
    containerRef.current?.focus();
  };
  // Sale de los límites: el municipio puede venir de un clic, del buscador o de la URL.
  const panel = boundaries.data?.features.find(
    ({ properties }) =>
      properties.kind === 'municipality' && properties.id === state.municipalityId,
  )?.properties;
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
        {panel && <MunicipalityPanel municipality={panel} place={place.data} onClose={close} />}
      </div>
      {status === 'ready' && (
        <>
          <CameraControls onCommand={command}>
            <LayersPanel
              layers={state.layers}
              onToggle={(name) => dispatch({ type: 'toggleLayer', name })}
            />
          </CameraControls>
          <PlacesStatus {...places} hidden={!state.layers.markers} />
        </>
      )}
      <MapStatus failed={failed} status={status} steps={steps} />
    </Box>
  );
}
