import { getCollection, type CollectionEntry } from 'astro:content';

export type Testimonial = CollectionEntry<'testimonials'>['data'];

let cache: Testimonial[] | undefined;

async function loadAll(): Promise<Testimonial[]> {
  if (!cache) {
    const entries = await getCollection('testimonials');
    cache = entries
      .map((e: CollectionEntry<'testimonials'>) => e.data)
      .sort((a: Testimonial, b: Testimonial) => (a.date < b.date ? 1 : -1));
  }
  return cache;
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  return loadAll();
}

export async function getTestimonials(limit?: number): Promise<Testimonial[]> {
  const all = await loadAll();
  return limit ? all.slice(0, limit) : all;
}

export async function getTestimonialsByTourSlug(slug: string, limit = 6): Promise<Testimonial[]> {
  const all = await loadAll();
  return all.filter((t) => t.tourSlug === slug).slice(0, limit);
}

export async function getTestimonialsByIds(ids: string[]): Promise<Testimonial[]> {
  if (!ids.length) return [];
  const all = await loadAll();
  return all.filter((t) => ids.includes(t.id));
}

export async function getTestimonialStats(): Promise<{ avg: number; count: number }> {
  const all = await loadAll();
  if (!all.length) return { avg: 0, count: 0 };
  const sum = all.reduce((acc, t) => acc + t.rating, 0);
  return { avg: Number((sum / all.length).toFixed(1)), count: all.length };
}
