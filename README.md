# Schwarz & Co. / Studio

Portfolio editorial de un estudio de diseño **ficticio**, en estilo tipográfico internacional (suizo). Es una migración a código de un diseño generado con Google Stitch. Todos los nombres de personas, clientes, instituciones y premios son inventados.

## Stack

- [Astro](https://astro.build) 7, salida estática
- Tailwind CSS 4: tokens en el bloque `@theme` de `src/styles/global.css`
- Inter autoalojada (`@fontsource-variable/inter`), cifras tabulares
- Sin dependencias de JavaScript en cliente: solo pequeños scripts inline (filtros, reloj, formulario)

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Proyectos destacados con filtro por categoría e índice cronológico |
| `/work/[slug]` | Case study, una sola plantilla para todos los proyectos |
| `/about` | Práctica, método, trayectoria, clientes y reconocimientos |
| `/archive` | Archivo con búsqueda y filtro por año, y formulario de encargo |

El formulario de contacto valida en el navegador y muestra sus estados, pero **no envía datos a ningún sitio**.

## Contenido

- `src/content/works/*.md`: un archivo por proyecto (collection `works`).
- `src/content/archive.yaml`: registros del archivo (collection `archive`).
- `src/data/`: textos de About y Archive.
- `src/config/site.ts`: datos del estudio, navegación, direcciones y emails (dominio `.example`).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview
```

Con `npm run dev`, pulsa `g` para superponer la retícula de 12/8/4 columnas.

### Pósters

Algunas imágenes de proyecto son composiciones tipográficas generadas desde HTML. Para regenerarlas:

```bash
node scripts/posters/render.mjs "/ruta/a/Google Chrome"
```

Escribe los PNG en `src/assets/works/`.
