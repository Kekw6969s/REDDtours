# REDtour — Quiet Luxury Design System

> **Source of truth.** Reflects the live tokens in `src/styles/global.css` and the dive-red type stack imported via `@fontsource-variable`. Direction: editorial, light-default, hairline detail, single warm accent.

---

## 1. Brand pillars

| Pillar | What it means in pixels |
|--|--|
| **Quiet luxury** | Calm confidence over urgency. No "X booked today". No saturated reds. |
| **Editorial split** | Body lives on warm bone; heroes and CTA blocks drop to deep teal. The contrast carries the drama. |
| **Single warm accent** | One colour does the warm work — sienna `#A85042`. Used for hover, links, error. Never as a default background. |
| **Brushed silver, not gold** | Numbers and structural hairlines stay silver. Brass is reserved for ratings and premium chips. |
| **Family with dive-red.com** | Same type stack (Space Grotesk + Manrope + Fraunces), same `eyebrow` cadence, same `pill` chip language. Different palette. |

---

## 2. Color tokens (live in `global.css`)

### Logo-derived primary

```css
--color-teal-950: #0F2A33;   /* hero blocks, footer, deep CTA */
--color-teal-900: #1A3D49;   /* logo bg, primary text on bone */
--color-teal-800: #234B58;   /* elevated dark */
--color-teal-700: #2D5C6B;   /* secondary text on bone */
--color-teal-600: #3A6F7F;
--color-teal-500: #4D8A9C;

--color-silver-50:  #F5F7F8;
--color-silver-100: #E2E8EC;  /* primary text on dark, brushed-silver action */
--color-silver-200: #C9D1D6;
--color-silver-300: #A8B3BA;  /* hairlines on light, muted on dark */
--color-silver-400: #818D95;

--color-bone-50:  #FAF8F5;    /* DEFAULT page bg */
--color-bone-100: #F2EEE8;    /* card on light, muted block */
--color-bone-200: #E5DFD5;    /* hairlines on light */
--color-bone-700: #2A2520;
```

### Sienna — the only warm

```css
--color-sienna-500: #A85042;  /* hover, link, sale, error */
--color-sienna-600: #8E3F32;
--color-sienna-50:  #F8E8E4;
```

### Functional, restrained

```css
--color-success: #6B8E7F;     /* sage */
--color-warning: #B89968;     /* aged brass — ratings, premium chips */
--color-trust:   #2D5C6B;     /* teal-700 */
--color-whatsapp: #25D366;    /* third-party brand — FAB only */
```

### Semantic aliases (drive components)

```
--color-bg-primary       → bone-50
--color-bg-deep          → teal-950
--color-bg-deep-elevated → teal-900
--color-bg-muted         → bone-100
--color-text-primary     → teal-900
--color-text-secondary   → teal-700
--color-text-on-deep     → silver-100
--color-link             → sienna-500
--color-border-subtle    → bone-200
--color-border-default   → silver-300
```

### Brand-key compatibility shim

The legacy tokens `--color-brand-red`, `--color-brand-navy`, `--color-brand-gold` and their `-hover` / `-soft` variants now point at the new palette. This means existing utility classes (`bg-brand-red`, `text-brand-navy`, etc.) continue to compile and visually look correct without touching every file. **Slated for retirement** in a later rename pass.

---

## 3. Typography (mirror dive-red)

```css
--font-display:   'Space Grotesk Variable', system-ui, sans-serif;
--font-body:      'Manrope Variable', system-ui, sans-serif;
--font-editorial: 'Fraunces Variable', Georgia, serif;
--font-sans-ar:   'Cairo', 'Manrope Variable', system-ui, sans-serif;
```

All three Latin families are **self-hosted** via `@fontsource-variable/*` in `src/styles/global.css` with `font-display: optional` to kill CLS. Cairo for Arabic stays on Google CDN.

### Roles

| Role | Family |
|--|--|
| H1–H6, prices, buttons, eyebrows, nav | Space Grotesk Variable, weight 700, `letter-spacing: -0.02em` |
| Body, lede, descriptions, form labels | Manrope Variable |
| Pull-quotes, testimonial body, sister-site banner, hero accent words | Fraunces Variable Italic |

### Helpers

```css
.editorial { font-family: var(--font-editorial); font-style: italic; font-feature-settings: 'ss01', 'kern'; }
.eyebrow   { font-family: var(--font-display); font-size: 0.72rem; letter-spacing: 0.24em; text-transform: uppercase; font-weight: 700; color: var(--color-teal-700); }
.eyebrow-on-deep { color: var(--color-silver-300); }
```

The `display-eyebrow` class is preserved as a dive-red parity alias.

---

## 4. Shape language

| Element | Radius |
|--|--|
| Primary action buttons | **10px** (`--radius-md`) |
| Large buttons (`.btn-lg`) | 12px |
| Small buttons (`.btn-sm`) | 8px |
| Cards | **18px** (`--radius-card`) |
| Pills / chips / badges | 9999px |
| Hairline rules | 1px |
| Inputs / form controls | 10px |
| Images / gallery | 18px |
| Hero overlays | corners follow parent |

The mixed scheme — rectangles for actions, pills for filters/chips/nav — is enforced through `.btn` (rect default) and `.btn-pill` (opt-in).

---

## 5. Buttons

```css
.btn-primary    /* teal-900 → sienna-500 on hover, silver-100 text → white */
.btn-secondary  /* outlined teal, fills on hover */
.btn-ghost      /* on dark heroes, frosted-silver */
.btn-whatsapp   /* outlined silver-300 hairline + green icon (only) */
.btn-whatsapp.on-deep   /* same on dark surfaces */
```

The hover sienna-pop on `.btn-primary` is the design's signature warm flash. Use sparingly.

WhatsApp inline is **never solid green**. The branded green is reserved for the floating FAB (`WhatsAppFAB.astro`) — one element per page.

---

## 6. Badges and chips

All pills via the shared `.badge` class, opt-in tighter density via `.badge-sm`.

| Variant | Use |
|--|--|
| `.badge-pickup` | Hotel pickup confirmation — brass tint |
| `.badge-cancel` | Free cancellation — sage tint |
| `.badge-trust` | Generic trust signal — teal tint |
| `.badge-bestseller` | Sienna bg, white text — single most punchy chip |
| `.badge-new` | Brass bg, deep teal text |
| `.badge-rating` | White bg, teal text, bone hairline + soft shadow |

`HotelPickupBadge.astro` and `FreeCancellationBadge.astro` now both use the `.badge` class system.

---

## 7. Cards

```css
.card        /* bone-200 hairline + bone-100 elevation shadow + 18px radius */
.card-hover  /* lifts 2px on hover, border becomes silver-300 */
```

Card body padding: 1.25rem on mobile / 1.5rem on desktop. Inner divider: `border-bone-200`.

`TourCard.astro` adds a meta-row of `.badge-pickup` + `.badge-cancel` chips between the description and the price/CTA divider. This is the only "lean + meta row" change.

---

## 8. Hero / overlay

```css
.hero-overlay::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(15,42,51,0.45) 0%, rgba(15,42,51,0.85) 100%);
  pointer-events: none;
}
```

Apply on a `relative` parent that contains a hero `<img>`. Do not stack with manual gradients.

---

## 9. Per-component map (live)

| File | Direction |
|--|--|
| `Header.astro` | White/95 bg + backdrop-blur. Logo silver wordmark. Nav uses Manrope. Book CTA = `.btn .btn-primary .btn-sm` (teal → sienna hover, green WhatsApp icon). |
| `Footer.astro` | `bg = teal-950`. Sister-site banner over `bg = teal-900` with `editorial` italic label. Section titles use `.eyebrow .eyebrow-on-deep`. |
| `TourCard.astro` | Display-font price in teal-900. Title hover sienna. Meta-row pills (pickup + free-cancel). Bone-200 inner divider. |
| `ServiceCard.astro` | Editorial duotone gradient overlay. Bone price chip with deep-teal text (no gold). Display-font headline + silver-300 lede. Frosted "Explore" pill. |
| `TestimonialCard.astro` | Avatar = bone-100 disc, teal initial. Stars in brass. Quote in `.editorial` Fraunces italic. Bone-200 footer divider. |
| `CTABanner.astro` | Forced teal-950 bg, radial teal-800 inner glow. Headline display + editorial divider. Primary CTA = silver-100 pill on teal. Secondary = `.btn-whatsapp.on-deep`. |
| `StickyBookCard.astro` | White card, bone-200 hairline, display-font price, sienna focus rings on inputs. |
| `BookingForm.astro` | Inputs silver-300 hairline, sienna focus ring. `.btn-primary` submit, `.btn-whatsapp` parallel. |
| `Breadcrumbs.astro` | Display-font, uppercase, `/` separators in silver-300. |
| `FAQAccordion.astro` | Silver-300 top-rules, no card chrome. Display-font questions. Plus icon rotates 45°. |
| `ItineraryTimeline.astro` | `01`, `02` numbers in bone-100 disc. Vertical hairline silver-300. Display-font titles. |
| `TrustStrip.astro` | Display-font numerals, brass star, silver-300 dot dividers. |
| `RelatedTours.astro` | Bone-100 surface, eyebrow + display H2. |
| `Badges` | All on `.badge` class — `badge-pickup` brass / `badge-cancel` sage / `badge-bestseller` sienna. |
| `WhatsAppFAB.astro` | Solid green — the **only** branded green on the page. |

---

## 10. Per-page direction

| Page | Surface |
|--|--|
| `index.astro` (home) | Hero teal + custom gradient · top-tours bone-50 (white) · services bone-50 · why-us white · reviews bone-100 · gallery white · CTA teal-950. Eyebrow + display H2 + editorial italic accent on every section. |
| `cairo.astro`, `luxor.astro`, `hurghada.astro` | Hero teal + breadcrumbs + display H1 · grid bone-50 · overview prose with `eyebrow` and editorial accent · trust strip on bone-100 · reviews on white · CTA teal-950. |
| `[destination]/[slug].astro` (tour detail) | Hero teal + breadcrumbs + display H1 · body bone-50 · gallery + sticky card · itinerary timeline · includes/excludes · FAQ accordion · related tours bone-100 · CTA teal-950. |
| `reviews.astro` | Hero teal · grid bone-50. |
| `guides/index.astro` | Hero teal-900 · BlogCard grid bone-50. |
| `guides/[slug].astro` | Hero teal · article bone-50, prose-tour links sienna. |
| `faq.astro` | Hero teal-900 · accordion list bone-50. |
| `contact.astro` | Hero teal-900 · form card white on bone-50. |
| `transfers.astro`, `transfers/airport.astro` | Hero teal-900 · table bone-50 with silver hairlines. |
| `about.astro` | Hero teal · story bone-50. |

---

## 11. Open follow-ups

1. **Rename pass** — retire `--color-brand-red/navy/gold` aliases once a visual pass confirms no surprises. Replace utility classes (`bg-brand-red` → `bg-sienna-500`, etc.) project-wide.
2. **Imagery LUT** — apply a global subtle filter (e.g. `saturate(0.95) contrast(1.04)`) on `<img>` elements outside hero blocks for a unified film-like read. Decided post-launch.
3. **Real reviews** — replace placeholder testimonials, then enable `AggregateRating` JSON-LD (currently gated).
4. **Per-tour OG images** — generate teal duotone variants for share previews. Optional.
5. **Arabic display font** — `Cairo` is fine for body but evaluate `Markazi Text` or `Reem Kufi` for Arabic display headings to match the Latin display weight.

---

## 12. Reference inspiration

- Aman Resorts — surface restraint, bone + dark-stone editorial split
- Black Tomato — destination hero treatment
- Audley Travel — tour detail density without clutter
- Cereal Magazine — eyebrow + display + editorial-italic cadence
- dive-red.com (sister site) — type stack and `.section` rhythm parity
