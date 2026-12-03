import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormHelperText from '@mui/material/FormHelperText';
import TextField from '@mui/material/TextField';

import { LEVELS } from '../hooks/useBudget';

export default function BudgetForm({ values, errors, onChange, onSubmit }) {
  const number = (name, label) => (
    <TextField
      size="small"
      label={label}
      value={values[name]}
      onChange={(event) => onChange(name, event.target.value)}
      error={Boolean(errors[name])}
      helperText={errors[name]}
      slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 2 } }}
    />
  );
  return (
    <Box
      component="form"
      noValidate
      aria-label="Datos del viaje"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: '1fr 1fr', pt: 2 }}
    >
      {number('days', 'Días')}
      {number('people', 'Personas')}
      <Box sx={{ gridColumn: '1 / -1' }}>
        <TextField
          select
          fullWidth
          size="small"
          label="Nivel"
          value={values.level}
          onChange={(event) => onChange('level', event.target.value)}
          slotProps={{ select: { native: true } }}
        >
          {LEVELS.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </TextField>
        <FormHelperText>
          El nivel cambiará el alojamiento, que todavía no se puede estimar.
        </FormHelperText>
      </Box>
      <Button type="submit" variant="contained" sx={{ gridColumn: '1 / -1' }}>
        Calcular presupuesto
      </Button>
    </Box>
  );
}
