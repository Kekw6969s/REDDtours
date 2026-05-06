/**
 * Site-wide configuration — edit this file to update contact info, social links, etc.
 * This acts as your CMS for global site settings.
 */

export const siteConfig = {
  name: 'REDtour',
  tagline: 'Private tours & transfers in Egypt',
  url: 'https://dive-red.com',

  // WhatsApp business number (international format, no +)
  whatsappNumber: '201096956474',
  whatsappMessage: 'Hi REDtour! I want to book',

  // Booking form provider — Formspree project ID (public, not a secret).
  // Replace with the real ID before launch. Until then submissions silently no-op.
  formspreeId: 'placeholder-formspree-id',

  // Sister site — diving operator (PADI / SSI / Red Sea trips).
  diveRedUrl: 'https://dive-red.com',

  // Contact
  email: 'info@dive-red.com',
  phone: '+20 109 695 6474',

  // Office
  office: {
    address: 'Hurghada, Red Sea Governorate, Egypt',
    hours: 'Open daily 07:00 – 22:00',
    lat: 27.2579,
    lng: 33.8116,
  },

  // Social links
  social: {
    instagram: 'https://www.instagram.com/dive8red',
    facebook: 'https://www.facebook.com/profile.php?id=61571693260321',
    // tiktok: 'https://www.tiktok.com/@diveredd',
    googleReviews: 'https://g.page/r/your-google-review-link',
  },

  // Google Business
  google: {
    rating: 4.9,
    reviewCount: 500,
  },

  // Trust metrics
  trust: {
    happyTourists: '500+',
    yearsExperience: '10+',
    googleRating: '4.9',
    responseTime: '< 1 hour',
  },

  // Meta defaults
  meta: {
    titleTemplate: '%s | REDtour',
    defaultTitle: 'REDtour — Private Tours & Transfers in Egypt',
    defaultDescription:
      'Discover Egypt your way with REDtour. Private tours to Cairo, Luxor, Hurghada, and private transfers. Best prices, local expert guides.',
  },
} as const;

export type SiteConfig = typeof siteConfig;
