import type { APIRoute } from 'astro';
import { services } from '../data/site';

// Sitemap aller indexierbaren Seiten. /danke/ und /404 fehlen bewusst (noindex).
// Ortsseiten kommen automatisch dazu, sobald src/data/orte/<slug>.md existiert.
const orte = Object.keys(import.meta.glob('../data/orte/*.md')).map((p) => p.split('/').pop()!.replace(/\.md$/, ''));

export const GET: APIRoute = ({ site }) => {
  const paths = [
    '/', '/leistungen/', '/einsatzgebiet/', '/ueber-uns/', '/kontakt/', '/impressum/', '/datenschutz/', '/persoenlichster-reinigungsdienst-darmstadt/',
    ...services.map((s) => `/leistungen/${s.slug}/`),
    ...orte.sort().map((slug) => `/einsatzgebiet/${slug}/`)
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
