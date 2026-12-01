import type { ImageMetadata } from 'astro';

export type ProjectStatus = 'live' | 'offline';

export type Result = {
  value: string;
  label: string;
  /** false until the studio owner confirms the number with the client. */
  verified: boolean;
};

export type Project = {
  slug: string;
  name: string;
  /** Short category, e.g. "Online store". */
  kind: string;
  year: number;
  /** One line a visitor understands instantly. */
  tagline: string;
  /** Two sentences at most: what it is and what the owner can do. */
  summary: string;
  /** What we delivered, as short phrases. */
  delivered: string[];
  results: Result[];
  liveUrl: string;
  status: ProjectStatus;
  cover: ImageMetadata;
  coverMobile: ImageMetadata;
  coverAlt: string;
  mobileAlt: string;
  /** Show on the home page. */
  featured: boolean;
};
