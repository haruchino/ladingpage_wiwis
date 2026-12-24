export interface Pedido {
  nombre: string;
  producto: string;
  cantidad: number;
  fecha: string;
  zona: string;
  nota: string;
}

export interface Tienda {
  negocio: string;
  contacto: string;
  distrito: string;
  nota: string;
}

/** Recibe AAAA-MM-DD y lo lee como fecha local, no UTC. */
export function fechaLegible(valor: string): string {
  const [anio = 0, mes = 1, dia = 1] = valor.split('-').map(Number);
  return new Date(anio, mes - 1, dia)
    .toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })
    .replace(',', '');
}

export function mensajePedido(p: Pedido): string {
  const detalle = [
    `Quiero pedir ${p.cantidad} × ${p.producto}`,
    p.fecha && `para el ${fechaLegible(p.fecha)}`,
    p.zona && `en ${p.zona}`,
  ].filter(Boolean).join(', ');
  return [p.nombre ? `Hola, Wiwis. Soy ${p.nombre}.` : 'Hola, Wiwis.', `${detalle}.`, p.nota]
    .filter(Boolean).join('\n');
}

export function mensajeTienda(t: Tienda): string {
  return [
    `Hola, Wiwis. Soy ${t.contacto}, de ${t.negocio} (${t.distrito}).`,
    'Quiero que me avisen cuando vendan a tiendas.',
    t.nota,
  ].filter(Boolean).join('\n');
}

export function enlaceWhatsapp(numero: string, mensaje: string): string {
  return `https://wa.me/${numero.replace(/\D/g, '')}?text=${encodeURIComponent(mensaje)}`;
}
