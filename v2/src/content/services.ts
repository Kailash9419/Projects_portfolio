/** Visual shown beside a service: a real project screenshot, or a CSS-only illustration. */
export type ServiceVisual =
  | { kind: 'project'; slug: string }
  | { kind: 'chat' }
  | { kind: 'admin' }
  | { kind: 'updates' };

export type Service = {
  id: string;
  name: string;
  /** One line: the promise. */
  pitch: string;
  /** Two sentences in plain words. */
  text: string;
  /** What the customer gets. */
  includes: string[];
  /** Kinds of businesses it fits. */
  goodFor: string[];
  /** Case studies that show it (project slugs). */
  seenIn: string[];
  visual: ServiceVisual;
};

export const servicesPage = {
  meta: {
    title: 'Services — DevLabs',
    description:
      'Websites, online stores, booking systems, dashboards, WhatsApp automation and ongoing updates for small businesses in India. Fast on every phone, owned by you, no monthly fees.',
  },
  label: 'Services',
  title: 'Everything your business needs to sell online.',
  sub: 'Pick one, or combine them. Every project is built to be fast on any phone and simple to run yourself.',
  includesTitle: 'What you get',
  goodForTitle: 'Good for',
  seenInTitle: 'See it live',
  everyLabel: 'Every project',
  everyTitle: 'Included, whatever you build.',
  every: [
    { title: 'Fast on any network', text: 'Pages open in seconds and reload instantly, even on 3G.' },
    { title: 'Mobile first', text: 'Designed for the phone your customers actually use.' },
    { title: 'Found on Google', text: 'Clean SEO set-up: titles, sitemap, speed and structure.' },
    { title: 'Yours to own', text: 'Your code, your data, your domain. No lock-in.' },
    { title: 'Run it yourself', text: 'A simple admin and a walkthrough, so you need no developer day-to-day.' },
    { title: '₹0 monthly fees', text: 'No subscription to us. You pay once for the build.' },
  ],
  ctaTitle: 'Not sure which you need?',
  ctaText: 'Tell us about your business on a free call. We’ll suggest the smallest thing that works, with one fixed price.',
};

export const services: Service[] = [
  {
    id: 'websites',
    name: 'Websites',
    pitch: 'A website that makes people trust you in five seconds.',
    text: 'A fast, good-looking site that explains what you do and turns visitors into calls, messages and visits. You update text and photos yourself.',
    includes: ['Custom design for your brand', 'Pages for services, about and contact', 'WhatsApp and call buttons', 'Google Maps and business details', 'Edit text and photos yourself'],
    goodFor: ['Cafés & restaurants', 'Clinics & studios', 'Shops & showrooms', 'Travel & tours'],
    seenIn: ['level-40-wellness', 'valley-of-birds'],
    visual: { kind: 'project', slug: 'level-40-wellness' },
  },
  {
    id: 'stores',
    name: 'Online stores',
    pitch: 'Sell across India, with money straight to your bank.',
    text: 'A store with your full catalogue, UPI and card payments, and order tracking. Add products and change prices from your phone.',
    includes: ['Product catalogue with photos', 'UPI, cards and net banking', 'Cart, checkout and order emails', 'Stock and order management', 'Discount codes'],
    goodFor: ['Handmade & artisan brands', 'Boutiques & fashion', 'Food & home products', 'Shops going online'],
    seenIn: ['mudkraft', 'level-40-wellness'],
    visual: { kind: 'project', slug: 'mudkraft' },
  },
  {
    id: 'bookings',
    name: 'Booking systems',
    pitch: 'Let customers book a slot without calling you.',
    text: 'Customers pick a time, service or pickup online and get a confirmation. You see every booking in one place and never double-book.',
    includes: ['Online slot or pickup booking', 'Automatic confirmations', 'Reminders before the booking', 'Calendar view for you and staff', 'Pay online or on the visit'],
    goodFor: ['Salons & spas', 'Clinics & classes', 'Laundry & home services', 'Tours & activities'],
    seenIn: ['bharat-laundry', 'level-40-wellness'],
    visual: { kind: 'project', slug: 'bharat-laundry' },
  },
  {
    id: 'dashboards',
    name: 'Dashboards & admin panels',
    pitch: 'Your whole business on one screen.',
    text: 'A private dashboard for orders, customers, staff and money, built around how you already work. Runs on your phone and your laptop.',
    includes: ['Orders, customers and payments', 'Staff logins with permissions', 'Daily sales and simple reports', 'Pricing and rules you control', 'Works on phone and laptop'],
    goodFor: ['Service businesses', 'Multi-staff teams', 'Delivery & operations', 'Growing shops'],
    seenIn: ['bharat-laundry'],
    visual: { kind: 'admin' },
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp automation',
    pitch: 'Order updates and replies that send themselves.',
    text: 'Customers get instant WhatsApp messages when they order, book or need an answer, so you stop typing the same reply all day.',
    includes: ['Order and booking confirmations', 'Delivery and status updates', 'Quick replies to common questions', 'A customer list you can message', 'Works with your website or store'],
    goodFor: ['Stores taking orders', 'Bookings & appointments', 'Delivery businesses', 'Busy owners'],
    seenIn: ['mudkraft'],
    visual: { kind: 'chat' },
  },
  {
    id: 'updates',
    name: 'Content updates & support',
    pitch: 'We stay on call after launch.',
    text: 'New photos, new prices, a new page or a quick fix: send us a message and it’s done. We also help with your domain and hosting set-up.',
    includes: ['Text, photo and price changes', 'New pages and sections', 'Fixes and small improvements', 'Domain and hosting set-up help', 'Speed and health checks'],
    goodFor: ['Seasonal menus & offers', 'Growing catalogues', 'Owners short on time', 'Every DevLabs client'],
    seenIn: [],
    visual: { kind: 'updates' },
  },
];
