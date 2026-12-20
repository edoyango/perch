import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getHiddenPages } from '../lib/content';
import { pagePaths, href, type PageKey } from '../lib/urls';

export const GET: APIRoute = async ({ site }) => {
  const legal = new Set((await getCollection('legal')).map((entry) => entry.id));
  const hidden = await getHiddenPages();
  const keys = (Object.keys(pagePaths) as PageKey[]).filter(
    (key) => !hidden.has(key) && (!['privacy', 'accessibility', 'complaints'].includes(key) || legal.has(key)),
  );
  const urls = keys.map((key) => `  <url><loc>${new URL(href(pagePaths[key]), site)}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
