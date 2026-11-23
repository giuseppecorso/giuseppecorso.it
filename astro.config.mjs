// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://giuseppecorso.it',
  trailingSlash: 'always',
  // the site stylesheet is small: inline it to save a render-blocking request
  build: { inlineStylesheets: 'always' },
  // the form's "thank you" and "error" pages are not for search engines
  integrations: [
    sitemap({
      filter: (page) => !['/contatti/grazie/', '/contatti/errore/', '/en/contact/thanks/', '/en/contact/error/'].some((p) => page.includes(p)),
    }),
  ],
});
