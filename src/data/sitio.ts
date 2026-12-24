import type { Horario } from './tipos.ts';

interface Sitio {
  borrador: boolean;
  nombre: string;
  eslogan: string;
  descripcion: string;
  whatsapp: string;
  horario: Horario | null;
  newsletter: { accion: string; campo: string } | null;
}

export const sitio: Sitio = {
  /**
   * true: muestra ideas y datos pendientes, y pide a los buscadores no indexar.
   * false: oculta todo lo que no esté confirmado. Cámbialo antes de publicar.
   */
  borrador: true,
  nombre: 'Wiwis',
  eslogan: 'Galletas como en casa',
  descripcion: 'Galletas con chocochip hechas por nosotros en La Molina, Lima. Arma tu pedido y envíalo por WhatsApp.',
  /** Código de país y número, solo dígitos (51 + 9 dígitos). */
  whatsapp: '',
  horario: null,
  /** URL y nombre del campo de correo que indique tu proveedor (Brevo, Mailchimp, etc.). */
  newsletter: null,
};
