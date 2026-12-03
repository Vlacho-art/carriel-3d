import Box from '@mui/material/Box';

import { galleryPhoto } from '@/shared/utils/gallery';

/** Imagen ilustrativa de cabecera de una pestaña (decorativa). */
export default function Banner({ group }) {
  const src = galleryPhoto(group);
  if (!src) return null;
  return (
    <Box
      component="img"
      src={src}
      alt=""
      loading="lazy"
      sx={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 2, mt: 2 }}
    />
  );
}
