import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ZoomOutMapIcon from '@mui/icons-material/ZoomOutMap';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import RotateRightIcon from '@mui/icons-material/RotateRight';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';

const TURN = Math.PI / 8;
const BUTTONS = [
  ['Acercar', AddIcon, (rig) => rig.zoom(0.75)],
  ['Alejar', RemoveIcon, (rig) => rig.zoom(1 / 0.75)],
  ['Girar a la izquierda', RotateLeftIcon, (rig) => rig.rotate(-TURN)],
  ['Girar a la derecha', RotateRightIcon, (rig) => rig.rotate(TURN)],
];

/** Alternativa con botones a los gestos de arrastre y pellizco. */
export default function CameraControls({ onCommand, children }) {
  return (
    <Box
      role="group"
      aria-label="Controles de la cámara"
      sx={{
        position: 'absolute',
        right: 8,
        bottom: 8,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'flex-end',
        gap: 0.5,
        p: 0.5,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        maxWidth: 'calc(100% - 16px)',
        // En celular, «Reiniciar» y «Capas» quedan solo con ícono; su nombre sigue accesible.
        '@media (max-width: 599.95px)': {
          '& .MuiButton-root': { minWidth: 44, width: 44, height: 44, p: 0, fontSize: 0 },
          '& .MuiButton-startIcon': { m: 0, '& > *': { fontSize: 24 } },
        },
      }}
    >
      {BUTTONS.map(([label, Icon, action]) => (
        <IconButton
          key={label}
          aria-label={label}
          title={label}
          onClick={() => onCommand(action)}
          sx={{
            width: 44,
            height: 44,
            borderRadius: 1,
            '&.Mui-focusVisible': { outline: '3px solid', outlineColor: 'primary.main' },
            '&:active': { transform: 'scale(0.97)' },
          }}
        >
          <Icon />
        </IconButton>
      ))}
      <Button startIcon={<ZoomOutMapIcon />} onClick={() => onCommand((rig) => rig.reset())}>
        Reiniciar
      </Button>
      {children}
    </Box>
  );
}
