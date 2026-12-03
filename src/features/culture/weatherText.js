const missing = (value) => !Number.isFinite(value);

export const degrees = (value) => (missing(value) ? 'sin dato' : `${Math.round(value)} °C`);

export const rain = (value) => (missing(value) ? 'sin dato' : `${value} %`);

/** «2026-12-03» -> «jue, 3 dic», sin que la zona horaria cambie el día. */
export function dayName(iso) {
  return new Intl.DateTimeFormat('es-CO', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** La hora viene en la zona de Colombia dentro del propio texto. */
export const timeOf = (iso) => /T(\d{2}:\d{2})/.exec(iso ?? '')?.[1] ?? 'hora desconocida';
