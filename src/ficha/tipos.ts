export type EstadoFicha = 'sin-seleccion' | 'cargando' | 'seleccionada' | 'cerrando' | 'error'

export interface PoblacionComunidad {
  valor: number
  anio: number
  fuente: string
}

export interface SimboloComunidad {
  nombre: string
  tipo: string
  descripcion: string
  svg?: string
  fuente?: string
}

export interface PresidenteComunidad {
  nombre: string
  cargo?: string
  partido?: string
  desde?: string
  revisado?: string
  nota?: string
}

export interface Comunidad {
  id: string
  nombre: string
  nombreOficial?: string
  nombreCorto?: string
  capital: string
  poblacion: PoblacionComunidad
  superficieKm2: number
  densidadHabKm2?: number
  provincias: string[]
  lenguas: string[]
  lenguasOficiales?: string[]
  lenguasCooficiales?: string[]
  notaLenguas?: string
  gentilicio?: string
  presidente?: PresidenteComunidad
  simbolos: SimboloComunidad[]
  color?: string
  colorAcento?: string
  banderaSvg?: string
  datoCurioso?: string
  fuenteDatoCurioso?: string
  ejemplo: boolean
}

export interface ResumenComunidad {
  id: string
  nombre: string
}

export interface FuenteComunidades {
  listar(): Promise<ResumenComunidad[]>
  cargar(id: string): Promise<Comunidad | undefined>
}

export interface OpcionesFicha {
  contenedor: HTMLElement
  fuente: FuenteComunidades
  seleccionInicial?: string
  onEstado?: (estado: EstadoFicha, comunidad: Comunidad | null) => void
  onAbrir?: (comunidad: Comunidad) => void
  onCerrar?: (comunidad: Comunidad | null) => void
  onNavegar?: (comunidad: Comunidad, direccion: 'anterior' | 'siguiente') => void
  onError?: (error: unknown, id: string) => void
}

export interface OpcionesFuente {
  ejemplo?: boolean
}

export interface OpcionesFuenteUrl extends OpcionesFuente {
  fetchImpl?: typeof fetch
}

export interface DetalleEstadoFicha {
  estado: EstadoFicha
  comunidad: Comunidad | null
  id: string | null
}
