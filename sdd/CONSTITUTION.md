# CONSTITUTION.md — Carriel 3D

**Proyecto:** Carriel 3D · Atlas turístico 3D de Antioquia
**Versión:** 1.4
**Responsable:** Vladimir Durango Vargas
**Fecha:** 02/12/2026
**Estado:** Aprobado

> Cadena SDD: **CONSTITUTION.md** → [PROJECT_SPEC.md](PROJECT_SPEC.md) → [PLAN.md](PLAN.md) → [TASKS.md](TASKS.md)

## 1. Propósito

Este documento fija los principios, tecnologías, convenciones y restricciones que deben respetarse durante todo el desarrollo de **Carriel 3D**, una página web de turismo que muestra un mapa 3D de Antioquia (únicamente este departamento) con hospedajes, sitios por conocer, actividades, platos típicos, cultura, reseñas y presupuesto.
Las reglas aplican al desarrollador y a las IA usadas (Gemini, ChatGPT, Claude). Ningún otro documento puede contradecirlas.

## 2. Tecnologías obligatorias

| Tecnología | Uso dentro del proyecto |
|---|---|
| Python 3.12+ | Único lenguaje del backend |
| Django (arquitectura MVT) | API REST JSON, vistas y plantilla de estado, sin base de datos |
| scikit-learn, pandas, numpy | Machine Learning y procesamiento por lotes de datos abiertos (Big Data a escala académica) |
| requests, Pillow, shapely | Llamadas HTTP, lectura de teselas de elevación, simplificación de geometrías |
| JavaScript (ES2022) | Único lenguaje del frontend |
| Next.js (React) | Frontend con estructura Feature-Based; rutas `/` y `/mapa` |
| Three.js | Mapa 3D construido desde cero |
| MUI (`@mui/material`, `@mui/icons-material`) | Componentes de interfaz e íconos |
| APIs gratuitas sin clave | Overpass/OpenStreetMap, Wikipedia REST, Open-Meteo, AWS Terrain Tiles (detalle en PROJECT_SPEC §7) |
| Git + GitHub / VS Code | Control de versiones / editor |
| Render / Vercel | Despliegue del backend / del frontend |
| Gemini, ChatGPT, Claude | Asistentes de desarrollo; nunca forman parte de la ejecución |

Ejemplo: Python + scikit-learn recomiendan lugares similares; Next.js solo los muestra.

## 3. Principios de desarrollo

- **P1 Organización:** frontend Feature-Based (`src/features/*` + `src/shared`) y backend MVT (`apps/*`). Un archivo, una responsabilidad; máximo 300 líneas por archivo de código.
- **P2 Separación de responsabilidades:** la interfaz no contiene lógica de negocio ni ML. El navegador solo habla con el backend propio, nunca con APIs externas. En Django: vista delgada → servicio → modelo.
- **P3 Manejo de errores:** toda llamada externa lleva tiempo límite, caché y respaldo (snapshot local). Los errores del API usan un formato JSON uniforme y la interfaz siempre muestra un estado (cargando, vacío, error).
- **P4 Documentación:** los cuatro archivos SDD en `frontend/sdd/` son la fuente de verdad. Las funciones públicas llevan JSDoc o docstring; cada carpeta raíz tiene README.
- **P5 Pruebas y validación:** todo requisito (RF) tiene al menos una prueba (matriz en PLAN §11). Sin evidencia no hay tarea completada.

## 4. Convenciones de programación

**Nombres de archivos:** componentes `PascalCase.jsx`; hooks `useNombre.js`; utilidades `camelCase.js`; Python `snake_case.py`; carpetas en minúscula; documentos SDD en MAYÚSCULAS.md.
**Variables y funciones:** JS `camelCase`, componentes `PascalCase`, constantes `UPPER_SNAKE`; Python `snake_case`, clases `PascalCase`. Identificadores en inglés; textos visibles, comentarios y commits en español; campos JSON en `snake_case`.
**Organización del código:** una feature solo importa de `shared`, nunca de otra feature. En el backend, `models.py` contiene dataclasses de dominio (sin ORM); la lógica vive en `services/`; las vistas solo validan y responden.
**Comentarios y documentación:** comentar el porqué, no el qué; sin código comentado; todo dato externo documenta su fuente y licencia.

## 5. Restricciones no negociables

El proyecto **NO** debe:

- **NN-01** Usar base de datos (ni SQLite, ni ORM, ni migraciones). Los datos viven en archivos versionados y en caché de memoria.
- **NN-02** Mostrar información de otros departamentos: solo Antioquia.
- **NN-03** Tener más de dos pantallas: *Inicio* (explica la página) y *Mapa 3D* (toda la información).
- **NN-04** Usar APIs o servicios que exijan registro o clave (Tripadvisor, Mapbox, Cesium Ion y similares). **Excepción autorizada** (v1.2, aprobada por la profesora según informa el responsable): Google Places y Booking, solo desde el backend, con la clave en `.env` y cumpliendo las condiciones de cada proveedor (PLAN D-31). **SerpApi** (v1.3) se usa solo en la carga offline de destacados, con caché y tope de consultas (PLAN D-34); ninguna visita la llama. **SearchApi** (v1.4): igual que SerpApi, solo en la carga offline (PLAN D-42).
- **NN-05** Escribir lógica de servidor en otro lenguaje que no sea Python; el backend es solo Python con Machine Learning.
- **NN-06** Mezclar frameworks de interfaz: se usa Next.js/React; Vue.js queda excluido.
- **NN-07** Reutilizar el HTML de referencia ni mapas 3D de terceros: el mapa se construye desde cero (la referencia solo orienta el diseño).
- **NN-08** Incluir inicio de sesión, cuentas o datos personales.
- **NN-09** Inventar datos o reseñas: todo dato lleva `source`; el contenido de demostración se rotula «DEMO».
- **NN-10** Incorporar funcionalidades fuera de PROJECT_SPEC sin aprobación (ver §9).

## 6. Reglas de seguridad y privacidad

- **Proteger:** `.env` fuera de Git (solo `.env.example`, sin valores). Variables permitidas: `DJANGO_SECRET_KEY`, orígenes CORS, User-Agent, URL de Overpass y las claves de la excepción de NN-04 (`GOOGLE_PLACES_API_KEY`, `BOOKING_API_TOKEN`, `BOOKING_AFFILIATE_ID`), solo en el backend. Desde v1.3 también `SERPAPI_API_KEY`. Desde v1.4 también `SEARCHAPI_API_KEY`.
- **No almacenar:** datos personales, ubicación del usuario ni cuentas. Solo `localStorage` para las reseñas propias y preferencias de capas.
- **Validar:** todos los parámetros de consulta (tipos, rangos y listas permitidas) en el backend; contenido externo escapado antes de mostrarse (prohibido `dangerouslySetInnerHTML`).
- **Servicios externos:** solo los listados en PROJECT_SPEC §7, llamados desde el backend con User-Agent identificado, caché con vigencia y atribución visible (OSM ODbL, Wikipedia CC BY-SA, Open-Meteo CC BY 4.0).
- **Entorno:** HTTPS, `DEBUG=False` en producción, CORS limitado al dominio de Vercel. Uso académico y no comercial (condición de Open-Meteo y Overpass).

## 7. Reglas para trabajar con IA

La IA debe:

- **IA-01** Leer CONSTITUTION.md, PROJECT_SPEC.md, PLAN.md y TASKS.md antes de implementar.
- **IA-02** Respetar las tecnologías y la arquitectura aprobadas (Feature-Based / MVT).
- **IA-03** Implementar una tarea de TASKS.md a la vez, citando el RF y la tarea (Txx).
- **IA-04** No inventar funcionalidades, datos, endpoints ni reseñas.
- **IA-05** No crear archivos nuevos si el cambio cabe en uno existente: buscar primero; si hay que crear, hacerlo en la carpeta correcta del PLAN §5.
- **IA-06** Seguir trabajando aunque existan cambios sin confirmar (los commits se hacen al terminar la tarea) y no tocar archivos con cambios pendientes salvo que la tarea lo requiera.
- **IA-07** Explicar los cambios realizados e informar dudas o contradicciones antes de continuar.
- **IA-08** No añadir dependencias, claves ni servicios sin justificarlo en PLAN §16.
- **IA-09** No declarar pruebas exitosas sin evidencia (salida del comando, captura o enlace).

## 8. Control de versiones

**Herramienta:** Git + GitHub, dos repositorios independientes: [`carriel-3d`](https://github.com/Vlacho-art/carriel-3d) (frontend y `sdd/`) y [`carriel-3d-backend`](https://github.com/Vlacho-art/carriel-3d-backend) (backend). En estos documentos, `frontend/` y `backend/` nombran la raíz de cada uno.
- **Commits:** `tipo(alcance): Txx descripción en español` (ej. `feat(map3d): T17 terreno con relieve real`). Un commit por tarea terminada.
- **Ramas:** `main` (estable, despliega), `develop` (integración), `feature/Txx-nombre`.
- **Integración:** merge a `develop` al cerrar cada tarea; a `main` al cerrar cada fase del PLAN.

## 9. Gestión de cambios

Cuando sea necesario cambiar una regla:
1. Registrar el cambio propuesto (PROJECT_SPEC §25).
2. Explicar la justificación.
3. Evaluar las consecuencias en PROJECT_SPEC, PLAN y TASKS.
4. Obtener aprobación del responsable.
5. Actualizar los documentos afectados y subir la versión.

## 10. Checklist de aprobación

- [x] Se definieron las tecnologías.
- [x] Se establecieron los principios de desarrollo.
- [x] Se documentaron las restricciones (NN-01 a NN-10).
- [x] Se definieron las reglas para la IA (IA-01 a IA-09).
- [x] Se identificaron consideraciones de seguridad.
- [x] La constitución fue revisada y aprobada.

**Estado:** Aprobado
