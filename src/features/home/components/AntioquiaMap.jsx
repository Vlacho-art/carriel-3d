import Box from '@mui/material/Box';
import Image from 'next/image';

const SUBREGIONS = [
  ['Urabá', '#4a7fc1'],
  ['Bajo Cauca', '#e2a31b'],
  ['Norte', '#4f9a84'],
  ['Nordeste', '#b4342b'],
  ['Magdalena Medio', '#1f4e9c'],
  ['Occidente', '#d9793a'],
  ['Valle de Aburrá', '#14231f'],
  ['Oriente', '#0f6b5c'],
  ['Suroeste', '#8c2f3d'],
];

/** Silueta real de los 125 municipios (OpenStreetMap), coloreada por subregión. */
export default function AntioquiaMap() {
  return (
    <Box component="figure" sx={{ m: 0, width: '100%' }}>
      <Box
        sx={{
          border: '6px double',
          borderColor: 'primary.main',
          bgcolor: 'background.paper',
          p: { xs: 2, md: 3 },
          '@media (prefers-reduced-motion: no-preference)': {
            '& img': { animation: 'abrir 600ms cubic-bezier(0.23, 1, 0.32, 1)' },
          },
          '@keyframes abrir': { from: { opacity: 0.2, transform: 'scale(0.97)' } },
        }}
      >
        <Image
          src="/antioquia-municipios.svg"
          alt="Mapa de Antioquia con sus 125 municipios, coloreados en nueve subregiones"
          width={751}
          height={808}
          unoptimized
          priority
          style={{ display: 'block', width: '100%', height: 'auto', maxHeight: 560 }}
        />
      </Box>
      <Box component="figcaption" sx={{ mt: 1.5, fontSize: '0.875rem' }}>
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
            p: 0,
          }}
        >
          {SUBREGIONS.map(([name, color]) => (
            <Box
              component="li"
              key={name}
              sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}
            >
              <Box aria-hidden="true" sx={{ width: 12, height: 12, bgcolor: color }} />
              {name}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
