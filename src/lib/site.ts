export const site = {
  name: 'Prime Auto Repair',
  tagline: 'Experience Reliable Auto Care Today',
  description:
    'Prime Auto Repair — family-owned full-service auto shop in northwest Houston. ASE-certified technicians, 25+ years of experience. Suspension, brakes, A/C, engine, electrical, fleet services, and more. All makes and models. FREE estimates.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.primeautor.com',
  phone: '(281) 469-6595',
  phoneHref: 'tel:+12814696595',
  phoneAlt: '(281) 653-9664',
  phoneAltHref: 'tel:+12816539664',
  email: process.env.NEXT_PUBLIC_FORMSUBMIT_EMAIL ?? 'info@primeautor.com',
  address: {
    street: '10702 Huffmeister Rd.',
    city: 'Houston',
    state: 'TX',
    zip: '77065',
  },
  founded: '2018',
  offer: '10% Off — First-Time Customers',
  stats: [
    { value: 'ASE', label: 'Certified technicians' },
    { value: '25+', label: 'Years combined experience' },
    { value: 'FREE', label: 'Estimates' },
    { value: 'All', label: 'Makes & models' },
  ],
  badges: [
    'Family-Owned & Operated',
    'ASE-Certified Technicians',
    'FREE Estimates',
    'All Makes & Models',
    'Fleet Services',
  ],
  about: {
    headline: 'Who We Are',
    body: [
      'Welcome to Prime Auto Repair — a local, family-owned and operated shop in the northwest Houston area. At our facility, we genuinely enjoy lending a helping hand to keep your ride running smoothly and safe, as if it were part of our own family.',
      'At Prime Auto Repair, we understand how important your vehicle is to your daily life. That\'s why we treat every car as if it were our own, taking the time to explain repairs, answer your questions, and make sure you feel confident before we ever turn a wrench. Whether it\'s routine maintenance, brake work, or a complex engine diagnostic — we\'ve got you covered.',
      'Our skilled, ASE-certified technicians bring years of experience and a genuine commitment to quality, ensuring that your vehicle receives the best possible care. From suspension, emissions, engine, brakes, air conditioning, and electrical diagnostics to fleet services for ambulances, work vans, and daycare buses — we handle it all.',
    ],
  },
  fleetNote:
    'We also service fleet companies — ambulances, work vans, daycare buses, and specialty service vehicles. Complete maintenance and repair to keep your fleet safe, efficient, and ready for business.',
  hours: {
    weekdays: 'Monday – Friday: 7:00 AM – 6:00 PM',
    saturday: 'Saturday: 7:00 AM – 2:00 PM',
    sunday: 'Sunday: Closed',
    schema: [
      {
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '18:00',
      },
      { dayOfWeek: ['Saturday'], opens: '07:00', closes: '14:00' },
    ],
  },
  highlights: [
    {
      icon: 'Gauge',
      title: 'Warning Lights? We Decode Your Dashboard',
      body: 'Modern diagnostic tools to read codes, identify problems, and fix them right the first time.',
    },
    {
      icon: 'Truck',
      title: 'Now Offering Leveling & Lift Kits',
      body: 'Professional installation of leveling and lift kits for trucks and SUVs.',
    },
    {
      icon: 'ShieldCheck',
      title: 'High Quality Services at Better Prices',
      body: 'Honest pricing, transparent explanations, and repairs you can trust — without the dealership markup.',
    },
    {
      icon: 'Users',
      title: 'Fleet Services Available',
      body: 'Complete maintenance and repair for fleet vehicles — vans, trucks, buses, and specialty service vehicles.',
    },
  ],
} as const;

export const formsubmitEndpoint = `https://formsubmit.co/${site.email}`;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
] as const;
