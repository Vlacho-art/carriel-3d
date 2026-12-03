import HotelIcon from '@mui/icons-material/Hotel';
import LandscapeIcon from '@mui/icons-material/Landscape';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { colors } from '@/shared/styles/colors';

const DOORS = [
  {
    title: 'Dónde dormir',
    text: 'Hoteles, hostales, cabañas y campings registrados en cada municipio.',
    color: colors.door,
    Icon: HotelIcon,
  },
  {
    title: 'Qué ver y hacer',
    text: 'Miradores, cascadas, museos, parques y actividades, con recomendaciones parecidas.',
    color: colors.shutter,
    Icon: LandscapeIcon,
  },
  {
    title: 'Qué comer',
    text: 'Restaurantes y cafés, junto a los platos típicos de Antioquia.',
    color: colors.red,
    Icon: RestaurantIcon,
  },
  {
    title: 'Cultura y clima',
    text: 'Un resumen de cada municipio y el pronóstico de los próximos siete días.',
    color: colors.amber,
    Icon: MenuBookIcon,
  },
];

/** Qué incluye cada municipio: cuatro tableros, como los de una puerta pintada. */
export default function Compartments() {
  return (
    <Box component="section" aria-labelledby="incluye" sx={{ bgcolor: 'primary.main', py: 7 }}>
      <Container maxWidth="lg">
        <Typography id="incluye" variant="h2" sx={{ color: 'primary.contrastText' }}>
          Lo que guarda cada municipio
        </Typography>
        <Box
          component="ul"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
            gap: 2,
            listStyle: 'none',
            p: 0,
            mt: 3,
            mb: 0,
          }}
        >
          {DOORS.map(({ title, text, color, Icon }) => (
            <Box component="li" key={title} sx={{ bgcolor: 'background.paper', p: 1 }}>
              <Box sx={{ border: '6px double', borderColor: color, height: '100%', p: 2.5 }}>
                <Icon aria-hidden="true" sx={{ color, fontSize: 32 }} />
                <Typography variant="h3" sx={{ mt: 1.5 }}>
                  {title}
                </Typography>
                <Typography sx={{ mt: 1 }}>{text}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Typography sx={{ mt: 3, maxWidth: '65ch', color: 'primary.contrastText' }}>
          No todos los municipios tienen todo. Cuando falta información, te lo decimos.
        </Typography>
      </Container>
    </Box>
  );
}
