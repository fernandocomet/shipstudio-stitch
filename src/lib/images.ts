import type { ImageMetadata } from 'astro';

/** Anchos para srcset sin escalar por encima del original (los PNG de Stitch rondan 512px). */
export function responsiveWidths(src: ImageMetadata, steps = [480, 800, 1200]) {
  return [...new Set([...steps.filter((w) => w < src.width), src.width])];
}
