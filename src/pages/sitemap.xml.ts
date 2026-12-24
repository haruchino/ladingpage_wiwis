import type { APIRoute } from 'astro';
import { rutas } from '../lib/catalogo.ts';

export const GET: APIRoute = ({ site }) => {
  const urls = rutas.map((ruta) => `  <url><loc>${new URL(ruta, site)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
