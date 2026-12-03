'use client';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import EmptyState from '@/shared/components/EmptyState';

import FeaturedPlaces from './FeaturedPlaces';
import PlaceList from './PlaceList';

export const TABS = [
  { id: 'lodging', label: 'Hospedaje', type: 'lodging' },
  { id: 'attraction', label: 'Sitios', type: 'attraction' },
  { id: 'activity', label: 'Actividades', type: 'activity' },
  { id: 'food', label: 'Gastronomía', type: 'restaurant' },
  { id: 'culture', label: 'Cultura' },
  { id: 'weather', label: 'Clima' },
  { id: 'budget', label: 'Presupuesto' },
];

/**
 * Las siete pestañas (RF-09). Lo que no son lugares llega desde app/mapa en `extras`
 * (PLAN D-13): cada entrada es una función que recibe el municipio.
 */
export default function MunicipalityTabs({ municipality, filters, filtered, extras, onOpen }) {
  const preferred = TABS.find((tab) => tab.type && tab.type === filters.type);
  const [chosen, setChosen] = useState(null);
  const active = TABS.find((tab) => tab.id === chosen) ?? preferred ?? TABS[0];
  const extra = extras[active.id]?.(municipality);
  const excluded = active.type && filters.type && filters.type !== active.type;

  return (
    <>
      <Tabs
        value={active.id}
        onChange={(event, value) => setChosen(value)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label={`Información de ${municipality.name}`}
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1,
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        {TABS.map((tab) => (
          <Tab
            key={tab.id}
            value={tab.id}
            label={tab.label}
            id={`pestana-${tab.id}`}
            aria-controls="contenido-pestana"
            sx={{ minWidth: 0, minHeight: 48, px: 1.5 }}
          />
        ))}
      </Tabs>
      <Box
        id="contenido-pestana"
        role="tabpanel"
        aria-labelledby={`pestana-${active.id}`}
        sx={{ px: 2, pb: 2 }}
      >
        {extra}
        {extra && active.type && (
          <Typography variant="h3" component="h3" sx={{ pt: 2 }}>
            Restaurantes y cafés
          </Typography>
        )}
        {excluded && (
          <EmptyState title="El filtro de tipo oculta esta pestaña" headingLevel="h3">
            Cambia el tipo en «Filtros» o pulsa «Limpiar».
          </EmptyState>
        )}
        {!filtered && ['lodging', 'attraction'].includes(active.type) && (
          <FeaturedPlaces
            key={`${municipality.subregion_id}-${active.type}`}
            subregionId={municipality.subregion_id}
            type={active.type}
            onOpen={onOpen}
          />
        )}
        {active.type && !excluded && (
          <PlaceList
            key={active.type}
            filters={filters}
            municipality={municipality}
            type={active.type}
            filtered={filtered}
            onOpen={onOpen}
          />
        )}
        {!active.type && !extra && (
          <Box sx={{ pt: 2 }}>
            <EmptyState title={`${active.label}: todavía no disponible`} headingLevel="h3">
              Esta sección aún está en construcción.
            </EmptyState>
          </Box>
        )}
      </Box>
    </>
  );
}
