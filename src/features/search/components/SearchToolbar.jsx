'use client';

import TuneIcon from '@mui/icons-material/Tune';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import { useState } from 'react';

import { useFilters } from '../hooks/useFilters';
import FilterPanel from './FilterPanel';
import SearchBar from './SearchBar';

/** Barra de búsqueda y filtros de la pantalla Mapa. */
export default function SearchToolbar() {
  const { state, dispatch, active, setFilter, clear } = useFilters();
  const [anchor, setAnchor] = useState(null);

  const choose = (entry) => {
    dispatch({ type: 'selectMunicipality', id: entry.municipalityId });
    if (entry.kind === 'place') dispatch({ type: 'selectPlace', id: entry.id });
  };

  return (
    <Box
      role="search"
      sx={{
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 1,
        px: 2,
        py: 1,
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <SearchBar
        query={state.query}
        onQuery={(value) => setFilter('query', value)}
        onChoose={choose}
      />
      <Button
        variant="outlined"
        startIcon={<TuneIcon />}
        aria-haspopup="dialog"
        aria-expanded={Boolean(anchor)}
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        {active ? `Filtros (${active})` : 'Filtros'}
      </Button>
      {active > 0 && <Button onClick={clear}>Limpiar</Button>}
      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        slotProps={{ paper: { role: 'dialog', 'aria-label': 'Filtros' } }}
      >
        <FilterPanel filters={state} active={active} onChange={setFilter} onClear={clear} />
      </Popover>
    </Box>
  );
}
