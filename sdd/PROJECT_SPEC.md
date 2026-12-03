# PROJECT_SPEC.md — Carriel 3D

**Proyecto:** Carriel 3D · Atlas turístico 3D de Antioquia
**Versión:** 1.3 · **Responsable:** Vladimir Durango Vargas · **Fecha:** 02/12/2026 · **Estado:** Aprobado
**Deriva de:** [CONSTITUTION.md](CONSTITUTION.md) · **Origina:** [PLAN.md](PLAN.md) → [TASKS.md](TASKS.md)

## 1. Descripción general

**Carriel 3D** es una página web de turismo, solo del departamento de Antioquia, que muestra un mapa 3D con relieve real y permite consultar por municipio dónde hospedarse, qué sitios conocer, qué actividades hacer, qué platos probar, cómo es su cultura, cuánto cuesta el viaje y qué dicen las reseñas. El nombre viene del *carriel*, el bolso tradicional antioqueño de muchos bolsillos: aquí el viajero guarda todo lo que necesita.
**Problema que resuelve:** la información turística está dispersa y desactualizada (hay lugares cerrados y sitios nuevos). **Usuarios:** turistas nacionales y extranjeros que planean un viaje a Antioquia.

## 2. Objetivos

**Objetivo general:** ofrecer un atlas turístico 3D de Antioquia, con datos vigentes de APIs gratuitas sin clave, para planear un viaje desde una sola pantalla.

| ID | Objetivo específico | RF |
|---|---|---|
| OE-01 | Construir desde cero un mapa 3D real (relieve, 9 subregiones, 125 municipios) | RF-02 a RF-05, RF-15 |
| OE-02 | Mostrar por municipio hospedajes, sitios, actividades, platos, cultura y clima | RF-08 a RF-10 |
| OE-03 | Permitir búsqueda y filtros combinables | RF-06, RF-07 |
| OE-04 | Mantener los datos vigentes y detectar lugares cerrados | RF-14 |
| OE-05 | Ofrecer reseñas, presupuesto y recomendaciones apoyadas en ML | RF-11 a RF-13 |

## 3. Usuarios y necesidades

**Usuarios principales:** viajeros que planean una visita a Antioquia (primera vez o recurrentes), en celular o computador.
**Necesidad identificada:** decidir rápido a qué municipio ir, dónde dormir y comer, qué hacer y cuánto gastar, sin saltar entre varios sitios ni encontrar lugares cerrados.
**Resultado esperado:** al elegir un municipio, el usuario ve en tarjetas toda la información útil y un presupuesto estimado.

## 4. Alcance

**Incluido:** pantalla *Inicio*; pantalla *Mapa 3D*; selección de municipios y lugares; buscador con filtros; tarjetas (cards); ficha por municipio; cultura y platos; reseñas; presupuesto estimado; recomendaciones ML; actualización de datos con APIs gratuitas.
**Excluido:** base de datos; inicio de sesión; reservas o pagos; otros departamentos; más pantallas; rutas turn-by-turn; subir fotos; modo offline; aplicación móvil nativa; APIs con clave.

## 5. Requisitos funcionales

| ID | Descripción | Entrada | Resultado |
|---|---|---|---|
| RF-01 | Mostrar la pantalla Inicio con para qué sirve la página y acceso al mapa | Carga de `/` | Portada con foto, una frase y botón «Explorar el mapa 3D» |
| RF-02 | Cargar el mapa 3D con relieve real y límites de subregiones y municipios | Visita a `/mapa` | Escena 3D interactiva con barra de progreso de carga |
| RF-03 | Navegar el mapa: rotar, acercar, desplazar (ratón, táctil y teclado) y reiniciar vista | Gestos, teclas o botón | Cámara se mueve con suavidad; «Reiniciar» vuelve a la vista inicial |
| RF-04 | Seleccionar un municipio (clic en el mapa, lista o buscador) | Clic o elección | Municipio resaltado, cámara vuela hacia él y se abre el panel con su ficha |
| RF-05 | Mostrar marcadores de lugares por tipo, agrupados según el zoom | Zoom y filtros activos | Marcadores con color e ícono MUI por tipo; al acercar se separan |
| RF-06 | Buscar por texto municipios y lugares, sin distinguir tildes ni mayúsculas | Texto (≥2 letras) | Sugerencias en ≤300 ms; al elegir una, el mapa se enfoca |
| RF-07 | Filtrar por tipo, subregión, rango de precio, puntaje mínimo e intereses | Controles de filtro | Marcadores y tarjetas se actualizan, con contador y botón «Limpiar» |
| RF-08 | Mostrar tarjetas (cards) de lugares con datos esenciales | Municipio o búsqueda | Card con nombre, tipo, municipio, descripción, precio estimado, puntaje y vigencia |
| RF-09 | Ficha del municipio con pestañas: Hospedaje, Sitios, Actividades, Gastronomía, Cultura, Clima, Presupuesto | Municipio seleccionado | Contenido de cada pestaña en tarjetas; los restaurantes van en «Gastronomía», junto a los platos |
| RF-10 | Mostrar cultura y platos típicos del municipio o su subregión | Municipio | Resumen cultural con fuente y lista de platos con descripción |
| RF-11 | Mostrar, solo para lectura, calificación y hasta 3 opiniones públicas de hoteles y sitios; primero los que las tienen | Card, ficha y destacados | Autor abreviado, estrellas, fecha relativa, texto y fuente; solo 4 y 5 estrellas, y se dice. Sin formulario. Sin datos: «No hay reseñas públicas disponibles» |
| RF-12 | Calcular presupuesto estimado del viaje | Municipio, días, personas, nivel | Rango en COP desglosado (alojamiento, comida, actividades, transporte), rotulado «Estimado» . Hospedaje opcional con tarifa publicada que se suma al total |
| RF-13 | Recomendar lugares similares o según intereses | Lugar o intereses elegidos | Lista de lugares con motivo de la recomendación |
| RF-14 | Actualizar datos y señalar vigencia; excluir lugares cerrados | Consulta de un municipio | Datos recientes o snapshot con fecha; insignia «Verificar vigencia» cuando aplique |
| RF-15 | Controlar capas (límites, marcadores, etiquetas, relieve exagerado) y mostrar atribuciones | Interruptores | Capas visibles u ocultas; atribuciones siempre visibles |
| RF-16 | Mostrar en Inicio un carrusel de lugares emblemáticos y una galería de pueblos | Pantalla Inicio | Fotos reales con autor y licencia, descripción breve con fuente y acceso al mapa |
| RF-17 | Destacar de 3 a 5 hospedajes y sitios más reseñados de cada subregión y mostrar fotos de los lugares | Panel del municipio (Hospedaje y Sitios) | Hasta 5 por tipo, con fuente y fecha; foto o respaldo «Sin foto disponible». Si la fuente trae menos de 3, se muestran las que haya |
| RF-18 | Mostrar una foto libre de cada municipio en su panel, y como apoyo rotulado en lugares sin foto propia | Panel del municipio, ficha, destacados | Foto alojada en nuestro sitio con autor y licencia, o «Sin foto disponible» |
| RF-19 | Mostrar fotos de platos y de categorías | Tarjetas y pestañas | Sin rótulo sobre la imagen; los créditos aclaran que sin foto propia la imagen es de la categoría |

## 6. Requisitos no funcionales

| ID | Categoría | Condición medible |
|---|---|---|
| RNF-01 | Rendimiento | Mapa listo ≤5 s con caché; ≥30 FPS en portátil con GPU integrada; API ≤1,5 s (p95) con caché; geometría y terreno ≤2 MB comprimidos |
| RNF-02 | Seguridad | Sin claves en el código; CORS solo al dominio del frontend; parámetros validados; contenido externo escapado; sin datos personales |
| RNF-03 | Usabilidad | Ficha de un municipio en ≤3 clics; ancho mínimo 360 px; contraste WCAG AA; operable con teclado; textos en español |
| RNF-04 | Mantenibilidad | Estructura Feature-Based y MVT; ≤300 líneas por archivo; lint sin errores; cobertura ≥70 % en servicios y ML |
| RNF-05 | Compatibilidad | Chrome, Edge, Firefox y Safari (2 últimas versiones) con WebGL; Android e iOS recientes; sin WebGL → vista de lista |
| RNF-06 | Legalidad | Atribución visible de OSM (ODbL), Wikipedia (CC BY-SA), Open-Meteo (CC BY 4.0) y Terrain Tiles; uso no comercial |

## 7. Tecnologías

| Tecnología | Uso | Obligatoria |
|---|---|---|
| Python 3.12+, Django (MVT) | Backend, API REST, plantilla de estado | Sí |
| scikit-learn, pandas, numpy | ML (ML-01 recomendador, ML-02 tarifas) y procesamiento por lotes | Sí |
| requests, Pillow, shapely | Clientes HTTP, decodificar elevación, simplificar límites | Sí |
| JavaScript, Next.js (React) | Frontend Feature-Based | Sí |
| Three.js | Motor del mapa 3D desde cero | Sí |
| MUI (`@mui/material`, `@mui/icons-material`) | Interfaz e íconos | Sí |
| GitHub, VS Code, Render, Vercel | Código, editor, despliegue del backend y del frontend | Sí |
| Gemini, ChatGPT, Claude | Asistentes de desarrollo (sujetos a CONSTITUTION §7) | No |
| Vue.js | Excluido (NN-06) | No |

**APIs gratuitas sin registro ni clave** (solo se llaman desde el backend; ver NN-04):

| ID | API | Uso | Condición |
|---|---|---|---|
| API-01 | Overpass API (OpenStreetMap) | Límites municipales y lugares (hoteles, restaurantes, sitios, miradores) | ODbL; uso justo: caché 24 h y tope de 100 consultas en vivo/día |
| API-02 | Wikipedia REST (es) `page/summary` | Cultura, historia y platos | CC BY-SA; User-Agent identificado |
| API-03 | Open-Meteo `v1/forecast` | Clima actual y pronóstico de 7 días | CC BY 4.0; no comercial, <10 000 llamadas/día |
| API-04 | AWS Terrain Tiles (Terrarium) | Elevación real para el relieve 3D | Sin clave; atribución |

**Descartadas** por exigir clave o registro: Tripadvisor, Google Places, Booking, Mapbox y Cesium Ion. Su función (lugares vigentes) la cubren API-01 y el filtro de vigencia (RN-05).

## 8. Arquitectura

**Tipo:** cliente-servidor desacoplado con API REST JSON `/api/v1`. **Frontend:** Next.js con arquitectura **Feature-Based** (Vercel). **Backend:** Django con arquitectura **MVT** sin base de datos (Render).
**Justificación:** Feature-Based aísla cada capacidad de la interfaz y facilita explicarla y probarla; MVT separa datos (Model), lógica de petición (View) y presentación (Template); desacoplar permite desplegar cada parte en su plataforma.
**Componentes principales:**
1. **Motor 3D** (`map3d`): terreno, límites, marcadores, cámara y selección.
2. **Interfaz de consulta** (`search`, `places`, `culture`, `reviews`, `budget`): filtros, tarjetas y fichas.
3. **API de datos** (`geodata`, `places`, `culture`, `reviews`): sirve datos procesados y refrescados.
4. **Servicio de ML** (`recommender`): recomendaciones y estimación de tarifas.
5. **Proveedores externos** (API-01 a API-04): consultados solo por el backend, con caché y respaldo.

## 9. Estructura de carpetas

```
(dos repositorios)               # frontend/ = carriel-3d · backend/ = carriel-3d-backend
├── README.md
├── frontend/                    # Next.js · Feature-Based (Vercel)
│   ├── sdd/                     # ← archivos SDD (fuera de src)
│   │   ├── CONSTITUTION.md
│   │   ├── PROJECT_SPEC.md
│   │   ├── PLAN.md
│   │   └── TASKS.md
│   ├── src/
│   │   ├── app/                 # rutas Next.js: "/" y "/mapa"
│   │   ├── features/            # home, map3d, search, places, culture, reviews, budget
│   │   │   └── <feature>/       # components/ hooks/ services/ pages/
│   │   └── shared/              # components/ hooks/ utils/ services/ styles/ contexts/
│   ├── public/
│   └── .env.example · .gitignore · package.json · README.md
└── backend/                     # Django · MVT (Render)
    ├── carriel/                 # settings, urls, asgi, wsgi
    ├── apps/                    # core, geodata, places, culture, reviews, recommender
    ├── templates/ · static/     # Template del MVT y archivos estáticos
    ├── data/                    # seed/ (curados) y processed/ (generados)
    └── manage.py · requirements.txt · .env.example · README.md
```
El árbol detallado archivo por archivo está en [PLAN.md §5](PLAN.md). No existen `db.sqlite3` ni `migrations/` (NN-01).

## 10. Módulos

| Módulo | Responsabilidad | Funciones principales | RF |
|---|---|---|---|
| FM-01 `home` | Pantalla Inicio | Explicar la página, botón al mapa | RF-01 |
| FM-02 `map3d` | Motor 3D | Terreno, límites, marcadores, cámara, selección, capas | RF-02 a RF-05, RF-15 |
| FM-03 `search` | Buscador y filtros | Autocompletado, filtros combinables, estado en URL | RF-06, RF-07 |
| FM-04 `places` | Tarjetas y ficha | Cards, pestañas, recomendaciones, insignias de vigencia | RF-08, RF-09, RF-13, RF-14 |
| FM-05 `culture` | Cultura y platos | Resumen cultural y lista de platos | RF-10 |
| FM-06 `reviews` | Reseñas | Calificación pública y reseñas publicadas (solo lectura) | RF-11 |
| FM-07 `budget` | Presupuesto | Formulario y desglose estimado | RF-12 |
| FM-08 `shared` | Transversal | Cliente API, contextos, tema, atribuciones, estados | RF-14, RF-15 |
| BM-01 `core` | Infraestructura | Cliente HTTP, caché, errores, salud, página de estado | RF-14 |
| BM-02 `geodata` | Geografía | Límites, terreno, municipios, clima | RF-02, RF-04, RF-09 |
| BM-03 `places` | Lugares | ETL de OSM, filtros, vigencia | RF-05, RF-07, RF-08, RF-14 |
| BM-04 `culture` | Cultura | Wikipedia + semilla de gastronomía | RF-10 |
| BM-05 `reviews` | Reseñas | Lectura de reseñas semilla | RF-11 |
| BM-06 `recommender` | ML | ML-01 contenido, ML-02 tarifas, presupuesto | RF-12, RF-13 |

## 11. Entidades y datos principales

| Entidad | Atributos (tipo) |
|---|---|
| Subregion | `id` (str), `name` (str), `municipality_ids` (list) — 9 subregiones |
| Municipality | `id` (slug), `name`, `subregion_id`, `centroid` (lat, lon), `elevation_m` (float), `polygon` (GeoJSON) — 125 municipios |
| Place | `id` (`osm:tipo/número`), `name`, `place_type` (`lodging`\|`attraction`\|`activity`\|`restaurant`), `category`, `municipality_id`, `lat`, `lon`, `tags` (list), `price_min`/`price_max` (COP, estimado), `score` (0-100), `freshness` (`current`\|`verify`\|`closed`), `last_check` (fecha), `source`, `description` (str, opcional) |
| Dish | `id`, `name`, `municipality_id` o `subregion_id`, `description`, `source`, `license` |
| CultureNote | `municipality_id`, `title`, `extract`, `source_url`, `license` |
| Review | `id`, `place_id`, `rating` (1-5), `text`, `author_alias`, `date`, `source` (`seed`\|`local`), `is_demo` (bool) |
| BudgetEstimate | `municipality_id`, `days`, `people`, `level` (`economy`\|`standard`\|`premium`), `breakdown` (obj), `total_min`, `total_max`, `currency`, `model_version` |
| Weather | `municipality_id`, `temp_c`, `precip_prob`, `forecast_7d` (list), `fetched_at` |
| Recommendation | `place_id`, `similarity` (0-1), `reason` (str) |

Intereses permitidos: `nature`, `culture`, `gastronomy`, `adventure`, `relax`. Estas entidades se serializan en `snake_case` y son las únicas que expone la API.

## 12. Gestión de estado

**Cambia durante la ejecución:** municipio seleccionado, lugar seleccionado, texto de búsqueda, filtros activos, capas visibles, pestaña de la ficha, estado de carga/error de cada petición.
**Cómo se administra:** `React Context + useReducer` (`MapStateContext` en `shared/contexts`); el municipio y los filtros se reflejan en la URL (`/mapa?m=medellin&tipo=lodging`) para compartir; datos remotos con caché en memoria del cliente; reseñas propias y capas en `localStorage`. No se usa Redux (no hay `slices`).

## 13. Interfaz de usuario

**Tipo de aplicación:** web responsive (escritorio y móvil). Exactamente dos pantallas (NN-03).
**Pantalla 1 — Inicio (`/`):** portada con foto, para qué sirve la página y botón **«Explorar el mapa 3D»**; carrusel automático de lugares emblemáticos; galería de pueblos; nota académica, fuentes y créditos plegados.
**Pantalla 2 — Mapa 3D (`/mapa`):** lienzo 3D a pantalla completa; barra superior con buscador y filtros; panel lateral (en móvil, hoja inferior) con tarjetas y ficha por pestañas; controles de cámara y capas; leyenda de tipos; insignia de frescura de datos; pie de atribuciones; acciones: seleccionar, buscar, filtrar, abrir tarjeta, reiniciar vista, volver a Inicio.
Los paneles, fichas y ventanas son parte de la pantalla Mapa, no pantallas nuevas. Cualquier otra ruta redirige a `/`.

## 14. Navegación y flujo del usuario

Abrir `/` → leer la explicación → «Explorar el mapa 3D» → `/mapa` carga relieve y límites → **buscar/filtrar** o **clic en un municipio** (ej. Medellín) → la cámara vuela y aparecen tarjetas de hospedajes, sitios, actividades, platos y cultura → abrir una tarjeta para ver reseñas, precio y recomendaciones → pestaña Presupuesto (días, personas, nivel) → «Reiniciar vista» o volver a Inicio.

## 15. Persistencia de datos

| Pregunta | Respuesta |
|---|---|
| ¿Qué se almacena? | Datos curados (subregiones, gastronomía, cultura de respaldo, reseñas semilla, tarifas de referencia), snapshots procesados (límites, terreno, lugares) y modelos ML entrenados |
| ¿Dónde? | Servidor: `backend/data/seed/` y `backend/data/processed/` (archivos versionados) + caché en memoria. Cliente: `localStorage` (capas) |
| ¿Cuánto tiempo? | Caché: lugares y límites 24 h; cultura 7 días; clima 1 h. Snapshot: hasta el próximo `build`. `localStorage`: hasta que el usuario lo borre |
| Base de datos | **No aplica** (NN-01) |

## 16. Reglas de negocio

- **RN-01** Solo se muestran lugares dentro del polígono de Antioquia; los demás se descartan.
- **RN-02** La aplicación tiene solo dos pantallas: Inicio y Mapa 3D.
- **RN-03** No hay base de datos, cuentas ni inicio de sesión.
- **RN-04** Solo se usan API-01 a API-04; agregar otra exige cambio de constitución.
- **RN-05** Un lugar con etiquetas de ciclo de vida (`disused:`, `abandoned:`, `was:`) o marcado cerrado se excluye; si su última verificación supera 24 meses se muestra «Verificar vigencia».
- **RN-06** Precios y presupuestos son siempre «Estimado», en COP, con fecha del modelo; nunca tarifas oficiales.
- **RN-07** Todo dato, reseña o texto lleva `source`; el contenido de demostración se rotula «DEMO». No se copian reseñas de plataformas con clave.
- **RN-08** Las atribuciones de las 4 APIs permanecen visibles en `/mapa` y en `/`.
- **RN-09** Un lugar solo se muestra si tiene nombre y coordenadas válidas.
- **RN-10** Toda recomendación ML muestra su motivo y solo se ofrece con al menos 3 candidatos.
- **RN-11** El backend es solo Python y la inteligencia (recomendación y tarifas) usa ML con scikit-learn.

## 17. Restricciones negativas

El sistema **NO** debe: usar base de datos (NN-01); mostrar otros departamentos (NN-02); crear más de dos pantallas (NN-03); llamar APIs con clave (NN-04); llamar APIs externas desde el navegador (CONSTITUTION P2); usar Vue.js ni otro framework de interfaz (NN-06); pedir registro ni guardar datos personales (NN-08); presentar estimaciones como precios reales (RN-06); inventar reseñas (NN-09).

## 18. Manejo de errores

| Situación | Comportamiento esperado |
|---|---|
| API externa caída, lenta o con límite (429) | Usa caché o snapshot; la respuesta incluye `data_status: "snapshot"` y fecha; la UI muestra «Datos de [fecha]» |
| Backend en arranque en frío (Render) | Pantalla de carga con mensaje; hasta 3 reintentos con espera creciente; luego opción «Reintentar» |
| Navegador sin WebGL | Mensaje claro y vista de lista con buscador, filtros y tarjetas |
| Sin resultados de búsqueda o filtros | Mensaje «Sin resultados», sugerencias y botón «Limpiar filtros» |
| Parámetro inválido o municipio inexistente | API responde 400/404 con `{"error": {"code", "message"}}`; la UI no se rompe |
| Terreno no disponible | Malla plana con límites y aviso; el resto sigue funcionando |
| Municipio sin artículo de Wikipedia | Se usa el texto de `culture_seed.json` rotulado con su fuente |
| `localStorage` bloqueado o lleno | La elección de capas vive solo en la sesión |

## 19. Criterios de aceptación

- **CA-01** `/` explica la página y su botón lleva a `/mapa`; no existe una tercera pantalla.
- **CA-02** El mapa muestra el relieve real y los 125 municipios de Antioquia agrupados en 9 subregiones.
- **CA-03** Al seleccionar Medellín aparecen tarjetas de hospedajes, sitios, actividades, platos, cultura, clima y presupuesto.
- **CA-04** Escribir «medellin» (sin tilde) sugiere Medellín y enfoca el mapa.
- **CA-05** Combinar tipo = hospedaje y rango de precio reduce los marcadores y el contador coincide con las tarjetas.
- **CA-06** Cada tarjeta indica fuente, vigencia y precio rotulado «Estimado».
- **CA-07** Ningún lugar con etiquetas de cierre aparece; los de más de 24 meses sin verificar muestran «Verificar vigencia».
- **CA-08** Con la API externa desconectada, la app sigue funcionando con snapshot y lo indica.
- **CA-09** Para el interés «naturaleza», al menos 3 de las 5 primeras recomendaciones tienen esa etiqueta, cada una con su motivo.
- **CA-10** El modelo de tarifas de alojamiento (ML-02) logra error relativo medio ≤25 % en validación cruzada de 5 particiones sobre ≥100 registros de alojamiento. Comida, actividades y transporte no usan modelo: se calculan con la mediana de las tarifas de referencia, rotulada «Estimado».
- **CA-11** No hay claves en el repositorio ni en el navegador (solo en el `.env` del backend), no hay base de datos y el navegador no pide recursos a dominios externos (salvo los propios): las fotos pasan por el backend.
- **CA-12** El mapa cumple RNF-01 en un portátil con GPU integrada y la interfaz es usable en 360 px.

## 20. Casos de prueba

| ID | Requisito | Escenario | Resultado esperado |
|---|---|---|---|
| CP-01 | RF-01 | Abrir `/` y pulsar «Explorar» | Navega a `/mapa` |
| CP-02 | RF-02 | Abrir `/mapa` con conexión normal | Escena lista ≤5 s con 9 subregiones visibles |
| CP-03 | RF-03 | Rotar, acercar, desplazar y pulsar «Reiniciar» | Cámara responde y vuelve a la vista inicial |
| CP-04 | RF-04 | Clic sobre Medellín | Municipio resaltado y panel abierto |
| CP-05 | RF-05 | Acercar sobre el Valle de Aburrá | Los marcadores agrupados se separan |
| CP-06 | RF-06 | Escribir «guatape» | Sugiere Guatapé; al elegir, enfoca |
| CP-07 | RF-07 | Filtrar tipo = restaurante + subregión Oriente | Solo restaurantes del Oriente; contador correcto |
| CP-08 | RF-08 | Abrir tarjeta de un hospedaje | Muestra nombre, tipo, precio estimado, puntaje y vigencia |
| CP-09 | RF-09 | Recorrer las 7 pestañas de Medellín | Todas muestran contenido o mensaje de vacío |
| CP-10 | RF-10 | Pestaña Gastronomía de Medellín | Incluye bandeja paisa con descripción y fuente |
| CP-11 | RF-11 | Abrir un hospedaje con calificación pública | Muestra calificación, reseñas y fuente; no hay campos para escribir |
| CP-12 | RF-12 | 3 días, 2 personas, nivel estándar | Rango COP desglosado y rotulado «Estimado» |
| CP-13 | RF-13 | Pedir similares a un sitio natural | ≥3 resultados con motivo |
| CP-14 | RF-14 | Simular caída de Overpass | Responde con snapshot y aviso de fecha |
| CP-15 | RF-15 | Ocultar capa de marcadores | Desaparecen; atribuciones siguen visibles |
| CP-16 | RNF-05 | Abrir en navegador sin WebGL | Vista de lista funcional |

## 21. Instrucciones para la IA

El agente de IA debe: leer CONSTITUTION.md; leer completamente PROJECT_SPEC.md, PLAN.md y TASKS.md; respetar las tecnologías aprobadas (§7); seguir la arquitectura (§8, §9); no agregar funcionalidades no especificadas; consultar ante ambigüedades; implementar una tarea a la vez (Txx); relacionar cada cambio con su RF; ejecutar las pruebas disponibles; informar limitaciones y errores. Las reglas completas están en CONSTITUTION §7 (IA-01 a IA-09).

## 22. Orden recomendado de implementación

1. Preparación (repositorio, SDD, entornos, verificación de APIs) → 2. Configuración (esqueletos Django y Next.js desplegados) → 3. Módulos de datos del backend (geodata, places, culture, reviews) → 4. ML (recomendador y tarifas) → 5. Interfaz (shared, home, map3d, search, places, culture, reviews, budget) → 6. Integración y estados de error → 7. Pruebas → 8. Documentación y entrega. El detalle está en [PLAN.md §10](PLAN.md) y [TASKS.md](TASKS.md) (T01 a T31).

## 23. Resultado esperado

Al terminar, Carriel 3D abre en una página de bienvenida y, desde ella, en un mapa 3D de Antioquia con relieve real donde se elige un municipio y se obtienen tarjetas con hospedajes, sitios, actividades, platos, cultura, clima, reseñas y presupuesto, siempre con datos vigentes y atribuidos.
**Cómo supera el HTML de referencia** (`antioquia_3d_atlas_interactivo.html`, usado solo como guía visual):

| Aspecto | Referencia | Carriel 3D |
|---|---|---|
| Relieve | Fórmula sintética con gaussianas | Elevación real (API-04) |
| Límites | 9 polígonos dibujados a mano | 125 municipios reales (API-01), 9 subregiones |
| Lugares | ~60 puntos fijos en el código | Miles de lugares de OSM, con vigencia |
| Información | Nombres y descripción breve | Hospedaje, sitios, actividades, platos, cultura, clima, presupuesto |
| Búsqueda | Solo ciudades | Municipios y lugares con filtros combinables |
| Datos | Estáticos | Actualizables, con caché y respaldo |
| Inteligencia | Ninguna | Recomendaciones y tarifas con ML |
| Código | Un archivo de 2 350 líneas con CDN | Modular, probado y desplegado en Vercel y Render |
| Accesibilidad | Sin teclado completo ni alternativa | Teclado, contraste AA y vista de lista |

## 24. Definición de terminado

- [ ] Se implementaron los RF-01 a RF-15 y los RNF-01 a RNF-06.
- [ ] Se respetaron las restricciones NN-01 a NN-10 y RN-01 a RN-11.
- [ ] Se verificaron los criterios CA-01 a CA-12.
- [ ] Se ejecutaron los casos CP-01 a CP-16 con evidencia.
- [ ] Se documentaron los errores conocidos.
- [ ] Backend en Render y frontend en Vercel funcionan en producción.
- [ ] El código está organizado según §9 y la documentación (README y SDD) está actualizada.

## 25. Registro de cambios

| Versión | Fecha | Cambio | Responsable |
|---|---|---|---|
| 1.0 | 02/12/2026 | Creación inicial a partir de CONSTITUTION v1.0 | Vladimir Durango Vargas |
| 1.1 | 02/12/2026 | RF-09: restaurantes en «Gastronomía». Se quita `thumbnail_url` (P2, CA-11). Decisiones D-13 a D-18 en PLAN §16 | Vladimir Durango Vargas |
| 1.3 | 02/12/2026 | ML-02 solo estima alojamiento; los demás rubros usan la mediana de referencia (CA-10, PLAN D-25) | Vladimir Durango Vargas |
| 1.4 | 03/12/2026 | RF-16 (carrusel y galería). Excepción a NN-04 para Google Places y Booking. Regla de 3 a 5 establecimientos representativos por subregión (CSV). Decisiones D-31 a D-33 | Vladimir Durango Vargas |
| 1.5 | 03/12/2026 | RF-17 (destacados y fotos). SerpApi como fuente de enriquecimiento (CONSTITUTION 1.3). Se retiran los moteles. CA-11 precisado. Decisiones D-34 a D-36 | Vladimir Durango Vargas |
| 1.6 | 03/12/2026 | RF-18 (fotos de municipios). El carrusel de Inicio avanza solo, con pausa. Decisiones D-37 y D-38 | Vladimir Durango Vargas |
| 1.7 | 03/12/2026 | RF-11 pasa a solo lectura (CP-11). RF-19. Inicio rediseñado (se retiran «cómo se usa» y «cómo leer los datos» de RF-01). Decisiones D-39 a D-41 | Vladimir Durango Vargas |
| 1.8 | 03/12/2026 | SearchApi para calificaciones y precios (CONSTITUTION 1.4). Leyenda y créditos del mapa en ventana. El carrusel avanza siempre. Decisiones D-42 a D-44 | Vladimir Durango Vargas |
| 1.9 | 03/12/2026 | RF-11 con reseñas públicas, RF-12 con hospedaje elegido, RF-19 sin rótulo. Decisiones D-45 a D-47 | Vladimir Durango Vargas |
| 2.0 | 03/12/2026 | RF-11: opiniones con autor en hoteles y sitios. Decisión D-48 | Vladimir Durango Vargas |
| 1.2 | 02/12/2026 | El monorepo se separa en dos repositorios (CONSTITUTION 1.1 §8, PLAN D-19) | Vladimir Durango Vargas |
