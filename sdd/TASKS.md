# TASKS.md — Carriel 3D

**Proyecto:** Carriel 3D · Atlas turístico 3D de Antioquia
**Versión:** 1.3 · **Responsable:** Vladimir Durango Vargas · **Fecha:** 02/12/2026
**Deriva de:** [PLAN.md](PLAN.md) §10 (fases) y §5 (rutas) · **Requisitos:** [PROJECT_SPEC.md](PROJECT_SPEC.md) · **Reglas:** [CONSTITUTION.md](CONSTITUTION.md)

## 1. Objetivo

Organizar en 31 tareas (T01–T31) las actividades para desarrollar Carriel 3D, siguiendo el plan técnico y los requisitos aprobados. Responsable de todas las tareas: **Vladimir Durango Vargas**.

## 2. Reglas de ejecución

- Implementar las tareas en el orden acordado (una a la vez) y leer las especificaciones antes de programar.
- No desarrollar nada fuera del alcance (NN-10); revisar todo cambio generado por IA (IA-01 a IA-09).
- Ejecutar las pruebas de la tarea y registrar errores y bloqueos en la sección 9.
- Un commit por tarea: `tipo(alcance): Txx descripción`. Marcar «Completada» solo con evidencia.
- Rutas relativas a la raíz `carriel-3d/`; `FE` = `frontend/src`, `BE` = `backend`.

## 3. Estados de las tareas

**Pendiente** (no iniciada) · **En progreso** · **Bloqueada** (hay impedimento) · **En revisión** (requiere validación) · **Completada** (cumple los criterios).

## 4. Fase 1. Preparación del proyecto

### T01. Crear repositorio y estructura base
**Objetivo:** repositorios `carriel-3d` y `carriel-3d-backend` con la estructura de PLAN §5 y los SDD en `sdd/` del frontend.
**Requisitos:** RNF-04 · **Archivos:** `README.md`, `frontend/sdd/*.md`, `.gitignore`, carpetas vacías con `.gitkeep`
**Actividades:** crear repo en GitHub; crear árbol de carpetas; copiar los 4 SDD a `frontend/sdd/`; crear ramas `main` y `develop`.
**Finalización:** el árbol coincide con PLAN §5 y los 4 SDD están en `frontend/sdd/`.
**Evidencia:** enlace al repositorio y captura del árbol · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T02. Configurar entornos, calidad y CI
**Objetivo:** entornos reproducibles con versiones fijadas y verificación automática.
**Requisitos:** RNF-04 · **Archivos:** `frontend/package.json`, `backend/requirements*.txt`, `.github/workflows/ci.yml`, `.env.example`
**Actividades:** crear entorno virtual de Python y `package.json` (Next.js, Three.js, MUI, Jest); fijar versiones; configurar ESLint, Prettier y Ruff; escribir `ci.yml` (lint + pruebas + auditoría de dependencias).
**Finalización:** `npm run lint`, `npm test`, `ruff check` y `manage.py test` corren sin error en local y en CI.
**Evidencia:** ejecución verde de CI · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T03. Verificar contratos de las APIs gratuitas
**Objetivo:** confirmar que API-01 a API-04 responden sin clave y fijar sus formatos.
**Requisitos:** RF-14, RNF-06, NN-04 · **Archivos:** `backend/apps/core/tests.py`, `backend/README.md`
**Actividades:** escribir una prueba de contrato por API (Overpass, Wikipedia, Open-Meteo, Terrain Tiles) con User-Agent identificado; guardar una respuesta de ejemplo; anotar límites y licencias en el README.
**Finalización:** las 4 APIs devuelven datos válidos para Antioquia sin registro ni clave.
**Evidencia:** salida de las pruebas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T04. Esqueleto del backend y despliegue en Render
**Objetivo:** Django sin BD con `health/`, página de estado (Template), errores JSON y CORS, desplegado.
**Requisitos:** RNF-02, RNF-04 · **Archivos:** `BE/carriel/settings.py`, `BE/apps/core/*`, `BE/templates/base.html`, `BE/templates/core/status.html`, `BE/render.yaml`
**Actividades:** crear proyecto con `DATABASES = {}` y sin `auth`/`admin`/`sessions`; implementar `core` (cliente HTTP, caché, manejador de errores, throttle); crear la plantilla de estado; configurar whitenoise, gunicorn, CORS y variables; desplegar en Render.
**Finalización:** `GET /api/v1/health/` responde 200 en Render y `/` muestra la página de estado.
**Evidencia:** URL de Render y captura · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T05. Esqueleto del frontend y despliegue en Vercel
**Objetivo:** Next.js con las dos rutas `/` y `/mapa`, tema MUI y layout, desplegado.
**Requisitos:** RF-01 (base), RNF-04 · **Archivos:** `FE/app/layout.jsx`, `FE/app/page.jsx`, `FE/app/mapa/page.jsx`, `FE/app/not-found.jsx`, `FE/shared/styles/theme.js`
**Actividades:** crear app Next.js; crear `app/` según PLAN §5; definir tema y layout; hacer que `not-found` redirija a `/`; desplegar en Vercel con `NEXT_PUBLIC_API_BASE_URL`.
**Finalización:** `/` y `/mapa` cargan en producción y cualquier otra ruta vuelve a `/`.
**Evidencia:** URL de Vercel y captura · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

## 5. Fase 2. Desarrollo del backend (datos y ML)

### T06. Geodata: límites y municipios
**Objetivo:** 125 municipios y 9 subregiones servidos como GeoJSON simplificado.
**Requisitos:** RF-02, RF-04, RN-01 · **Módulo:** `geodata` · **Archivos:** `BE/apps/geodata/services/boundaries.py`, `…/management/commands/build_geodata.py`, `BE/data/seed/subregions.json`, `BE/data/processed/boundaries.geojson`
**Actividades:** consultar límites con API-01; simplificar con shapely; asociar cada municipio a su subregión (`subregions.json`); exponer `boundaries/` y `municipalities/`.
**Finalización:** 125 municipios en 9 subregiones y `boundaries/` ≤1,7 MB comprimido.
**Evidencia:** prueba que cuenta municipios y tamaño de la respuesta · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T07. Geodata: terreno real
**Objetivo:** rejilla de elevación de Antioquia a partir de Terrain Tiles.
**Requisitos:** RF-02, RNF-01 · **Módulo:** `geodata` · **Archivos:** `BE/apps/geodata/services/terrain.py`, `BE/data/processed/terrain.json`
**Actividades:** descargar teselas Terrarium del bbox de Antioquia; decodificar elevación `(R*256+G+B/256)-32768`; remuestrear a ~256×256 Int16; exponer `terrain/` con bbox, mínimo y máximo.
**Finalización:** la rejilla refleja alturas reales (valores mínimo y máximo plausibles para Antioquia) y pesa ≤300 KB.
**Evidencia:** prueba de decodificación y tamaño · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T08. Places: ETL de lugares y filtros
**Objetivo:** `places.json` con hospedajes, sitios, actividades y restaurantes vigentes, y su endpoint filtrable.
**Requisitos:** RF-05, RF-07, RF-08, RF-14, RN-05, RN-09 · **Módulo:** `places` · **Archivos:** `BE/apps/places/services/{overpass_pois,freshness,filters}.py`, `…/management/commands/build_places.py`, `BE/apps/places/{models,views,urls}.py`
**Actividades:** consultar API-01 por subregión; limpiar y deduplicar con pandas; descartar cerrados y calcular `freshness` y `score`; implementar filtros y `view=map|card` con paginación; validar parámetros.
**Finalización:** ningún lugar con etiquetas de cierre en `places.json`; los filtros combinados devuelven resultados correctos.
**Evidencia:** pruebas de `freshness` y `filters` · **Responsable:** Vladimir Durango Vargas · **Estado:** En revisión

### T09. Places: refresco en vivo con respaldo
**Objetivo:** actualizar lugares de un municipio desde Overpass sin romper los límites de uso.
**Requisitos:** RF-14 · **Módulo:** `places` · **Archivos:** `BE/apps/places/services/live_refresh.py`, `BE/apps/core/cache.py`
**Actividades:** refresco por municipio con caché 24 h; máximo 1 consulta simultánea y 100/día; ante fallo, snapshot con `data_status` y `as_of`.
**Finalización:** con Overpass simulado caído, el endpoint responde `snapshot` con fecha.
**Evidencia:** prueba con mock de fallo (CP-14) · **Responsable:** Vladimir Durango Vargas · **Estado:** En revisión

### T10. Culture: cultura y platos típicos
**Objetivo:** resumen cultural y platos por municipio o subregión.
**Requisitos:** RF-10, RN-07 · **Módulo:** `culture` · **Archivos:** `BE/apps/culture/services/wikipedia.py`, `BE/data/seed/{gastronomy,culture_seed}.json`, `BE/apps/culture/{models,views,urls}.py`
**Actividades:** consultar API-02 (es) con User-Agent; usar `culture_seed.json` si no hay artículo; curar `gastronomy.json` con fuente y licencia; exponer `municipalities/{id}/culture/`.
**Finalización:** los 125 municipios devuelven cultura (Wikipedia o semilla) y platos de su subregión.
**Evidencia:** prueba que recorre los 125 municipios · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T11. Geodata: clima y ficha del municipio
**Objetivo:** clima actual y de 7 días, y ficha con conteos por tipo de lugar.
**Requisitos:** RF-09 · **Módulo:** `geodata` · **Archivos:** `BE/apps/geodata/services/weather.py`, `BE/apps/geodata/views.py`
**Actividades:** consumir API-03 por centroide con caché 1 h; construir `municipalities/{id}/` con conteos; incluir atribución CC BY 4.0.
**Finalización:** la ficha de Medellín devuelve clima y conteos.
**Evidencia:** prueba con respuesta simulada · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T12. Reviews: reseñas semilla
**Objetivo:** reseñas de hospedajes con fuente y promedio.
**Requisitos:** RF-11, RN-07, NN-09 · **Módulo:** `reviews` · **Archivos:** `BE/data/seed/reviews_seed.json`, `BE/apps/reviews/services/seed_reader.py`, `BE/apps/reviews/{models,views,urls}.py`
**Actividades:** definir esquema con `source` e `is_demo`; cargar reseñas propias del equipo o con licencia abierta (DEMO si no); calcular promedio; exponer `places/{id}/reviews/`.
**Finalización:** toda reseña tiene `source`; las de prueba están rotuladas DEMO.
**Evidencia:** prueba de validación del esquema · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T13. Recommender: ML-01 por contenido
**Objetivo:** lugares similares y recomendaciones por intereses.
**Requisitos:** RF-13, RN-10, RN-11 · **Módulo:** `recommender` · **Archivos:** `BE/apps/recommender/ml/{features,content_based}.py`, `…/management/commands/train_models.py`, `BE/apps/recommender/views.py`
**Actividades:** construir texto por lugar (nombre, categoría, etiquetas); entrenar TF-IDF y similitud coseno; mapear intereses a etiquetas; devolver motivo; guardar `.joblib`.
**Finalización:** para «naturaleza», ≥3 de los 5 primeros tienen esa etiqueta (CA-09).
**Evidencia:** prueba de CA-09 y salida de `train_models` · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T14. Recommender: ML-02 tarifas y presupuesto
**Objetivo:** estimar tarifas y presupuesto en COP, rotulados «Estimado».
**Requisitos:** RF-12, RN-06, CA-10 · **Módulo:** `recommender` · **Archivos:** `BE/data/seed/tariffs_reference.csv`, `BE/apps/recommender/ml/tariff_model.py`, `BE/apps/recommender/services/budget.py`
**Actividades:** reunir ≥100 tarifas con fecha y fuente; entrenar Ridge solo para alojamiento (tipo, estrellas, subregión, temporada); mediana de referencia para comida, actividades y transporte (D-25); validación cruzada de 5 particiones; calcular `price_min/max` en `places.json`; exponer `budget/estimate/`.
**Finalización:** error relativo medio de alojamiento ≤25 % y el desglose suma el total.
**Evidencia:** MAPE impreso y pruebas de `budget` · **Responsable:** Vladimir Durango Vargas · **Estado:** Bloqueada

## 6. Fase 3. Interfaz e integración

### T15. Shared: cliente API, estado y estados de UI
**Objetivo:** base transversal del frontend.
**Requisitos:** RF-14, RF-15 · **Archivos:** `FE/shared/services/apiClient.js`, `FE/shared/contexts/MapStateContext.jsx`, `FE/shared/hooks/useApi.js`, `FE/shared/components/{LoadingState,ErrorState,EmptyState,AttributionFooter,DataFreshnessBadge}.jsx`
**Actividades:** cliente con reintentos y caché en memoria; contexto con `useReducer`; componentes de estado; pie de atribuciones; utilidades `normalizeText` y `formatCop`.
**Finalización:** componentes y utilidades con pruebas verdes.
**Evidencia:** salida de Jest · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T16. Home: pantalla Inicio
**Objetivo:** explicar la página y llevar al mapa.
**Requisitos:** RF-01, RN-08 · **Archivos:** `FE/features/home/pages/HomePage.jsx`, `FE/features/home/components/*`, `FE/app/page.jsx`
**Actividades:** hero y lema; 3 pasos y qué incluye; atribuciones; botón «Explorar el mapa 3D»; diseño responsive.
**Finalización:** CP-01 se cumple en escritorio y móvil.
**Evidencia:** capturas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T17. Map3d: escena y terreno con relieve real
**Objetivo:** escena Three.js con terreno de `terrain/` y subregiones coloreadas.
**Requisitos:** RF-02, RNF-01 · **Archivos:** `FE/features/map3d/engine/{sceneSetup,terrainMesh,regionTexture,boundaries}.js`, `FE/features/map3d/components/MapCanvas.jsx`, `FE/features/map3d/hooks/useThreeScene.js`
**Actividades:** montar escena y luces; desplazar la malla con la rejilla; pintar textura de subregiones y límites; barra de progreso; liberar recursos al desmontar.
**Finalización:** el mapa carga ≤5 s mostrando 9 subregiones y relieve.
**Evidencia:** captura y medición de tiempo (CP-02) · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T18. Map3d: cámara y controles
**Objetivo:** rotar, acercar, desplazar, teclado, táctil, vuelo y reinicio.
**Requisitos:** RF-03 · **Archivos:** `FE/features/map3d/engine/cameraRig.js`, `FE/features/map3d/components/CameraControls.jsx`
**Actividades:** controles con amortiguación; límites de distancia y ángulo; teclas y gestos táctiles; función `flyTo`; botón «Reiniciar».
**Finalización:** CP-03 se cumple sin saltos de cámara.
**Evidencia:** video corto o captura · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T19. Map3d: selección de municipios
**Objetivo:** seleccionar y resaltar municipios con el mapa.
**Requisitos:** RF-04 · **Archivos:** `FE/features/map3d/engine/{picking,geo}.js`, `FE/features/map3d/hooks/useMapSelection.js`
**Actividades:** raycast sobre el terreno; convertir a lat/lon; punto en polígono; resaltar repintando la textura; emitir el municipio al contexto; pasar el cursor muestra el nombre.
**Finalización:** clic en Medellín abre su panel (CP-04).
**Evidencia:** pruebas de `geo.js` y captura · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T20. Map3d: marcadores, agrupación y capas
**Objetivo:** marcadores por tipo y control de capas.
**Requisitos:** RF-05, RF-15 · **Archivos:** `FE/features/map3d/engine/markers.js`, `FE/features/map3d/components/{LayersPanel,Legend}.jsx`
**Actividades:** `InstancedMesh` por tipo con íconos y colores; agrupación por celdas según zoom; etiquetas cercanas; interruptores de capas y relieve exagerado; persistir capas en `localStorage`.
**Finalización:** CP-05 y CP-15 se cumplen con ≥30 FPS.
**Evidencia:** medición de FPS y captura · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T21. Search: buscador y filtros
**Objetivo:** búsqueda con autocompletado y filtros combinables sincronizados con la URL.
**Requisitos:** RF-06, RF-07 · **Archivos:** `FE/features/search/components/{SearchBar,FilterPanel}.jsx`, `FE/features/search/hooks/useFilters.js`, `FE/features/search/services/searchApi.js`
**Actividades:** autocompletado local sin tildes (≤300 ms); filtros de tipo, subregión, precio, puntaje e intereses; contador y «Limpiar»; serializar en la URL.
**Finalización:** CA-04 y CA-05 se cumplen.
**Evidencia:** pruebas del reductor y CP-06, CP-07 · **Responsable:** Vladimir Durango Vargas · **Estado:** En revisión

### T22. Places: tarjetas, panel y ficha
**Objetivo:** tarjetas de lugares y ficha con pestañas.
**Requisitos:** RF-08, RF-09, RF-14 · **Archivos:** `FE/features/places/components/{PlaceCard,PlaceDetail,MunicipalityTabs,FreshnessBadge}.jsx`, `FE/features/places/hooks/usePlaces.js`
**Actividades:** `PlaceCard` con precio «Estimado», puntaje, fuente y vigencia; panel lateral y hoja inferior en móvil; 7 pestañas; estados vacío/error.
**Finalización:** CA-03 y CA-06 se cumplen para Medellín.
**Evidencia:** captura y CP-08, CP-09 · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T23. Culture: cultura, platos y clima
**Objetivo:** pestañas Cultura, Gastronomía y Clima.
**Requisitos:** RF-09, RF-10, RN-08 · **Archivos:** `FE/features/culture/components/{CulturePanel,DishList,WeatherPanel}.jsx`, `FE/features/culture/hooks/useCulture.js`
**Actividades:** mostrar resumen con fuente y licencia; lista de platos; clima con atribución; estados de error.
**Finalización:** CP-10 se cumple.
**Evidencia:** captura · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T24. Reviews: reseñas y reseña propia
**Objetivo:** ver reseñas con promedio y añadir una reseña local.
**Requisitos:** RF-11, RN-07 · **Archivos:** `FE/features/reviews/components/{ReviewList,ReviewForm}.jsx`, `FE/features/reviews/services/localReviews.js`
**Actividades:** lista con fuente, fecha y etiqueta DEMO/local; formulario validado; guardado en `localStorage` con manejo de bloqueo.
**Finalización:** CP-11 se cumple y sin `localStorage` no se rompe la UI.
**Evidencia:** pruebas de `localReviews` y CP-11 · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T25. Budget: presupuesto estimado
**Objetivo:** formulario y desglose del presupuesto.
**Requisitos:** RF-12, RN-06 · **Archivos:** `FE/features/budget/components/{BudgetForm,BudgetBreakdown}.jsx`, `FE/features/budget/hooks/useBudget.js`
**Actividades:** campos de días, personas y nivel con validación; llamar a `budget/estimate/`; mostrar rango y desglose «Estimado» en COP.
**Finalización:** CP-12 se cumple.
**Evidencia:** captura y prueba de validación · **Responsable:** Vladimir Durango Vargas · **Estado:** En revisión

### T26. Integración: recomendaciones, respaldo sin WebGL y errores
**Objetivo:** flujo completo de punta a punta y degradación elegante.
**Requisitos:** RF-13, RF-14, RNF-05 · **Archivos:** `FE/features/places/components/SimilarPlaces.jsx`, `FE/features/map3d/pages/MapPage.jsx`, `FE/features/map3d/components/ListFallback.jsx`
**Actividades:** conectar recomendaciones con su motivo; vista de lista si no hay WebGL; `ErrorBoundary` por feature; aviso de datos en snapshot; reintentos por arranque en frío.
**Finalización:** CP-13, CP-14 y CP-16 se cumplen.
**Evidencia:** capturas y pruebas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

## 7. Fase 4. Pruebas

### T27. Pruebas del backend
**Objetivo:** cobertura ≥70 % en servicios y ML.
**Requisitos:** RNF-04 · **Archivos:** `BE/apps/*/tests.py`
**Actividades:** completar pruebas unitarias e integración con servicios simulados (200, 400, 404, 429, timeout); medir cobertura.
**Finalización:** `manage.py test` verde y cobertura ≥70 %.
**Evidencia:** informe de cobertura · **Responsable:** Vladimir Durango Vargas · **Estado:** Pendiente

### T28. Pruebas del frontend
**Objetivo:** lógica y componentes críticos probados.
**Requisitos:** RNF-04 · **Archivos:** `FE/**/*.test.js(x)`
**Actividades:** probar `geo.js`, filtros, utilidades, `localReviews` y componentes con `apiClient` simulado; medir cobertura.
**Finalización:** `npm test` verde y cobertura ≥70 % en lógica.
**Evidencia:** informe de Jest · **Responsable:** Vladimir Durango Vargas · **Estado:** Pendiente

### T29. Pruebas funcionales, rendimiento y accesibilidad
**Objetivo:** comprobar el cumplimiento de RF, RNF y CA.
**Requisitos:** RF-01 a RF-15, RNF-01, RNF-03, RNF-05, CA-01 a CA-12
**Actividades:** ejecutar CP-01 a CP-16 en escritorio y móvil; Lighthouse y FPS; revisar contraste y teclado; verificar CA-11 (sin claves ni BD); documentar y corregir defectos; repetir las pruebas afectadas.
**Finalización:** CP-01 a CP-16 aprobados y sin errores críticos pendientes.
**Evidencia:** matriz de pruebas con resultados · **Responsable:** Vladimir Durango Vargas · **Estado:** Pendiente

## 8. Fase 5. Documentación y entrega

### T30. Preparar documentación
**Objetivo:** que otra persona pueda instalar, ejecutar y entender el proyecto.
**Requisitos:** RNF-04 · **Archivos:** `README.md`, `frontend/README.md`, `backend/README.md`
**Actividades:** documentar instalación, variables de entorno, comandos `build_geodata`, `build_places`, `train_models`; explicar funcionalidades, APIs y atribuciones; registrar limitaciones conocidas.
**Finalización:** un tercero levanta el proyecto siguiendo solo el README.
**Evidencia:** README revisado · **Responsable:** Vladimir Durango Vargas · **Estado:** Pendiente

### T31. Preparar entrega final
**Objetivo:** producción estable y demostración.
**Requisitos:** PROJECT_SPEC §24 · **Archivos:** todo el repositorio
**Actividades:** revisar requisitos y restricciones; verificar Render y Vercel; organizar el repositorio (`main` etiquetado `v1.0`); preparar la demostración (Inicio → Mapa → Medellín); entregar evidencias.
**Finalización:** checklist de la sección 11 completo.
**Evidencia:** enlaces de producción y etiqueta `v1.0` · **Responsable:** Vladimir Durango Vargas · **Estado:** Pendiente

## 9. Registro de errores

| ID | Error | Tarea relacionada | Estado |
|---|---|---|---|
| BUG-01 | Anillo de foco invisible en el botón relleno | T05 | Corregido |
| BUG-02 | `color="text.secondary"` ignorado por MUI 9 | T05 | Corregido |
| BUG-03 | Control de aplicaciones de Windows bloqueó las DLL de pandas y scikit-learn; horas después cargaban, sin causa conocida (puede repetirse; alternativa D-24) | T08, T13, T14 | En observación |

## 10. Registro de avance

| ID | Tarea | Fase | Estado | Evidencia |
|---|---|---|---|---|
| T01 | Repositorio y estructura base | 1 | Completada | github.com/Vlacho-art/carriel-3d y carriel-3d-backend, ramas `main` y `develop` |
| T02 | Entornos, calidad y CI | 1 | Completada | CI en verde: Actions 46979441986 (frontend) y 46979476744 (backend) |
| T03 | Contratos de APIs gratuitas | 1 | Completada | 4 pruebas de contrato OK; `api_samples.json` |
| T04 | Esqueleto backend y Render | 1 | Completada | https://carriel-3d-api.onrender.com: `health/` 200, página de estado, errores JSON y CORS verificados |
| T05 | Esqueleto frontend y Vercel | 1 | Completada | https://carriel-3d-two.vercel.app: `/` y `/mapa` cargan; otra ruta vuelve a `/` |
| T06 | Geodata: límites | 2 | Completada | 125 municipios, 9 subregiones, 317 KB comprimidos; en `develop` |
| T07 | Geodata: terreno | 2 | Completada | Rejilla 256×256, 175 KB, −507 a 3785 m; en `develop` |
| T08 | Places: ETL y filtros | 2 | En revisión | 4275 lugares; pruebas OK en Linux (Actions). Falta precio (T14) para cerrar |
| T09 | Places: refresco en vivo | 2 | En revisión | CP-14 y límites probados con Overpass simulado; falta ver una respuesta en vivo real |
| T10 | Culture: cultura y platos | 2 | Completada | Prueba de los 125 municipios; platos de todo Antioquia (sin distinción por subregión) |
| T11 | Geodata: clima y ficha | 2 | Completada | Pruebas con respuesta simulada OK y consulta real de Medellín; local, sin subir |
| T12 | Reviews: semilla | 2 | Completada | Pruebas del esquema y `places/{id}/reviews/`; lista vacía por decisión del responsable |
| T13 | ML-01 por contenido | 2 | Completada | CA-09 probada; `train_models`: 4275 lugares |
| T14 | ML-02 tarifas y presupuesto | 2 | Bloqueada | Camino 1 aprobado: reunir 30 filas de alojamiento comparables y medir antes de rehacer las 100; `budget/estimate/` ya responde sin alojamiento (D-30) |
| T15 | Shared: API, estado, UI | 3 | Completada | Jest 20 pruebas; lint y build; contraste AA y detector de Impeccable sin hallazgos |
| T16 | Home | 3 | Completada | CP-01 con prueba; capturas 1440, 390 y 360 px; auditoría 16/20 |
| T17 | Map3d: escena y terreno | 3 | Completada | CP-02 local con GPU integrada: 1,6 s en computador (backend local); falta medir en producción (T29) |
| T18 | Map3d: cámara | 3 | Completada | CP-03 en Chrome (arrastre, rueda, flechas, pellizco emulado, «Reiniciar»), 60 FPS en GPU integrada; falta celular real |
| T19 | Map3d: selección | 3 | Completada | Pruebas de geo y selección; CP-04 con clic en Medellín en Chrome; la ficha es de T23 y la elección por teclado llega con el buscador |
| T20 | Map3d: marcadores y capas | 3 | Completada | CP-05 y CP-15 en Chrome con 4.275 lugares; 60 FPS en GPU integrada (computador); celular solo emulado |
| T21 | Search: buscador y filtros | 3 | En revisión | CP-06, CP-07 y CA-04 en Chrome; CA-05 pendiente: sin precios estimados (T14) ni tarjetas (T22) |
| T22 | Places: tarjetas y ficha | 3 | Completada | CA-03, CA-06, CP-08 y CP-09 en Chrome; precios «aún no disponible» hasta T14 |
| T23 | Culture: UI | 3 | Completada | CP-10 y clima en vivo en Chrome para Medellín (computador y celular emulado); el navegador solo contacta nuestros dominios |
| T24 | Reviews: UI | 3 | Completada | Pruebas de localReviews (incluido almacenamiento bloqueado) y CP-11 en Chrome; faltan las reseñas del servidor (T12) |
| T25 | Budget: UI | 3 | En revisión | CP-12 en Chrome y prueba de validación; el desglose no incluye alojamiento (T14) |
| T26 | Integración y respaldos | 3 | Completada | CP-13 y CP-16 en Chrome; CP-14 con la prueba `test_overpass_down_serves_snapshot_with_date`; Safari, Firefox y celular real sin probar |
| T27 | Pruebas backend | 4 | Pendiente | — |
| T28 | Pruebas frontend | 4 | Pendiente | — |
| T29 | Pruebas funcionales | 4 | Pendiente | — |
| T30 | Documentación | 5 | Pendiente | — |
| T31 | Entrega final | 5 | Pendiente | — |
| T32 | Home: carrusel y galería | T05 | Completada | Prueba RF-16 y capturas; el navegador solo consulta nuestro sitio |

## 11. Checklist final del proyecto

- [ ] Todas las tareas T01–T31 están completadas.
- [ ] Se cumplen los requisitos funcionales RF-01 a RF-15.
- [ ] Se respetan los requisitos no funcionales RNF-01 a RNF-06 y las restricciones NN-01 a NN-10.
- [ ] Las pruebas están documentadas (CP-01 a CP-16).
- [ ] Se verificaron los criterios de aceptación CA-01 a CA-12.
- [ ] No existen errores críticos pendientes.
- [ ] El repositorio está organizado y los SDD siguen en `frontend/sdd/`.
- [ ] La documentación está actualizada.

## 12. Resultado final

**Estado del proyecto:** Pendiente · **Funcionalidades completadas:** 0 de 15 · **Pruebas realizadas:** 0 de 16 · **Errores pendientes:** 0
**Observaciones:** documento listo para iniciar en T01 una vez aprobados CONSTITUTION y PLAN.

### T32. Home: carrusel y galería con fotos libres
**Objetivo:** imágenes reales de Antioquia en Inicio.
**Requisitos:** RF-16, P2, NN-09 · **Archivos:** `BE/apps/culture/management/commands/build_emblematic.py`, `FE/features/home/components/{EmblemCarousel,TownGallery,PlaceText,PhotoCredit}.jsx`
**Actividades:** descargar fotos con licencia libre y su crédito; carrusel sin avance automático; galería; enlaces al mapa.
**Finalización:** toda foto muestra autor, licencia y origen; el navegador solo consulta nuestro sitio.
**Evidencia:** prueba y capturas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T33. Destacados, fotos y motivos de similitud
**Objetivo:** mostrar lo más conocido de cada subregión con fotos, sin gastar cuota por visita.
**Requisitos:** RF-17, RF-13, CA-11 · **Archivos:** `BE/apps/places/services/{serpapi,featured,photos,media}.py`, `FE/features/places/components/{FeaturedPlaces,PlacePhoto}.jsx`
**Actividades:** carga con caché; fotos libres desde OSM; proxy de fotos; retirar moteles; motivos con categoría, intereses y distancia.
**Finalización:** ninguna visita consulta SerpApi; el navegador solo habla con el backend.
**Evidencia:** pruebas y capturas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T34. Fotos de municipios y carrusel automático
**Objetivo:** imágenes visibles en Inicio y en el panel del mapa.
**Requisitos:** RF-16, RF-18, CA-11 · **Archivos:** `BE/apps/culture/management/commands/build_town_photos.py`, `FE/shared/components/TownPhoto.jsx`, `FE/features/home/components/useAutoplay.js`
**Finalización:** foto con crédito o respaldo; el carrusel se puede detener.
**Evidencia:** pruebas y capturas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T35. Rediseño de Inicio, imágenes por categoría y calificaciones de solo lectura
**Requisitos:** RF-01, RF-11, RF-16, RF-19 · **Reemplaza:** la reseña propia de T24
**Evidencia:** pruebas y capturas en 1440 y 390 px · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T36. Mapa sin franja, carrusel continuo y SearchApi
**Requisitos:** RF-11, RF-16, RN-08 · **Archivos:** `BE/apps/places/services/searchapi.py`, `FE/features/map3d/components/MapInfo.jsx`
**Evidencia:** pruebas y capturas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T37. Reseñas públicas, hospedaje en el presupuesto y tarjetas limpias
**Requisitos:** RF-11, RF-12, RF-19 · **Archivos:** `BE/apps/places/services/extras.py`, `BE/apps/recommender/services/lodging.py`, `FE/features/budget/components/LodgingSelect.jsx`
**Evidencia:** pruebas y capturas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada

### T38. Opiniones públicas visibles en hoteles y sitios
**Requisitos:** RF-11 · **Archivos:** `BE/apps/places/management/commands/build_reviews.py`, `FE/features/reviews/`, `FE/features/places/components/FeaturedPlaces.jsx`
**Evidencia:** pruebas y capturas · **Responsable:** Vladimir Durango Vargas · **Estado:** Completada
