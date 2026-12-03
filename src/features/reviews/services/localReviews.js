/** Reseñas propias: solo en este navegador (RF-11, PLAN D-08). */
export const STORAGE_KEY = 'carriel:resenas';
export const LIMITS = { textMin: 10, textMax: 600, aliasMax: 40 };

// Si el navegador bloquea o llena el almacenamiento, viven lo que dure la sesión.
let session = [];

const isValid = (review) =>
  typeof review?.id === 'string' &&
  typeof review.place_id === 'string' &&
  typeof review.text === 'string' &&
  typeof review.author_alias === 'string' &&
  typeof review.date === 'string' &&
  Number.isInteger(review.rating) &&
  review.rating >= 1 &&
  review.rating <= 5;

function stored() {
  try {
    const list = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return Array.isArray(list) ? list.filter(isValid) : [];
  } catch {
    return []; // bloqueado o dañado
  }
}

const all = () => {
  const saved = stored();
  const ids = new Set(saved.map((review) => review.id));
  return [...saved, ...session.filter((review) => !ids.has(review.id))];
};

export const loadReviews = (placeId) =>
  all()
    .filter((review) => review.place_id === placeId)
    .map((review) => ({ ...review, source: 'local', is_demo: false }))
    .sort((a, b) => b.date.localeCompare(a.date));

/** Errores por campo; objeto vacío si todo está bien. */
export function validate({ rating, text, alias }) {
  const errors = {};
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = 'Elige de 1 a 5 estrellas.';
  }
  const length = text.trim().length;
  if (length < LIMITS.textMin) errors.text = `Escribe al menos ${LIMITS.textMin} caracteres.`;
  if (length > LIMITS.textMax) errors.text = `Máximo ${LIMITS.textMax} caracteres.`;
  if (alias.trim().length > LIMITS.aliasMax) errors.alias = `Máximo ${LIMITS.aliasMax} caracteres.`;
  return errors;
}

const today = () => {
  const now = new Date();
  const two = (value) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
};

/** Guarda la reseña. `persisted` es false si solo quedó en la sesión. */
export function addReview(placeId, { rating, text, alias }) {
  const review = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    place_id: placeId,
    rating,
    text: text.trim(),
    author_alias: alias.trim() || 'Anónimo',
    date: today(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...all(), review]));
    return { persisted: true };
  } catch {
    session = [...session, review];
    return { persisted: false };
  }
}

/** Las DEMO no cuentan: no son opiniones de nadie. */
export function average(reviews) {
  const real = reviews.filter((item) => !item.is_demo);
  return real.length ? real.reduce((sum, item) => sum + item.rating, 0) / real.length : null;
}

export const resetSession = () => {
  session = [];
};
