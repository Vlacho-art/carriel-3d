import data from '@/shared/data/gallery.json';

/** Foto libre de un grupo (plato o categoría). `index` reparte fotos distintas en una lista. */
export function galleryPhoto(group, index = 0) {
  const photos = data[group] ?? [];
  return photos.length ? photos[Math.abs(index) % photos.length].src : null;
}
