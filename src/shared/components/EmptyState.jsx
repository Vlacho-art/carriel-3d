import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/** Vacío explicado: qué no hay y, si se puede, qué hacer. */
export default function EmptyState({ title, children, action, headingLevel = 'h2' }) {
  return (
    <Box sx={{ p: 3, border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <Typography variant="h2" component={headingLevel}>
        {title}
      </Typography>
      {children && <Typography sx={{ mt: 1, maxWidth: '60ch' }}>{children}</Typography>}
      {action && <Box sx={{ mt: 2 }}>{action}</Box>}
    </Box>
  );
}
