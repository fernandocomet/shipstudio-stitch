import { getCollection, type CollectionEntry } from 'astro:content';
import { categories, type Category } from '../content.config';

export type Work = CollectionEntry<'works'>;

export const categoryLabels: Record<Category, string> = {
  editorial: 'Editorial',
  identity: 'Identity',
  exhibitions: 'Exhibitions',
};

export { categories };

/** 1 → "01" */
export const pad = (n: number) => String(n).padStart(2, '0');

export const workHref = (work: Work) => `/work/${work.id}`;

/** Todas las obras por índice del estudio (01, 02, …) */
export async function getWorks() {
  const all = await getCollection('works');
  return all.sort((a, b) => a.data.index - b.data.index);
}

export async function getFeaturedWorks() {
  return (await getWorks()).filter((w) => w.data.featured);
}

/** Índice cronológico: obras no destacadas, de más reciente a más antigua */
export async function getIndexWorks() {
  return (await getWorks())
    .filter((w) => !w.data.featured)
    .sort((a, b) => b.data.year - a.data.year || a.data.index - b.data.index);
}
