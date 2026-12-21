import type {
  Comunidad,
  FuenteComunidades,
  OpcionesFuente,
  OpcionesFuenteUrl,
  PoblacionComunidad,
  PresidenteComunidad,
  ResumenComunidad,
  SimboloComunidad,
} from './tipos'

function esObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}

function texto(valor: unknown): string | undefined {
  if (typeof valor !== 'string') return undefined
  const limpio = valor.trim()
  return limpio === '' ? undefined : limpio
}

function numero(valor: unknown): number | undefined {
  if (typeof valor === 'number' && Number.isFinite(valor)) return valor
  if (typeof valor === 'string' && valor.trim() !== '') {
    const convertido = Number(valor)
    if (Number.isFinite(convertido)) return convertido
  }
  return undefined
}

function listaTextos(valor: unknown): string[] {
  if (!Array.isArray(valor)) return []
  const resultado: string[] = []
  for (const elemento of valor) {
    const limpio = texto(elemento)
    if (limpio && !resultado.includes(limpio)) resultado.push(limpio)
  }
  return resultado
}

function colorHex(valor: unknown): string | undefined {
  const limpio = texto(valor)
  if (!limpio) return undefined
  return /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(limpio) ? limpio : undefined
}

function normalizarPoblacion(valor: unknown, id: string): PoblacionComunidad {
  if (esObjeto(valor)) {
    const cantidad = numero(valor.valor) ?? numero(valor.poblacion) ?? numero(valor.habitantes)
    if (cantidad === undefined) throw new Error(`La comunidad «${id}» no tiene población válida.`)
    const anio = numero(valor.anio) ?? numero(valor.año) ?? 0
    const fuente = texto(valor.fuente) ?? ''
    return { valor: cantidad, anio, fuente }
  }
  const cantidad = numero(valor)
  if (cantidad === undefined) throw new Error(`La comunidad «${id}» no tiene población válida.`)
  return { valor: cantidad, anio: 0, fuente: '' }
}

function normalizarPresidente(valor: unknown): PresidenteComunidad | undefined {
  if (typeof valor === 'string') {
    const nombre = texto(valor)
    return nombre ? { nombre } : undefined
  }
  if (!esObjeto(valor)) return undefined
  const nombre = texto(valor.nombre)
  if (!nombre) return undefined
  const presidente: PresidenteComunidad = { nombre }
  const cargo = texto(valor.cargo_oficial) ?? texto(valor.cargo)
  const partido = texto(valor.partido)
  const desde = texto(valor.desde) ?? texto(valor.mandato_actual_desde)
  const revisado = texto(valor.revisado) ?? texto(valor.fecha_revision) ?? texto(valor.fecha_comprobacion)
  const nota = texto(valor.nota)
  if (cargo) presidente.cargo = cargo
  if (partido) presidente.partido = partido
  if (desde) presidente.desde = desde
  if (revisado) presidente.revisado = revisado
  if (nota) presidente.nota = nota
  return presidente
}

function normalizarSimbolo(valor: unknown, idComunidad: string): SimboloComunidad {
  if (!esObjeto(valor)) throw new Error(`La comunidad «${idComunidad}» tiene un símbolo con formato inválido.`)
  const nombre = texto(valor.nombre)
  if (!nombre) throw new Error(`La comunidad «${idComunidad}» tiene un símbolo sin nombre.`)
  const tipo = texto(valor.tipo) ?? texto(valor.categoria) ?? 'simbolo'
  const descripcion = texto(valor.descripcion) ?? ''
  const svg = texto(valor.svg) ?? texto(valor.imagen)
  const fuente = texto(valor.fuente)
  const simbolo: SimboloComunidad = { nombre, tipo, descripcion }
  if (svg) simbolo.svg = svg
  if (fuente) simbolo.fuente = fuente
  return simbolo
}

function normalizarDatoCurioso(valor: unknown): { texto?: string; fuente?: string } {
  if (typeof valor === 'string') return { texto: texto(valor) }
  if (!esObjeto(valor)) return {}
  return {
    texto: texto(valor.texto) ?? texto(valor.dato) ?? texto(valor.descripcion),
    fuente: texto(valor.fuente),
  }
}

export function normalizarComunidad(cruda: unknown, opciones?: OpcionesFuente): Comunidad {
  if (!esObjeto(cruda)) throw new Error('Cada comunidad debe ser un objeto JSON.')
  const id = texto(cruda.id)
  if (!id) throw new Error('La comunidad no tiene «id».')
  const nombre = texto(cruda.nombre) ?? texto(cruda.nombre_corto) ?? texto(cruda.nombre_oficial)
  if (!nombre) throw new Error(`La comunidad «${id}» no tiene nombre.`)
  const capital = texto(cruda.capital)
  if (!capital) throw new Error(`La comunidad «${id}» no tiene capital.`)
  const superficieKm2 = numero(cruda.superficie_km2) ?? numero(cruda.superficie) ?? numero(cruda.superficieKm2)
  if (superficieKm2 === undefined) throw new Error(`La comunidad «${id}» no tiene superficie válida.`)
  const poblacion = normalizarPoblacion(cruda.poblacion, id)

  const lenguasSimples = listaTextos(cruda.lenguas)
  const oficialesRaw = listaTextos(cruda.lenguas_oficiales ?? cruda.lenguasOficiales)
  const cooficialesRaw = listaTextos(cruda.lenguas_cooficiales ?? cruda.lenguasCooficiales)
  const lenguas: string[] = []
  for (const lengua of [...lenguasSimples, ...oficialesRaw, ...cooficialesRaw]) {
    if (!lenguas.includes(lengua)) lenguas.push(lengua)
  }

  const simbolosRaw = Array.isArray(cruda.simbolos) ? cruda.simbolos : []
  const simbolos = simbolosRaw.map((simbolo) => normalizarSimbolo(simbolo, id))
  const curiosidad = normalizarDatoCurioso(cruda.dato_curioso ?? cruda.datoCurioso)
  const curiosidadTexto = curiosidad.texto ?? texto(cruda.datoCurioso)
  const curiosidadFuente = curiosidad.fuente ?? texto(cruda.fuenteDatoCurioso)

  const comunidad: Comunidad = {
    id,
    nombre,
    capital,
    poblacion,
    superficieKm2,
    provincias: listaTextos(cruda.provincias),
    lenguas,
    simbolos,
    ejemplo: opciones?.ejemplo === true || cruda.ejemplo === true,
  }

  const nombreOficial = texto(cruda.nombre_oficial) ?? texto(cruda.nombreOficial)
  const nombreCorto = texto(cruda.nombre_corto) ?? texto(cruda.nombreCorto)
  const densidad = numero(cruda.densidad_hab_km2) ?? numero(cruda.densidad) ?? numero(cruda.densidadHabKm2)
  const gentilicio = texto(cruda.gentilicio)
  const notaLenguas = texto(cruda.nota_lenguas) ?? texto(cruda.notaLenguas)
  const color = colorHex(cruda.color)
  const colorAcento = colorHex(cruda.color_acento) ?? colorHex(cruda.acento) ?? colorHex(cruda.colorAcento)
  const banderaSvg = texto(cruda.bandera_svg) ?? texto(cruda.bandera) ?? texto(cruda.banderaSvg)
  const presidente = normalizarPresidente(cruda.presidente)
  const datoCurioso = curiosidadTexto

  if (nombreOficial) comunidad.nombreOficial = nombreOficial
  if (nombreCorto) comunidad.nombreCorto = nombreCorto
  if (densidad !== undefined) comunidad.densidadHabKm2 = densidad
  if (oficialesRaw.length > 0) comunidad.lenguasOficiales = oficialesRaw
  if (cooficialesRaw.length > 0) comunidad.lenguasCooficiales = cooficialesRaw
  if (notaLenguas) comunidad.notaLenguas = notaLenguas
  if (gentilicio) comunidad.gentilicio = gentilicio
  if (presidente) comunidad.presidente = presidente
  if (color) comunidad.color = color
  if (colorAcento) comunidad.colorAcento = colorAcento
  if (banderaSvg) comunidad.banderaSvg = banderaSvg
  if (datoCurioso) comunidad.datoCurioso = datoCurioso
  if (curiosidadFuente) comunidad.fuenteDatoCurioso = curiosidadFuente

  return comunidad
}

export function listaCrudaAComunidades(datos: unknown, opciones?: OpcionesFuente): Comunidad[] {
  const ejemploGlobal = opciones?.ejemplo === true
  if (Array.isArray(datos)) {
    return datos.map((elemento) => normalizarComunidad(elemento, { ejemplo: ejemploGlobal }))
  }
  if (esObjeto(datos)) {
    const ejemplo = ejemploGlobal || datos.ejemplo === true
    if (Array.isArray(datos.comunidades)) {
      return datos.comunidades.map((elemento) => normalizarComunidad(elemento, { ejemplo }))
    }
    if (typeof datos.id === 'string') {
      return [normalizarComunidad(datos, { ejemplo })]
    }
  }
  throw new Error('El JSON de comunidades debe ser una lista o un objeto con la propiedad «comunidades».')
}

export function fuenteDesdeLista(datos: unknown, opciones?: OpcionesFuente): FuenteComunidades {
  const comunidades = listaCrudaAComunidades(datos, opciones)
  const porId = new Map<string, Comunidad>(comunidades.map((comunidad) => [comunidad.id, comunidad]))
  return {
    async listar(): Promise<ResumenComunidad[]> {
      return comunidades.map(({ id, nombre, nombreCorto }) => ({ id, nombre: nombreCorto ?? nombre }))
    },
    async cargar(id: string): Promise<Comunidad | undefined> {
      return porId.get(id)
    },
  }
}

export function fuenteDesdeUrl(url: string, opciones?: OpcionesFuenteUrl): FuenteComunidades {
  let cache: Promise<Map<string, Comunidad>> | null = null
  const obtenerFetch = (): typeof fetch => {
    const implementacion = opciones?.fetchImpl ?? globalThis.fetch
    if (typeof implementacion !== 'function') throw new Error('No hay fetch disponible para cargar las comunidades.')
    return implementacion
  }
  const cargarTodo = (): Promise<Map<string, Comunidad>> => {
    if (!cache) {
      cache = (async () => {
        const respuesta = await obtenerFetch()(url)
        if (!respuesta.ok) throw new Error(`No se pudo cargar «${url}» (HTTP ${respuesta.status}).`)
        const datos: unknown = await respuesta.json()
        const comunidades = listaCrudaAComunidades(datos, opciones)
        return new Map(comunidades.map((comunidad) => [comunidad.id, comunidad]))
      })()
      void cache.catch(() => {
        cache = null
      })
    }
    return cache
  }
  return {
    async listar(): Promise<ResumenComunidad[]> {
      const mapa = await cargarTodo()
      return [...mapa.values()].map(({ id, nombre, nombreCorto }) => ({ id, nombre: nombreCorto ?? nombre }))
    },
    async cargar(id: string): Promise<Comunidad | undefined> {
      const mapa = await cargarTodo()
      return mapa.get(id)
    },
  }
}

const FORMATO_ENTERO = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 })

export function formatearEntero(valor: number): string {
  if (!Number.isFinite(valor)) return '—'
  return FORMATO_ENTERO.format(Math.round(valor))
}

export function formatearDecimal(valor: number, maximoDecimales = 1): string {
  if (!Number.isFinite(valor)) return '—'
  return new Intl.NumberFormat('es-ES', { maximumFractionDigits: maximoDecimales }).format(valor)
}

export function formatearFecha(iso: string | undefined): string {
  if (!iso) return ''
  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso.trim())
  if (!coincidencia) return iso
  const [, anio, mes, dia] = coincidencia
  return `${dia}/${mes}/${anio}`
}

export function calcularDensidad(comunidad: Comunidad): number | undefined {
  if (comunidad.densidadHabKm2 !== undefined) return comunidad.densidadHabKm2
  if (comunidad.superficieKm2 > 0) {
    return Math.round((comunidad.poblacion.valor / comunidad.superficieKm2) * 10) / 10
  }
  return undefined
}

const ETIQUETAS_TIPO: Record<string, string> = {
  monumento: 'Monumento',
  naturaleza: 'Naturaleza',
  gastronomia: 'Gastronomía',
  tradicion: 'Tradición',
  cultura: 'Cultura',
  fiesta: 'Fiesta',
  personaje: 'Personaje',
  lugar: 'Lugar',
  simbolo: 'Símbolo',
  otro: 'Otro',
}

export function etiquetaTipo(tipo: string): string {
  const clave = tipo
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
  const conocida = ETIQUETAS_TIPO[clave]
  if (conocida) return conocida
  const limpio = tipo.trim()
  return limpio ? `${limpio.charAt(0).toUpperCase()}${limpio.slice(1)}` : 'Símbolo'
}
