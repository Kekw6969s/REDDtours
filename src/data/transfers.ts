/**
 * Transfer & vehicle data — CMS-style content file.
 * Edit routes, prices, and vehicle details here.
 */

export interface TransferRoute {
  id: string;
  from: string;
  to: string;
  priceSedan: number;
  priceVan: number;
  priceMinibus: number;
  popular?: boolean;
}

export interface VehicleType {
  id: string;
  name: string;
  capacity: string;
  luggage: string;
  image: string;
  features: string[];
}

export interface AirportRoute {
  id: string;
  airport: string;
  code: string;
  destination: string;
  priceSedan: number;
  priceVan: number;
  priceMinibus: number;
}

// ───────────────────────────────────────────────
// POPULAR TRANSFER ROUTES
// ───────────────────────────────────────────────

export const transferRoutes: TransferRoute[] = [
  {
    id: 'hrg-airport-city',
    from: 'Hurghada Airport (HRG)',
    to: 'Hurghada Hotel',
    priceSedan: 25,
    priceVan: 35,
    priceMinibus: 55,
    popular: true,
  },
  {
    id: 'hrg-makadi',
    from: 'Hurghada Airport (HRG)',
    to: 'Makadi Bay / Sahl Hasheesh',
    priceSedan: 35,
    priceVan: 45,
    priceMinibus: 70,
    popular: true,
  },
  {
    id: 'hrg-elgouna',
    from: 'Hurghada Airport (HRG)',
    to: 'El Gouna',
    priceSedan: 30,
    priceVan: 40,
    priceMinibus: 65,
  },
  {
    id: 'hrg-cairo',
    from: 'Hurghada',
    to: 'Cairo',
    priceSedan: 120,
    priceVan: 150,
    priceMinibus: 220,
    popular: true,
  },
  {
    id: 'hrg-luxor',
    from: 'Hurghada',
    to: 'Luxor',
    priceSedan: 95,
    priceVan: 120,
    priceMinibus: 180,
    popular: true,
  },
  {
    id: 'cairo-luxor',
    from: 'Cairo',
    to: 'Luxor',
    priceSedan: 180,
    priceVan: 220,
    priceMinibus: 320,
  },
  {
    id: 'hrg-marsaalam',
    from: 'Hurghada',
    to: 'Marsa Alam',
    priceSedan: 85,
    priceVan: 110,
    priceMinibus: 160,
  },
  {
    id: 'hrg-alexandria',
    from: 'Hurghada',
    to: 'Alexandria',
    priceSedan: 160,
    priceVan: 200,
    priceMinibus: 300,
  },
];

// ───────────────────────────────────────────────
// VEHICLE TYPES
// ───────────────────────────────────────────────

export const vehicleTypes: VehicleType[] = [
  {
    id: 'sedan',
    name: 'Sedan',
    capacity: '1–3 passengers',
    luggage: '2 large suitcases',
    image: '/images/vehicle-sedan.jpg',
    features: ['Air conditioning', 'Free Wi-Fi', 'Bottled water', 'Professional driver'],
  },
  {
    id: 'van',
    name: 'Van',
    capacity: '4–7 passengers',
    luggage: '7 large suitcases',
    image: '/images/vehicle-van.jpg',
    features: ['Air conditioning', 'Free Wi-Fi', 'Bottled water', 'Professional driver', 'Extra legroom'],
  },
  {
    id: 'minibus',
    name: 'Minibus',
    capacity: '8–14 passengers',
    luggage: '14 large suitcases',
    image: '/images/vehicle-minibus.jpg',
    features: [
      'Air conditioning',
      'Free Wi-Fi',
      'Bottled water',
      'Professional driver',
      'Panoramic windows',
      'Onboard entertainment',
    ],
  },
];

// ───────────────────────────────────────────────
// AIRPORT ROUTES
// ───────────────────────────────────────────────

export const airportRoutes: AirportRoute[] = [
  {
    id: 'hrg-airport',
    airport: 'Hurghada International Airport',
    code: 'HRG',
    destination: 'Hurghada Hotels',
    priceSedan: 25,
    priceVan: 35,
    priceMinibus: 55,
  },
  {
    id: 'cai-airport',
    airport: 'Cairo International Airport',
    code: 'CAI',
    destination: 'Cairo Hotels',
    priceSedan: 35,
    priceVan: 50,
    priceMinibus: 80,
  },
  {
    id: 'lxr-airport',
    airport: 'Luxor International Airport',
    code: 'LXR',
    destination: 'Luxor Hotels',
    priceSedan: 25,
    priceVan: 35,
    priceMinibus: 55,
  },
  {
    id: 'ssh-airport',
    airport: 'Sharm el-Sheikh Airport',
    code: 'SSH',
    destination: 'Sharm Hotels',
    priceSedan: 30,
    priceVan: 45,
    priceMinibus: 70,
  },
];

// ───────────────────────────────────────────────
// HOW IT WORKS STEPS
// ───────────────────────────────────────────────

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export const transferHowItWorks: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Book',
    description: 'Message us on WhatsApp with your route, date, and group size.',
    icon: 'message-circle',
  },
  {
    step: 2,
    title: 'Confirm',
    description: 'We confirm your booking with driver details and pickup time.',
    icon: 'check-circle',
  },
  {
    step: 3,
    title: 'Travel',
    description: 'Your professional driver arrives on time and takes you there in comfort.',
    icon: 'car',
  },
];

export const airportHowItWorks: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Book',
    description: 'Send us your flight number, arrival time, and destination hotel on WhatsApp.',
    icon: 'message-circle',
  },
  {
    step: 2,
    title: 'Land',
    description: 'Collect your luggage and walk to the arrivals hall.',
    icon: 'plane-landing',
  },
  {
    step: 3,
    title: 'We are there',
    description: 'Your driver greets you with a name sign and escorts you to your vehicle.',
    icon: 'hand-heart',
  },
];

// ───────────────────────────────────────────────
// AIRPORT USPs
// ───────────────────────────────────────────────

export interface AirportUSP {
  title: string;
  description: string;
  icon: string;
}

export const airportUSPs: AirportUSP[] = [
  {
    title: 'Meet & Greet',
    description: 'Driver waits with a name sign at arrivals — no searching, no stress.',
    icon: 'user-check',
  },
  {
    title: 'Flight Tracking',
    description: 'We monitor your flight in real-time and adjust pickup for delays.',
    icon: 'radar',
  },
  {
    title: '24/7 Availability',
    description: 'Early morning arrivals or late-night landings — we are always there.',
    icon: 'clock',
  },
  {
    title: 'Fixed Price',
    description: 'The price you see is the price you pay. No hidden fees, no surprises.',
    icon: 'badge-dollar-sign',
  },
];
