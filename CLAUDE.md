# Schwarz & Co. — Portfolio (migración desde Google Stitch)

## Qué es este proyecto
Portfolio editorial de un estudio ficticio de diseño ("Schwarz & Co. / Studio"), estilo tipográfico internacional (estilo suizo).
El diseño viene de Google Stitch y está en `/design`: 10 pantallas (5 páginas × desktop + mobile), cada una como `<nombre>.html` + `<nombre>.png`, y el sistema en `design/DESIGN.md`.

`/design` es solo referencia. No se copia tal cual ni se sirve en producción. Está en `.gitignore`: existe solo en local porque contiene los nombres reales originales de Stitch.

## Stack
- Astro + Tailwind CSS (instalado, no por CDN).
- Inter autoalojada (o vía @fontsource), con `font-feature-settings: "tnum"` en cifras.
- Sin Material Symbols: sustituir los iconos por glifos tipográficos (→, /, +) o SVG inline.
- Despliegue estático.

## Páginas (rutas)
| Ruta | Desktop | Mobile |
|---|---|---|
| `/` (Works / índice) | selected_works_studio_index | selected_works_mobile |
| `/work/[slug]` (case study, plantilla única) | los dos `case_study_*` (desktop) | `case_study_*_mobile` |
| `/about` | about_practice_studio_profile | about_practice_mobile |
| `/archive` (archivo + contacto) | archive_contact_directory | archive_contact_mobile |

Los dos case studies son la MISMA plantilla con distinto contenido → una sola página dinámica alimentada por una content collection.

## Contenido como "CMS"
- `src/content/works/*.md`: un archivo por proyecto (título, slug, índice, año, categoría, cliente, resumen, stats, imágenes, cuerpo).
- Alimenta: tarjetas de la home, índice cronológico, filtros (All / Editorial / Identity / Exhibitions) y páginas de case study.
- El índice cronológico de desktop y el de mobile tienen entradas DISTINTAS en Stitch. Unificar en una sola lista de datos.

## Diseño: fuente de verdad
**Manda DESIGN.md, no el tailwind.config inline de Stitch.** Stitch generó una paleta Material que contradice su propio sistema:

| Token | Stitch config (ignorar) | DESIGN.md (usar) |
|---|---|---|
| Fondo | #131313 | #0A0A0A |
| Superficies | #1c1b1b / #201f1f | #111111 / #161616 |
| Líneas | outline #ad8882 | #242424 / #2A2A2A |
| Texto principal | #e5e2e1 | #FFFFFF (titulares) / #E5E5E5 (lectura) |
| Metadatos | — | #8E8E93 |
| Acento | primary #ffb4a8 / #ff5542 | #E62B1E (solo índices, slashes, estados) |

Reglas de DESIGN.md que el HTML de Stitch incumple y hay que respetar:
- Radio 0 en todo. Quitar todos los `rounded-full` (hay unos 75; 64 solo en archive_contact_directory.html).
- Sin `box-shadow` difusas ni `backdrop-blur`: la nav mobile usa `bg-surface/80 backdrop-blur-xl` → fondo opaco #0A0A0A + borde inferior de 1px.
- Botón primario: blanco/negro → hover rojo con texto blanco, 100ms linear.
- Grid: 12 col desktop (≥1200, gutter 2rem, margen 3rem) / 8 tablet / 4 mobile (gutter 1rem, margen 1rem).
- Tipografía: escala de DESIGN.md (display-hero 96/52 mobile, headline-xl 64/38, etc.) como clases o tokens fluidos (clamp), no como dos tamaños con breakpoint duro.

## Responsive
Stitch da desktop y mobile como pantallas separadas. Cada página debe ser UN layout responsive que, a 1440px, se parezca a la captura desktop y, a 390px, a la mobile.
- Navegación: barra superior en desktop; barra inferior fija en mobile (como en Stitch), con los mismos destinos en ambas. Los items de mobile que apuntaban a los case studies se sustituyen por los mismos de desktop: Works, About, Archive.
- Tablet (8 columnas) no existe en Stitch: decidirlo con criterio.

## Imágenes
Las imágenes apuntan a `lh3.googleusercontent.com` (URLs temporales de Stitch). Descargarlas a `src/assets/works/`, renombrarlas por proyecto y servirlas con `<Image>` de Astro.

## Contenido real vs. ficticio
Stitch citaba personas, empresas, instituciones y premios reales como si fueran clientes del estudio. Todo el contenido de `src/` usa ya nombres inventados (diciembre de 2026), incluidas las imágenes: los pósters con nombres reales se sustituyeron por composiciones propias generadas con `scripts/posters/`. No reintroducir nombres reales al copiar textos de `/design`.

## Componentes a extraer
Header/Nav, MobileNav, Footer, SectionLabel (`/ 02.0 — TÍTULO`), WorkCard (grid card), IndexRow (fila del índice cronológico), StatBlock (cifra + label), MetaTable (pares clave/valor), Tag/Chip, Button (primary/ghost/text), FilterBar.

## Forma de trabajo
1. Tokens y base (Tailwind config desde DESIGN.md, fuentes, layout, grid).
2. Componentes compartidos.
3. Página a página, comparando con `screen.png` desktop y mobile.
4. Revisar en 390 / 768 / 1440 antes de dar una página por terminada.
