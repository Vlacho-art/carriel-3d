/** Lugares emblemáticos y pueblos de Inicio; las fotos ya están alojadas aquí. */
import data from '@/shared/data/emblematic.json';

export const emblems = data.places.map((place) => ({
  ...place,
  name: place.name.replace(/ \(.*\)$/, ''),
}));

export const towns = [
  ['jerico', 'Jericó', 'Suroeste'],
  ['marinilla', 'Marinilla', 'Oriente'],
  ['el-retiro', 'El Retiro', 'Oriente'],
  ['la-pintada', 'La Pintada', 'Suroeste'],
  ['san-luis', 'San Luis', 'Oriente'],
  ['necocli', 'Necoclí', 'Urabá'],
].map(([id, name, region]) => ({ id, name, region, image: `/municipios/${id}.webp` }));
