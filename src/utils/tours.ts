import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Tour = CollectionEntry<'tours'>['data'];
export type Destination = Tour['destination'];

let cache: CollectionEntry<'tours'>[] | undefined;

async function loadAll(): Promise<CollectionEntry<'tours'>[]> {
  if (!cache) cache = await getCollection('tours');
  return cache;
}

export async function getAllTours(): Promise<Tour[]> {
  const entries = await loadAll();
  return entries.map((e) => e.data);
}

export async function getToursByDestination(destination: Destination): Promise<Tour[]> {
  const entries = await loadAll();
  return entries
    .map((e) => e.data)
    .filter((t) => t.destination === destination)
    .sort((a, b) => a.price - b.price);
}

export async function getTourBySlug(slug: string): Promise<Tour | undefined> {
  const entries = await loadAll();
  return entries.map((e) => e.data).find((t) => t.slug === slug);
}

export async function getTourEntryBySlug(slug: string): Promise<CollectionEntry<'tours'> | undefined> {
  const entries = await loadAll();
  return entries.find((e) => e.data.slug === slug);
}

export async function getRelatedTours(tour: Tour, limit = 3): Promise<Tour[]> {
  const entries = await loadAll();
  const all = entries.map((e) => e.data);

  if (tour.relatedSlugs && tour.relatedSlugs.length) {
    const manual = tour.relatedSlugs
      .map((slug: string) => all.find((t: Tour) => t.slug === slug))
      .filter((t: Tour | undefined): t is Tour => Boolean(t));
    if (manual.length >= limit) return manual.slice(0, limit);
  }

  const sameDest = all.filter((t) => t.destination === tour.destination && t.slug !== tour.slug);
  const otherDest = all.filter((t) => t.destination !== tour.destination);
  return [...sameDest, ...otherDest].slice(0, limit);
}

export async function getFeaturedTours(limit = 6): Promise<Tour[]> {
  const all = await getAllTours();
  return all
    .filter((t) => t.badges.includes('bestseller'))
    .concat(all.filter((t) => !t.badges.includes('bestseller')))
    .slice(0, limit);
}

export async function getDestinationStats(): Promise<
  Record<Destination, { count: number; minPrice: number; image: string }>
> {
  const all = await getAllTours();
  const result = {} as Record<Destination, { count: number; minPrice: number; image: string }>;
  for (const dest of ['cairo', 'luxor', 'hurghada'] as Destination[]) {
    const tours = all.filter((t) => t.destination === dest);
    const first = tours[0];
    if (!first) continue;
    result[dest] = {
      count: tours.length,
      minPrice: Math.min(...tours.map((t) => t.price)),
      image: first.image,
    };
  }
  return result;
}

export { getEntry };
