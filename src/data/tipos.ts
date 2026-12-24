export type CategoriaId = 'galletas';
export type OcasionId = 'antojo' | 'compartir' | 'regalar' | 'celebrar';
export type ZonaId = 'la-molina' | 'surco' | 'ate';
export type Disponibilidad = 'hoy' | 'encargo' | 'consultar';
export type DibujoId =
  | 'mordida' | 'trio' | 'lazo' | 'vela'
  | 'caja6' | 'caja12' | 'regalo' | 'mini' | 'torre';

/** Lo no confirmado se ve solo en modo borrador, con la marca "Por confirmar". */
interface Confirmable {
  confirmado: boolean;
}

export interface Categoria {
  id: CategoriaId;
  nombre: string;
  descripcion: string;
}

export interface Ocasion {
  id: OcasionId;
  nombre: string;
  descripcion: string;
  dibujo: DibujoId;
}

export interface Zona extends Confirmable {
  id: ZonaId;
  nombre: string;
}

export interface Producto extends Confirmable {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: CategoriaId;
  ocasiones: OcasionId[];
  etiquetas: string[];
  zonas: ZonaId[];
  disponibilidad: Disponibilidad;
  /** En soles. null mientras no haya precio decidido. */
  precio: number | null;
  /** Nombre de un archivo en src/assets/galletas/. Sin foto se usa el dibujo. */
  foto?: string;
  dibujo: DibujoId;
}

export interface Resena {
  productoId: string;
  autor: string;
  /** De 1 a 5. */
  puntaje: number;
  texto: string;
  /** AAAA-MM-DD */
  fecha: string;
}

/** Hora de apertura y cierre en Lima, "HH:MM". null = cerrado. Empieza en domingo. */
export type Horario = [Dia, Dia, Dia, Dia, Dia, Dia, Dia];
export type Dia = { abre: string; cierra: string } | null;
