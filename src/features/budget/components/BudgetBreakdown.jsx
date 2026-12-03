import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { basis, modelDate, NAMES, range } from '../budgetText';

const row = { py: 1, borderBottom: 1, borderColor: 'divider' };
const muted = { color: 'text.secondary' };

/** Rango y desglose, siempre rotulados «Estimado» (RN-06). */
export default function BudgetBreakdown({ estimate }) {
  const { breakdown, excluded } = estimate;
  const missing = excluded.map((name) => NAMES[name].toLowerCase()).join(', ');
  return (
    <Box component="section" aria-label="Presupuesto estimado" sx={{ pt: 2 }}>
      <Typography variant="h3" component="h3">
        Estimado: {range(estimate.total_min, estimate.total_max)}
      </Typography>
      <Typography>
        {estimate.days} {estimate.days === 1 ? 'día' : 'días'}, {estimate.people}{' '}
        {estimate.people === 1 ? 'persona' : 'personas'}
      </Typography>
      {missing && (
        <Typography sx={{ fontWeight: 700, color: 'warning.main' }}>
          El total no incluye {missing}.
        </Typography>
      )}
      <Box component="dl" sx={{ m: 0, mt: 1 }}>
        {Object.entries(NAMES).map(([name, label]) => {
          const part = breakdown[name];
          const known = part.status === 'estimated';
          return (
            <Box key={name} sx={row}>
              <Box component="dt" sx={{ fontWeight: 700 }}>
                {label}
              </Box>
              <Box component="dd" sx={{ m: 0 }}>
                <Typography>
                  {known ? `Estimado: ${range(part.min, part.max)}` : 'No incluido'}
                </Typography>
                <Typography variant="body2" sx={muted}>
                  {known ? basis(part) : part.reason}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
      <Typography variant="body2" sx={{ ...muted, mt: 1 }}>
        Tarifas de referencia consultadas el {modelDate(estimate.model_version)}. No son tarifas
        oficiales ni una cotización.
      </Typography>
    </Box>
  );
}
