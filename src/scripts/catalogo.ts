import type { Horario } from '../data/tipos.ts';
import { SIN_FILTROS, coincide, type Filtros } from '../lib/filtros.ts';
import { estaAbierto } from '../lib/horario.ts';

const CLAVES = Object.keys(SIN_FILTROS) as (keyof Filtros)[];
const formularios = [...document.querySelectorAll<HTMLFormElement>('form[data-filtros]')];
const seccion = document.querySelector<HTMLElement>('#catalogo')!;
const total = document.querySelector('#total')!;
const vacio = document.querySelector<HTMLElement>('#vacio')!;
const limpiar = document.querySelector<HTMLButtonElement>('#limpiar')!;
const fichas = [...seccion.querySelectorAll<HTMLElement>('[data-ficha]')].map((elemento) => {
  const d = elemento.dataset;
  return {
    elemento,
    texto: d.texto ?? '',
    categoria: d.categoria ?? '',
    ocasiones: (d.ocasiones ?? '').split(' '),
    zonas: (d.zonas ?? '').split(' '),
    disponibilidad: d.disponibilidad ?? '',
  };
});

let filtros: Filtros = { ...SIN_FILTROS };

type Control = HTMLInputElement | HTMLSelectElement | RadioNodeList | null;

function aplicar(cambios: Partial<Filtros>): void {
  filtros = { ...filtros, ...cambios };

  // Cabecera, portada y catálogo muestran siempre el mismo estado.
  for (const formulario of formularios) {
    for (const clave of CLAVES) {
      const control = formulario.elements.namedItem(clave) as Control;
      if (control && control.value !== filtros[clave]) control.value = filtros[clave];
    }
  }

  let visibles = 0;
  for (const ficha of fichas) {
    const pasa = coincide(ficha, filtros);
    ficha.elemento.hidden = !pasa;
    if (pasa) visibles++;
  }
  total.textContent = `${visibles} ${visibles === 1 ? 'opción' : 'opciones'}${filtros.q ? ` para “${filtros.q}”` : ''}`;
  vacio.hidden = visibles > 0;
  limpiar.hidden = CLAVES.every((clave) => !filtros[clave]);
}

function leer(formulario: HTMLFormElement): Partial<Filtros> {
  const datos = new FormData(formulario);
  return Object.fromEntries(CLAVES.filter((c) => datos.has(c)).map((c) => [c, String(datos.get(c)).trim()]));
}

/** Deja la búsqueda en la dirección para poder compartirla. */
function guardarEnUrl(): void {
  const url = new URL(location.href);
  for (const clave of CLAVES) {
    if (filtros[clave]) url.searchParams.set(clave, filtros[clave]);
    else url.searchParams.delete(clave);
  }
  history.replaceState(null, '', url);
}

for (const formulario of formularios) {
  if ('inmediato' in formulario.dataset) {
    formulario.addEventListener('change', () => { aplicar(leer(formulario)); guardarEnUrl(); });
  }
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    aplicar(leer(formulario));
    guardarEnUrl();
    seccion.scrollIntoView();
    seccion.focus({ preventScroll: true });
  });
}

limpiar.addEventListener('click', () => {
  aplicar(SIN_FILTROS);
  guardarEnUrl();
  seccion.focus({ preventScroll: true });
});

const parametros = new URLSearchParams(location.search);
aplicar(Object.fromEntries(CLAVES.map((clave) => [clave, parametros.get(clave) ?? ''])));

const horario = seccion.querySelector<HTMLElement>('[data-horario]');
if (horario) {
  horario.textContent = estaAbierto(JSON.parse(horario.dataset.horario!) as Horario, new Date())
    ? 'Atendiendo ahora'
    : 'Cerrado ahora. Déjanos tu pedido y te respondemos al abrir.';
}
