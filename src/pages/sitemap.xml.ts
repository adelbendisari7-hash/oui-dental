import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { href, langs } from '../i18n/ui';

const paths = [
  '/', '/soins', ...services.map((s) => `/soins/${s.slug}`),
  '/sourires', '/equipe', '/cabinet', '/premiere-visite', '/diaspora', '/rendez-vous', '/contact',
];

export const GET: APIRoute = ({ site }) => {
  const url = (lang: (typeof langs)[number], path: string) => new URL(href(lang, path), site).href;
  const entries = paths.flatMap((path) =>
    langs.map((lang) => `  <url>
    <loc>${url(lang, path)}</loc>
${langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, path)}"/>`).join('\n')}
  </url>`),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
