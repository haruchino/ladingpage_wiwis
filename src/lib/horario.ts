import type { Horario } from '../data/tipos.ts';

const DIAS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Usa la hora de Lima, sin importar dónde esté el visitante. */
export function estaAbierto(horario: Horario, ahora: Date): boolean {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Lima', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(ahora);
  const parte = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? '';
  const dia = horario[DIAS.indexOf(parte('weekday'))];
  const hora = `${parte('hour')}:${parte('minute')}`;
  return !!dia && hora >= dia.abre && hora < dia.cierra;
}
