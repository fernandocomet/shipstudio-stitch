import { defineCollection, type SchemaContext } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

export const categories = ['editorial', 'identity', 'exhibitions'] as const;
export type Category = (typeof categories)[number];

const pair = z.object({
  label: z.string(),
  value: z.string(),
  accent: z.boolean().default(false),
});

/**
 * Case study (/work/[slug]). Todas las secciones son opcionales: la plantilla
 * pinta solo las que existen, en este orden.
 */
const caseStudySchema = (image: SchemaContext['image']) => {
  const labelled = z.object({ label: z.string(), text: z.string() });
  const plate = z.object({
    label: z.string(),            // "Plate I — Geometric apex"
    figure: z.string().optional(), // esquina superior derecha: "Fig. A-44 (180pt)"
    image: image(),
    imageMobile: image().optional(),
    alt: z.string(),
    caption: z.string().optional(),  // pie sobre la imagen / bajo la imagen
    footnote: z.string().optional(), // segunda columna del pie
    title: z.string(),
    subtitle: z.string().optional(),
    value: z.string().optional(),    // cifra en rojo junto al título: "0.00° horizontal"
    text: z.string(),
    points: z.array(labelled).default([]),
    pills: z.array(pair).default([]),
  });
  return z.object({
    number: z.string(),               // "084" → "Case study #084"
    edition: z.string(),              // "Edition 2024"
    period: z.string(),               // cabecera mobile: "1957 — 2024"
    docCode: z.string().optional(),   // "Archival specimen doc. 84-NHG"
    band: z.array(z.string()).default([]), // datos extra de la banda superior (coordenadas, curador…)
    hero: z.object({
      kicker: z.string(),
      kickerNote: z.string().optional(),
      /** Líneas del titular con su tono */
      title: z.array(z.object({ text: z.string(), tone: z.enum(['ink', 'muted', 'accent']).default('ink') })),
      subtitle: z.string(),
      lede: z.string().optional(),
      columns: z.array(labelled).default([]),
      facts: z.array(pair).default([]),
      cta: z.object({ label: z.string(), href: z.string() }).optional(),
    }),
    specs: z
      .object({
        label: z.string(),
        code: z.string(),
        title: z.string(),
        rows: z.array(
          z.object({
            label: z.string(),
            value: z.string().optional(),
            note: z.string().optional(),
            list: z.array(z.string()).optional(),
            /** Versión corta para la rejilla 2×2 de mobile; sin short la fila no sale en mobile */
            short: z.string().optional(),
          }),
        ),
        footer: z.object({ label: z.string(), note: z.string() }).optional(),
      })
      .optional(),
    metrics: z
      .array(z.object({ value: z.string(), title: z.string(), text: z.string() }))
      .default([]),
    thesis: z
      .object({
        label: z.string(),
        labelNote: z.string().optional(),
        quote: z.string(),
        /** Fragmento final de la cita que va en rojo */
        highlight: z.string().optional(),
        author: z.string(),
        role: z.string(),
        mark: z.string().optional(), // "1957/2010"
      })
      .optional(),
    narrative: z
      .object({
        label: z.string(),
        code: z.string().optional(),
        title: z.string(),
        paragraphs: z.array(z.string()).default([]),
        columns: z.array(labelled).default([]),
        stats: z.array(pair).default([]),
        directive: labelled.optional(),
      })
      .optional(),
    plates: z
      .object({
        index: z.string(),
        title: z.string(),
        note: z.string().optional(),
        /** pair: dos láminas en columnas · alternate: filas imagen/texto alternas */
        layout: z.enum(['pair', 'alternate']).default('pair'),
        items: z.array(plate),
      })
      .optional(),
    feature: z
      .object({
        label: z.string(),
        title: z.string(),
        text: z.string(),
        chips: z.array(pair).default([]),
        image: image(),
        alt: z.string(),
        caption: z.string(),
        code: z.string(),
        specs: z.array(
          z.object({
            label: z.string(),
            title: z.string(),
            text: z.string(),
            stats: z.array(pair).default([]),
            reference: pair.optional(),
          }),
        ),
      })
      .optional(),
    system: z
      .object({
        label: z.string(),
        title: z.string(),
        text: z.string(),
        modules: z
          .array(
            z.object({
              code: z.string(),
              zone: z.string(),
              title: z.string(),
              text: z.string(),
              range: z.string(),
              status: z.string(),
            }),
          )
          .default([]),
        columns: z.array(z.string()).length(4),
        rows: z.array(z.array(z.string()).length(4)),
      })
      .optional(),
    tester: z
      .object({
        label: z.string(),
        title: z.string(),
        text: z.string(),
        prefix: z.string().optional(),
        roster: z.array(z.string()).default([]),
        caption: z.string().optional(),
      })
      .optional(),
    colophon: z
      .array(z.object({ label: z.string(), title: z.string(), text: z.string() }))
      .default([]),
  });
};

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      /** Número de orden del estudio: 1 → "01" / "/01" */
      index: z.number().int().positive(),
      title: z.string(),
      /** Saltos de línea del titular en la tarjeta desktop (si no, se usa title) */
      titleLines: z.array(z.string()).optional(),
      year: z.number().int(),
      category: z.enum(categories),
      client: z.string(),
      /** Disciplina / entregable, p. ej. "Spatial signage" (índice cronológico) */
      discipline: z.string(),
      /** Proyecto destacado: tarjeta en la home. El resto solo aparece en el índice */
      featured: z.boolean().default(false),

      // ---- Solo proyectos destacados ----
      /** Tipo de encargo para la cabecera de la tarjeta: "Revival" → "REVIVAL / 2024" */
      kind: z.string().optional(),
      subtitle: z.string().optional(),
      summary: z.string().optional(),
      /** Columnas (de 12) del bloque de texto de la tarjeta desktop; la imagen ocupa el resto */
      textCols: z.union([z.literal(4), z.literal(5)]).default(5),
      quote: z.object({ text: z.string(), author: z.string() }).optional(),
      roster: z.object({ label: z.string(), names: z.array(z.string()) }).optional(),
      stats: z.array(pair).optional(),
      phases: z.array(z.object({ step: z.string(), description: z.string() })).optional(),
      meta: z.array(pair).default([]),
      cta: z.string().default('View case study'),
      plate: z.object({ label: z.string(), code: z.string() }).optional(),
      cover: image().optional(),
      coverMobile: image().optional(),
      coverAlt: z.string().optional(),
      figure: z.object({ caption: z.string(), credit: z.string() }).optional(),
      facts: z.array(pair).default([]),

      // ---- Case study ----
      caseStudy: caseStudySchema(image).optional(),
    }),
});

const archive = defineCollection({
  loader: file('src/content/archive.yaml'),
  schema: z.object({
    year: z.number().int(),
    title: z.string(),
    commissioner: z.string(),
    discipline: z.string(),
    medium: z.string(),
    category: z.enum(categories),
    /** id de una obra con case study */
    work: z.string().optional(),
  }),
});

export const collections = { works, archive };
