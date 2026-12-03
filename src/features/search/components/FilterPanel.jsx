'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { INTERESTS, PLACE_TYPES } from '@/shared/contexts/mapState';
import { useApi } from '@/shared/hooks/useApi';
import { placeParams } from '@/shared/services/placesApi';
import { SUBREGIONS } from '@/shared/styles/colors';

const TYPE_NAMES = {
  lodging: 'Hospedaje',
  attraction: 'Sitios',
  activity: 'Actividades',
  restaurant: 'Restaurantes y cafés',
};
const INTEREST_NAMES = {
  nature: 'Naturaleza',
  culture: 'Cultura',
  gastronomy: 'Gastronomía',
  adventure: 'Aventura',
  relax: 'Descanso',
};

function Select({ label, value, options, empty, onChange }) {
  return (
    <TextField
      select
      size="small"
      label={label}
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value || null)}
      slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
    >
      <option value="">{empty}</option>
      {options.map(([id, name]) => (
        <option key={id} value={id}>
          {name}
        </option>
      ))}
    </TextField>
  );
}

function Price({ label, value, disabled, onCommit }) {
  const commit = (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 8);
    onCommit(digits ? Number(digits) : null);
  };
  return (
    <TextField
      key={value ?? 'vacio'}
      size="small"
      label={label}
      disabled={disabled}
      defaultValue={value ?? ''}
      onBlur={commit}
      onKeyDown={(event) => event.key === 'Enter' && commit(event)}
      slotProps={{ htmlInput: { inputMode: 'numeric' } }}
    />
  );
}

/** Filtros combinables con contador y «Limpiar» (RF-07). */
export default function FilterPanel({ filters, active, onChange, onClear }) {
  const counted = useApi('places/', { ...placeParams(filters), page_size: 1 });
  // Mientras no exista el modelo de precios, ningún lugar tiene estimación.
  const priced = useApi('places/', { view: 'map', price_min: 0, page_size: 1 });
  const noPrices = priced.data?.count === 0;
  const { priceMin, priceMax } = filters;
  const inverted = priceMin !== null && priceMax !== null && priceMin > priceMax;

  const toggle = (interest) => {
    const next = filters.interests.includes(interest)
      ? filters.interests.filter((item) => item !== interest)
      : [...filters.interests, interest];
    onChange('interests', next);
  };

  let total = 'Contando lugares…';
  if (counted.status === 'success') {
    total = `${counted.data.count.toLocaleString('es-CO')} lugares cumplen los filtros`;
  }
  if (counted.status === 'error') total = 'No pudimos contar los lugares';

  return (
    <Box sx={{ display: 'grid', gap: 2, p: 2, width: 'min(360px, calc(100vw - 32px))' }}>
      <Select
        label="Tipo"
        empty="Todos los tipos"
        value={filters.type}
        options={PLACE_TYPES.map((type) => [type, TYPE_NAMES[type]])}
        onChange={(value) => onChange('type', value)}
      />
      <Select
        label="Subregión"
        empty="Todo Antioquia"
        value={filters.subregionId}
        options={Object.entries(SUBREGIONS).map(([id, [name]]) => [id, name])}
        onChange={(value) => onChange('subregionId', value)}
      />
      <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
        <FormLabel component="legend" sx={{ mb: 1 }}>
          Precio estimado (COP)
        </FormLabel>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
          <Price
            label="Desde"
            value={priceMin}
            disabled={noPrices}
            onCommit={(value) => onChange('priceMin', value)}
          />
          <Price
            label="Hasta"
            value={priceMax}
            disabled={noPrices}
            onCommit={(value) => onChange('priceMax', value)}
          />
        </Box>
        {noPrices && <FormHelperText>Todavía no hay precios estimados.</FormHelperText>}
        {inverted && <FormHelperText error>«Desde» no puede superar «Hasta».</FormHelperText>}
      </Box>
      <Box>
        <Select
          label="Información disponible"
          empty="Cualquiera"
          value={filters.scoreMin}
          options={[
            [25, 'Al menos básica'],
            [50, 'Al menos media'],
            [75, 'Completa'],
          ]}
          onChange={(value) => onChange('scoreMin', value && Number(value))}
        />
        <FormHelperText>Cuántos datos tiene el lugar; no es una calificación.</FormHelperText>
      </Box>
      <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
        <FormLabel component="legend">Intereses</FormLabel>
        <FormGroup sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          {INTERESTS.map((interest) => (
            <FormControlLabel
              key={interest}
              label={INTEREST_NAMES[interest]}
              sx={{ minHeight: 44 }}
              control={
                <Checkbox
                  checked={filters.interests.includes(interest)}
                  onChange={() => toggle(interest)}
                />
              }
            />
          ))}
        </FormGroup>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography role="status" variant="body2" sx={{ flex: 1 }}>
          {total}
        </Typography>
        <Button disabled={!active} onClick={onClear}>
          Limpiar
        </Button>
      </Box>
    </Box>
  );
}
