# Construyendo mi futuro profesional

Presentación académica interactiva de Rosalinda Bermúdez Urbay, implementada con React, TypeScript, Vite, Tailwind CSS y Lucide React. La aplicación tiene cinco vistas independientes y conserva la paleta rosa y verde menta de las referencias.

## Requisitos

- Node.js 20 o posterior
- npm

## Instalar y ejecutar

```bash
npm install
npm run dev
```

Vite imprime la dirección local al iniciar.

En entornos restringidos, `npm run preview:local` sirve el build de `dist/` sin utilizar el proceso auxiliar de Vite.

## Validaciones

```bash
npm test
npm run lint
npm run build
npm run preview
```

`npm test` valida la integridad estructural del escrito del caso C, las frases señaladas y los seis recursos. `npm run lint` revisa TypeScript y React. La revisión de composición y respuesta visual se realiza en el navegador en los tamaños indicados en el prompt.

## Vercel

El proyecto incluye `vercel.json` con el comando de build y el directorio de salida. Importa esta carpeta como proyecto independiente en Vercel; el framework es Vite. No se requiere base de datos ni variables de entorno. El despliegue público queda pendiente de la revisión y autorización de Rosalinda.

## Contenido y privacidad

El escrito del caso C se conserva en `src/data/story.ts`, segmentado según el Word fuente. Los documentos fuente y las referencias están fuera del proyecto de la aplicación y no se copian a `public/`. El título y la descripción de la página no incluyen las experiencias del escrito.
