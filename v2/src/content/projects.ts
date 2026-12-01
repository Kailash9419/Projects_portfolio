import type { Project } from './types';

import l40Desktop from '../assets/projects/level-40-wellness-desktop.png';
import l40Mobile from '../assets/projects/level-40-wellness-mobile.png';
import mudDesktop from '../assets/projects/mudkraft-desktop.png';
import mudMobile from '../assets/projects/mudkraft-mobile.png';
import vobDesktop from '../assets/projects/valley-of-birds-desktop.png';
import vobMobile from '../assets/projects/valley-of-birds-mobile.png';
import blDesktop from '../assets/projects/bharat-laundry-desktop.png';
import blMobile from '../assets/projects/bharat-laundry-mobile.png';
import mpDesktop from '../assets/projects/mayank-portfolio-desktop.png';
import mpMobile from '../assets/projects/mayank-portfolio-mobile.png';
import rdDesktop from '../assets/projects/road-to-doomsday-desktop.png';
import rdMobile from '../assets/projects/road-to-doomsday-mobile.png';
import spDesktop from '../assets/projects/shubh-patrika-desktop.png';
import spMobile from '../assets/projects/shubh-patrika-mobile.png';
import mvdDesktop from '../assets/projects/maa-varahi-darshan-desktop.png';
import mvdMobile from '../assets/projects/maa-varahi-darshan-mobile.png';

// Facts come from the v1 site. Results are flagged verified:false until the owner confirms them.
const all: Project[] = [
  {
    slug: 'mudkraft',
    name: 'Mudkraft',
    kind: 'Online store',
    type: 'client',
    year: 2024,
    tagline: 'A pottery studio, now selling across India.',
    summary:
      'Handmade clay cookware, sold online with UPI and card payments. The owner adds products and tracks orders from a phone.',
    delivered: ['Online store', 'Razorpay payments', 'Order tracking', 'Inventory admin'],
    results: [
      { value: '2.5×', label: 'revenue', verified: false },
      { value: '120+', label: 'products online', verified: false },
    ],
    liveUrl: 'https://mudkraft.com',
    status: 'live',
    cover: mudDesktop,
    coverMobile: mudMobile,
    coverAlt: 'Mudkraft home page: “10 pieces. One wheel.” beside clay coffee mugs on a cream disc.',
    mobileAlt: 'Mudkraft on a phone: the collection header and a set of clay mugs.',
    featured: true,
  },
  {
    slug: 'level-40-wellness',
    name: 'Level 40 Wellness',
    kind: 'Café, store & bookings',
    type: 'client',
    year: 2024,
    tagline: 'A wellness café with its menu, shop and bookings in one place.',
    summary:
      'Online ordering, session booking, a retail store and meal plans under one brand. Staff update everything themselves.',
    delivered: ['Online menu & ordering', 'Session booking', 'Retail store', 'Owner dashboard'],
    results: [
      { value: '3×', label: 'online orders', verified: false },
      { value: '+65%', label: 'booking rate', verified: false },
    ],
    liveUrl: 'https://level40wellness.com',
    status: 'live',
    cover: l40Desktop,
    coverMobile: l40Mobile,
    coverAlt: 'Level 40 Wellness home page: “First wellness integrated café” beside photos of coffee, yoga and meal boxes.',
    mobileAlt: 'Level 40 Wellness on a phone: headline and meal-plan boxes.',
    featured: true,
  },
  {
    slug: 'bharat-laundry',
    name: 'Bharat Laundry',
    kind: 'Booking app & dashboard',
    type: 'client',
    year: 2024,
    tagline: 'Doorstep laundry, booked in 30 seconds.',
    summary:
      'Customers schedule pickups online; the owner assigns drivers, sets prices and tracks every order from one dashboard.',
    delivered: ['Pickup booking', 'Live order tracking', 'Driver assignment', 'Pricing rules'],
    results: [
      { value: '4×', label: 'order volume', verified: false },
      { value: '−90%', label: 'missed orders', verified: false },
    ],
    liveUrl: 'https://bharat-laundary.vercel.app',
    status: 'live',
    cover: blDesktop,
    coverMobile: blMobile,
    coverAlt: 'Bharat Laundry home page: “Laundry day, handled for you.” with folded clothes and shirts on hangers.',
    mobileAlt: 'Bharat Laundry on a phone: headline, pickup button and delivery stats.',
    featured: true,
  },
  {
    slug: 'valley-of-birds',
    name: 'Valley of Birds',
    kind: 'Travel site & leads',
    type: 'client',
    year: 2023,
    tagline: 'Bird-watching treks in the Kumaon hills.',
    summary:
      'Treks, gallery and enquiries in one place, with every lead landing in a single dashboard.',
    delivered: ['Trek showcase', 'Enquiry forms', 'Trip schedules', 'Lead dashboard'],
    results: [
      { value: '+40%', label: 'lead conversion', verified: false },
      { value: '2×', label: 'bookings', verified: false },
    ],
    // New domain from the owner (2026-12-01); checked live (200) the same day.
    liveUrl: 'https://www.valleyofbird.com/',
    status: 'live',
    cover: vobDesktop,
    coverMobile: vobMobile,
    coverAlt: 'Valley of Birds home page: “Where The Himalayas Sing” over a photo of a colourful Himalayan monal pheasant.',
    mobileAlt: 'Valley of Birds on a phone: a Himalayan monal and the “Explore expeditions” button.',
    featured: false,
  },
  {
    slug: 'shubh-patrika',
    name: 'Shubh Patrika',
    kind: 'Invitation platform',
    type: 'product',
    tagline: 'Digital invitations guests love to open.',
    summary:
      'Pick a template for a wedding, birthday or griha pravesh and get your own invitation webpage with RSVP, gift funds, directions and a PDF, for a one-time ₹100.',
    delivered: ['Invitation templates', 'Personal invite webpage', 'RSVP per event', 'Gift funds & directions', 'PDF download'],
    results: [],
    liveUrl: 'https://shubh-patrika-delta.vercel.app/',
    status: 'live',
    cover: spDesktop,
    coverMobile: spMobile,
    coverAlt: 'Shubh Patrika home page: “Invitations that guests love to open” with template buttons and three steps.',
    mobileAlt: 'Shubh Patrika on a phone: the invitation headline and template buttons.',
    featured: false,
  },
  {
    slug: 'road-to-doomsday',
    name: 'The Road to Doomsday',
    kind: 'Interactive guide',
    type: 'personal',
    year: 2026,
    tagline: 'Every Marvel thread leading into Avengers: Doomsday, in one visual guide.',
    summary:
      'A fan-made, evidence-labelled journey through the universes, characters and clues, with every fact marked as official, trailer, canon, supported or theory.',
    delivered: ['Evidence-labelled timeline', 'Universe & character guides', 'Clues and theories', 'Live release countdown'],
    results: [],
    liveUrl: 'https://road-to-doomsday-nu.vercel.app/',
    status: 'live',
    cover: rdDesktop,
    coverMobile: rdMobile,
    coverAlt: 'The Road to Doomsday home page: a huge green “Doomsday” title, a release countdown and the film poster.',
    mobileAlt: 'The Road to Doomsday on a phone: the Doomsday title and countdown.',
    featured: false,
  },
  {
    slug: 'mayank-portfolio',
    name: 'Mayank Attri Portfolio',
    kind: 'Developer portfolio',
    type: 'personal',
    year: 2026,
    tagline: 'A developer portfolio you can play with.',
    summary:
      'Projects, experience, toolkit and contact, presented in six switchable 3D views, from stacked boxes to a server rack, floppies, a keyboard, a circuit board and windows.',
    delivered: ['Six switchable 3D scenes', 'Projects & experience', 'Toolkit & lab', 'Keyboard navigation'],
    results: [],
    liveUrl: 'https://mayank-portfolio-dun.vercel.app/',
    status: 'live',
    cover: mpDesktop,
    coverMobile: mpMobile,
    coverAlt: 'Mayank Attri portfolio: a 3D stack of labelled boxes — Projects, Experience, Toolkit, The Lab and Say Hello.',
    mobileAlt: 'Mayank Attri portfolio on a phone: the 3D box stack.',
    featured: false,
  },
  {
    slug: 'maa-varahi-darshan',
    name: 'Maa Varahi Darshan',
    kind: 'Cab & pilgrimage booking',
    type: 'client',
    year: 2026,
    tagline: 'Temple darshan, Char Dham Yatra and all-India cabs from Kathgodam.',
    summary:
      'A travel brand for a Haldwani cab service: 33 destinations, temple and yatra guides, the full fleet, and a fare request that lands straight on WhatsApp.',
    delivered: ['Trip & fare request form', 'WhatsApp booking', '33 destination guides', 'Fleet showcase'],
    results: [],
    liveUrl: 'https://maa-varahi-darshan.vercel.app/',
    status: 'live',
    cover: mvdDesktop,
    coverMobile: mvdMobile,
    coverAlt: 'Maa Varahi Darshan home page: “Every road in India, travelled with faith.” beside a “Where are you going?” fare form.',
    mobileAlt: 'Maa Varahi Darshan on a phone: the headline, trust badges and the trip form.',
    featured: false,
  },
];

/**
 * Display order everywhere (Work page, numbering, hero). Shuffled once at random on 2026-12-01
 * at the owner's request (Maa Varahi Darshan slotted in at random later the same day); edit this list to reorder.
 */
const displayOrder = [
  'road-to-doomsday',
  'valley-of-birds',
  'mudkraft',
  'bharat-laundry',
  'maa-varahi-darshan',
  'level-40-wellness',
  'mayank-portfolio',
  'shubh-patrika',
];

export const projects: Project[] = displayOrder.map((slug) => {
  const p = all.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project in displayOrder: ${slug}`);
  return p;
});
if (projects.length !== all.length) throw new Error('displayOrder must list every project exactly once');

export const liveProjects = projects.filter((p) => p.status === 'live');
export const clientProjects = projects.filter((p) => p.type === 'client');
export const featuredProjects = projects.filter((p) => p.featured);
