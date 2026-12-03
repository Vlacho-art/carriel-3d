'use client';

import LayersIcon from '@mui/icons-material/Layers';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import Popover from '@mui/material/Popover';
import Switch from '@mui/material/Switch';
import { useState } from 'react';

export const LAYER_NAMES = {
  boundaries: 'Límites',
  markers: 'Marcadores',
  labels: 'Nombres de lugares',
  exaggeratedRelief: 'Relieve exagerado',
};

/** Interruptores de capas (RF-15). Las atribuciones no se pueden ocultar. */
export default function LayersPanel({ layers, onToggle }) {
  const [anchor, setAnchor] = useState(null);
  return (
    <Box onKeyDown={(event) => event.stopPropagation()}>
      <Button
        startIcon={<LayersIcon />}
        aria-expanded={Boolean(anchor)}
        aria-haspopup="dialog"
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        Capas
      </Button>
      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        transformOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        slotProps={{ paper: { role: 'dialog', 'aria-label': 'Capas del mapa' } }}
      >
        <FormGroup sx={{ px: 2, py: 1 }}>
          {Object.entries(LAYER_NAMES).map(([name, label]) => (
            <FormControlLabel
              key={name}
              label={label}
              sx={{ minHeight: 44 }}
              control={<Switch checked={layers[name]} onChange={() => onToggle(name)} />}
            />
          ))}
        </FormGroup>
      </Popover>
    </Box>
  );
}
