import type { APIRoute } from 'astro';
// L'exploration reste autorisée : c'est la balise noindex qui bloque l'indexation tant que INDEXING n'est pas "on".
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
