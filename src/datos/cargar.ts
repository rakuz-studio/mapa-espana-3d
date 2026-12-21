/**
 * Carga y validación de `datos/comunidades.json` (§8 de DISENO.md).
 * Sin API ni base de datos: fetch estático desde el propio repositorio.
 * Los colores NO viven en el JSON (paleta de §2) y se inyectan aquí.
 */

export interface Poblacion {
  valor: number
  anio: number
  fuente: string
  fecha_comprobacion?: string
}

export interface Presidente {
  nombre: string
  partido: string
  desde: string
  fecha_comprobacion?: string
}

export interface Simbolo {
  nombre: string
  categoria: string
  descripcion: string
}

export interface Comunidad {
  id: string
  nombre: string
  nombre_corto: string
  capital: string
  poblacion: Poblacion
  superficie_km2: number
  densidad_hab_km2: number
  provincias: string[]
  lenguas_oficiales: string[]
  lenguas_cooficiales: string[]
  gentilicio: string | null
  presidente: Presidente
  simbolos: Simbolo[]
  dato_curioso: { texto: string; fuente?: string } | null
  /** Inyectado desde PALETA (§2 de DISENO.md), no del JSON. */
  color: string
  /** Inyectado desde PALETA (§2 de DISENO.md), no del JSON. */
  acento: string
}

export class ErrorValidacion extends Error {
  constructor(mensaje: string) {
    super(mensaje)
    this.name = 'ErrorValidacion'
  }
}

/** Paleta por comunidad, §2 de DISENO.md (color base + acento). */
export const PALETA: Readonly<Record<string, { color: string; acento: string }>> = {
  andalucia: { color: '#2A9D8F', acento: '#17695F' },
  aragon: { color: '#EF476F', acento: '#B81E4B' },
  asturias: { color: '#5B8DEF', acento: '#3563B8' },
  'illes-balears': { color: '#00B4D8', acento: '#0077A3' },
  canarias: { color: '#FF9F1C', acento: '#C96F00' },
  cantabria: { color: '#7FB069', acento: '#4E7A3E' },
  'castilla-y-leon': { color: '#C97B4A', acento: '#8F5228' },
  'castilla-la-mancha': { color: '#E9C46A', acento: '#B98F2E' },
  cataluna: { color: '#FFD166', acento: '#D9A404' },
  'comunitat-valenciana': { color: '#F4842C', acento: '#BC5A12' },
  extremadura: { color: '#6A994E', acento: '#43662E' },
  galicia: { color: '#4FA3A5', acento: '#2F6F73' },
  madrid: { color: '#E63946', acento: '#A31E2B' },
  murcia: { color: '#F15BB5', acento: '#B72E83' },
  navarra: { color: '#F2B134', acento: '#C07F12' },
  'pais-vasco': { color: '#E4572E', acento: '#A93B1B' },
  'la-rioja': { color: '#9B5DE5', acento: '#6D3BB0' },
  ceuta: { color: '#8D99AE', acento: '#5C677D' },
  melilla: { color: '#8D99AE', acento: '#5C677D' },
}

const HEX = /^#[0-9A-Fa-f]{6}$/

/** Valida la estructura del JSON y devuelve las comunidades con color. */
export function validarComunidades(datos: unknown): Comunidad[] {
  if (typeof datos !== 'object' || datos === null) {
    throw new ErrorValidacion('El JSON debe ser un objeto con "comunidades"')
  }
  const comunidades = (datos as { comunidades?: unknown }).comunidades
  if (!Array.isArray(comunidades)) {
    throw new ErrorValidacion('Falta el array "comunidades"')
  }
  if (comunidades.length !== 19) {
    throw new ErrorValidacion(`Se esperaban 19 entidades, hay ${comunidades.length}`)
  }

  const vistos = new Set<string>()
  return comunidades.map((crudo, i) => {
    if (typeof crudo !== 'object' || crudo === null) {
      throw new ErrorValidacion(`Entrada #${i}: no es un objeto`)
    }
    const c = crudo as Record<string, unknown>
    const id = c.id
    if (typeof id !== 'string' || id.length === 0) {
      throw new ErrorValidacion(`Entrada #${i}: falta "id"`)
    }
    if (vistos.has(id)) throw new ErrorValidacion(`id duplicado: "${id}"`)
    vistos.add(id)

    const paleta = PALETA[id]
    if (!paleta) throw new ErrorValidacion(`"${id}" sin color en la paleta (§2 DISENO.md)`)
    if (!HEX.test(paleta.color) || !HEX.test(paleta.acento)) {
      throw new ErrorValidacion(`"${id}": color inválido`)
    }

    for (const campo of ['nombre', 'nombre_corto', 'capital'] as const) {
      if (typeof c[campo] !== 'string' || (c[campo] as string).length === 0) {
        throw new ErrorValidacion(`"${id}": falta "${campo}"`)
      }
    }
    const poblacion = c.poblacion as Record<string, unknown> | undefined
    if (!poblacion || typeof poblacion.valor !== 'number' || typeof poblacion.anio !== 'number') {
      throw new ErrorValidacion(`"${id}": "poblacion" incompleta`)
    }
    if (typeof c.superficie_km2 !== 'number' || c.superficie_km2 <= 0) {
      throw new ErrorValidacion(`"${id}": "superficie_km2" inválida`)
    }
    for (const campo of ['provincias', 'lenguas_oficiales', 'simbolos'] as const) {
      if (!Array.isArray(c[campo])) throw new ErrorValidacion(`"${id}": "${campo}" debe ser array`)
    }
    const presidente = c.presidente as Record<string, unknown> | undefined
    if (!presidente || typeof presidente.nombre !== 'string') {
      throw new ErrorValidacion(`"${id}": falta "presidente"`)
    }

    return { ...(c as unknown as Comunidad), ...paleta }
  })
}

/** Trae y valida `datos/comunidades.json` (fetch estático, sin APIs). */
export async function fetchComunidades(
  url = 'datos/comunidades.json',
): Promise<Comunidad[]> {
  let respuesta: Response
  try {
    respuesta = await fetch(url)
  } catch (e) {
    throw new Error(`No se pudo cargar ${url}: ${(e as Error).message}`)
  }
  if (!respuesta.ok) {
    throw new Error(`No se pudo cargar ${url}: HTTP ${respuesta.status}`)
  }
  let json: unknown
  try {
    json = await respuesta.json()
  } catch (e) {
    throw new Error(`${url} no es JSON válido: ${(e as Error).message}`)
  }
  return validarComunidades(json)
}
