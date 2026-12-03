import ScheduleIcon from '@mui/icons-material/Schedule';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { formatDate } from '@/shared/utils/format';

export const VERIFY_HELP =
  'Sin actualización en OpenStreetMap en los últimos 24 meses. No significa que esté cerrado.';

function Note({ children, title, color }) {
  return (
    <Box
      component="span"
      title={title}
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color }}
    >
      <ScheduleIcon aria-hidden="true" sx={{ fontSize: 16 }} />
      <Typography component="span" variant="body2">
        {children}
      </Typography>
    </Box>
  );
}

/**
 * Vigencia (RF-14): `freshness` de un lugar, o `dataStatus` y `asOf` de una respuesta.
 * Es una nota discreta, no una alarma: dos de cada tres lugares la llevan.
 */
export default function DataFreshnessBadge({ freshness, dataStatus, asOf }) {
  if (freshness === 'verify') {
    return (
      <Note title={VERIFY_HELP} color="warning.main">
        Verificar vigencia
      </Note>
    );
  }
  const date = formatDate(asOf);
  if (dataStatus === 'snapshot' && date) {
    return <Note color="text.secondary">Datos del {date}</Note>;
  }
  return null;
}
