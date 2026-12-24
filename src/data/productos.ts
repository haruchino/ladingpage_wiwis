import type { Producto } from './tipos.ts';

export const productos: Producto[] = [
  {
    id: 'chocochip', confirmado: true,
    nombre: 'Galleta con chocochip',
    descripcion: 'La primera de Wiwis, con chispas de chocolate.',
    categoria: 'galletas', ocasiones: ['antojo', 'compartir'], etiquetas: ['Chocolate'],
    zonas: ['la-molina'], disponibilidad: 'consultar', precio: null, dibujo: 'mordida',
  },
  {
    id: 'caja-6', confirmado: false,
    nombre: 'Caja de 6',
    descripcion: 'Seis galletas con chocochip en una caja.',
    categoria: 'galletas', ocasiones: ['compartir', 'regalar'], etiquetas: ['Chocolate', 'Caja'],
    zonas: ['la-molina', 'surco', 'ate'], disponibilidad: 'hoy', precio: null, dibujo: 'caja6',
  },
  {
    id: 'caja-12', confirmado: false,
    nombre: 'Caja de 12',
    descripcion: 'Una docena para la casa o la oficina.',
    categoria: 'galletas', ocasiones: ['compartir', 'celebrar'], etiquetas: ['Chocolate', 'Caja'],
    zonas: ['la-molina', 'surco'], disponibilidad: 'encargo', precio: null, dibujo: 'caja12',
  },
  {
    id: 'mini', confirmado: false,
    nombre: 'Mini chocochip',
    descripcion: 'Galletas de un bocado, en bolsa.',
    categoria: 'galletas', ocasiones: ['antojo', 'celebrar'], etiquetas: ['Chocolate', 'Mini'],
    zonas: ['la-molina'], disponibilidad: 'hoy', precio: null, dibujo: 'mini',
  },
  {
    id: 'casita-regalo', confirmado: false,
    nombre: 'Casita de regalo',
    descripcion: 'Una caja con forma de casita, con lazo.',
    categoria: 'galletas', ocasiones: ['regalar'], etiquetas: ['Chocolate', 'Regalo'],
    zonas: ['la-molina', 'surco', 'ate'], disponibilidad: 'encargo', precio: null, dibujo: 'regalo',
  },
  {
    id: 'mesa-dulce', confirmado: false,
    nombre: 'Galletas para mesa dulce',
    descripcion: 'La cantidad que necesites para tu reunión.',
    categoria: 'galletas', ocasiones: ['celebrar'], etiquetas: ['Chocolate', 'Eventos'],
    zonas: ['la-molina', 'surco'], disponibilidad: 'encargo', precio: null, dibujo: 'torre',
  },
];
