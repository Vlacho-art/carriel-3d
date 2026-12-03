import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

const STEPS = [
  ['Elige un municipio', 'Búscalo por su nombre, filtra por subregión o tócalo en el mapa.'],
  ['Abre sus puertas', 'Revisa hospedaje, sitios, comida, cultura, clima y reseñas.'],
  ['Compara y calcula', 'Pide un presupuesto estimado según días, personas y nivel de gasto.'],
];

const DATA_NOTES = [
  [
    'Estimado, no oficial',
    'Los precios y presupuestos son aproximaciones en pesos colombianos. Confirma con el lugar.',
  ],
  [
    'Verificar vigencia',
    'Marca los lugares sin actualización en OpenStreetMap en 24 meses. No significa que estén cerrados.',
  ],
];

export default function Steps() {
  return (
    <Container
      maxWidth="lg"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 6fr) minmax(0, 5fr)' },
        gap: { xs: 6, md: 8 },
        py: { xs: 6, md: 9 },
      }}
    >
      <Box component="section" aria-labelledby="uso">
        <Typography id="uso" variant="h2">
          Cómo se usa
        </Typography>
        <Box component="ol" sx={{ pl: 3, mt: 3, mb: 0 }}>
          {STEPS.map(([title, text]) => (
            <Box
              component="li"
              key={title}
              sx={{ mb: 3, '&::marker': { color: 'primary.main', fontWeight: 700 } }}
            >
              <Typography variant="h3">{title}</Typography>
              <Typography sx={{ maxWidth: '55ch' }}>{text}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
      <Box component="section" aria-labelledby="datos">
        <Typography id="datos" variant="h2">
          Cómo leer los datos
        </Typography>
        <Box component="dl" sx={{ mt: 3, mb: 0 }}>
          {DATA_NOTES.map(([term, text]) => (
            <Box key={term} sx={{ borderTop: 1, borderColor: 'divider', py: 2 }}>
              <Typography component="dt" variant="h3">
                {term}
              </Typography>
              <Typography component="dd" sx={{ m: 0, mt: 0.5, maxWidth: '55ch' }}>
                {text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
