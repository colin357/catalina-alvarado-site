import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical URLs, sitemap and structured data all derive from this.
// Set SITE_URL once the domain is chosen. On Vercel the production domain is picked up automatically.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
// Production domain: www.homeloansbycatalina.com (the apex 308-redirects to www, so canonicals and the sitemap use www).
const site = process.env.SITE_URL || (vercel ? 'https://www.homeloansbycatalina.com' : 'http://localhost:4321');

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (url) => !url.endsWith('/credits') })],
});
