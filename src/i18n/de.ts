import type { Translations } from './en';
import type { DeepPartial } from '@utils/i18n';

export const de: DeepPartial<Translations> = {
  site: {
    name: 'REDtour',
    tagline: 'Private Touren & Transfers in Ägypten',
    description:
      'Entdecken Sie Ägypten auf Ihre Art mit REDtour. Private Touren nach Kairo, Luxor, Hurghada und private Transfers. Beste Preise, lokale Expertenführer.',
    ogImage: '/images/og-default.jpg',
  },
  nav: {
    home: 'Startseite',
    cairo: 'Kairo Touren',
    luxor: 'Luxor Touren',
    hurghada: 'Hurghada Touren',
    transfers: 'Transfers',
    airport: 'Flughafentransfers',
    about: 'Über uns',
    contact: 'Kontakt',
    book: 'Jetzt buchen',
  },
  hero: {
    headline: 'Entdecken Sie Ägypten auf Ihre Art',
    subheadline: 'Private Touren & Transfers — Kairo, Luxor, Hurghada',
    ctaTours: 'Touren ansehen',
    ctaWhatsApp: 'WhatsApp schreiben',
    badge: '500+ zufriedene Gäste | 5★ Bewertung | 24/7 Support | Nur private Touren',
  },
  services: {
    title: 'Unsere Services',
    cairo: {
      title: 'Kairo Touren',
      desc: 'Pyramiden, Ägyptisches Museum, Khan el-Khalili & mehr',
      price: 'ab €85',
    },
    luxor: {
      title: 'Luxor Touren',
      desc: 'Tal der Könige, Karnak-Tempel, Luxor-Tempel & mehr',
      price: 'ab €95',
    },
    hurghada: {
      title: 'Hurghada Touren',
      desc: 'Schnorcheln, Wüstensafari, Giftun-Insel & mehr',
      price: 'ab €45',
    },
    transfers: {
      title: 'Private Transfers',
      desc: 'Überall in Ägypten — Stadt zu Stadt, Hotel zu Sehenswürdigkeit',
      price: 'ab €35',
    },
    airport: {
      title: 'Flughafentransfers',
      desc: 'Meet & Greet mit Flugtracking, Festpreise',
      price: 'ab €25',
    },
  },
  whyUs: {
    title: 'Warum REDtour',
    items: {
      price: {
        title: 'Beste Preise',
        desc: 'Transparente Preisgestaltung ohne versteckte Kosten. Was Sie sehen, zahlen Sie.',
      },
      private: {
        title: 'Nur private Gruppen',
        desc: 'Keine großen Bustouren. Ihre Gruppe, Ihr Tempo, Ihr Erlebnis.',
      },
      guides: {
        title: 'Lokale Expertenführer',
        desc: 'Ägyptologen-Führer mit tiefgreifendem Wissen und Leidenschaft für Geschichte.',
      },
      support: {
        title: '24/7 Support',
        desc: 'Wir sind immer für Sie da — vor, während und nach Ihrer Reise.',
      },
    },
  },
  gallery: {
    title: 'Ägypten erwartet Sie',
    subtitle: 'Ikonische Destinationen, unvergessliche Erlebnisse',
  },
  testimonials: {
    title: 'Was unsere Reisenden sagen',
    subtitle: 'Echte Bewertungen von echten Gästen',
    cta: 'Alle Bewertungen auf Google ansehen',
  },
  ctaBanner: {
    title: 'Bereit, Ägypten zu erkunden?',
    subtitle: 'Wir antworten innerhalb von Minuten. Keine Verpflichtung.',
    button: 'WhatsApp schreiben',
  },
  trustBar: {
    tourists: '500+ zufriedene Gäste',
    rating: '5★ Bewertung auf Google',
    support: '24/7 WhatsApp Support',
    private: 'Nur private Touren',
  },
  tours: {
    duration: 'Dauer',
    includes: 'Inklusive',
    price: 'Preis',
    perPerson: 'pro Person',
    bookWhatsApp: 'Auf WhatsApp buchen',
    itinerary: 'Beispiel-Itinerar',
    faq: 'Häufig gestellte Fragen',
    related: 'Ähnliche Touren',
    from: 'ab',
  },
  transfers: {
    title: 'Private Transfers — Überall in Ägypten',
    subtitle: 'Komfortable, klimatisierte Fahrzeuge mit professionellen Fahrern',
    routeTable: {
      title: 'Beliebte Routen',
      route: 'Route',
      price: 'Preis',
      custom: 'Individuelle Route',
      customPrice: 'Kontaktieren Sie uns',
    },
    vehicles: {
      title: 'Fahrzeugoptionen',
      sedan: {
        name: 'Sedan',
        capacity: '1–3 Passagiere',
      },
      van: {
        name: 'Van',
        capacity: '4–7 Passagiere',
      },
      minibus: {
        name: 'Minibus',
        capacity: '8–14 Passagiere',
      },
    },
    book: 'Transfer auf WhatsApp buchen',
    airport: {
      title: 'Flughafentransfers',
      subtitle: 'Meet & Greet, Flugtracking, Festpreise',
      usps: {
        meet: {
          title: 'Meet & Greet',
          desc: 'Der Fahrer wartet mit einem Namensschild am Ankunftsbereich',
        },
        tracking: {
          title: 'Flugtracking',
          desc: 'Wir überwachen Ihren Flug und passen uns bei Verspätungen an',
        },
        availability: {
          title: '24/7 Verfügbarkeit',
          desc: 'Früh am Morgen oder spät in der Nacht — wir sind immer da',
        },
        price: {
          title: 'Festpreis',
          desc: 'Keine Überraschungen. Der Preis den Sie sehen, ist der Preis den Sie zahlen.',
        },
      },
      howItWorks: {
        title: 'So funktioniert es',
        step1: { title: 'Buchen', desc: 'Schreiben Sie uns auf WhatsApp mit Ihren Flugdetails' },
        step2: { title: 'Landen', desc: 'Holen Sie Ihr Gepäck ab und gehen Sie zur Ankunft' },
        step3: { title: 'Wir sind da', desc: 'Ihr Fahrer begrüßt Sie mit einem Namensschild' },
      },
      book: 'Flughafentransfer buchen',
    },
  },
  contact: {
    title: 'Kontakt',
    subtitle: 'Wir antworten normalerweise innerhalb einer Stunde',
    whatsAppCta: 'Auf WhatsApp chatten',
    form: {
      name: 'Vollständiger Name',
      email: 'E-Mail',
      phone: 'WhatsApp-Nummer',
      service: 'Gewünschter Service',
      serviceOptions: {
        cairo: 'Kairo Tour',
        luxor: 'Luxor Tour',
        hurghada: 'Hurghada Tour',
        transfer: 'Privater Transfer',
        airport: 'Flughafentransfer',
        other: 'Sonstiges',
      },
      date: 'Reisedatum',
      groupSize: 'Gruppengröße',
      message: 'Nachricht',
      submit: 'Anfrage senden',
      success: 'Vielen Dank! Wir melden uns in Kürze.',
    },
    office: {
      title: 'Unser Büro',
      address: 'Hurghada, Gouvernement Rotes Meer, Ägypten',
      hours: 'Täglich geöffnet 07:00 – 22:00',
      email: 'info@dive-red.com',
      phone: '+20 109 695 6474',
    },
  },
  about: {
    title: 'Über REDtour',
    subtitle: 'Ihr vertrauenswürdiger Partner für Ägypten',
    story: {
      title: 'Unsere Geschichte',
      p1: 'REDtour wurde aus einer einfachen Idee geboren: Jeder Reisende verdient es, Ägypten in seinem eigenen Tempo zu erleben, mit einem sachkundigen lokalen Führer, der sich wirklich kümmert.',
      p2: 'Was als kleines Tauchcenter in Hurghada begann, ist zu einem Full-Service-Reiseunternehmen gewachsen, das private Touren zu den berühmtesten Zielen Ägyptens anbietet — Kairo, Luxor und das Rote Meer.',
      p3: 'Wir glauben an transparente Preise, persönlichen Service und die Schaffung von Erinnerungen, die ein Leben lang halten. Keine versteckten Gebühren, keine gehetzten Gruppentouren — nur Sie und Ägypten.',
    },
    values: {
      title: 'Unsere Werte',
      transparency: {
        title: 'Transparenz',
        desc: 'Alle Preise werden im Voraus veröffentlicht. Keine versteckten Kosten, keine Überraschungen.',
      },
      quality: {
        title: 'Qualität',
        desc: 'Wir handverlesen jeden Führer, jedes Fahrzeug und jedes Erlebnis für Exzellenz.',
      },
      personal: {
        title: 'Persönliche Note',
        desc: 'Kleine Gruppen, flexible Zeitpläne und echte Fürsorge für jeden Gast.',
      },
    },
  },
  footer: {
    tours: 'Touren',
    services: 'Services',
    company: 'Unternehmen',
    legal: 'Rechtliches',
    rights: 'Alle Rechte vorbehalten',
    terms: 'AGB',
    privacy: 'Datenschutz',
  },
  whatsapp: {
    fabLabel: 'Auf WhatsApp chatten',
    prefill: 'Hallo REDtour! Ich möchte buchen',
  },
};
