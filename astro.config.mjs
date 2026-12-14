// @ts-check
import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';

import icon from 'astro-icon';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.alicorninfotech.com',
  integrations: [tailwind(), icon(), sitemap({
    // Pages that only make sense after a form is sent stay out of Google.
    filter: (page) => !/\/(thank-you|submission-error)\/?$/.test(page),
  })],
});
