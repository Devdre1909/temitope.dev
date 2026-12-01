// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.temitope.dev',
  integrations: [sitemap()],
  // Faith posts moved from /blog to /faith; keep old shared links working
  redirects: {
    '/blog/get-thee-behind-me-satan': '/faith/get-thee-behind-me-satan',
    '/blog/quick-note-on-john-6-15-22': '/faith/quick-note-on-john-6-15-22',
  },
  vite: {
    plugins: [tailwindcss()]
  }
});