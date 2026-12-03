import Box from '@mui/material/Box';

import { MARKER_TYPES } from '../engine/markerTypes';

const list = { display: 'flex', flexWrap: 'wrap', columnGap: 2, rowGap: 0.5, m: 0, p: 0 };
const item = { display: 'flex', alignItems: 'center', gap: 0.75 };

/** Qué significa cada marcador: color e ícono, nunca solo el color. */
export default function Legend() {
  return (
    <Box
      component="ul"
      aria-label="Marcadores"
      sx={{
        ...list,
        listStyle: 'none',
        px: 2,
        py: 1,
        fontSize: '0.875rem',
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      {Object.entries(MARKER_TYPES).map(([type, { label, color, path }]) => (
        <Box component="li" key={type} sx={item}>
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              display: 'grid',
              placeItems: 'center',
              width: 20,
              height: 20,
              borderRadius: '50%',
              bgcolor: color,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff">
              <path d={path} />
            </svg>
          </Box>
          {label}
        </Box>
      ))}
      <Box component="li" sx={item}>
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            border: 2,
            borderColor: 'text.primary',
          }}
        />
        Número: varios lugares juntos
      </Box>
    </Box>
  );
}
