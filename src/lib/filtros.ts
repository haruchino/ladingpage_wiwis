export interface Filtros {
  q: string;
  categoria: string;
  ocasion: string;
  zona: string;
  disponibilidad: string;
}

export interface Ficha {
  texto: string;
  categoria: string;
  ocasiones: string[];
  zonas: string[];
  disponibilidad: string;
}

export const SIN_FILTROS: Filtros = { q: '', categoria: '', ocasion: '', zona: '', disponibilidad: '' };

/** Sin tildes ni mayúsculas: "Molína" encuentra "molina". */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

export function coincide(ficha: Ficha, filtros: Filtros): boolean {
  const texto = normalizar(ficha.texto);
  return (
    normalizar(filtros.q).split(/\s+/).every((palabra) => texto.includes(palabra)) &&
    (!filtros.categoria || ficha.categoria === filtros.categoria) &&
    (!filtros.ocasion || ficha.ocasiones.includes(filtros.ocasion)) &&
    (!filtros.zona || ficha.zonas.includes(filtros.zona)) &&
    (!filtros.disponibilidad || ficha.disponibilidad === filtros.disponibilidad)
  );
}
