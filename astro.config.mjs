import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://karellostudio.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/categrove/privacy/') &&
        !page.includes('/categrove/terms/') &&
        !page.includes('/word-tray/privacy/') &&
        !page.includes('/word-tray/terms/') &&
        !page.includes('/couch-spy/privacy/') &&
        !page.includes('/couch-spy/terms/') &&
        !page.includes('/sumicross/') &&
        !page.includes('/browcard/'),
    }),
  ],
});
