import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const destinationEnum = z.enum(['cairo', 'luxor', 'hurghada']);

const tourBadgeEnum = z.enum([
  'bestseller',
  'new',
  'small-group',
  'family-friendly',
  'wheelchair-accessible',
  'private',
]);

const itineraryStepSchema = z.object({
  time: z.string(),
  title: z.string(),
  description: z.string(),
  icon: z.string().optional(),
});

const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const galleryImageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
});

const seoSchema = z
  .object({
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    ogImage: z.string().optional(),
  })
  .optional();

const tours = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tours' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    destination: destinationEnum,
    duration: z.string(),
    durationShort: z.string(),
    durationHours: z.number().optional(),
    price: z.number(),
    priceDisplay: z.string(),
    image: z.string(),
    description: z.string(),
    longDescription: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    includes: z.array(z.string()),
    excludes: z.array(z.string()).default([]),
    itinerary: z.array(itineraryStepSchema).default([]),
    faq: z.array(faqItemSchema).default([]),
    gallery: z.array(galleryImageSchema).default([]),
    reviewIds: z.array(z.string()).default([]),
    relatedSlugs: z.array(z.string()).optional(),
    rating: z.number().min(0).max(5).default(4.9),
    reviewCount: z.number().int().nonnegative().default(0),
    freeCancellation: z.boolean().default(true),
    hotelPickup: z.boolean().default(true),
    pickupLocations: z.array(z.string()).optional(),
    badges: z.array(tourBadgeEnum).default([]),
    groupSizeMax: z.number().int().positive().optional(),
    languages: z.array(z.string()).default(['English']),
    bookingNotes: z.string().optional(),
    seo: seoSchema,
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/testimonials' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    location: z.string(),
    countryCode: z.string().length(2).optional(),
    rating: z.number().min(1).max(5),
    date: z.string(),
    text: z.string(),
    tour: z.string().optional(),
    tourSlug: z.string().optional(),
    avatar: z.string().optional(),
    verified: z.boolean().default(true),
    source: z.enum(['google', 'tripadvisor', 'direct']).default('direct'),
  }),
});

const faq = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faq' }),
  schema: z.object({
    id: z.string(),
    question: z.string(),
    answer: z.string(),
    category: z.string(),
    order: z.number().int().default(0),
    tags: z.array(z.string()).default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string(),
    hero: z.string(),
    heroAlt: z.string(),
    author: z.string().default('REDtour Team'),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    destination: destinationEnum.optional(),
    category: z
      .enum(['practical', 'destination', 'experience', 'planning'])
      .default('destination'),
    readingTimeMin: z.number().int().positive().default(5),
    relatedTourSlugs: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { tours, testimonials, faq, guides };
