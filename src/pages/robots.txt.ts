import type { APIRoute } from 'astro';
import { getSingle } from '../lib/content';
import { href } from '../lib/urls';

/*
 * Crawling stays allowed even while indexing is off: search engines must be
 * able to fetch pages to see their "noindex" tag. The sitemap is only
 * advertised once "Allow search engines" is switched on in Site settings.
 * Note: robots.txt is only read at a domain's root, so this file takes effect
 * once the custom domain is connected.
 */
export const GET: APIRoute = async ({ site }) => {
  const settings = await getSingle('site');
  const lines = ['User-agent: *', 'Allow: /'];
  if (settings.allowIndexing && site) {
    lines.push('', `Sitemap: ${new URL(href('sitemap.xml'), site)}`);
  }
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
