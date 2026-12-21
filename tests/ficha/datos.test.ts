import { describe, expect, it, vi } from 'vitest'
import {
  calcularDensidad,
  etiquetaTipo,
  formatearDecimal,
  formatearEntero,
  formatearFecha,
  fuenteDesdeLista,
  fuenteDesdeUrl,
  listaCrudaAComunidades,
  normalizarComunidad,
} from '../../src/ficha'

const crudoDiseno = {
  id: 'navarra',
  nombre: 'Navarra',
  nombre_oficial: 'Comunidad Foral de Navarra',
  nombre_corto: 'Navarra',
  capital: 'Pamplona',
  poblacion: { valor: 672000, anio: 2025, fuente: 'Dato de ejemplo' },
  superficie_km2: 10391,
  provincias: ['Navarra'],
  lenguas: ['Castellano', 'Euskera'],
  presidente: {
    nombre: 'María Ejemplo Ochoa',
    cargo_oficial: 'Presidenta del Gobierno de Navarra',
    partido: 'Partido de Ejemplo',
    desde: '2023-08-10',
    revisado: '2026-12-01',
  },
  simbolos: [
    {
      nombre: 'Castillo de Olite',
      tipo: 'monumento',
      descripcion: 'Castillo-palacio medieval de Olite.',
      svg: 'simbolos/ejemplo/navarra-castillo-olite.svg',
    },
  ],
  color: '#F2B134',
  color_acento: '#C07F12',
  bandera_svg: 'simbolos/ejemplo/navarra-bandera.svg',
  dato_curioso: 'Texto de ejemplo.',
  ejemplo: true,
}

const crudoEsquema = {
  id: 'andalucia',
  codigo_ine: '01',
  tipo: 'comunidad_autonoma',
  nombre: 'Andalucía',
  nombre_oficial: 'Andalucía',
  nombre_corto: 'Andalucía',
  capital: 'Sevilla',
  nota_capital: 'Capital de Andalucía.',
  poblacion: {
    valor: 8757649,
    anio: 2026,
    fecha_referencia: '2026-01-01',
    fuente: 'INE — Censo Anual de Población',
    url_fuente: 'https://www.ine.es',
    fecha_comprobacion: '2026-12-21',
  },
  superficie_km2: 87598.86,
  superficie_fuente: {
    organismo: 'IGN',
    revision: '2025-10-23',
    url_fuente: 'https://www.ign.es',
    fecha_comprobacion: '2026-12-21',
  },
  densidad_hab_km2: 99.97,
  provincias: ['Almería', 'Cádiz', 'Córdoba', 'Granada', 'Huelva', 'Jaén', 'Málaga', 'Sevilla'],
  nota_provincias: 'Ocho provincias.',
  lenguas_oficiales: ['castellano'],
  lenguas_cooficiales: [],
  nota_lenguas: 'Única lengua oficial: castellano.',
  gentilicio: 'andaluz, andaluza',
  presidente: {
    nombre: 'Juan Manuel Moreno Bonilla',
    cargo_oficial: 'Presidente de la Junta de Andalucía',
    partido: 'PP',
    desde: '2019-01-18',
    mandato_actual_desde: '2026-07-05',
    nombramiento_boe: 'Real Decreto 558/2026',
    url_fuente: 'https://www.boe.es',
    portal_oficial: 'https://www.juntadeandalucia.es',
    fecha_comprobacion: '2026-12-21',
  },
  simbolos: [
    {
      nombre: 'La Alhambra de Granada',
      categoria: 'monumento',
      descripcion: 'Ciudad palatina y fortaleza nazarí.',
      nota_visual_papel: 'Perfil escalonado de muralla y torres.',
      fuente: 'UNESCO',
      url_fuente: 'https://whc.unesco.org',
    },
  ],
  plato_tipico: { nombre: 'Gazpacho andaluz' },
  fiesta_principal: { nombre: 'Feria de Abril' },
  dato_curioso: {
    texto: 'El Mulhacén es la cumbre más alta de la península ibérica.',
    fuente: 'MITECO',
    url_fuente: 'https://www.miteco.gob.es',
  },
}

describe('normalizarComunidad', () => {
  it('normaliza la estructura de DISENO.md', () => {
    const comunidad = normalizarComunidad(crudoDiseno)
    expect(comunidad.id).toBe('navarra')
    expect(comunidad.nombre).toBe('Navarra')
    expect(comunidad.nombreOficial).toBe('Comunidad Foral de Navarra')
    expect(comunidad.nombreCorto).toBe('Navarra')
    expect(comunidad.capital).toBe('Pamplona')
    expect(comunidad.poblacion).toEqual({ valor: 672000, anio: 2025, fuente: 'Dato de ejemplo' })
    expect(comunidad.superficieKm2).toBe(10391)
    expect(comunidad.provincias).toEqual(['Navarra'])
    expect(comunidad.lenguas).toEqual(['Castellano', 'Euskera'])
    expect(comunidad.lenguasOficiales).toBeUndefined()
    expect(comunidad.presidente).toEqual({
      nombre: 'María Ejemplo Ochoa',
      cargo: 'Presidenta del Gobierno de Navarra',
      partido: 'Partido de Ejemplo',
      desde: '2023-08-10',
      revisado: '2026-12-01',
    })
    expect(comunidad.simbolos).toEqual([
      {
        nombre: 'Castillo de Olite',
        tipo: 'monumento',
        descripcion: 'Castillo-palacio medieval de Olite.',
        svg: 'simbolos/ejemplo/navarra-castillo-olite.svg',
      },
    ])
    expect(comunidad.color).toBe('#F2B134')
    expect(comunidad.colorAcento).toBe('#C07F12')
    expect(comunidad.banderaSvg).toBe('simbolos/ejemplo/navarra-bandera.svg')
    expect(comunidad.datoCurioso).toBe('Texto de ejemplo.')
    expect(comunidad.ejemplo).toBe(true)
  })

  it('normaliza la estructura del esquema de datos real (comunidades.json)', () => {
    const comunidad = normalizarComunidad(crudoEsquema)
    expect(comunidad.id).toBe('andalucia')
    expect(comunidad.nombreCorto).toBe('Andalucía')
    expect(comunidad.poblacion).toEqual({
      valor: 8757649,
      anio: 2026,
      fuente: 'INE — Censo Anual de Población',
    })
    expect(comunidad.superficieKm2).toBe(87598.86)
    expect(comunidad.densidadHabKm2).toBe(99.97)
    expect(comunidad.provincias).toHaveLength(8)
    expect(comunidad.lenguas).toEqual(['castellano'])
    expect(comunidad.lenguasOficiales).toEqual(['castellano'])
    expect(comunidad.lenguasCooficiales).toBeUndefined()
    expect(comunidad.notaLenguas).toBe('Única lengua oficial: castellano.')
    expect(comunidad.presidente).toEqual({
      nombre: 'Juan Manuel Moreno Bonilla',
      cargo: 'Presidente de la Junta de Andalucía',
      partido: 'PP',
      desde: '2019-01-18',
      revisado: '2026-12-21',
    })
    expect(comunidad.simbolos[0]).toEqual({
      nombre: 'La Alhambra de Granada',
      tipo: 'monumento',
      descripcion: 'Ciudad palatina y fortaleza nazarí.',
      fuente: 'UNESCO',
    })
    expect(comunidad.simbolos[0].svg).toBeUndefined()
    expect(comunidad.datoCurioso).toBe('El Mulhacén es la cumbre más alta de la península ibérica.')
    expect(comunidad.fuenteDatoCurioso).toBe('MITECO')
    expect(comunidad.ejemplo).toBe(false)
  })

  it('marca las comunidades como ejemplo cuando se pide o cuando el JSON lo indica', () => {
    expect(normalizarComunidad({ ...crudoDiseno, ejemplo: undefined }).ejemplo).toBe(false)
    expect(normalizarComunidad({ ...crudoDiseno, ejemplo: undefined }, { ejemplo: true }).ejemplo).toBe(true)
  })

  it('rechaza comunidades incompletas con mensajes claros', () => {
    expect(() => normalizarComunidad({ nombre: 'Sin id' })).toThrow(/id/)
    expect(() => normalizarComunidad({ id: 'x', capital: 'Y', poblacion: { valor: 1 }, superficie_km2: 1 })).toThrow(
      /nombre/,
    )
    expect(() => normalizarComunidad({ id: 'x', nombre: 'X', poblacion: { valor: 1 }, superficie_km2: 1 })).toThrow(
      /capital/,
    )
    expect(() => normalizarComunidad({ id: 'x', nombre: 'X', capital: 'Y', superficie_km2: 1 })).toThrow(
      /población/,
    )
    expect(() => normalizarComunidad({ id: 'x', nombre: 'X', capital: 'Y', poblacion: { valor: 1 } })).toThrow(
      /superficie/,
    )
    expect(() =>
      normalizarComunidad({
        id: 'x',
        nombre: 'X',
        capital: 'Y',
        poblacion: { valor: 1 },
        superficie_km2: 1,
        simbolos: [{ descripcion: 'sin nombre' }],
      }),
    ).toThrow(/símbolo sin nombre/)
  })
})

describe('listaCrudaAComunidades', () => {
  it('acepta una lista, un objeto con comunidades y una comunidad suelta', () => {
    expect(listaCrudaAComunidades([crudoDiseno])).toHaveLength(1)
    const desdeObjeto = listaCrudaAComunidades({ ejemplo: true, comunidades: [crudoDiseno, crudoEsquema] })
    expect(desdeObjeto.map((comunidad) => comunidad.id)).toEqual(['navarra', 'andalucia'])
    expect(desdeObjeto.every((comunidad) => comunidad.ejemplo)).toBe(true)
    expect(listaCrudaAComunidades(crudoDiseno).map((comunidad) => comunidad.id)).toEqual(['navarra'])
    expect(() => listaCrudaAComunidades('texto')).toThrow(/comunidades/)
    expect(() => listaCrudaAComunidades({})).toThrow(/comunidades/)
  })
})

describe('fuentes de datos', () => {
  it('fuenteDesdeLista lista y carga comunidades normalizadas', async () => {
    const fuente = fuenteDesdeLista({ ejemplo: true, comunidades: [crudoDiseno, crudoEsquema] })
    expect(await fuente.listar()).toEqual([
      { id: 'navarra', nombre: 'Navarra' },
      { id: 'andalucia', nombre: 'Andalucía' },
    ])
    const navarra = await fuente.cargar('navarra')
    expect(navarra?.nombre).toBe('Navarra')
    expect(navarra?.ejemplo).toBe(true)
    expect(await fuente.cargar('inexistente')).toBeUndefined()
  })

  it('fuenteDesdeUrl descarga una vez, cachea y permite reintentar tras un error', async () => {
    const fetchCorrecto = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ ejemplo: true, comunidades: [crudoDiseno] }),
    })
    const fuente = fuenteDesdeUrl('datos/ejemplo.json', { fetchImpl: fetchCorrecto as unknown as typeof fetch })
    expect(await fuente.listar()).toEqual([{ id: 'navarra', nombre: 'Navarra' }])
    expect((await fuente.cargar('navarra'))?.nombre).toBe('Navarra')
    expect(fetchCorrecto).toHaveBeenCalledTimes(1)
    expect(fetchCorrecto).toHaveBeenCalledWith('datos/ejemplo.json')

    const fetchFallo = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 404, json: async () => ({}) })
      .mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({ comunidades: [crudoDiseno] }) })
    const fuenteConFallo = fuenteDesdeUrl('datos/comunidades.json', { fetchImpl: fetchFallo as unknown as typeof fetch })
    await expect(fuenteConFallo.cargar('navarra')).rejects.toThrow(/HTTP 404/)
    expect((await fuenteConFallo.cargar('navarra'))?.id).toBe('navarra')
    expect(fetchFallo).toHaveBeenCalledTimes(2)
  })
})

describe('formateadores y utilidades', () => {
  it('formatea cifras con convención española', () => {
    expect(formatearEntero(672000)).toBe('672.000')
    expect(formatearEntero(8600000)).toBe('8.600.000')
    expect(formatearDecimal(87598.86, 2)).toBe('87.598,86')
    expect(formatearDecimal(64.6666, 1)).toBe('64,7')
  })

  it('formatea fechas ISO sin desfase de zona horaria', () => {
    expect(formatearFecha('2026-12-01')).toBe('01/12/2026')
    expect(formatearFecha('2023-08-10')).toBe('10/08/2023')
    expect(formatearFecha(undefined)).toBe('')
    expect(formatearFecha('sin-formato')).toBe('sin-formato')
  })

  it('calcula la densidad cuando no viene en los datos', () => {
    const comunidad = normalizarComunidad(crudoDiseno)
    expect(comunidad.densidadHabKm2).toBeUndefined()
    expect(calcularDensidad(comunidad)).toBe(64.7)
    const conDensidad = normalizarComunidad(crudoEsquema)
    expect(calcularDensidad(conDensidad)).toBe(99.97)
  })

  it('etiqueta los tipos de símbolo en castellano', () => {
    expect(etiquetaTipo('monumento')).toBe('Monumento')
    expect(etiquetaTipo('naturaleza')).toBe('Naturaleza')
    expect(etiquetaTipo('gastronomia')).toBe('Gastronomía')
    expect(etiquetaTipo('tradicion')).toBe('Tradición')
    expect(etiquetaTipo('cultura')).toBe('Cultura')
    expect(etiquetaTipo('fiesta')).toBe('Fiesta')
    expect(etiquetaTipo('raro')).toBe('Raro')
    expect(etiquetaTipo('')).toBe('Símbolo')
  })
})
