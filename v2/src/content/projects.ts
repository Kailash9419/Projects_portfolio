import type { Project } from './types';

import l40Desktop from '../assets/projects/level-40-wellness-desktop.png';
import l40Mobile from '../assets/projects/level-40-wellness-mobile.png';
import mudDesktop from '../assets/projects/mudkraft-desktop.png';
import mudMobile from '../assets/projects/mudkraft-mobile.png';
import vobDesktop from '../assets/projects/valley-of-birds-desktop.png';
import vobMobile from '../assets/projects/valley-of-birds-mobile.png';
import blDesktop from '../assets/projects/bharat-laundry-desktop.png';
import blMobile from '../assets/projects/bharat-laundry-mobile.png';

// Facts come from the v1 site. Results are flagged verified:false until the owner confirms them.
export const projects: Project[] = [
  {
    slug: 'mudkraft',
    name: 'Mudkraft',
    kind: 'Online store',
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
    year: 2023,
    tagline: 'Bird-watching treks in the Kumaon hills.',
    summary:
      'Treks, gallery and enquiries in one place, with every lead landing in a single dashboard.',
    delivered: ['Trek showcase', 'Enquiry forms', 'Trip schedules', 'Lead dashboard'],
    results: [
      { value: '+40%', label: 'lead conversion', verified: false },
      { value: '2×', label: 'bookings', verified: false },
    ],
    liveUrl: 'https://valleyofbird.vercel.app',
    // Checked 2026-11-27: the URL returns 404 DEPLOYMENT_NOT_FOUND.
    status: 'offline',
    cover: vobDesktop,
    coverMobile: vobMobile,
    coverAlt: 'Illustration: layered Kumaon hills at sunset with birds in flight.',
    mobileAlt: 'Illustration: Kumaon hills at sunset.',
    featured: false,
  },
];

export const liveProjects = projects.filter((p) => p.status === 'live');
export const featuredProjects = projects.filter((p) => p.featured);
