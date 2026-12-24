import type { APIRoute } from 'astro';
import { sitio } from '../data/sitio.ts';

// En borrador se permite el rastreo para que los buscadores lean el "noindex" de cada página.
export const GET: APIRoute = ({ site }) =>
  new Response(['User-agent: *', 'Allow: /', ...(sitio.borrador ? [] : [`Sitemap: ${new URL('/sitemap.xml', site)}`]), ''].join('\n'));
