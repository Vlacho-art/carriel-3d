'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import ErrorState from '@/shared/components/ErrorState';
import LoadingState from '@/shared/components/LoadingState';
import { useApi } from '@/shared/hooks/useApi';

import { dayName, degrees, rain, timeOf } from '../weatherText';
import Source from './Source';

const cell = { py: 0.75, px: 0.5, borderBottom: 1, borderColor: 'divider', textAlign: 'right' };

/** Clima actual y de siete días (API-03, vía nuestro servidor). */
export default function WeatherPanel({ municipality }) {
  const { status, data, error, retry } = useApi(
    `municipalities/${municipality.id}/weather/`,
    undefined,
    { ttl: 10 * 60 * 1000 },
  );
  if (status === 'error') return <ErrorState message={error.message} onRetry={retry} />;
  if (status !== 'success') return <LoadingState message="Consultando el clima…" />;
  const stale = data.data_status === 'snapshot';

  return (
    <Box sx={{ pt: 2 }}>
      <Typography variant="h2" component="p">
        {degrees(data.temp_c)}
      </Typography>
      <Typography>Probabilidad de lluvia hoy: {rain(data.precip_prob)}</Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {stale ? 'Último dato disponible' : 'Consultado'} a las {timeOf(data.fetched_at)}, en el
        punto central del municipio
        {Number.isFinite(municipality.elevation_m) &&
          ` (${Math.round(municipality.elevation_m)} m de altura)`}
        ; la cabecera puede diferir.
      </Typography>
      <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', mt: 2 }}>
        <Box component="caption" sx={{ textAlign: 'left', fontWeight: 700, pb: 0.5 }}>
          Próximos siete días
        </Box>
        <thead>
          <tr>
            {['Día', 'Mínima', 'Máxima', 'Lluvia'].map((title, index) => (
              <Box
                component="th"
                scope="col"
                key={title}
                sx={{ ...cell, textAlign: index ? 'right' : 'left' }}
              >
                {title}
              </Box>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.forecast_7d.map((day) => (
            <tr key={day.date}>
              <Box component="th" scope="row" sx={{ ...cell, textAlign: 'left', fontWeight: 400 }}>
                {dayName(day.date)}
              </Box>
              <Box component="td" sx={cell}>
                {degrees(day.temp_min_c)}
              </Box>
              <Box component="td" sx={cell}>
                {degrees(day.temp_max_c)}
              </Box>
              <Box component="td" sx={cell}>
                {rain(day.precip_prob)}
              </Box>
            </tr>
          ))}
        </tbody>
      </Box>
      <Source url="https://open-meteo.com/" name="Open-Meteo" license="CC BY 4.0" />
    </Box>
  );
}
