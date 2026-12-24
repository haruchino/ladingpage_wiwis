import { categorias, ocasiones } from '../data/categorias.ts';
import { legales } from '../data/legales.ts';
import { productos } from '../data/productos.ts';
import { resenas } from '../data/resenas.ts';
import { sitio } from '../data/sitio.ts';
import type { Producto } from '../data/tipos.ts';
import { zonas } from '../data/zonas.ts';

const visible = (x: { confirmado: boolean }) => sitio.borrador || x.confirmado;

export const productosVisibles = productos.filter(visible);
export const zonasVisibles = zonas.filter(visible);
export const legalesVisibles = legales.filter(visible);
export const categoriasConProductos = categorias.filter((c) => productosVisibles.some((p) => p.categoria === c.id));
export const ocasionesConProductos = ocasiones.filter((o) => productosVisibles.some((p) => p.ocasiones.includes(o.id)));

export const DISPONIBILIDAD = {
  hoy: 'Para hoy',
  encargo: 'Por encargo',
  consultar: 'Consulta el día',
} as const;

export function precioLegible(precio: number): string {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(precio);
}

export function puntaje(producto: Producto): { promedio: number; total: number } | null {
  const suyas = resenas.filter((r) => r.productoId === producto.id);
  if (!suyas.length) return null;
  return { promedio: suyas.reduce((suma, r) => suma + r.puntaje, 0) / suyas.length, total: suyas.length };
}

/** Todas las rutas públicas, para el sitemap. */
export const rutas = [
  '/',
  ...categoriasConProductos.map((c) => `/categorias/${c.id}/`),
  ...ocasionesConProductos.map((o) => `/ocasiones/${o.id}/`),
  ...legalesVisibles.map((l) => `/legales/${l.slug}/`),
];
