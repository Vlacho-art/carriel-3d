import { redirect } from 'next/navigation';

/** Solo existen dos pantallas: cualquier otra ruta vuelve a Inicio (NN-03). */
export default function NotFound() {
  redirect('/');
}
