# PLAN.md — Carriel 3D

**Proyecto:** Carriel 3D · Atlas turístico 3D de Antioquia
**Versión:** 1.3 · **Responsable:** Vladimir Durango Vargas · **Fecha:** 02/12/2026 · **Estado:** Aprobado
**Deriva de:** [CONSTITUTION.md](CONSTITUTION.md) y [PROJECT_SPEC.md](PROJECT_SPEC.md) v1.0 · **Origina:** [TASKS.md](TASKS.md)

## 1. Objetivo del plan

Definir **cómo** se construye Carriel 3D respetando lo aprobado: qué se hace en PROJECT_SPEC (RF, RNF, RN) se traduce aquí en arquitectura, carpetas, flujos, pruebas y fases, y en TASKS.md se convierte en tareas T01 a T31.
**Resultado técnico esperado:** un frontend Next.js (Feature-Based) en Vercel con un motor 3D propio en Three.js, que consume un backend Django (MVT, sin base de datos) en Render. El backend sirve datos procesados de 4 APIs gratuitas sin clave y dos modelos de ML.

## 2. Documentos de referencia

- [CONSTITUTION.md](CONSTITUTION.md) v1.0 (reglas NN-01 a NN-10, IA-01 a IA-09).
- [PROJECT_SPEC.md](PROJECT_SPEC.md) v1.0 (RF-01 a RF-15, RNF-01 a RNF-06, RN-01 a RN-11, CA, CP).
- Decisiones de clarificación: §16 de este plan (D-01 a D-12).
- Referencia visual (no se reutiliza código): `antioquia_3d_atlas_interactivo.html`.

## 3. Tecnologías y dependencias

| Tecnología | Propósito | Versión |
|---|---|---|
| Python | Lenguaje del backend | 3.12+ |
| Django | MVT, API JSON | estable vigente, fijada en `requirements.txt` (T02) |
| scikit-learn, numpy, pandas, joblib | ML y procesamiento por lotes | fijadas en `requirements.txt` |
| requests, Pillow, shapely | HTTP, lectura de teselas, geometría | fijadas en `requirements.txt` |
| django-cors-headers, whitenoise, gunicorn | CORS, estáticos, servidor en Render | fijadas en `requirements.txt` |
| Next.js, React | Frontend | estable vigente, fijada en `package.json` (T02) |
| Three.js | Motor 3D (se descarta la r128 de la referencia) | fijada en `package.json` |
| @mui/material, @mui/icons-material, @emotion/* | Interfaz e íconos | fijadas en `package.json` |
| Jest, React Testing Library, ESLint, Prettier | Pruebas y calidad del frontend | fijadas en `package.json` |
| Ruff, `manage.py test` | Calidad y pruebas del backend | fijadas en `requirements-dev.txt` |

**Dependencias externas (sin clave):** API-01 Overpass, API-02 Wikipedia REST, API-03 Open-Meteo, API-04 Terrain Tiles.
**Justificación:** Next.js y Django tienen despliegue directo en Vercel y Render; Three.js da control total para un mapa «desde cero»; scikit-learn cubre ML clásico sin GPU; las 4 APIs cubren geografía, lugares, cultura, clima y relieve sin registro. Vue.js queda fuera (D-03).

## 4. Arquitectura técnica

**Arquitectura seleccionada:** cliente-servidor desacoplado. Frontend **Feature-Based** (Next.js) + Backend **MVT** (Django, sin ORM), unidos por REST JSON `/api/v1`.
**Justificación:** cada feature del frontend corresponde a un grupo de RF; cada app de Django agrupa Model (dataclasses), View (validación y respuesta) y Template (página de estado), más `services/` con la lógica. Sin BD, el estado de datos son archivos + caché.
**Componentes:**
- **Frontend `map3d`:** motor Three.js (terreno, límites, marcadores, cámara, selección). **`search`, `places`, `culture`, `reviews`, `budget`:** consulta y tarjetas. **`shared`:** cliente API, estado, atribuciones.
- **Backend `core`:** HTTP/caché/errores. **`geodata`:** límites, terreno, clima. **`places`:** lugares. **`culture`**, **`reviews`**, **`recommender`** (ML-01, ML-02).

**Comunicación entre componentes** (contrato del API; errores como `{"error":{"code","message"}}`):

| Método y ruta (`/api/v1/…`) | Devuelve | RF |
|---|---|---|
| `GET health/` | Estado, versión, fecha de datos | RF-14 |
| `GET boundaries/` | GeoJSON simplificado de 125 municipios y 9 subregiones | RF-02 |
| `GET terrain/` | Rejilla de elevación Int16 (base64), bbox, mínimo y máximo | RF-02 |
| `GET municipalities/` · `GET municipalities/{id}/` | Lista ligera · ficha con conteos por tipo | RF-04, RF-09 |
| `GET municipalities/{id}/weather/` | Clima actual y 7 días | RF-09 |
| `GET municipalities/{id}/culture/` | `CultureNote` + lista de `Dish` | RF-10 |
| `GET places/?municipality&type&subregion&q&price_min&price_max&score_min&interests&view=map\|card&page&page_size≤100` (≤2000 con `view=map`) | Lugares filtrados (`view=map` = campos mínimos) con `data_status` y `as_of` | RF-05 a RF-08, RF-14 |
| `GET places/{id}/` · `GET places/{id}/reviews/` | Detalle · reseñas con promedio | RF-08, RF-11 |
| `GET places/{id}/similar/` · `GET recommendations/?interests&municipality` | `Recommendation[]` con motivo | RF-13 |
| `GET budget/estimate/?municipality&days&people&level` | `BudgetEstimate` | RF-12 |

## 5. Estructura de carpetas

```
carriel-3d/
├── README.md
├── .github/workflows/ci.yml            # lint + pruebas (T02)
├── frontend/
│   ├── sdd/                            # CONSTITUTION.md PROJECT_SPEC.md PLAN.md TASKS.md
│   ├── src/
│   │   ├── app/                        # layout.jsx · page.jsx (Inicio) · mapa/page.jsx · not-found.jsx (→ "/")
│   │   ├── features/
│   │   │   ├── home/                   # components/ pages/HomePage.jsx
│   │   │   ├── map3d/                  # components/ hooks/ services/ pages/MapPage.jsx
│   │   │   │   └── engine/             # sceneSetup · terrainMesh · regionTexture · boundaries · picking · markers · cameraRig · geo.js
│   │   │   ├── search/                 # components/ hooks/ services/ pages/
│   │   │   ├── places/                 # components/ (PlaceCard, PlaceDetail, Tabs) hooks/ services/
│   │   │   ├── culture/                # components/ hooks/ services/
│   │   │   ├── reviews/                # components/ hooks/ services/ (localReviews.js)
│   │   │   └── budget/                 # components/ hooks/ services/
│   │   └── shared/
│   │       ├── components/             # LoadingState · ErrorState · EmptyState · AttributionFooter · DataFreshnessBadge
│   │       ├── hooks/ · utils/         # useApi · useDebounce · formatCop · normalizeText
│   │       ├── services/               # apiClient.js
│   │       ├── styles/ · contexts/     # theme.js · MapStateContext.jsx
│   ├── public/ · .env.example · .gitignore · package.json · README.md
└── backend/
    ├── manage.py · requirements.txt · requirements-dev.txt · render.yaml · .env.example · README.md
    ├── carriel/                        # __init__ settings urls asgi wsgi   (DATABASES = {})
    ├── apps/
    │   ├── core/                       # models(ApiError,DataStatus) views urls http_client cache middleware tests
    │   ├── geodata/                    # models(Subregion,Municipality,Weather) views urls tests
    │   │   ├── services/               # boundaries.py · terrain.py · weather.py
    │   │   └── management/commands/    # build_geodata.py
    │   ├── places/                     # models(Place) views urls tests
    │   │   ├── services/               # overpass_pois.py · freshness.py · filters.py · live_refresh.py
    │   │   └── management/commands/    # build_places.py
    │   ├── culture/                    # models(Dish,CultureNote) views urls services/wikipedia.py tests
    │   ├── reviews/                    # models(Review) views urls services/seed_reader.py tests
    │   └── recommender/                # models(Recommendation,BudgetEstimate) views urls tests
    │       ├── ml/                     # features.py · content_based.py · tariff_model.py
    │       ├── services/budget.py
    │       └── management/commands/    # train_models.py
    ├── templates/                      # base.html · core/status.html
    ├── static/                         # css/ js/ img/
    └── data/
        ├── seed/                       # subregions.json · gastronomy.json · culture_seed.json · reviews_seed.json · tariffs_reference.csv
        └── processed/                  # boundaries.geojson · terrain.json · places.json · models/*.joblib
```
Notas: no existen `db.sqlite3`, `migrations/` ni `admin.py` (NN-01). Las pruebas del backend van en `tests.py` de cada app. No se crean carpetas fuera de este árbol sin registrarlo en §16.

## 6. Responsabilidad de los módulos

| Módulo | Entradas | Procesamiento | Salidas | RF |
|---|---|---|---|---|
| `map3d` | `boundaries`, `terrain`, `places?view=map`, estado | Malla desplazada por elevación; textura de subregiones; raycast + punto-en-polígono; marcadores instanciados | Escena 3D, evento de municipio/lugar seleccionado | RF-02 a 05, 15 |
| `search` | Texto, filtros | Normaliza texto, debounce, serializa filtros en URL | Parámetros de consulta, sugerencias | RF-06, 07 |
| `places` (front) | `places`, `similar`, `municipalities/{id}` | Compone tarjetas y pestañas | Cards, ficha, insignias | RF-08, 09, 13, 14 |
| `culture` / `reviews` / `budget` (front) | Endpoints homónimos, formulario | Presenta y valida entradas; reseñas locales en `localStorage` | Pestañas Cultura, Reseñas, Presupuesto | RF-10 a 12 |
| `shared` | Respuestas del API | Cliente con reintentos, caché en memoria, contexto global | Estados de carga/error, atribuciones | RF-14, 15 |
| `core` | Peticiones, URLs externas | Cliente HTTP con timeout y User-Agent; caché TTL; manejador de errores; throttle por IP | JSON uniforme, página de estado | RF-14 |
| `geodata` | Overpass, Terrain Tiles, Open-Meteo | Simplifica polígonos (shapely); decodifica Terrarium y remuestrea a rejilla; clima | `boundaries.geojson`, `terrain.json`, clima | RF-02, 04, 09 |
| `places` (back) | Overpass por subregión | Limpia, deduplica, calcula vigencia y puntaje (pandas); refresco en vivo | `places.json`, respuestas filtradas | RF-05, 07, 08, 14 |
| `culture` | Wikipedia, semillas | Resumen y respaldo; platos por subregión | `CultureNote`, `Dish[]` | RF-10 |
| `reviews` | `reviews_seed.json` | Lee, valida `source`, calcula promedio | `Review[]` | RF-11 |
| `recommender` | `places.json`, `tariffs_reference.csv`, parámetros | ML-01 TF-IDF + similitud coseno; ML-02 regresión Ridge solo para alojamiento; mediana de referencia en comida, actividades y transporte; suma por rubros | `Recommendation[]`, `BudgetEstimate` | RF-12, 13 |

## 7. Flujo de procesamiento

**A. Construcción de datos (offline, en el equipo del desarrollador):**
`build_geodata` (Overpass → shapely → `boundaries.geojson`; teselas Terrarium → numpy → `terrain.json`) → `build_places` (Overpass por subregión → pandas: limpiar, deduplicar, descartar cerrados, vigencia, puntaje → `places.json`) → `train_models` (TF-IDF y Ridge → `*.joblib`; imprime MAPE por validación cruzada) → se versiona el snapshot.
**B. Ejecución (petición del usuario):**
Entrada del usuario → validación de parámetros en la vista → servicio lee el snapshot en memoria → (si aplica) refresco en vivo con Overpass: máx. 1 consulta por municipio cada 24 h, 1 simultánea, tope 100/día; si falla se usa snapshot → ML si se pidió → JSON con `data_status` (`live`\|`snapshot`) y `as_of` → el frontend pinta tarjetas y marcadores.
**C. Ejemplo:** clic en Medellín → `municipalities/medellin` + `places?municipality=medellin&view=card` + `culture` + `weather` en paralelo → pestañas pobladas.

## 8. Diseño de datos

| Dato | Tipo | Origen | Destino |
|---|---|---|---|
| Límites municipales | GeoJSON simplificado | API-01 (build) | `boundaries.geojson` → `boundaries/` |
| Elevación | Int16 base64, ~256×256 (~1,5 km/celda) | API-04 (build) | `terrain.json` → `terrain/` |
| Lugares | `Place` | API-01 (build y refresco) | `places.json` y caché → `places/` |
| Subregiones y gastronomía | JSON curado | Equipo (`seed/`) | `culture/`, `geodata/` |
| Cultura | `CultureNote` | API-02 + `culture_seed.json` | `municipalities/{id}/culture/` |
| Clima | `Weather` | API-03 | `weather/` (caché 1 h) |
| Reseñas | `Review` | `reviews_seed.json`; `localStorage` | `places/{id}/reviews/`; navegador |
| Tarifas | CSV (≥100 filas con fecha y fuente) | Equipo (`seed/`) | Modelo Ridge `.joblib` |

**Persistencia:** archivos en `data/seed/` y `data/processed/`, caché en memoria (LocMem) y `localStorage`; sin BD (NN-01).
**Validaciones:** tipos y rangos (`days` 1-30, `people` 1-20, `page_size` ≤100, o ≤2000 con `view=map`); listas permitidas (`type`, `level`, `interests`); coordenadas dentro del polígono de Antioquia (RN-01); lugar sin nombre o coordenadas se descarta (RN-09); toda fila con `source`.

## 9. Diseño de interfaz

**Tipo:** web responsive, 2 pantallas (NN-03).

| Pantalla | Elementos | Funcionalidad |
|---|---|---|
| Inicio `/` | Hero, 3 pasos, qué incluye, atribuciones, botón «Explorar el mapa 3D» | Explicar y navegar |
| Mapa `/mapa` | Lienzo 3D, buscador, filtros, panel/hoja con tarjetas y 7 pestañas, controles de capas y cámara, leyenda, insignia de frescura, atribuciones | Explorar, seleccionar, filtrar, consultar |

**Técnicas del motor 3D (desde cero, Three.js):** malla de terreno desplazada por la rejilla de elevación, con exageración ajustable y color por altura; **textura de lienzo 2D** pintada con las subregiones y los límites (el resaltado de un municipio solo repinta la textura); selección con **raycast** sobre el terreno + conversión a lat/lon + **punto en polígono**; marcadores con `InstancedMesh` por tipo y agrupación por celdas según el zoom; etiquetas HTML solo para lo cercano a la cámara; vuelo de cámara con interpolación suave; `dispose()` al desmontar; vista de lista si no hay WebGL.
**Flujo de interacción:** el usuario explora con ratón/dedos/teclado → selecciona (mapa, búsqueda o lista) → la cámara vuela → el panel muestra tarjetas → abre una tarjeta → consulta reseñas, precio, recomendaciones y presupuesto.

## 10. Estrategia de implementación

| Fase | Objetivo | Actividades principales | Tareas | Entregable |
|---|---|---|---|---|
| 1 Preparación | Base del proyecto y APIs verificadas | Repo y carpetas, linters y CI, pruebas de contrato de APIs, esqueletos desplegados | T01–T05 | Repo con SDD en `frontend/sdd/`; Render y Vercel «Hola mundo» |
| 2 Desarrollo backend | Datos y ML servidos por el API | Límites, terreno, lugares, vigencia, refresco, cultura, clima, reseñas, ML-01, ML-02 | T06–T14 | API completa del §4 con pruebas |
| 3 Interfaz e integración | Las 2 pantallas funcionando de punta a punta | Inicio, motor 3D, selección, marcadores, búsqueda, tarjetas, pestañas, estados de error | T15–T26 | Frontend integrado con el API real |
| 4 Pruebas | Verificar RF, RNF y CA | Pruebas backend y frontend, matriz CP, rendimiento, accesibilidad | T27–T29 | Matriz de pruebas con evidencia |
| 5 Documentación y entrega | Cierre | README, guía de uso, despliegue final, demostración | T30–T31 | Producción estable y checklist final |

## 11. Estrategia de pruebas

- **Unitarias:** backend → `freshness`, `filters`, `budget`, validadores, `features` de ML (`manage.py test`, servicios con `unittest.mock`); frontend → `normalizeText`, `formatCop`, reductor de filtros, `geo.js` (lat/lon↔escena, punto en polígono), `localReviews` (Jest).
- **Integración:** vistas Django con servicios simulados (respuestas 200/400/404/429); componentes React con `apiClient` simulado; modelos ML con CSV de prueba. El error de ML-02 es porcentual medio (MAPE).
- **Funcionales:** matriz CP-01 a CP-16 de PROJECT_SPEC §20, ejecutada a mano en escritorio y móvil.
- **Errores:** API externa caída/lenta, backend frío, sin WebGL, `localStorage` bloqueado, municipio inexistente.
- **No funcionales:** Lighthouse y medición de FPS (RNF-01, RNF-03); revisión de ausencia de claves (CA-11).

| Requisito | Tipo de prueba | Evidencia esperada | Tarea |
|---|---|---|---|
| RF-01 | Funcional | CP-01 + captura | T16, T29 |
| RF-02 | Integración + rendimiento | CP-02, tiempo de carga medido | T17, T29 |
| RF-03 | Funcional | CP-03 + captura | T18, T29 |
| RF-04 | Unitaria (`geo.js`) + funcional | Jest verde, CP-04 | T19, T28 |
| RF-05 | Funcional | CP-05 | T20, T29 |
| RF-06 | Unitaria + funcional | Jest verde, CP-06 | T21, T28 |
| RF-07 | Unitaria (back y front) + funcional | Tests verdes, CP-07 | T08, T21 |
| RF-08 | Integración | CP-08 | T22 |
| RF-09 | Integración | CP-09 | T11, T22, T23 |
| RF-10 | Integración + errores | CP-10 | T10, T23 |
| RF-11 | Unitaria + funcional | CP-11 | T12, T24 |
| RF-12 | Unitaria + ML | MAPE ≤25 %, CP-12 | T14, T25 |
| RF-13 | Unitaria + ML | CA-09, CP-13 | T13, T26 |
| RF-14 | Errores | CP-14 (Overpass simulado caído) | T08, T09, T26 |
| RF-15 | Funcional | CP-15 | T15, T20 |

## 12. Seguridad y manejo de errores

**Riesgos:** XSS por texto externo (Wikipedia/OSM); abuso del API; CORS mal configurado; dependencias vulnerables; excederse en los límites de Overpass/Open-Meteo.
**Validaciones:** listas permitidas y rangos en cada vista; escape en React (sin HTML crudo); `throttle` por IP en `core/middleware.py`; versiones fijadas y `pip audit`/`npm audit` en CI.
**Excepciones:** manejador global en Django devuelve JSON uniforme; servicios externos con timeout (8 s), 2 reintentos y respaldo a snapshot; en React, `ErrorBoundary` por feature y componentes `ErrorState`/`EmptyState`.

## 13. Riesgos técnicos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Overpass lento, con 429 o IP compartida de Render | Alto | Snapshot como base; caché 24 h; tope 100/día; URL de espejo configurable |
| Arranque en frío de Render (plan gratuito) | Medio | Datos pre-procesados, pantalla de carga, reintentos |
| OSM con pocos datos en municipios pequeños | Medio | Mostrar estado vacío con cultura y platos; avisar la cobertura |
| No hay API gratuita sin clave con reseñas ni precios | Alto | Reseñas semilla/locales rotuladas y tarifas estimadas por ML (D-08, D-09) |
| Dataset de tarifas pequeño | Medio | Mínimo 100 filas, error medido y rótulo «Estimado» |
| Rendimiento 3D en GPU integrada | Medio | Rejilla ~256×256, instancias, agrupación, vista de lista alterna |
| Memoria de Render (512 MB) con scikit-learn | Medio | Cargar solo modelos `.joblib`; pandas solo en comandos offline |
| Condición «no comercial» de Open-Meteo/Overpass | Medio | Proyecto académico; si se monetiza, cambiar proveedor (nuevo SDD) |
| Ampliar el alcance | Medio | Gestión de cambios (CONSTITUTION §9) |

## 14. Control de versiones

**Repositorios:** `carriel-3d` (frontend) y `carriel-3d-backend` (backend). **Rama principal:** `main`. **Estrategia:** individual (Vladimir Durango Vargas).
**Convenciones:** commits `tipo(alcance): Txx descripción`; ramas `feature/Txx-nombre` → `develop` → `main` al cerrar cada fase; revisión propia con checklist de la tarea antes de integrar; etiquetas `v0.1` (Fase 2), `v0.2` (Fase 3), `v1.0` (entrega). Vercel y Render usan la raíz de su repositorio.

## 15. Criterios para iniciar la implementación

- [x] La constitución está aprobada.
- [x] Los requisitos están claros (RF, RNF, RN, CA, CP).
- [x] Se resolvieron las ambigüedades importantes (§16).
- [x] La arquitectura está definida (§4, §5).
- [x] Las tecnologías están seleccionadas (§3).
- [x] Los módulos tienen responsabilidades claras (§6).
- [x] Se definieron las pruebas necesarias (§11).
- [x] El plan fue revisado y aprobado.

## 16. Decisiones técnicas

| ID | Decisión | Justificación | Fecha |
|---|---|---|---|
| D-01 | Nombre **Carriel 3D** | Símbolo antioqueño de muchos bolsillos; distinto de «Top-Trip» | 02/12/2026 |
| D-02 | Reemplazar Tripadvisor por OSM Overpass + semillas curadas | Tripadvisor exige clave (NN-04); Overpass da lugares vigentes sin registro | 02/12/2026 |
| D-03 | Next.js (React) como único framework; Vue.js excluido; `src/app` reemplaza `App.jsx`/`AppRoutes.jsx`/`main.jsx` de la plantilla | Un solo paradigma de UI; Next.js enruta `/` y `/mapa` | 02/12/2026 |
| D-04 | Three.js directo, encapsulado en `engine/` y hooks (sin react-three-fiber) | «Desde cero», control de rendimiento | 02/12/2026 |
| D-05 | Django MVT sin ORM: `models.py` con dataclasses, `DATABASES = {}` | NN-01; Template = página de estado | 02/12/2026 |
| D-06 | APIs externas solo desde el backend | User-Agent, caché y límites centralizados | 02/12/2026 |
| D-07 | `Context + useReducer` en lugar de Redux | Estado pequeño; menos dependencias | 02/12/2026 |
| D-08 | Reseñas = semilla con `source` + reseñas locales del visitante | No hay API gratuita sin clave con reseñas (NN-09) | 02/12/2026 |
| D-09 | Presupuesto con tarifas de `tariffs_reference.csv`: Ridge para alojamiento y mediana en los demás rubros (D-25), rotulado «Estimado» | Sin API de precios sin clave | 02/12/2026 |
| D-10 | Carpeta `frontend/sdd/` fuera de `src`; el backend la referencia | Pedido del responsable | 02/12/2026 |
| D-11 | Relieve real: backend decodifica Terrarium a rejilla | Menos tráfico y sin CORS en el navegador | 02/12/2026 |
| D-12 | Jest + RTL (frontend) y runner de Django (backend) | Estándar de cada framework | 02/12/2026 |
| D-13 | Las features se componen en `app/mapa/page.jsx`, que entrega cada panel como propiedad a `MapPage` | Ninguna feature importa de otra (CONSTITUTION §4) | 02/12/2026 |
| D-14 | No se muestran miniaturas de Wikipedia | El navegador no pide recursos externos (P2, CA-11) | 02/12/2026 |
| D-15 | El error de ML-02 se mide como MAPE | CA-10 pide error relativo | 02/12/2026 |
| D-16 | `boundaries/` pesa ≤1,7 MB comprimido | Con el terreno (≤300 KB) no supera los 2 MB de RNF-01 | 02/12/2026 |
| D-17 | La fórmula de `score` se define antes de T08 y no se presenta como opinión de usuarios; T14 se completa antes de cerrar T08 | El filtro de precio depende de ML-02 | 02/12/2026 |
| D-18 | Muestras de respuesta de las 4 APIs en `backend/data/seed/api_samples.json` | Evidencia de T03 dentro del árbol aprobado | 02/12/2026 |
| D-19 | Dos repositorios independientes, cada uno con su `.gitignore` y CI | Pedido del responsable; reemplaza el monorepo | 02/12/2026 |
| D-20 | Subregiones desde las relaciones `admin_level=5` de OSM; en `subregions.json` se excluyen 6 relaciones mal clasificadas y se corrige Caicedo a Occidente, con motivo y fuente | OSM da 131 «municipios» y difiere de la división oficial en un caso | 02/12/2026 |
| D-21 | `terrain/` conserva la batimetría (hasta −507 m en el Caribe); el motor 3D dibuja el mar a nivel 0 (T17). `elevation_m` es la altura en el punto representativo del municipio, no en su cabecera | Dato real sin alterar; evita un hueco en el mapa y rótulos engañosos | 02/12/2026 |
| D-22 | `score` = información disponible: contacto 25, horario 15, dirección 10, descripción o Wikipedia 20, verificado en 24 meses 30 (`check_date` o última edición en OSM). Se rotula «Información disponible» | OSM no tiene calificaciones; aprobado por el responsable | 02/12/2026 |
| D-23 | `Place` incluye `description` (de OSM, opcional) | RF-08 pide descripción breve y la entidad no la tenía | 02/12/2026 |
| D-24 | Los datos que requieren pandas o scikit-learn se generan con el flujo `Generar datos` (GitHub Actions, rama `data-build`) y se revisan antes de integrarlos | Windows bloquea esas librerías en el equipo de desarrollo (BUG-03); aprobado por el responsable | 02/12/2026 |
| D-25 | ML-02 estima solo alojamiento; comida, actividades y transporte usan la mediana de referencia | En esos rubros no hay variables que expliquen el precio; aprobado por el responsable | 02/12/2026 |
| D-26 | ML-01 ordena por similitud coseno más puntaje de información disponible | Solo con similitud encabezaban lugares sin datos y mal etiquetados en OpenStreetMap | 02/12/2026 |
| D-27 | `places/` admite `page_size` hasta 2000 solo con `view=map` (campos mínimos); las tarjetas siguen en 100 y el mapa agrupa marcadores cercanos (T20) | Medellín tiene 1808 lugares; aprobado por el responsable | 02/12/2026 |
| D-28 | Dirección visual «Puertas y balcones de Jardín»; `DESIGN.md` se genera desde la primera interfaz construida | Elegida por el responsable entre las propuestas, antes de T16 | 02/12/2026 |
| D-29 | Las tarjetas (`view=card`) se ordenan por información disponible (`score`) y luego por nombre | Prioriza los lugares más completos; pedido por el responsable | 02/12/2026 |
| D-30 | Presupuesto mientras ML-02 no cumpla CA-10: sin alojamiento; comida (3 platos/persona/día), actividades (1 entrada/persona/día) y transporte (ida y regreso desde Medellín) con la mediana de referencia; el rango son los cuartiles 25 y 75; tarifas de municipio, subregión o departamento (mínimo 3); el nivel solo afectará al alojamiento | Supuestos de implementación de D-25, confirmados por el responsable el 03/12/2026 | 02/12/2026 |
| D-31 | Google Places y Booking quedan autorizadas con clave en `.env` del backend, **sin integrar todavía**. Booking exige ser socio afiliado aprobado. Places prohíbe guardar fotos y nombres, y sus términos de servicio (según resultados de búsqueda; la página oficial no se pudo leer) impiden usarlo con un mapa que no sea de Google. La Custom Search JSON API de Google está cerrada a clientes nuevos y termina el 01/01/2027: se descarta | Condiciones consultadas el 03/12/2026 | 03/12/2026 |
| D-32 | Las fotos de Inicio vienen de Wikimedia Commons (licencias libres) y los textos de Wikipedia; se descargan con `build_emblematic` y se sirven desde nuestro sitio | Sin clave, permite alojarlas y respeta P2 | 03/12/2026 |
| D-33 | La recolección de tarifas de referencia toma de 3 a 5 establecimientos representativos por subregión, con fuente; no se borran las filas ya recogidas. Resuelto en D-36: 9 subregiones × 5 = 45, menos que los 100 registros que exige CA-10 | Pedido del responsable | 03/12/2026 |
| D-34 | SerpApi (`build_featured`): 18 consultas por carga (2 por subregión, ancladas en su pueblo turístico principal), caché en `data/cache/` fuera de Git y tope de 20 nuevas. «Más conocidos» = más reseñas en Google. Los precios son referencias de una noche y no entran en el modelo | Plan gratis de 250 al mes. Solo se publican hechos (nombre, calificación, reseñas, precio); sin textos, fotos ni enlaces de terceros | 03/12/2026 |
| D-35 | Fotos del resto: archivos libres de Wikimedia Commons enlazados desde OSM (`build_photos`). Toda foto se sirve por `photos/<clave>/` del backend, sin guardarla en Git | P2 y CA-11 | 03/12/2026 |
| D-36 | Se retiran los moteles. Opción A del responsable: las 100 filas de alojamiento se conservan para CA-10 y la regla de 3 a 5 por subregión es la selección destacada de la interfaz | Pedido del responsable | 03/12/2026 |
| D-37 | Una foto libre por municipio (imagen principal de Wikidata), revisada a ojo y guardada en `public/municipios/` | No depende de terceros durante la demostración; los lugares casi no tienen fotos libres | 03/12/2026 |
| D-38 | El carrusel avanza cada 4 s, sin botones ni barra; se detiene con cursor, foco o dedo, y con movimiento reducido no avanza y muestra todas las tarjetas | Pedido del responsable. **Se aparta de WCAG 2.2.2**, que pide un control para detenerlo | 03/12/2026 |
| D-39 | Platos e imágenes por categoría: archivos libres de Commons elegidos a mano (`data/seed/gallery.json`), alojados en `public/galeria/`; créditos reunidos y plegados | Casi ningún lugar tiene foto libre propia | 03/12/2026 |
| D-40 | Se retira la reseña propia; la calificación sale de `featured.json` solo para lugares emparejados con el catálogo | Pedido del responsable; sin gastar más cuota | 03/12/2026 |
| D-41 | El mapa no muestra pantalla de carga: aviso pequeño en una esquina, y Inicio pide antes relieve y límites | Pedido del responsable | 03/12/2026 |
| D-42 | SearchApi (`build_ratings`): una consulta `google_hotels` por cada uno de los 24 municipios con más hospedajes, con caché y tope. Solo se guardan hechos en `ratings.json`; sin fotos ni textos | 100 consultas de cortesía; las fotos son de terceros | 03/12/2026 |
| D-43 | El carrusel avanza cada 3,5 s también con «reducir movimiento» (sin deslizar) y con el cursor encima; reemplaza a D-38 | Pedido del responsable para la sustentación. **Se aparta de WCAG 2.2.2** | 03/12/2026 |
| D-44 | Sin franja bajo el mapa: botón «Leyenda y créditos» y «© OpenStreetMap» visible en una esquina | Más altura de mapa y RN-08 | 03/12/2026 |
| D-45 | Fotos y fragmentos de reseñas de hoteles desde Google vía SearchApi, solo en `google_extras.json`: sin autor, 4 y 5 estrellas, máximo 200 caracteres | Pedido del responsable. Las reseñas negativas pueden acusar a personas identificables. **Riesgo:** contenido de terceros en un repositorio público; borrar el archivo lo retira. Reemplaza en esto a D-42 | 03/12/2026 |
| D-46 | El presupuesto suma el hospedaje elegido: precio × (días − 1, mínimo 1) × habitaciones de 2 | El precio es de una sola noche de referencia | 03/12/2026 |
| D-47 | Se quita el rótulo «Imagen ilustrativa»; la aclaración queda en los créditos | Pedido del responsable. **Riesgo:** la imagen puede parecer del lugar | 03/12/2026 |
| D-48 | Opiniones de hoteles y sitios con SerpApi (más cuota), caché en disco y autor abreviado (nombre e inicial); solo 4 y 5 estrellas | Pedido del responsable para la sustentación. **Riesgo:** contenido y nombres de terceros en un repositorio público; borrar `google_extras.json` al dar de baja. Amplía D-45 | 03/12/2026 |

## 17. Resultado esperado

Un repositorio `carriel-3d` con `frontend/` (Feature-Based, con `sdd/` fuera de `src`) y `backend/` (MVT sin BD) que, tras T01–T31, cumple RF-01 a RF-15, RNF-01 a RNF-06, CA-01 a CA-12 y CP-01 a CP-16; desplegado en Vercel y Render; con datos de 4 APIs gratuitas sin clave, atribuidos y con respaldo; y con evidencia de pruebas en [TASKS.md](TASKS.md).
