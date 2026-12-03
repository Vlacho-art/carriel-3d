'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormHelperText from '@mui/material/FormHelperText';
import Rating from '@mui/material/Rating';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import { LIMITS, validate } from '../services/localReviews';

const EMPTY = { rating: null, text: '', alias: '' };
const label = (value) => (value === 1 ? '1 estrella' : `${value} estrellas`);

/** Formulario validado; no pide ningún dato personal (NN-08). */
export default function ReviewForm({ onSubmit }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const set = (name, value) => setValues((current) => ({ ...current, [name]: value }));

  const submit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    onSubmit(values);
    setValues(EMPTY);
  };

  return (
    <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 1.5, mt: 2 }}>
      <Typography variant="h3" component="h4">
        Añadir tu reseña
      </Typography>
      <Box component="fieldset" sx={{ border: 0, m: 0, p: 0 }} aria-describedby="error-estrellas">
        <legend>Tu calificación</legend>
        <Rating
          name="calificacion"
          value={values.rating}
          onChange={(event, value) => set('rating', value)}
          getLabelText={label}
          sx={{ fontSize: '2.25rem' }}
        />
        {errors.rating && (
          <FormHelperText id="error-estrellas" error>
            {errors.rating}
          </FormHelperText>
        )}
      </Box>
      <TextField
        label="Tu experiencia"
        multiline
        minRows={3}
        value={values.text}
        onChange={(event) => set('text', event.target.value)}
        error={Boolean(errors.text)}
        helperText={errors.text ?? `${values.text.trim().length} de ${LIMITS.textMax} caracteres`}
        slotProps={{ htmlInput: { maxLength: LIMITS.textMax } }}
      />
      <TextField
        label="Apodo (opcional)"
        value={values.alias}
        onChange={(event) => set('alias', event.target.value)}
        error={Boolean(errors.alias)}
        helperText={errors.alias ?? 'No escribas datos personales.'}
        slotProps={{ htmlInput: { maxLength: LIMITS.aliasMax } }}
      />
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        Se guarda solo en este navegador; nadie más la verá.
      </Typography>
      <Button type="submit" variant="contained" sx={{ justifySelf: 'start' }}>
        Guardar reseña
      </Button>
    </Box>
  );
}
