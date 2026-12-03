'use client';

import CloseIcon from '@mui/icons-material/Close';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import { useState } from 'react';

import AttributionFooter from '@/shared/components/AttributionFooter';

import Legend from './Legend';
import SubregionLegend from './SubregionLegend';

/** Leyenda, fuentes y créditos en una ventana: no ocupan franja bajo el mapa (RN-08). */
export default function MapInfo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Box
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 0.5,
        }}
      >
        <Button
          variant="outlined"
          size="small"
          startIcon={<InfoOutlinedIcon />}
          onClick={() => setOpen(true)}
          sx={{ minHeight: 44, bgcolor: 'background.paper', '&:hover': { bgcolor: 'grey.100' } }}
        >
          Leyenda y créditos
        </Button>
        {/* La licencia de OpenStreetMap pide que la atribución se vea. */}
        <Link
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          variant="body2"
          sx={{ bgcolor: 'background.paper', px: 0.5 }}
        >
          © OpenStreetMap
        </Link>
      </Box>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: 'flex', alignItems: 'center' }}>
          <Box component="span" sx={{ flex: 1 }}>
            Leyenda y créditos
          </Box>
          <IconButton aria-label="Cerrar" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <Legend />
        <SubregionLegend />
        <AttributionFooter />
      </Dialog>
    </>
  );
}
