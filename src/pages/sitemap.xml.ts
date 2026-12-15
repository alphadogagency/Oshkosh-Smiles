import type { APIRoute } from 'astro';
import { site, serviceList } from '../data/site';
import { towns } from '../data/towns';

const pages = ['', 'about', 'services', 'family-dentistry', 'cosmetic-dentistry', 'patient-comfort', ...serviceList.map(s => s.slug), 'dental-smile-gallery', 'new-patients', 'download-forms', 'financing-insurance', 'insurance', 'contact', 'book-an-appointment', ...towns.map(t => t.slug)];

export const GET: APIRoute = () => {
  const urls = pages.map(p => `  <url><loc>${site}/${p ? `${p}/` : ''}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
