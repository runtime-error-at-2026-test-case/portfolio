import type { APIRoute } from 'astro';
import { sitePath } from '../utils/urls';

// Generated (instead of a static file) so the Sitemap URL honours SITE_URL and BASE_PATH.
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://example.github.io');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL(sitePath('sitemap.xml'), origin).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
