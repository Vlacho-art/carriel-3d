---
name: Carriel 3D
description: Atlas turístico 3D de Antioquia, abierto por compartimentos
colors:
  primary: "#0f6b5c"
  secondary: "#1f4e9c"
  ochre: "#e2a31b"
  red: "#b4342b"
  amber: "#8a5a00"
  wall: "#f4f6f2"
  paper: "#fbfcfa"
  ink: "#14231f"
  muted: "#47594f"
  line: "#c9d5cd"
typography:
  display:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(2.5rem, 6vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
  footnote:
    fontFamily: "Alegreya Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
rounded:
  sm: "4px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    height: "52px"
---

# Design System: Carriel 3D

## Overview

**Creative North Star: «Antioquia, puerta por puerta».** Cada municipio se abre por
compartimentos, como las puertas pintadas de Jardín y los bolsillos del carriel.

No es un panel de datos frío, un videojuego ni una agencia de viajes genérica.

- Color pintado en superficies completas (barra y franja verdes).
- Tableros con marco doble.
- Honestidad visible: estimado, vigencia y vacíos dichos con texto.

## Colors

- **Verde puerta** `#0f6b5c`: barra, franjas, acción principal y foco.
- **Azul postigo** `#1f4e9c`: enlaces y tablero de «ver y hacer».
- **Rojo balcón** `#b4342b`: errores y tablero de «comer».
- **Ámbar** `#8a5a00`: vigencia y tablero de «cultura y clima».
- **Ocre** `#e2a31b`: solo rellenos. No alcanza contraste como texto (2,04:1).
- **Neutros:** muro `#f4f6f2`, papel `#fbfcfa`, tinta `#14231f`, secundario `#47594f`,
  línea `#c9d5cd`.

La paleta vive en `src/shared/styles/colors.js`, incluidos los nueve tonos por subregión
(`SUBREGIONS`) que usan el mapa de Inicio (también grabados en su SVG) y el mapa 3D.

## Typography

Alegreya para títulos y Alegreya Sans para texto y controles, de Juan Pablo del Peral. Se sirven
desde el propio sitio con `next/font`. Líneas de lectura de máximo 65 caracteres.

## Layout

Contenedor `lg`. En escritorio, dos columnas 6/5; en celular, una. Los tableros pasan de 4 a 2 y
a 1 columna. Ancho mínimo 360 px. El pie de atribuciones queda siempre al final.

## Elevation & Depth

Sin sombras. La profundidad viene del color de la superficie y del marco.

## Shapes

Radio de 4 px en controles. Los tableros son rectos con marco `6px double`.

## Components

- **Botón:** relleno verde, mínimo 44 px, escala 0,97 al presionar, anillo de foco de 3 px.
- **Tablero:** papel, marco doble del color de su familia, ícono, título y texto.
- **Estados:** `LoadingState`, `ErrorState`, `EmptyState` y `DataFreshnessBadge` en `shared`.
- **Movimiento:** una entrada del mapa (600 ms, solo opacidad y escala); se omite con movimiento
  reducido. Sin animación de interfaz para acciones de teclado (salvo la cámara del mapa).

- **Mapa 3D:** subregiones pintadas sobre el relieve, límites en papel, terreno vecino en gris
  verdoso, luz del noroeste; leyenda con texto debajo.

- **Controles de cámara:** barra de papel abajo a la derecha, botones de 44 px y «Reiniciar» con
  texto. La cámara se mueve con suavizado también con teclado (continuidad espacial); con
  movimiento reducido salta directo.

- **Municipio elegido:** aclarado, con doble contorno tinta y ocre sobre el terreno; el nombre sigue
  al cursor.
- **Ficha:** panel lateral de 400 px en computador y hoja inferior en celular, sin tapar el mapa;
  encabezado en tablero de marco doble del color de su subregión, siete pestañas y tarjetas planas
  separadas por una línea. La vigencia es una nota discreta con ícono.

- **Marcadores:** disco del color del tipo con ícono blanco, de tamaño constante en pantalla; los
  grupos son discos de papel con su número. Nunca se montan: lo cercano se agrupa y un nombre que
  choca no se muestra. La leyenda une color, ícono y palabra.
- **Capas:** menú «Capas» junto a la cámara; en celular, «Reiniciar» y «Capas» quedan solo con ícono.

- **Buscador y filtros:** franja de papel bajo el encabezado; campo con borde y botón «Filtros (n)»
  con «Limpiar» visible solo si hay filtros. Un filtro sin datos se desactiva y dice por qué.

- **Cultura, platos y clima:** texto de lectura con fuente y licencia justo debajo; platos como
  desplegables nativos; el pronóstico es una tabla, sin iconografía decorativa.

- **Reseñas:** dentro de la ficha de un hospedaje; lista plana con estrellas, texto y origen en
  palabras; el formulario avisa que se guarda solo en el navegador.

- **Presupuesto:** formulario corto y desglose en lista; «Estimado» en cada cifra, la base del
  cálculo en letra secundaria y, en negrita, lo que el total no incluye.

- **Inicio con fotos:** carrusel que avanza solo y se puede pausar y galería de tres pueblos; cada foto
  con su crédito en letra secundaria.

- **Lugares parecidos:** lista bajo la ficha, cada uno con su motivo. **Sin WebGL:** lista de
  municipios por subregión en el lugar del mapa.

- **Destacados:** fila deslizable de tarjetas (con foto libre si la hay) sobre la lista de Hospedaje y Sitios, con fuente
  y fecha. Sin foto, respaldo bajo que dice «Sin foto disponible».

- **Foto del municipio:** bajo el encabezado del panel, con crédito; si acompaña a un lugar, dice que no es del lugar.

- **Inicio (v2):** portada con foto, tarjetas de foto con el nombre encima y créditos plegados. Reemplaza las reglas anteriores de Inicio.

- **Mapa (v2):** sin leyenda fija; botón «Leyenda y créditos» arriba a la derecha.

## Do's and Don'ts

- Sí: decir con texto lo que falta; el color nunca es la única señal.
- Sí: rotular «Estimado» todo precio.
- No: usar el marco doble como adorno sin contenido propio.
- No: sombras, degradados, vidrio ni rótulos pequeños sobre los títulos.
- No: ocre como color de texto.
