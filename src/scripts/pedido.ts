import { enlaceWhatsapp, mensajePedido, mensajeTienda } from '../lib/mensajes.ts';

const pedido = document.querySelector<HTMLFormElement>('#form-pedido')!;
const tienda = document.querySelector<HTMLFormElement>('#form-tienda')!;
const vista = document.querySelector('#vista-pedido')!;
const producto = pedido.querySelector<HTMLSelectElement>('[name=producto]')!;
const cantidad = pedido.querySelector<HTMLInputElement>('[name=cantidad]')!;
const fecha = pedido.querySelector<HTMLInputElement>('[name=fecha]')!;

const campo = (formulario: HTMLFormElement, nombre: string) => String(new FormData(formulario).get(nombre) ?? '').trim();

const textoPedido = () => mensajePedido({
  producto: producto.selectedOptions[0]?.text ?? '',
  cantidad: cantidad.valueAsNumber || 1,
  fecha: fecha.value,
  zona: campo(pedido, 'zona'),
  nombre: campo(pedido, 'nombre'),
  nota: campo(pedido, 'nota'),
});

const actualizar = () => { vista.textContent = textoPedido(); };

function enviar(formulario: HTMLFormElement, mensaje: () => string): void {
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const numero = formulario.dataset.whatsapp;
    if (numero) location.href = enlaceWhatsapp(numero, mensaje());
  });
}

function elegir(id: string): void {
  if ([...producto.options].some((opcion) => opcion.value === id)) producto.value = id;
  actualizar();
}

enviar(pedido, textoPedido);
enviar(tienda, () => mensajeTienda({
  negocio: campo(tienda, 'negocio'),
  contacto: campo(tienda, 'contacto'),
  distrito: campo(tienda, 'distrito'),
  nota: campo(tienda, 'nota'),
}));

pedido.addEventListener('input', actualizar);
for (const boton of pedido.querySelectorAll<HTMLButtonElement>('[data-paso]')) {
  boton.addEventListener('click', () => {
    const nueva = (cantidad.valueAsNumber || 0) + Number(boton.dataset.paso);
    cantidad.value = String(Math.min(Number(cantidad.max), Math.max(Number(cantidad.min), nueva)));
    actualizar();
  });
}

// "Pedir" en una tarjeta: elige ese producto y baja al formulario sin recargar.
for (const enlace of document.querySelectorAll<HTMLAnchorElement>('[data-pedir]')) {
  enlace.addEventListener('click', (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    elegir(enlace.dataset.pedir!);
    document.querySelector('#pedido')!.scrollIntoView();
    producto.focus({ preventScroll: true });
  });
}

const hoy = new Date();
const dos = (n: number) => String(n).padStart(2, '0');
fecha.min = `${hoy.getFullYear()}-${dos(hoy.getMonth() + 1)}-${dos(hoy.getDate())}`;
elegir(new URLSearchParams(location.search).get('producto') ?? '');
