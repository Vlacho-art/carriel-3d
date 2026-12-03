'use client';

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { useApi } from '@/shared/hooks/useApi';
import { formatCop, formatDate } from '@/shared/utils/format';

/** Hospedaje de la zona con tarifa de referencia (RF-12). */
export default function LodgingSelect({ municipalityId, value, onChange }) {
  const { status, data } = useApi('budget/lodging-options/', { municipality: municipalityId });
  const options = data?.results ?? [];
  const chosen = options.find((option) => option.id === value);

  return (
    <Box sx={{ pt: 1.5 }}>
      <TextField
        select
        fullWidth
        size="small"
        label="Hospedaje"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        slotProps={{ select: { native: true } }}
        helperText={status === 'error' ? 'No pudimos cargar los hospedajes de la zona.' : undefined}
      >
        <option value="">Sin alojamiento</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name} · {formatCop(option.price_cop)}
          </option>
        ))}
      </TextField>
      {status === 'success' && !options.length && (
        <Typography variant="body2">
          No hay hospedajes con tarifa publicada en esta zona.
        </Typography>
      )}
      {chosen && (
        <Box sx={{ mt: 1, p: 1.5, border: 1, borderColor: 'divider', borderRadius: 2 }}>
          <Typography sx={{ fontWeight: 700 }}>{chosen.name}</Typography>
          <Typography variant="body2">
            {chosen.municipality_name}
            {chosen.rating &&
              ` · ${chosen.rating.toLocaleString('es-CO', { maximumFractionDigits: 1 })} de 5 (${chosen.reviews.toLocaleString('es-CO')} reseñas)`}
          </Typography>
          <Typography>{formatCop(chosen.price_cop)} por noche</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {chosen.source}. Precio de la noche del {formatDate(chosen.check_in)}; puede cambiar.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
