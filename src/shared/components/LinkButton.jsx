'use client';

import Button from '@mui/material/Button';
import Link from 'next/link';

/** Botón de MUI que navega con el enrutador de Next (utilizable desde componentes de servidor). */
export default function LinkButton(props) {
  return <Button component={Link} {...props} />;
}
