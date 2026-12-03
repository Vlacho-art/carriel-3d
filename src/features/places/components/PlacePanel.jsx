'use client';

import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useRef } from 'react';

import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';
import TownPhoto from '@/shared/components/TownPhoto';
import { initialFilters } from '@/shared/contexts/mapState';
import { useMapState } from '@/shared/contexts/MapStateContext';
import { useApi } from '@/shared/hooks/useApi';
import { SUBREGIONS } from '@/shared/styles/colors';

import MunicipalityTabs from './MunicipalityTabs';
import PlaceDetail from './PlaceDetail';

function Header({ municipality, onClose }) {
  const [subregion, color] = SUBREGIONS[municipality.subregion_id] ?? [];
  return (
    <Box
      sx={{
        m: 1,
        p: 1.5,
        border: '6px double',
        borderColor: color ?? 'primary.main',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1,
      }}
    >
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography id="municipio-elegido" variant="h2">
          {municipality.name}
        </Typography>
        {subregion && <Typography>Subregión {subregion}</Typography>}
      </Box>
      <IconButton
        aria-label="Cerrar municipio"
        onClick={onClose}
        sx={{
          width: 44,
          height: 44,
          '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.main' },
        }}
      >
        <CloseIcon />
      </IconButton>
    </Box>
  );
}

/** Panel lateral en computador y hoja inferior en celular. */
export default function PlacePanel({ extras = {}, detailExtra }) {
  const { state, dispatch } = useMapState();
  const id = state.municipalityId;
  const detail = useApi(id ? `municipalities/${id}/` : null);
  const openedFrom = useRef(null);
  if (!id) return null;

  const municipality = detail.data;
  const filtered = Object.entries(initialFilters).some(
    ([name, empty]) => String(state[name]) !== String(empty),
  );
  const close = () => {
    dispatch({ type: 'selectMunicipality', id: null });
    document.querySelector('[role="application"]')?.focus();
  };

  const open = (placeId, button) => {
    openedFrom.current = button;
    dispatch({ type: 'selectPlace', id: placeId });
  };
  const back = () => {
    dispatch({ type: 'selectPlace', id: null });
    // La lista vuelve a mostrarse en el siguiente cuadro.
    requestAnimationFrame(() => openedFrom.current?.focus());
  };

  return (
    <Box
      component="section"
      aria-label={municipality?.name ?? 'Municipio elegido'}
      onKeyDown={(event) => event.key === 'Escape' && close()}
      sx={{
        bgcolor: 'background.paper',
        overflowY: 'auto',
        overscrollBehavior: 'contain',
        minHeight: 0,
        width: { xs: '100%', md: 400 },
        height: { xs: '55dvh', md: 'auto' },
        borderTop: { xs: 3, md: 0 },
        borderLeft: { md: 1 },
        borderColor: { xs: 'primary.main', md: 'divider' },
      }}
    >
      {detail.status === 'loading' && <LoadingState message="Cargando el municipio…" />}
      {detail.status === 'error' && (
        <ErrorState message={detail.error.message} onRetry={detail.retry} />
      )}
      {municipality && (
        <>
          <Header municipality={municipality} onClose={close} />
          {/* La lista sigue montada para volver a la misma pestaña. */}
          {state.placeId && (
            <PlaceDetail
              renderExtra={detailExtra}
              placeId={state.placeId}
              municipalityName={municipality.name}
              onBack={back}
            />
          )}
          <Box hidden={Boolean(state.placeId)}>
            <Box sx={{ px: 1, pb: 1 }}>
              <TownPhoto id={id} name={municipality.name} height={{ xs: 120, md: 180 }} />
            </Box>
            <MunicipalityTabs
              key={municipality.id}
              municipality={municipality}
              filters={state}
              filtered={filtered}
              extras={extras}
              onOpen={open}
            />
          </Box>
        </>
      )}
    </Box>
  );
}
