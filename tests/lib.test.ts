import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { SIN_FILTROS, coincide } from '../src/lib/filtros.ts';
import { estaAbierto } from '../src/lib/horario.ts';
import { enlaceWhatsapp, mensajePedido } from '../src/lib/mensajes.ts';

const ficha = { texto: 'Casita de regalo Caja', categoria: 'galletas', ocasiones: ['regalar'], zonas: ['la-molina'], disponibilidad: 'encargo' };

test('los filtros se combinan e ignoran tildes y mayúsculas', () => {
  assert.ok(coincide(ficha, SIN_FILTROS));
  assert.ok(coincide(ficha, { ...SIN_FILTROS, q: 'CAJA regálo', ocasion: 'regalar' }));
  assert.ok(!coincide(ficha, { ...SIN_FILTROS, q: 'caja', zona: 'ate' }));
});

test('el mensaje del pedido usa la fecha local y se codifica para WhatsApp', () => {
  const mensaje = mensajePedido({ nombre: 'Ana & Luis', producto: 'Caja de 6', cantidad: 2, fecha: '2027-01-09', zona: 'La Molina', nota: '' });
  assert.equal(mensaje, 'Hola, Wiwis. Soy Ana & Luis.\nQuiero pedir 2 × Caja de 6, para el sábado 9 de enero, en La Molina.');
  const url = new URL(enlaceWhatsapp('+51 000', mensaje));
  assert.equal(url.pathname, '/51000');
  assert.equal(url.searchParams.get('text'), mensaje);
});

test('el horario se evalúa en hora de Lima', () => {
  const lunes = { abre: '09:00', cierra: '18:00' };
  const horario = [null, lunes, null, null, null, null, null] as const;
  assert.ok(estaAbierto([...horario], new Date('2027-01-04T14:00:00Z')));
  assert.ok(!estaAbierto([...horario], new Date('2027-01-04T13:59:00Z')));
  assert.ok(!estaAbierto([...horario], new Date('2027-01-05T15:00:00Z')));
});

test('la función de CloudFront normaliza las rutas', () => {
  const codigo = readFileSync(new URL('../deploy/cloudfront-function.js', import.meta.url), 'utf8');
  const handler = new Function(`${codigo}; return handler;`)();
  const pedir = (uri: string, querystring = {}) => handler({ request: { uri, querystring } });
  assert.equal(pedir('/').uri, '/index.html');
  assert.equal(pedir('/categorias/galletas/').uri, '/categorias/galletas/index.html');
  assert.equal(pedir('/assets/a.css').uri, '/assets/a.css');
  const redireccion = pedir('/categorias/galletas', { q: { value: 'mini' } });
  assert.equal(redireccion.statusCode, 301);
  assert.equal(redireccion.headers.location.value, '/categorias/galletas/?q=mini');
  assert.equal(pedir('//otro.sitio/x').headers.location.value, '/otro.sitio/x/');
});
