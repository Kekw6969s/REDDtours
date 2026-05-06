# REDtour Website — Developer Guide

## Overview

REDtour is a static, multi-language tourism website built with **Astro 5**, **TypeScript**, **Tailwind CSS v4**, and **Bun**. It targets Cloudflare Pages deployment with `output: 'static'`.

**Languages:** English (en), Arabic (ar), German (de), Russian (ru)  
**Primary Booking Channel:** WhatsApp (all CTAs link to wa.me)  
**Contact:** info@dive-red.com | +20 109 695 6474

---

## Quick Start

```bash
# Install dependencies (uses Bun)
bun install

# Dev server
bun run dev

# Production build
bun run build

# Preview production build
bun run preview
```

---

## Project Structure

```
redtour/
├── astro.config.mjs          # Astro config (static output, i18n routing, Tailwind)
├── tsconfig.json             # Strict TypeScript
├── package.json              # Dependencies (Astro 5 + Tailwind v4 + ESLint + Prettier)
├── eslint.config.js          # ESLint 9 flat config
├── .prettierrc               # Prettier config with Astro plugin
├── CLAUDE.md                 # This file
│
├── public/                   # Static assets (images, favicon)
│   ├── images/               # All generated/downloaded images
│   └── favicon.svg
│
└── src/
    ├── layouts/
    │   └── Layout.astro      # Main layout: SEO, Schema, fonts, header, footer, FAB
    │
    ├── pages/                # File-based routing
    │   ├── index.astro       # Root redirect to /en/
    │   ├── 404.astro         # 404 page
    │   └── [lang]/           # i18n routes (en | ar | de | ru)
    │       ├── index.astro   # Homepage
    │       ├── cairo.astro   # Cairo Tours
    │       ├── luxor.astro   # Luxor Tours
    │       ├── hurghada.astro # Hurghada Tours
    │       ├── transfers.astro # Private Transfers
    │       ├── transfers/
    │       │   └── airport.astro # Airport Transfers
    │       ├── about.astro   # About page
    │       └── contact.astro # Contact page
    │
    ├── components/
    │   ├── Header.astro      # Sticky nav + language switcher + mobile menu
    │   ├── Footer.astro      # Multi-column footer
    │   ├── WhatsAppFAB.astro  # Floating WhatsApp button + mobile sticky CTA
    │   ├── TourCard.astro    # Tour card with price, includes, WhatsApp CTA
    │   ├── ServiceCard.astro # Service card with image overlay
    │   ├── CTABanner.astro   # Red CTA banner section
    │   └── TestimonialCard.astro # Testimonial/review card
    │
    ├── data/                  # CMS-style content files (edit these!)
    │   ├── site.ts           # Site config (WhatsApp #, email, social links, SEO)
    │   ├── tours.ts          # All tours for Cairo, Luxor, Hurghada
    │   ├── transfers.ts      # Routes, vehicles, airport data
    │   └── testimonials.ts   # Customer reviews
    │
    ├── i18n/                  # Translation files
    │   ├── en.ts             # English (source of truth for types)
    │   ├── ar.ts             # Arabic (RTL)
    │   ├── de.ts             # German
    │   └── ru.ts             # Russian
    │
    ├── utils/
    │   └── i18n.ts           # i18n helpers (locale, RTL, path utils)
    │
    └── styles/
        └── global.css        # Tailwind v4 import + custom theme + animations
```

---

## Editing Content

### Adding/Editing Tours

Edit `src/data/tours.ts`:

```typescript
export const cairoTours: Tour[] = [
  {
    id: 'unique-id',           // Unique identifier
    name: 'Tour Name',
    slug: 'url-slug',
    destination: 'cairo',      // 'cairo' | 'luxor' | 'hurghada'
    duration: 'Full Day — 10 hours',
    durationShort: '10h',
    price: 85,                 // Numeric price
    priceDisplay: '€85',
    image: '/images/image.jpg', // Must exist in public/images/
    description: 'Short description...',
    includes: ['Item 1', 'Item 2', 'Item 3'],
    itinerary: [
      { time: '08:00', title: 'Step Title', description: 'Details...' },
    ],
    faq: [
      { question: 'Q?', answer: 'A.' },
    ],
  },
  // Add more tours...
];
```

After editing, run `bun run build` and deploy.

### Editing Prices

1. Open `src/data/tours.ts` for tour prices
2. Open `src/data/transfers.ts` for transfer route prices
3. Prices are in EUR — update the `price` and `priceDisplay` fields

### Editing Contact Info

Open `src/data/site.ts` and update:
- `whatsappNumber` — international format without `+`
- `email` — business email
- `phone` — display phone number
- `office` — address, hours, coordinates
- `social` — Instagram, Facebook, etc.

### Adding Testimonials

Edit `src/data/testimonials.ts` and add to the `testimonials` array.

### Adding Translations

1. Add the English key in `src/i18n/en.ts` (this defines the TypeScript type)
2. Add the same key in `ar.ts`, `de.ts`, and `ru.ts`

---

## Key Design Decisions

### Why Astro?
- **Static output** = fastest possible page loads on Cloudflare edge
- **Zero client JS by default** = great Core Web Vitals
- **File-based routing** with `[lang]` parameter = clean i18n URLs
- **Component islands** = add interactivity only where needed

### Why WhatsApp-first booking?
- Primary conversion metric = WhatsApp enquiry rate
- Every tour card, service card, hero, and the floating FAB has a WhatsApp CTA
- Pre-filled messages include the tour name for easy booking

### Why CMS-style data files?
- No backend database needed for a static site
- Type-safe content thanks to TypeScript interfaces
- Easy to version control and edit
- Can be swapped for a real CMS later without changing components

---

## Brand Colors

| Color | Hex | Usage |
|---|---|---|
| Brand Red | `#C0392B` | Primary CTA, headings, accents |
| Brand Navy | `#1A1A2E` | Footer, dark sections |
| Brand Gold | `#F5A623` | Price badges, highlights |
| Background | `#FAFAFA` | Page background |
| Text | `#1A1A1A` | Body text |

---

## SEO

- Hreflang tags for all 4 language variants on every page
- Schema.org `TravelAgency` structured data
- Open Graph and Twitter Card meta tags
- Canonical URLs
- Sitemap auto-generated by Astro

---

## Cloudflare Pages Deployment

1. Push to Git
2. Connect repo to Cloudflare Pages
3. Build command: `bun run build`
4. Build output: `dist/`
5. Set `NODE_VERSION` env var to `22` or higher

---

## Adding a New Page

1. Create `src/pages/[lang]/newpage.astro`
2. Use the `getStaticPaths()` pattern for i18n
3. Use `Layout` component with locale prop
4. Add nav link in `Header.astro`
5. Add translations in all i18n files

---

## Future Enhancements (Not Built Yet)

- Blog section for SEO content
- Photo gallery with lightbox
- Google Reviews integration (dynamic)
- Multi-step booking form with date picker
- Currency switcher (EUR, USD, GBP, EGP)
- Dark mode toggle
