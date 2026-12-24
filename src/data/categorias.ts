import type { Categoria, Ocasion } from './tipos.ts';

/** Para sumar una línea nueva (tortas, brownies): agrégala aquí y en CategoriaId. No aparece hasta tener productos. */
export const categorias: Categoria[] = [
  { id: 'galletas', nombre: 'Galletas', descripcion: 'La línea con la que empieza Wiwis: galletas con chocochip.' },
];

export const ocasiones: Ocasion[] = [
  { id: 'antojo', nombre: 'Para el antojo', descripcion: 'Una galleta para ti, sin motivo.', dibujo: 'mordida' },
  { id: 'compartir', nombre: 'Para compartir', descripcion: 'Para la lonchera, la oficina o la sobremesa.', dibujo: 'trio' },
  { id: 'regalar', nombre: 'Para regalar', descripcion: 'Un detalle hecho a mano.', dibujo: 'lazo' },
  { id: 'celebrar', nombre: 'Para celebrar', descripcion: 'Cumpleaños, reuniones y mesas dulces.', dibujo: 'vela' },
];
