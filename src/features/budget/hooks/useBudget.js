'use client';

import { useState } from 'react';

import { useApi } from '@/shared/hooks/useApi';

export const LIMITS = { days: [1, 30], people: [1, 20] };
export const LEVELS = [
  ['economy', 'Económico'],
  ['standard', 'Estándar'],
  ['premium', 'Superior'],
];

const whole = (text, [low, high]) => {
  const value = Number(text);
  return /^\d+$/.test(text.trim()) && value >= low && value <= high ? value : null;
};

/** Errores por campo; objeto vacío si se puede calcular. */
export function validate({ days, people }) {
  const errors = {};
  if (whole(days, LIMITS.days) === null) errors.days = 'Entre 1 y 30 días.';
  if (whole(people, LIMITS.people) === null) errors.people = 'Entre 1 y 20 personas.';
  return errors;
}

/** Consulta `budget/estimate/` solo cuando el formulario se envía y es válido. */
export function useBudget(municipalityId) {
  const [values, setValues] = useState({ days: '3', people: '2', level: 'standard', lodging: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const result = useApi(
    sent ? 'budget/estimate/' : null,
    sent ? { municipality: municipalityId, ...sent } : undefined,
  );

  const setValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    // Elegir hospedaje actualiza un cálculo ya hecho.
    if (name === 'lodging') setSent((current) => current && { ...current, lodging: value });
  };
  const submit = () => {
    const found = validate(values);
    setErrors(found);
    setSent(
      Object.keys(found).length
        ? null
        : {
            days: Number(values.days),
            people: Number(values.people),
            level: values.level,
            lodging: values.lodging,
          },
    );
  };
  return { values, errors, setValue, submit, result };
}
