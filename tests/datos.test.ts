// @vitest-environment node
// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { validarComunidades, fetchComunidades, PALETA, ErrorValidacion } from '../src/datos/cargar'

const ruta = new URL('../datos/comunidades.json', import.meta.url)
const json: unknown = JSON.parse(readFileSync(ruta, 'utf8'))

describe('datos/comunidades.json', () => {
  const comunidades = validarComunidades(json)

  it('valida y devuelve las 19 entidades', () => {
    expect(comunidades).toHaveLength(19)
  })

  it('tiene ids únicos', () => {
    const ids = comunidades.map((c) => c.id)
    expect(new Set(ids).size).toBe(19)
  })

  it('cada comunidad tiene color y acento de la paleta (§2)', () => {
    for (const c of comunidades) {
      expect(PALETA[c.id]).toBeDefined()
      expect(c.color).toMatch(/^#[0-9A-F]{6}$/i)
      expect(c.acento).toMatch(/^#[0-9A-F]{6}$/i)
    }
  })

  it('datos básicos presentes: capital, población, superficie, presidente', () => {
    for (const c of comunidades) {
      expect(c.capital.length).toBeGreaterThan(0)
      expect(c.poblacion.valor).toBeGreaterThan(0)
      expect(c.poblacion.anio).toBeGreaterThanOrEqual(2024)
      expect(c.superficie_km2).toBeGreaterThan(0)
      expect(c.presidente.nombre.length).toBeGreaterThan(0)
      expect(c.provincias.length).toBeGreaterThanOrEqual(['ceuta', 'melilla'].includes(c.id) ? 0 : 1)
    }
  })
})

describe('validarComunidades (errores)', () => {
  it('rechaza estructura que no es objeto', () => {
    expect(() => validarComunidades(null)).toThrow(ErrorValidacion)
    expect(() => validarComunidades([])).toThrow(ErrorValidacion)
  })

  it('rechaza menos de 19 comunidades', () => {
    expect(() => validarComunidades({ comunidades: [] })).toThrow(/19/)
  })

  it('rechaza id duplicado e id sin color en paleta', () => {
    const base = structuredClone(json) as { comunidades: Array<Record<string, unknown>> }
    base.comunidades[1].id = base.comunidades[0].id
    expect(() => validarComunidades(base)).toThrow(/duplicado/)

    const sinColor = structuredClone(json) as { comunidades: Array<Record<string, unknown>> }
    sinColor.comunidades[0].id = 'atlantida'
    expect(() => validarComunidades(sinColor)).toThrow(/paleta/)
  })

  it('rechaza población incompleta', () => {
    const roto = structuredClone(json) as { comunidades: Array<Record<string, unknown>> }
    roto.comunidades[0].poblacion = { valor: null }
    expect(() => validarComunidades(roto)).toThrow(/poblacion/)
  })
})

describe('fetchComunidades', () => {
  it('carga desde una URL con fetch mockeado', async () => {
    const original = globalThis.fetch
    globalThis.fetch = (async () =>
      new Response(JSON.stringify(json), { status: 200 })) as typeof fetch
    try {
      const cs = await fetchComunidades('datos/comunidades.json')
      expect(cs).toHaveLength(19)
    } finally {
      globalThis.fetch = original
    }
  })

  it('propaga error si la respuesta no es OK', async () => {
    const original = globalThis.fetch
    globalThis.fetch = (async () => new Response('nope', { status: 404 })) as typeof fetch
    try {
      await expect(fetchComunidades('x.json')).rejects.toThrow(/404/)
    } finally {
      globalThis.fetch = original
    }
  })
})
