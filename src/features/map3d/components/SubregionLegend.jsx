import Box from '@mui/material/Box';

import { SUBREGIONS } from '@/shared/styles/colors';

export default function SubregionLegend() {
  return (
    <Box
      component="ul"
      aria-label="Subregiones"
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: 2,
        rowGap: 0.5,
        listStyle: 'none',
        m: 0,
        px: 2,
        py: 1,
        fontSize: '0.875rem',
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      {Object.values(SUBREGIONS).map(([name, color]) => (
        <Box component="li" key={name} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Box aria-hidden="true" sx={{ width: 12, height: 12, bgcolor: color }} />
          {name}
        </Box>
      ))}
    </Box>
  );
}
