// All site copy and contact details. Rule: short, plain words a shop owner understands instantly.

export const contact = {
  phoneDisplay: '+91 81685 46173',
  phoneE164: '918168546173',
  email: 'devbrostudio12@gmail.com',
  instagram: 'https://instagram.com/devlabs.studio',
  city: 'Haldwani, Uttarakhand',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/work/', label: 'Work' },
  { href: '/contact/', label: 'Contact' },
];

export const defaultMessage = "Hi DevLabs! I'd like to talk about a project.";

export const home = {
  meta: {
    title: 'DevLabs — Websites that bring you customers',
    description:
      'DevLabs builds websites, online stores and booking systems for small businesses in India. Live in 2–4 weeks, run from your phone, no monthly fees.',
  },
  hero: {
    eyebrow: 'Software studio · Haldwani, India',
    // Rendered as "{title[0]} you customers." with "customers" highlighted (see pages/index.astro).
    title: ['Websites that bring', 'you customers.'],
    sub: 'Online stores, booking systems and dashboards for small businesses. Live in weeks. Run from your phone. No monthly fees.',
    primary: 'Start on WhatsApp',
    secondary: 'See our work',
    stats: [
      { value: '2–4 weeks', label: 'from idea to live' },
      { value: '₹0', label: 'monthly fees' },
      { value: '100%', label: 'yours to own' },
    ],
  },
  // Decorative scrolling band under the hero (the same info is in "What we build").
  ribbon: ['Websites', 'Online stores', 'Booking systems', 'Dashboards', 'WhatsApp automation', 'Fast on 3G', 'Made in Haldwani'],
  services: {
    label: 'What we build',
    title: 'Everything you need to sell online.',
    items: [
      {
        title: 'Website & online store',
        text: 'A fast site customers trust, with UPI and card payments straight to your bank.',
        points: ['Product catalogue', 'UPI & card checkout', 'Google-ready'],
      },
      {
        title: 'Bookings & dashboards',
        text: 'Let customers book slots or pickups, and see every order on one screen.',
        points: ['Online booking', 'Order tracking', 'Staff access'],
      },
      {
        title: 'WhatsApp automation',
        text: 'Order updates and replies go out on WhatsApp by themselves.',
        points: ['Order alerts', 'Auto replies', 'Customer list'],
      },
    ],
  },
  quality: {
    label: 'Built for real phones',
    title: 'Super fast, even on slow internet.',
    lead: 'Your customers won’t wait. Everything we build opens in seconds, reloads instantly and keeps working on weak mobile signals. We put four things first on every project:',
    // The proof line: this website's own measured scores (keep in sync with README → Verification).
    note: 'Proof: this website scores 99–100 on all four in Google Lighthouse (mobile test, November 2026).',
    scores: [
      { score: 99, name: 'Performance', plain: 'Loads fast, reloads instantly, even on 3G.' },
      { score: 100, name: 'Accessibility', plain: 'Easy for everyone to read and use.' },
      { score: 100, name: 'Best practices', plain: 'Secure, modern and error-free.' },
      { score: 100, name: 'SEO', plain: 'Easy for customers to find on Google.' },
    ],
  },
  work: {
    label: 'Recent work',
    title: 'Real businesses, live today.',
    all: 'See all work',
  },
  steps: {
    label: 'How it works',
    title: 'Three steps. No tech headaches.',
    items: [
      { when: 'Day 1', title: 'We talk', text: 'A free call about your business. You get a fixed price.' },
      { when: 'Weeks 1–4', title: 'We build', text: 'You see progress on your phone every week.' },
      { when: 'Launch', title: 'You run it', text: 'Change prices, products and photos yourself. We stay on call.' },
    ],
  },
  cta: {
    title: 'Ready to get online?',
    text: 'Tell us about your business. We reply within 24 hours.',
    primary: 'Start on WhatsApp',
    secondary: 'Other ways to reach us',
  },
};

export const workPage = {
  meta: {
    title: 'Work — DevLabs',
    description: 'Online stores, booking apps and dashboards DevLabs has built for real businesses in India.',
  },
  label: 'Our work',
  title: 'Businesses we’ve put online.',
  sub: 'Every project is owner-run: no developer needed for day-to-day changes.',
  visit: 'Visit live site',
  offline: 'Site currently offline — illustration shown',
  delivered: 'What we built',
  resultsNote: 'Results as reported by our clients.',
  ctaTitle: 'Want one like these?',
  ctaText: 'A free call, a fixed price, and you’re live in weeks.',
};

export const contactPage = {
  meta: {
    title: 'Contact — DevLabs',
    description: 'Talk to DevLabs about your website, online store or booking system. Free consultation, reply within 24 hours.',
  },
  label: 'Contact',
  title: 'Let’s build yours.',
  sub: 'Free consultation. We reply within 24 hours.',
  form: {
    needLegend: 'What do you need?',
    needs: ['Website', 'Online store', 'Bookings', 'Dashboard', 'WhatsApp automation'],
    name: 'Your name',
    business: 'Your business (optional)',
    message: 'Anything else? (optional)',
    preview: 'Your message',
    whatsapp: 'Send on WhatsApp',
    email: 'Send by email',
    privacy: 'Nothing is stored on this site. Your message opens in WhatsApp or your email app.',
  },
  direct: 'Or reach us directly',
  faqTitle: 'Questions owners ask',
  faq: [
    {
      q: 'How much does it cost?',
      a: 'It depends on what you need. After a free call we give you one fixed price — no surprises later.',
    },
    {
      q: 'How long does it take?',
      a: 'Most projects go live in 2–4 weeks. You see progress on your phone every week.',
    },
    {
      q: 'Are there monthly fees?',
      a: 'No monthly fees to us. Your domain and hosting are billed to you directly by the provider; we set them up and tell you the cost upfront.',
    },
    {
      q: 'Can I update it myself?',
      a: 'Yes. You change prices, products, photos and bookings from your phone. No developer needed.',
    },
    {
      q: 'Do I own the website?',
      a: 'Yes — the code, the data and the domain are all yours.',
    },
  ],
};
