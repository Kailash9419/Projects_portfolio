// All site copy and contact details. Rule: short, plain words a shop owner understands instantly.

export const contact = {
  phoneDisplay: '+91 81685 46173',
  phoneE164: '918168546173',
  email: 'devbrostudio12@gmail.com',
  instagram: 'https://instagram.com/devlabs.studio',
  city: 'Haldwani, Uttarakhand',
  address: 'Haldwani, Nainital, Uttarakhand, India',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/contact/', label: 'Contact' },
];

/** Footer content. Every link points at a real page or section on this site. */
export const footer = {
  about: 'Independent software studio building websites, online stores and owner-run digital products for small businesses.',
  groups: [
    {
      title: 'Services',
      links: [
        { href: '/services/', label: 'All services' },
        { href: '/services/#websites', label: 'Website design' },
        { href: '/services/#stores', label: 'Online stores' },
        { href: '/services/#bookings', label: 'Booking systems' },
        { href: '/services/#updates', label: 'Content updates' },
      ],
    },
    {
      title: 'Studio',
      links: [
        { href: '/work/', label: 'Our work' },
        { href: '/#how-it-works', label: 'How it works' },
        { href: '/contact/#faq', label: 'FAQ' },
        { href: '/contact/', label: 'Request a quote' },
        { href: '/privacy/', label: 'Privacy Policy' },
      ],
    },
  ],
  contactTitle: 'Get in touch',
  location: 'Haldwani, Nainital, Uttarakhand, India',
  reach: 'Working with clients across India and worldwide.',
  copyright: 'DevLabs Software Studio',
};

export const privacyPage = {
  meta: {
    title: 'Privacy Policy — DevLabs',
    description: 'How DevLabs Software Studio collects, uses and protects your information.',
  },
  label: 'Legal',
  title: 'Privacy Policy',
  updated: 'Effective November 2026 · DevLabs Software Studio',
  // Text supplied by the owner (2026-12-01), published as written.
  // NOTE: parts describe features this site does not have (cookie settings + consent cookies,
  // footer newsletter, a quote form that collects email/budget/brief, a Data Deletion page).
  // Review with the owner before launch; "Cookie settings" and "Data Deletion page" are plain text, not links.
  sections: [
    {
      n: 1,
      h: 'What we collect',
      p: 'When you submit a project quote request or contact us, we collect your name or business name, email address, selected service, budget range, and project brief.',
      sub: {
        h: 'Remembering your cookie choice',
        p: 'Optional analytics and advertising cookies stay off by default until you explicitly accept them in Cookie settings. We store your preference in cookies (devlabs_consent, devlabs_analytics, devlabs_ads).',
      },
    },
    {
      n: 2,
      h: 'How we use it',
      p: 'We use your enquiry details strictly to prepare a project scope, reply to your message, and communicate about your potential or active project. We never sell or rent contact information.',
    },
    {
      n: 3,
      h: 'Newsletter',
      p: 'If you subscribe to the studio newsletter in the footer, your email address is used solely to send occasional dispatches on launched work and availability. You can unsubscribe or request removal at any time.',
    },
    {
      n: 4,
      h: 'Your rights & retention',
      p: 'You may request access, correction, or deletion of your personal data at any time by emailing devbrostudio12@gmail.com or visiting our Data Deletion page.',
    },
    {
      n: 5,
      h: 'Contact',
      p: 'DevLabs Software Studio · Haldwani, Nainital, Uttarakhand, India · devbrostudio12@gmail.com',
    },
  ] as { n: number; h: string; p: string; sub?: { h: string; p: string } }[],
};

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
    description: 'Online stores, booking apps, dashboards and products DevLabs has built: client sites, our own products and personal projects, all live.',
  },
  label: 'Our work',
  title: 'Work we’re proud of.',
  sub: 'Client sites, our own products and personal experiments, all live today. Client sites are owner-run: no developer needed for day-to-day changes.',
  types: { client: 'Client', product: 'Own product', personal: 'Personal' } as const,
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
