import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import ejemplo from '../../datos/ejemplo-comunidades.json'
import { formatearEntero, formatearFecha, fuenteDesdeLista } from '../../src/ficha'
import { esperarTurno, limpiarFichas, montarFicha, simularMovimientoReducido } from './ayudas'

interface SimboloEjemplo {
  nombre: string
  tipo: string
  descripcion: string
  svg: string
}

interface ComunidadEjemplo {
  id: string
  ejemplo: boolean
  nombre: string
  nombre_oficial: string
  nombre_corto: string
  capital: string
  poblacion: { valor: number; anio: number; fuente: string }
  superficie_km2: number
  provincias: string[]
  lenguas: string[]
  nota_lenguas: string
  gentilicio: string
  presidente: {
    nombre: string
    cargo_oficial: string
    partido: string
    desde: string
    revisado: string
    nota: string
  }
  simbolos: SimboloEjemplo[]
  color: string
  color_acento: string
  bandera_svg: string
  dato_curioso: string
  fuentes: string[]
}

interface ArchivoEjemplo {
  ejemplo: boolean
  aviso: string
  comunidades: ComunidadEjemplo[]
}

const raizProyecto = process.cwd()
const rutaJson = resolve(raizProyecto, 'datos/ejemplo-comunidades.json')
const directorioPublic = resolve(raizProyecto, 'public')
const rutaHtmlEjemplo = resolve(raizProyecto, 'ejemplo.html')
const rutaScriptEjemplo = resolve(raizProyecto, 'src/ficha/ejemplo/ejemplo.ts')
const datos = ejemplo as unknown as ArchivoEjemplo

function comunidadEjemplo(id: string): ComunidadEjemplo {
  const comunidad = datos.comunidades.find((elemento) => elemento.id === id)
  if (!comunidad) throw new Error(`Falta la comunidad de ejemplo ${id}`)
  return comunidad
}

beforeEach(() => {
  simularMovimientoReducido(false)
})

afterEach(() => {
  limpiarFichas()
})

describe('JSON de ejemplo', () => {
  it('está marcado como ejemplo y coincide con el archivo en disco', () => {
    expect(JSON.parse(readFileSync(rutaJson, 'utf8'))).toEqual(ejemplo)
    expect(datos.ejemplo).toBe(true)
    expect(datos.aviso.toUpperCase()).toContain('DATOS DE EJEMPLO')
    expect(datos.comunidades.map((comunidad) => comunidad.id)).toEqual(['navarra', 'andalucia'])
    expect(datos.comunidades.every((comunidad) => comunidad.ejemplo === true)).toBe(true)
  })

  it('incluye los datos pedidos en DISENO.md para Navarra y Andalucía', () => {
    for (const comunidad of datos.comunidades) {
      expect(comunidad.nombre).toBeTruthy()
      expect(comunidad.capital).toBeTruthy()
      expect(comunidad.poblacion.valor).toBeGreaterThan(0)
      expect(comunidad.poblacion.anio).toBeGreaterThanOrEqual(2020)
      expect(comunidad.poblacion.fuente).toContain('ejemplo')
      expect(comunidad.superficie_km2).toBeGreaterThan(0)
      expect(comunidad.lenguas.length).toBeGreaterThan(0)
      expect(comunidad.provincias.length).toBeGreaterThan(0)
      expect(comunidad.presidente.nombre).toContain('Ejemplo')
      expect(comunidad.presidente.partido).toContain('Ejemplo')
      expect(comunidad.presidente.revisado).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(comunidad.simbolos.length).toBeGreaterThanOrEqual(3)
      expect(comunidad.simbolos.length).toBeLessThanOrEqual(5)
      expect(comunidad.fuentes.join(' ').toLowerCase()).toContain('ejemplo')
    }
  })

  it('todos los SVG referenciados existen y son SVG propios válidos', () => {
    for (const comunidad of datos.comunidades) {
      const recursos = [comunidad.bandera_svg, ...comunidad.simbolos.map((simbolo) => simbolo.svg)]
      for (const recurso of recursos) {
        expect(recurso.startsWith('simbolos/ejemplo/')).toBe(true)
        const ruta = join(directorioPublic, recurso)
        expect(existsSync(ruta), `No existe public/${recurso}`).toBe(true)
        const contenido = readFileSync(ruta, 'utf8')
        expect(contenido.trimStart().startsWith('<svg')).toBe(true)
        expect(contenido).not.toContain('<script')
      }
    }
  })

  it('la página de ejemplo visual y su script existen', () => {
    const html = readFileSync(rutaHtmlEjemplo, 'utf8')
    expect(html).toContain('/src/ficha/ejemplo/ejemplo.ts')
    expect(html).toContain('id="ficha"')
    expect(existsSync(rutaScriptEjemplo)).toBe(true)
  })
})

describe('Ficha con el JSON de ejemplo', () => {
  it('muestra Navarra con los mismos datos del JSON', async () => {
    const navarra = comunidadEjemplo('navarra')
    const fuente = fuenteDesdeLista(ejemplo)
    const { ficha, raiz } = montarFicha({ fuente })
    await ficha.seleccionar('navarra')

    const contenido = (raiz.textContent ?? '').replace(/\s+/g, ' ')
    expect(raiz.querySelector('.ficha__titulo')?.textContent).toBe(navarra.nombre_corto)
    expect(contenido).toContain(navarra.nombre_oficial)
    expect(contenido).toContain(`Capital: ${navarra.capital}`)
    expect(contenido).toContain(`${formatearEntero(navarra.poblacion.valor)} hab.`)
    expect(contenido).toContain(`Año ${navarra.poblacion.anio}`)
    expect(contenido).toContain('10.391 km²')
    expect(contenido).toContain('1 provincia')
    for (const lengua of navarra.lenguas) expect(contenido).toContain(lengua)
    expect(contenido).toContain(navarra.presidente.nombre)
    expect(contenido).toContain(navarra.presidente.cargo_oficial)
    expect(contenido).toContain(`Partido: ${navarra.presidente.partido}`)
    expect(contenido).toContain(`Desde el ${formatearFecha(navarra.presidente.desde)}`)
    expect(contenido).toContain(`Revisado el ${formatearFecha(navarra.presidente.revisado)}`)
    expect(contenido).toContain(navarra.gentilicio)
    expect(contenido).toContain(navarra.dato_curioso)
    expect(contenido).toContain('Datos de ejemplo · sin verificar')

    const figuras = raiz.querySelectorAll<HTMLElement>('.ficha__figura')
    expect(figuras).toHaveLength(navarra.simbolos.length)
    navarra.simbolos.forEach((simbolo, indice) => {
      expect(contenido).toContain(simbolo.nombre)
      expect(contenido).toContain(simbolo.descripcion)
      expect(figuras[indice].querySelector('img')?.getAttribute('src')).toBe(`/${simbolo.svg}`)
    })
    expect(raiz.querySelector('.ficha__bandera-recorte img')?.getAttribute('src')).toBe(`/${navarra.bandera_svg}`)
  })

  it('navega de Navarra a Andalucía y muestra los datos del JSON', async () => {
    const andalucia = comunidadEjemplo('andalucia')
    const fuente = fuenteDesdeLista(ejemplo)
    const { ficha, raiz } = montarFicha({ fuente })
    await ficha.seleccionar('navarra')

    raiz.querySelector<HTMLButtonElement>('.ficha__nav--siguiente')?.click()
    await esperarTurno()

    expect(ficha.estado).toBe('seleccionada')
    expect(ficha.comunidad?.id).toBe('andalucia')
    const contenido = (raiz.textContent ?? '').replace(/\s+/g, ' ')
    expect(raiz.querySelector('.ficha__titulo')?.textContent).toBe(andalucia.nombre_corto)
    expect(contenido).toContain(andalucia.nombre_oficial)
    expect(contenido).toContain(`${formatearEntero(andalucia.poblacion.valor)} hab.`)
    expect(contenido).toContain('87.599 km²')
    expect(contenido).toContain('8 provincias')
    for (const provincia of andalucia.provincias) expect(contenido).toContain(provincia)
    expect(contenido).toContain(andalucia.presidente.nombre)
    expect(contenido).toContain(`Revisado el ${formatearFecha(andalucia.presidente.revisado)}`)
    for (const simbolo of andalucia.simbolos) {
      expect(contenido).toContain(simbolo.nombre)
      expect(contenido).toContain(simbolo.descripcion)
    }
    expect(raiz.querySelectorAll('.ficha__figura')).toHaveLength(andalucia.simbolos.length)
    expect(raiz.querySelector('.ficha__pagina')?.textContent).toBe('2 / 2')
  })
})
