'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { useMapState } from '@/shared/contexts/MapStateContext';
import { SUBREGIONS } from '@/shared/styles/colors';

/** Sin WebGL: los 125 municipios en lista por subregión (RNF-05). */
export default function ListFallback({ features }) {
  const { state, dispatch } = useMapState();
  const towns = features
    .map((feature) => feature.properties)
    .filter((properties) => properties.kind === 'municipality')
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));

  return (
    <Box
      sx={{ position: 'absolute', inset: 0, overflowY: 'auto', bgcolor: 'background.paper', p: 2 }}
    >
      <Typography variant="h2">Elige un municipio de la lista</Typography>
      <Typography>
        Tu navegador no tiene WebGL activo, así que no podemos dibujar el mapa 3D.
      </Typography>
      {Object.entries(SUBREGIONS).map(([id, [name]]) => (
        <Box component="section" key={id} aria-label={name} sx={{ mt: 2 }}>
          <Typography variant="h3" component="h3">
            {name}
          </Typography>
          <Box
            component="ul"
            sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, m: 0, p: 0, listStyle: 'none' }}
          >
            {towns
              .filter((town) => town.subregion_id === id)
              .map((town) => (
                <li key={town.id}>
                  <Button
                    variant={state.municipalityId === town.id ? 'contained' : 'outlined'}
                    aria-pressed={state.municipalityId === town.id}
                    onClick={() => dispatch({ type: 'selectMunicipality', id: town.id })}
                  >
                    {town.name}
                  </Button>
                </li>
              ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
