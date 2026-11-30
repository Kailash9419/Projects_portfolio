// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://devlabs.studio',
  trailingSlash: 'ignore',
  // Prefetch internal links on hover/touch so page changes feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap()],
  // Explicit (empty) PostCSS config so Vite never picks up a config from a parent folder
  // (e.g. the v1 Next.js app's Tailwind setup when this site lives in a subfolder of that repo).
  vite: { css: { postcss: {} } },
});
