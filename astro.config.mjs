// @ts-check
import { defineConfig } from 'astro/config';

// Adresse publique : SITE_URL si défini (domaine définitif), sinon l'adresse de production Vercel.
const SITE =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4321');

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'ar'],
    routing: { prefixDefaultLocale: false },
  },
  build: { format: 'directory' },
});
