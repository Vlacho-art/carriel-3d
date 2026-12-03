/** Lugares emblemáticos: fotos de Wikimedia Commons y textos de Wikipedia, ya alojados aquí. */
import data from './data/emblematic.json';

const LANDMARKS = ['penol', 'puente-occidente', 'plaza-botero'];

const clean = (place) => ({ ...place, name: place.name.replace(/ \(.*\)$/, '') });
const all = data.places.map(clean);

export const landmarks = all.filter((place) => LANDMARKS.includes(place.id));
export const towns = all.filter((place) => !LANDMARKS.includes(place.id));
export const asOf = data.as_of;
