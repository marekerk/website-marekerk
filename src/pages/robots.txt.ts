import type { APIRoute } from 'astro';
import { href } from '../lib/url';

/** robots.txt: alles mag geïndexeerd worden; verwijst naar de sitemap. */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(href('/sitemap.xml'), site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
