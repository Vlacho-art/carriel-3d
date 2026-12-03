const COP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

/** Pesos colombianos sin decimales; null si no hay un número (no se inventa un precio). */
export function formatCop(value) {
  return Number.isFinite(value) ? COP.format(value) : null;
}

/** «2026-12-02» -> «2 de diciembre de 2026». */
export function formatDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso ?? '');
  if (!match) return null;
  const [, year, month, day] = match.map(Number);
  return new Intl.DateTimeFormat('es-CO', { dateStyle: 'long', timeZone: 'UTC' }).format(
    Date.UTC(year, month - 1, day),
  );
}

const UNITS = [
  ['year', 365],
  ['month', 30],
  ['week', 7],
  ['day', 1],
];

/** «hace 3 semanas», contado desde hoy. */
export function formatAgo(iso, now = Date.now()) {
  const then = Date.parse(iso ?? '');
  if (Number.isNaN(then)) return null;
  const days = Math.max(0, Math.floor((now - then) / 86400000));
  const [unit, size] = UNITS.find(([, length]) => days >= length) ?? UNITS[3];
  return new Intl.RelativeTimeFormat('es-CO', { numeric: 'auto' }).format(
    -Math.floor(days / size),
    unit,
  );
}
