interface PaginaLegal {
  slug: string;
  titulo: string;
  confirmado: boolean;
  parrafos: string[];
}

export const legales: PaginaLegal[] = [
  {
    slug: 'privacidad', titulo: 'Privacidad', confirmado: false,
    parrafos: [
      'Este sitio no guarda lo que escribes en los formularios de pedido ni de tiendas. Con esos datos se arma un mensaje en tu propio navegador.',
      'Al tocar el botón de envío se abre WhatsApp con ese mensaje. Nos llega solo si decides enviarlo, y desde ahí se aplica también la política de privacidad de WhatsApp.',
      'El sitio no usa cookies de publicidad ni de medición.',
      'Por completar: nombre o razón social del responsable, un canal de contacto y el tiempo que se conservan los pedidos.',
    ],
  },
  {
    slug: 'terminos', titulo: 'Términos', confirmado: false,
    parrafos: [
      'Un pedido queda confirmado cuando te respondemos por WhatsApp con la fecha, el precio y la entrega.',
      'Por completar: formas de pago, costo y horario de entrega, cambios y cancelaciones, ingredientes y alérgenos.',
    ],
  },
  {
    slug: 'libro-de-reclamaciones', titulo: 'Libro de reclamaciones', confirmado: false,
    parrafos: ['Por completar: el formulario o enlace del libro de reclamaciones virtual.'],
  },
];
