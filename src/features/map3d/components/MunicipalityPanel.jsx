import CloseIcon from '@mui/icons-material/Close';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { SUBREGIONS } from '@/shared/styles/colors';

/** Encabezado del municipio elegido. La ficha con sus pestañas llega desde places (T23). */
export default function MunicipalityPanel({ municipality, place, onClose }) {
  const [subregion, color] = SUBREGIONS[municipality.subregion_id] ?? [];
  return (
    <Box
      component="section"
      aria-labelledby="municipio-elegido"
      sx={{
        position: 'absolute',
        top: 8,
        left: 8,
        zIndex: 1,
        width: 'min(340px, calc(100% - 16px))',
        bgcolor: 'background.paper',
        p: 0.75,
        '@media (prefers-reduced-motion: no-preference)': {
          animation: 'abrir-ficha 200ms cubic-bezier(0.23, 1, 0.32, 1)',
        },
        '@keyframes abrir-ficha': { from: { opacity: 0, transform: 'translateY(-6px)' } },
      }}
    >
      <Box sx={{ border: '6px double', borderColor: color ?? 'primary.main', p: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography id="municipio-elegido" variant="h2">
              {municipality.name}
            </Typography>
            <Typography>Subregión {subregion}</Typography>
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
        {place && <Typography sx={{ mt: 1 }}>Lugar buscado: {place.name}</Typography>}
        <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
          La ficha con hospedaje, sitios, comida, cultura y clima todavía no está disponible.
        </Typography>
      </Box>
    </Box>
  );
}
