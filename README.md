# Carriel 3D · frontend

Atlas turístico 3D de Antioquia. Proyecto académico y no comercial.

Backend: [carriel-3d-backend](https://github.com/Vlacho-art/carriel-3d-backend) · Documentos SDD: [`sdd/`](sdd/)

Next.js con arquitectura Feature-Based. Requiere Node 20.9 o superior.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm test
npm run build
```

Variables: copiar `.env.example` a `.env.local`.

## Despliegue en Vercel

1. Importar este repositorio (el directorio raíz es el del propio repositorio).
2. Definir `NEXT_PUBLIC_API_BASE_URL` con la URL del backend en Render.
