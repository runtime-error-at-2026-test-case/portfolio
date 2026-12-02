import type { APIRoute } from 'astro';
import { projects } from '../data/profile';
import { sitePath } from '../utils/urls';

// Zero-dependency sitemap. Static pages are discovered from src/pages automatically;
// dynamic project pages come from the same data that generates them.
const pageModules = import.meta.glob('./**/*.astro');

const staticRoutes = Object.keys(pageModules)
  .filter((file) => !file.includes('[') && !file.includes('404'))
  .map((file) => file.replace('./', '').replace(/index\.astro$/, '').replace(/\.astro$/, '/'))
  .map((route) => (route === '/' ? '' : route));

const routes = [...staticRoutes, ...projects.map((p) => `research/${p.slug}/`)].sort();

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://example.github.io');
  const urls = routes
    .map((route) => `  <url><loc>${new URL(sitePath(route), origin).href}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
