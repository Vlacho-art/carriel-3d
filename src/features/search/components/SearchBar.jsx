'use client';

import SearchIcon from '@mui/icons-material/Search';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import { loadIndex, MIN_LETTERS, suggest } from '../services/searchApi';

const GROUPS = { municipality: 'Municipios', place: 'Lugares' };

/** Autocompletado sin tildes. Enter sin elegir sugerencia filtra los marcadores por texto. */
export default function SearchBar({ query, onQuery, onChoose }) {
  const [text, setText] = useState(query);
  const [seen, setSeen] = useState(query);
  const [index, setIndex] = useState(null);
  const [failed, setFailed] = useState(false);
  if (seen !== query) {
    // La URL o «Limpiar» cambiaron el filtro.
    setSeen(query);
    setText(query);
  }

  const load = () => {
    if (index) return;
    setFailed(false);
    loadIndex().then(setIndex, () => setFailed(true));
  };
  const typing = text.trim().length >= MIN_LETTERS;
  let empty = 'Sin coincidencias. Pulsa Enter para filtrar el mapa por ese texto.';
  if (!typing) empty = 'Escribe al menos dos letras';
  if (failed) empty = 'No pudimos cargar las sugerencias. Vuelve a entrar al campo.';

  return (
    <Autocomplete
      freeSolo
      sx={{ flex: 1, minWidth: 0, maxWidth: 520 }}
      options={index ? suggest(index, text) : []}
      filterOptions={(options) => options}
      groupBy={(option) => GROUPS[option.kind]}
      getOptionLabel={(option) => (typeof option === 'string' ? option : option.name)}
      loading={typing && !index && !failed}
      loadingText="Cargando sugerencias…"
      noOptionsText={empty}
      inputValue={text}
      onOpen={load}
      onFocus={load}
      onInputChange={(event, value, reason) => {
        if (reason === 'reset') return;
        setText(value);
        if (!value && query) onQuery('');
      }}
      onChange={(event, value) => {
        if (typeof value === 'string') onQuery(value.trim());
        else if (value) {
          setText(value.name);
          onChoose(value);
        }
      }}
      renderOption={({ key, ...props }, option) => (
        <Box component="li" key={option.id} {...props} sx={{ minHeight: 44 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography>{option.name}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {option.detail}
            </Typography>
          </Box>
        </Box>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          size="small"
          placeholder="Municipio o lugar"
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
            htmlInput: {
              ...params.slotProps.htmlInput,
              'aria-label': 'Buscar municipio o lugar',
              maxLength: 80,
            },
          }}
        />
      )}
    />
  );
}
