# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Frontend: Next.js (React) con estructura Feature-Based, Three.js y MUI (componentes e íconos), en Vercel. Backend: Django (MVT, sin base de datos) en Python, en Render. Fuente: CONSTITUTION.md §2.

## Users

Turistas nacionales y extranjeros que planean un viaje a Antioquia. Cuando haya que priorizar, se diseña primero para quien **planea en computador**: compara municipios y presupuesto con calma en pantalla grande. El celular sigue siendo obligatorio (ancho mínimo 360 px).

Su tarea: decidir a qué municipio ir, dónde dormir y comer, qué hacer y cuánto gastar, sin saltar entre varios sitios ni encontrar lugares cerrados.

## Product Purpose

Carriel 3D es un atlas turístico 3D solo de Antioquia, con datos de APIs gratuitas sin clave, para planear un viaje desde una sola pantalla. Hay éxito cuando, al elegir un municipio, el viajero encuentra hospedaje, sitios, actividades, platos, cultura, clima, reseñas y un presupuesto estimado.

## Positioning

Lo que más lo distingue: **explorar Antioquia en un mapa 3D con relieve real**, descubriéndola municipio por municipio (125 municipios, 9 subregiones). La información reunida y los datos vigentes y atribuidos apoyan esa exploración.

## Operating Context

- Dos pantallas: Inicio (`/`), que explica qué es y cómo se usa, y Mapa 3D (`/mapa`), donde se consulta todo.
- Flujo: leer Inicio → «Explorar el mapa 3D» → buscar, filtrar o elegir un municipio → revisar tarjetas y pestañas → presupuesto.
- El municipio y los filtros se reflejan en la URL para compartir.
- Proyecto académico y no comercial.

## Capabilities and Constraints

- Requisitos y reglas de negocio: PROJECT_SPEC.md (RF-01 a RF-15, RN-01 a RN-11). Restricciones no negociables: CONSTITUTION.md §5 (NN-01 a NN-10).
- Sin base de datos, cuentas, reservas, pagos, otras pantallas ni otros departamentos.
- Solo Overpass/OpenStreetMap, Wikipedia REST, Open-Meteo y AWS Terrain Tiles, llamadas desde el backend.
- Precios y presupuestos siempre rotulados «Estimado», en COP.
- Textos visibles en español.
- El nombre viene del *carriel*, el bolso antioqueño de muchos bolsillos donde el viajero guarda lo que necesita.
- Estado actual: Fase 1, con esqueletos de las dos pantallas y del API; todavía no hay mapa ni datos.

## Brand Commitments

Solo el nombre «Carriel 3D». No hay logo, lema, colores ni voz definidos. Debe tener una **identidad auténtica y cuidada, propia del proyecto**. No debe sentirse como un panel de datos frío, un videojuego ni una agencia de viajes genérica. `antioquia_3d_atlas_interactivo.html` se cita en la especificación como guía visual, no como compromiso de marca, y su código no se reutiliza (NN-07).

## Evidence on Hand

- Documentos: CONSTITUTION.md, PROJECT_SPEC.md, PLAN.md, TASKS.md (en `sdd/`; el backend está en el repositorio `carriel-3d-backend`).
- No hay fotos, logo, testimonios ni datos procesados en el repositorio. El HTML de referencia tampoco está en la carpeta.
- No se inventan datos ni reseñas; el contenido de demostración se rotula «DEMO» (NN-09).

## Product Principles

1. El mapa es la forma principal de descubrir; las fichas y tarjetas sirven a esa exploración.
2. Decidir con calma: facilitar la comparación de municipios, lugares y costos.
3. Honestidad sobre los datos: fuente, vigencia y carácter estimado siempre a la vista.
4. Solo Antioquia, y solo lo que está en la especificación.
5. Toda información tiene un camino sin 3D (sin WebGL: vista de lista).

## Accessibility & Inclusion

Contraste WCAG AA, operable con teclado (incluida la navegación del mapa), ancho mínimo de 360 px y textos en español (RNF-03, RNF-05).
