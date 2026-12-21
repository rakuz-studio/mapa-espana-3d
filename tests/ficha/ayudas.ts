import { vi } from 'vitest'
import { crearFichaComunidad, fuenteDesdeLista } from '../../src/ficha'
import type { Comunidad, FichaComunidad, FuenteComunidades, OpcionesFicha } from '../../src/ficha'

export function crearNavarra(extra: Partial<Comunidad> = {}): Comunidad {
  return {
    id: 'navarra',
    nombre: 'Navarra',
    nombreOficial: 'Comunidad Foral de Navarra',
    nombreCorto: 'Navarra',
    capital: 'Pamplona',
    poblacion: { valor: 672000, anio: 2025, fuente: 'Dato de ejemplo (no verificado)' },
    superficieKm2: 10391,
    provincias: ['Navarra'],
    lenguas: ['Castellano', 'Euskera'],
    notaLenguas: 'Ejemplo: el euskera es cooficial en la zona vascófona de Navarra.',
    gentilicio: 'navarro, navarra',
    presidente: {
      nombre: 'María Ejemplo Ochoa',
      cargo: 'Presidenta del Gobierno de Navarra',
      partido: 'Partido de Ejemplo',
      desde: '2023-08-10',
      revisado: '2026-12-01',
    },
    simbolos: [
      {
        nombre: 'Castillo de Olite',
        tipo: 'monumento',
        descripcion: 'Castillo-palacio medieval de Olite, uno de los conjuntos fortificados más singulares de Navarra.',
        svg: 'simbolos/ejemplo/navarra-castillo-olite.svg',
      },
      {
        nombre: 'Selva de Irati',
        tipo: 'naturaleza',
        descripcion: 'Uno de los hayedos y abetales más extensos del Pirineo navarro.',
        svg: 'simbolos/ejemplo/navarra-selva-irati.svg',
      },
      {
        nombre: 'Pimiento del piquillo',
        tipo: 'gastronomia',
        descripcion: 'Pimiento rojo asado típico de la Ribera navarra.',
        svg: 'simbolos/ejemplo/navarra-piquillo.svg',
      },
      {
        nombre: 'Pañuelo de San Fermín',
        tipo: 'tradicion',
        descripcion: 'Pañuelo rojo que se anuda al cuello en las fiestas de Pamplona.',
        svg: 'simbolos/ejemplo/navarra-panuelo.svg',
      },
    ],
    color: '#F2B134',
    colorAcento: '#C07F12',
    banderaSvg: 'simbolos/ejemplo/navarra-bandera.svg',
    datoCurioso: 'Dato de ejemplo: las fiestas de San Fermín se celebran del 6 al 14 de julio.',
    fuenteDatoCurioso: 'Fuente de ejemplo',
    ejemplo: true,
    ...extra,
  }
}

export function crearAndalucia(extra: Partial<Comunidad> = {}): Comunidad {
  return {
    id: 'andalucia',
    nombre: 'Andalucía',
    nombreOficial: 'Comunidad Autónoma de Andalucía',
    nombreCorto: 'Andalucía',
    capital: 'Sevilla',
    poblacion: { valor: 8600000, anio: 2025, fuente: 'Dato de ejemplo (no verificado)' },
    superficieKm2: 87599,
    provincias: ['Almería', 'Cádiz', 'Córdoba', 'Granada', 'Huelva', 'Jaén', 'Málaga', 'Sevilla'],
    lenguas: ['Castellano'],
    notaLenguas: 'Ejemplo: el castellano es la única lengua oficial.',
    gentilicio: 'andaluz, andaluza',
    presidente: {
      nombre: 'Juan Ejemplo Moreno',
      cargo: 'Presidente de la Junta de Andalucía',
      partido: 'Partido de Ejemplo',
      desde: '2019-01-18',
      revisado: '2026-12-01',
    },
    simbolos: [
      {
        nombre: 'Alhambra',
        tipo: 'monumento',
        descripcion: 'Conjunto palatino nazarí de Granada, cumbre del arte andalusí.',
        svg: 'simbolos/ejemplo/andalucia-alhambra.svg',
      },
      {
        nombre: 'Olivo',
        tipo: 'naturaleza',
        descripcion: 'El olivar define el paisaje y la economía de amplias zonas andaluzas.',
        svg: 'simbolos/ejemplo/andalucia-olivo.svg',
      },
      {
        nombre: 'Flamenco',
        tipo: 'cultura',
        descripcion: 'Arte nacido en Andalucía que une cante, toque y baile.',
        svg: 'simbolos/ejemplo/andalucia-flamenco.svg',
      },
      {
        nombre: 'Gazpacho',
        tipo: 'gastronomia',
        descripcion: 'Sopa fría de tomate, pan, aceite, vinagre y hortalizas.',
        svg: 'simbolos/ejemplo/andalucia-gazpacho.svg',
      },
    ],
    color: '#2A9D8F',
    colorAcento: '#17695F',
    banderaSvg: 'simbolos/ejemplo/andalucia-bandera.svg',
    datoCurioso: 'Dato de ejemplo: Andalucía es la comunidad autónoma más poblada de España.',
    fuenteDatoCurioso: 'Fuente de ejemplo',
    ejemplo: true,
    ...extra,
  }
}

export interface ControlDiferido<T> {
  promesa: Promise<T>
  resolver: (valor: T) => void
  rechazar: (error: unknown) => void
}

export function diferido<T>(): ControlDiferido<T> {
  let resolver!: (valor: T) => void
  let rechazar!: (error: unknown) => void
  const promesa = new Promise<T>((res, rej) => {
    resolver = res
    rechazar = rej
  })
  return { promesa, resolver, rechazar }
}

export type FuenteControlada = FuenteComunidades & {
  pendientes: Map<string, ControlDiferido<Comunidad | undefined>>
}

export function fuenteDiferida(comunidades: Comunidad[]): FuenteControlada {
  const pendientes = new Map<string, ControlDiferido<Comunidad | undefined>>()
  return {
    pendientes,
    async listar() {
      return comunidades.map((comunidad) => ({ id: comunidad.id, nombre: comunidad.nombreCorto ?? comunidad.nombre }))
    },
    cargar(id: string) {
      const control = diferido<Comunidad | undefined>()
      pendientes.set(id, control)
      return control.promesa
    },
  }
}

const fichasMontadas: FichaComunidad[] = []

export function limpiarFichas(): void {
  for (const ficha of fichasMontadas.splice(0)) ficha.destruir()
  document.body.replaceChildren()
}

export function montarFicha(opciones: Partial<OpcionesFicha> = {}) {
  const contenedor = document.createElement('div')
  document.body.append(contenedor)
  const { fuente: fuenteOpcional, ...resto } = opciones
  const fuente = fuenteOpcional ?? fuenteDesdeLista([crearNavarra(), crearAndalucia()])
  const ficha = crearFichaComunidad({ contenedor, fuente, ...resto })
  fichasMontadas.push(ficha)
  const raiz = contenedor.querySelector<HTMLElement>('.ficha')
  if (!raiz) throw new Error('No se creó la raíz de la ficha')
  return { contenedor, ficha, raiz }
}

export function esperarTurno(ms = 0): Promise<void> {
  return new Promise((resolver) => setTimeout(resolver, ms))
}

export function simularMovimientoReducido(activo: boolean): void {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((consulta: string) => ({
      matches: activo && consulta.includes('prefers-reduced-motion'),
      media: consulta,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
}
