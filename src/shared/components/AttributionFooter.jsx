import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import PhotoCredits from './PhotoCredits';

const SOURCES = [
  ['© colaboradores de OpenStreetMap (ODbL)', 'https://www.openstreetmap.org/copyright'],
  ['Wikipedia (CC BY-SA)', 'https://es.wikipedia.org/wiki/Wikipedia:Derechos_de_autor'],
  ['Open-Meteo (CC BY 4.0)', 'https://open-meteo.com/'],
  ['Terrain Tiles (AWS Open Data)', 'https://registry.opendata.aws/terrain-tiles/'],
];

/** Atribuciones de las cuatro APIs, visibles en las dos pantallas (RN-08). */
export default function AttributionFooter() {
  return (
    <Box
      component="footer"
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        justifyContent: 'center',
        columnGap: 1,
        mt: 'auto',
        borderTop: 1,
        borderColor: 'divider',
        px: 2,
        py: 1,
        fontSize: '0.8125rem',
      }}
    >
      <Box component="span" id="fuentes">
        Datos:
      </Box>
      <Box
        component="ul"
        aria-labelledby="fuentes"
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: 2,
          m: 0,
          p: 0,
          listStyle: 'none',
        }}
      >
        {SOURCES.map(([label, href]) => (
          <li key={href}>
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: 'inline-block', py: 0.5 }}
            >
              {label}
            </Link>
          </li>
        ))}
      </Box>
      <Box sx={{ flexBasis: '100%' }}>
        <PhotoCredits />
      </Box>
    </Box>
  );
}
