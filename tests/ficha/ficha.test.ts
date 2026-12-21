import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fuenteDesdeLista, normalizarComunidad } from '../../src/ficha'
import type { Comunidad, DetalleEstadoFicha, FuenteComunidades } from '../../src/ficha'
import {
  crearAndalucia,
  crearNavarra,
  diferido,
  esperarTurno,
  fuenteDiferida,
  limpiarFichas,
  montarFicha,
  simularMovimientoReducido,
} from './ayudas'

beforeEach(() => {
  simularMovimientoReducido(false)
})

afterEach(() => {
  limpiarFichas()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function texto(raiz: HTMLElement): string {
  return (raiz.textContent ?? '').replace(/\s+/g, ' ')
}

describe('FichaComunidad: estados', () => {
  it('arranca en estado sin selección con un mensaje de ayuda', () => {
    const { ficha, raiz } = montarFicha()

    expect(ficha.estado).toBe('sin-seleccion')
    expect(ficha.comunidad).toBeNull()
    expect(raiz.getAttribute('data-estado')).toBe('sin-seleccion')
    expect(raiz.classList.contains('ficha--sin-seleccion')).toBe(true)
    expect(raiz.querySelector('article')).toBeNull()
    expect(raiz.getAttribute('aria-busy')).toBeNull()
    expect(texto(raiz)).toContain('Abre una página del libro')
    expect(texto(raiz)).toContain('Elige una comunidad en el mapa o en la lista')
  })

  it('pasa por cargando mientras se resuelven los datos y después muestra la comunidad', async () => {
    const fuente = fuenteDiferida([crearNavarra(), crearAndalucia()])
    const { ficha, raiz } = montarFicha({ fuente })

    const carga = ficha.seleccionar('navarra')
    expect(ficha.estado).toBe('cargando')
    expect(raiz.getAttribute('data-estado')).toBe('cargando')
    expect(raiz.getAttribute('aria-busy')).toBe('true')
    expect(raiz.classList.contains('ficha--cargando')).toBe(true)
    expect(raiz.querySelector('.ficha__esqueleto')).not.toBeNull()
    expect(raiz.querySelector('article')).toBeNull()
    expect(texto(raiz)).toContain('Cargando ficha…')
    expect(raiz.querySelector('.ficha__anuncio')?.textContent).toBe('Cargando ficha…')

    fuente.pendientes.get('navarra')?.resolver(crearNavarra())
    await carga

    expect(ficha.estado).toBe('seleccionada')
    expect(ficha.comunidad?.id).toBe('navarra')
    expect(raiz.getAttribute('data-estado')).toBe('seleccionada')
    expect(raiz.getAttribute('aria-busy')).toBeNull()
    expect(raiz.querySelector('article.ficha__tarjeta')).not.toBeNull()
    expect(raiz.querySelector('.ficha__esqueleto')).toBeNull()
    expect(raiz.querySelector('.ficha__anuncio')?.textContent).toBe('Ficha de Navarra abierta.')
  })

  it('muestra el nombre en el texto de carga si ya conoce la lista de comunidades', async () => {
    const fuente = fuenteDiferida([crearNavarra(), crearAndalucia()])
    const { ficha, raiz } = montarFicha({ fuente })

    const cargaAndalucia = ficha.seleccionar('andalucia')
    fuente.pendientes.get('andalucia')?.resolver(crearAndalucia())
    await cargaAndalucia
    expect(ficha.estado).toBe('seleccionada')

    const recarga = ficha.seleccionar('navarra')
    expect(texto(raiz)).toContain('Abriendo la página de Navarra…')
    expect(raiz.querySelector('.ficha__anuncio')?.textContent).toBe('Cargando ficha de Navarra…')
    fuente.pendientes.get('navarra')?.resolver(crearNavarra())
    await recarga
    expect(ficha.estado).toBe('seleccionada')
  })
})

describe('FichaComunidad: contenido de la tarjeta', () => {
  it('muestra todos los datos de la comunidad seleccionada', async () => {
    const { ficha, raiz } = montarFicha()
    await ficha.seleccionar('navarra')

    const contenido = texto(raiz)
    expect(raiz.querySelector('article')?.getAttribute('aria-labelledby')).toBe(raiz.querySelector('h2')?.id)
    expect(raiz.querySelector('h2')?.textContent).toBe('Navarra')
    expect(contenido).toContain('Comunidad Foral de Navarra')
    expect(contenido).toContain('Capital: Pamplona')
    expect(contenido).toContain('672.000 hab.')
    expect(contenido).toContain('Año 2025')
    expect(contenido).toContain('Fuente: Dato de ejemplo (no verificado)')
    expect(contenido).toContain('10.391 km²')
    expect(contenido).toContain('64,7 hab./km²')
    expect(contenido).toContain('1 provincia')
    expect(contenido).toContain('Lenguas')
    expect(raiz.querySelectorAll('.ficha__chip').length).toBe(2)
    expect(contenido).toContain('Castellano')
    expect(contenido).toContain('Euskera')
    expect(contenido).toContain('Ejemplo: el euskera es cooficial en la zona vascófona de Navarra.')
    expect(contenido).toContain('María Ejemplo Ochoa')
    expect(contenido).toContain('Presidenta del Gobierno de Navarra')
    expect(contenido).toContain('Partido: Partido de Ejemplo')
    expect(contenido).toContain('Desde el 10/08/2023')
    expect(contenido).toContain('Revisado el 01/12/2026')
    expect(raiz.querySelector('time[datetime="2026-12-01"]')?.textContent).toBe('01/12/2026')
    expect(contenido).toContain('navarro, navarra')
    expect(contenido).toContain('Dato curioso')
    expect(contenido).toContain('Dato de ejemplo: las fiestas de San Fermín')
    expect(contenido).toContain('Fuente: Fuente de ejemplo')
  })

  it('marca claramente los datos de ejemplo y no lo hace con datos reales', async () => {
    const { ficha, raiz } = montarFicha()
    await ficha.seleccionar('navarra')
    expect(texto(raiz)).toContain('Datos de ejemplo · sin verificar')
    expect(texto(raiz)).toContain('Datos de ejemplo para probar el componente: no son cifras ni cargos oficiales.')
    expect(raiz.querySelector('.ficha__nota-ejemplo')?.getAttribute('role')).toBe('note')

    const fuenteReal = fuenteDesdeLista([crearNavarra({ ejemplo: false })])
    const { ficha: fichaReal, raiz: raizReal } = montarFicha({ fuente: fuenteReal })
    await fichaReal.seleccionar('navarra')
    expect(texto(raizReal)).not.toContain('Datos de ejemplo')
    expect(raizReal.querySelector('.ficha__sello-ejemplo')).toBeNull()
    expect(raizReal.querySelector('.ficha__nota-ejemplo')).toBeNull()
  })

  it('agrupa lenguas oficiales y cooficiales, pluraliza provincias y avisa si no hay símbolos', async () => {
    const fuente = fuenteDesdeLista([
      {
        id: 'prueba',
        nombre: 'Prueba',
        capital: 'Villa Prueba',
        poblacion: { valor: 1000, anio: 2024, fuente: 'Fuente de prueba' },
        superficie_km2: 100,
        provincias: ['Alfa', 'Beta'],
        lenguas_oficiales: ['Castellano'],
        lenguas_cooficiales: ['Euskera'],
        nota_lenguas: 'Nota de lenguas.',
        simbolos: [],
      },
    ])
    const { ficha, raiz } = montarFicha({ fuente })
    await ficha.seleccionar('prueba')

    const contenido = texto(raiz)
    expect(contenido).toContain('2 provincias')
    expect(contenido).toContain('Alfa, Beta')
    expect(contenido).toContain('Oficial')
    expect(contenido).toContain('Cooficial')
    expect(contenido).toContain('10 hab./km²')
    expect(contenido).toContain('Nota de lenguas.')
    expect(raiz.querySelector('.ficha__sin-simbolos')?.textContent).toContain('aún no tiene símbolos declarados')
    expect(raiz.querySelector('.ficha__figuras')).toBeNull()
  })

  it('aplica los colores de la comunidad y muestra la bandera como pegatina', async () => {
    const { ficha, raiz } = montarFicha()
    await ficha.seleccionar('navarra')

    const tarjeta = raiz.querySelector<HTMLElement>('.ficha__tarjeta')
    expect(tarjeta?.style.getPropertyValue('--color-comunidad')).toBe('#F2B134')
    expect(tarjeta?.style.getPropertyValue('--color-acento')).toBe('#C07F12')

    const bandera = raiz.querySelector<HTMLElement>('.ficha__bandera-recorte')
    expect(bandera?.getAttribute('role')).toBe('img')
    expect(bandera?.getAttribute('aria-label')).toBe('Bandera de Navarra (simplificada, ejemplo)')
    expect(bandera?.querySelector('img')?.getAttribute('src')).toBe('/simbolos/ejemplo/navarra-bandera.svg')
    expect(bandera?.querySelector('img')?.getAttribute('alt')).toBe('')
  })
})

describe('FichaComunidad: símbolos emergentes', () => {
  it('renderiza las figuras en orden con retardo escalonado de 90 ms', async () => {
    const { ficha, raiz } = montarFicha()
    await ficha.seleccionar('navarra')

    const figuras = [...raiz.querySelectorAll<HTMLElement>('.ficha__figura')]
    expect(figuras).toHaveLength(4)
    expect(figuras.map((figura) => figura.dataset.orden)).toEqual(['0', '1', '2', '3'])
    const retardos = figuras.map((figura) => Number.parseInt(figura.style.getPropertyValue('--retardo'), 10))
    expect(retardos).toEqual([260, 350, 440, 530])
    expect(retardos.slice(1).map((retardo, indice) => retardo - retardos[indice])).toEqual([90, 90, 90])
    expect(figuras.map((figura) => figura.style.getPropertyValue('--inclinacion'))).toEqual([
      '-1.5deg',
      '1.2deg',
      '-1.5deg',
      '1.2deg',
    ])

    const textos = [...raiz.querySelectorAll<HTMLElement>('.ficha__simbolo-texto')]
    expect(textos).toHaveLength(4)
    const retardosTexto = textos.map((item) => Number.parseInt(item.style.getPropertyValue('--retardo'), 10))
    expect(retardosTexto).toEqual([440, 530, 620, 710])
    expect(textos[0].textContent).toContain('Castillo de Olite')
    expect(textos[0].textContent).toContain('Monumento')
    expect(textos[0].textContent).toContain('Castillo-palacio medieval de Olite')
    expect(textos[2].textContent).toContain('Gastronomía')
  })

  it('muestra las figuras con imagen, SVG inline seguro o recorte de reserva', async () => {
    const comunidad = crearNavarra({
      simbolos: [
        {
          nombre: 'Con archivo',
          tipo: 'monumento',
          descripcion: 'Figura en archivo SVG.',
          svg: 'simbolos/ejemplo/navarra-castillo-olite.svg',
        },
        {
          nombre: 'Inline seguro',
          tipo: 'cultura',
          descripcion: 'Figura SVG incrustada.',
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>',
        },
        {
          nombre: 'Inline peligroso',
          tipo: 'tradicion',
          descripcion: 'Figura con SVG no permitido.',
          svg: '<svg onload="alert(1)"><script>alert(1)</script></svg>',
        },
        { nombre: 'Sin svg', tipo: 'naturaleza', descripcion: 'Figura sin SVG declarado.' },
      ],
    })
    const fuente = fuenteDesdeLista([comunidad])
    const { ficha, raiz } = montarFicha({ fuente })
    await ficha.seleccionar('navarra')

    const recortes = [...raiz.querySelectorAll<HTMLElement>('.ficha__figura-recorte')]
    expect(recortes).toHaveLength(4)
    expect(recortes[0].getAttribute('role')).toBe('img')
    expect(recortes[0].getAttribute('aria-label')).toBe('Figura de cartulina de Con archivo')
    expect(recortes[0].querySelector('img')?.getAttribute('src')).toBe('/simbolos/ejemplo/navarra-castillo-olite.svg')

    const svgInline = recortes[1].querySelector('svg')
    expect(svgInline).not.toBeNull()
    expect(svgInline?.getAttribute('aria-hidden')).toBe('true')
    expect(recortes[1].getAttribute('aria-label')).toBe('Figura de cartulina de Inline seguro')

    expect(recortes[2].classList.contains('ficha__figura-recorte--vacio')).toBe(true)
    expect(recortes[2].querySelector('svg')).toBeNull()
    expect(recortes[2].querySelector('script')).toBeNull()
    expect(raiz.querySelector('script')).toBeNull()

    expect(recortes[3].classList.contains('ficha__figura-recorte--vacio')).toBe(true)
    expect(recortes[3].querySelector('.ficha__figura-letra')?.textContent).toBe('S')
  })

  it('inserta nombres y descripciones como texto y no como HTML', async () => {
    const nombreMalicioso = '<img src=x onerror=alert(1)>'
    const comunidad = crearNavarra({
      simbolos: [{ nombre: nombreMalicioso, tipo: 'cultura', descripcion: '<script>alert(2)</script>' }],
    })
    const fuente = fuenteDesdeLista([comunidad])
    const { ficha, raiz } = montarFicha({ fuente })
    await ficha.seleccionar('navarra')

    expect(raiz.querySelector('.ficha__simbolo-nombre')?.textContent).toBe(nombreMalicioso)
    expect(raiz.querySelector('.ficha__simbolo-nombre img')).toBeNull()
    expect(raiz.querySelector('.ficha__simbolo-descripcion')?.textContent).toBe('<script>alert(2)</script>')
    expect(raiz.querySelector('script')).toBeNull()
  })
})

describe('FichaComunidad: cierre', () => {
  it('cierra con el botón, pasa por cerrando y vuelve a sin selección tras 600 ms', async () => {
    vi.useFakeTimers()
    const onEstado = vi.fn()
    const onCerrar = vi.fn()
    const { ficha, raiz } = montarFicha({ onEstado, onCerrar })
    await ficha.seleccionar('navarra')

    const boton = raiz.querySelector<HTMLButtonElement>('.ficha__cerrar')
    expect(boton?.getAttribute('aria-label')).toBe('Cerrar ficha')
    boton?.click()

    expect(ficha.estado).toBe('cerrando')
    expect(raiz.dataset.estado).toBe('cerrando')
    expect(raiz.classList.contains('ficha--cerrando')).toBe(true)
    expect(raiz.querySelector('article')).not.toBeNull()
    expect(onCerrar).toHaveBeenCalledTimes(1)
    expect(onCerrar.mock.calls[0][0]).toMatchObject({ id: 'navarra' })

    vi.advanceTimersByTime(599)
    expect(ficha.estado).toBe('cerrando')
    expect(raiz.querySelector('article')).not.toBeNull()

    vi.advanceTimersByTime(1)
    expect(ficha.estado).toBe('sin-seleccion')
    expect(ficha.comunidad).toBeNull()
    expect(raiz.classList.contains('ficha--cerrando')).toBe(false)
    expect(raiz.dataset.estado).toBe('sin-seleccion')
    expect(raiz.querySelector('article')).toBeNull()
    expect(texto(raiz)).toContain('Abre una página del libro')
    expect(raiz.querySelector('.ficha__anuncio')?.textContent).toBe('Ficha cerrada.')
    expect(onEstado).toHaveBeenLastCalledWith('sin-seleccion', null)
  })

  it('cierra con Escape y devuelve el foco al elemento que abrió la ficha', async () => {
    vi.useFakeTimers()
    const disparador = document.createElement('button')
    disparador.textContent = 'Navarra en el mapa'
    document.body.append(disparador)
    const { ficha, raiz } = montarFicha()
    disparador.focus()
    expect(document.activeElement).toBe(disparador)

    await ficha.seleccionar('navarra')
    const titulo = raiz.querySelector<HTMLElement>('.ficha__titulo')
    expect(titulo?.getAttribute('tabindex')).toBe('-1')
    expect(document.activeElement).toBe(titulo)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    expect(ficha.estado).toBe('cerrando')
    vi.advanceTimersByTime(600)
    expect(ficha.estado).toBe('sin-seleccion')
    expect(document.activeElement).toBe(disparador)
  })

  it('con movimiento reducido el cierre dura 150 ms', async () => {
    vi.useFakeTimers()
    simularMovimientoReducido(true)
    const { ficha, raiz } = montarFicha()
    await ficha.seleccionar('navarra')

    raiz.querySelector<HTMLButtonElement>('.ficha__cerrar')?.click()
    expect(ficha.estado).toBe('cerrando')
    vi.advanceTimersByTime(149)
    expect(ficha.estado).toBe('cerrando')
    vi.advanceTimersByTime(1)
    expect(ficha.estado).toBe('sin-seleccion')
  })

  it('cerrar durante la carga cancela la carga y no abre la ficha después', async () => {
    const fuente = fuenteDiferida([crearNavarra()])
    const onCerrar = vi.fn()
    const { ficha, raiz } = montarFicha({ fuente, onCerrar })

    const carga = ficha.seleccionar('navarra')
    expect(ficha.estado).toBe('cargando')
    ficha.cerrar()
    expect(ficha.estado).toBe('sin-seleccion')
    expect(raiz.querySelector('article')).toBeNull()

    fuente.pendientes.get('navarra')?.resolver(crearNavarra())
    await carga
    expect(ficha.estado).toBe('sin-seleccion')
    expect(ficha.comunidad).toBeNull()
    expect(raiz.querySelector('article')).toBeNull()
    expect(onCerrar).toHaveBeenCalledWith(null)
  })

  it('cerrar dos veces seguidas no duplica el cierre', async () => {
    vi.useFakeTimers()
    const onCerrar = vi.fn()
    const { ficha, raiz } = montarFicha({ onCerrar })
    await ficha.seleccionar('navarra')

    raiz.querySelector<HTMLButtonElement>('.ficha__cerrar')?.click()
    ficha.cerrar()
    expect(onCerrar).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(600)
    expect(ficha.estado).toBe('sin-seleccion')
  })
})

describe('FichaComunidad: navegación entre comunidades', () => {
  it('muestra botones anterior y siguiente con la comunidad de destino y pagina', async () => {
    const { ficha, raiz } = montarFicha()
    await ficha.seleccionar('navarra')

    const anterior = raiz.querySelector<HTMLButtonElement>('.ficha__nav--anterior')
    const siguiente = raiz.querySelector<HTMLButtonElement>('.ficha__nav--siguiente')
    expect(anterior?.getAttribute('aria-label')).toBe('Anterior comunidad: Andalucía')
    expect(siguiente?.getAttribute('aria-label')).toBe('Siguiente comunidad: Andalucía')
    expect(anterior?.disabled).toBe(false)
    expect(siguiente?.disabled).toBe(false)
    expect(raiz.querySelector('.ficha__pagina')?.textContent).toBe('1 / 2')
    expect(raiz.querySelector('.ficha__pagina')?.getAttribute('aria-label')).toBe('Comunidad 1 de 2')
  })

  it('recorre las comunidades en circular con los botones y avisa con onNavegar', async () => {
    const onNavegar = vi.fn()
    const onAbrir = vi.fn()
    const { ficha, raiz } = montarFicha({ onNavegar, onAbrir })
    await ficha.seleccionar('navarra')
    expect(onAbrir).toHaveBeenCalledTimes(1)

    raiz.querySelector<HTMLButtonElement>('.ficha__nav--siguiente')?.click()
    await esperarTurno()
    expect(ficha.estado).toBe('seleccionada')
    expect(ficha.comunidad?.id).toBe('andalucia')
    expect(raiz.querySelector('.ficha__titulo')?.textContent).toBe('Andalucía')
    expect(texto(raiz)).toContain('8.600.000 hab.')
    expect(raiz.querySelector('.ficha__pagina')?.textContent).toBe('2 / 2')
    expect(onNavegar).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'andalucia' }), 'siguiente')
    expect(onAbrir).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'andalucia' }))

    raiz.querySelector<HTMLButtonElement>('.ficha__nav--anterior')?.click()
    await esperarTurno()
    expect(ficha.comunidad?.id).toBe('navarra')
    expect(onNavegar).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'navarra' }), 'anterior')

    raiz.querySelector<HTMLButtonElement>('.ficha__nav--anterior')?.click()
    await esperarTurno()
    expect(ficha.comunidad?.id).toBe('andalucia')
    expect(onNavegar).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'andalucia' }), 'anterior')
  })

  it('navega con las flechas del teclado cuando el foco está dentro de la ficha', async () => {
    const { ficha, raiz } = montarFicha()
    await ficha.seleccionar('navarra')
    const titulo = raiz.querySelector<HTMLElement>('.ficha__titulo')
    titulo?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await esperarTurno()
    expect(ficha.comunidad?.id).toBe('andalucia')

    const nuevoTitulo = raiz.querySelector<HTMLElement>('.ficha__titulo')
    nuevoTitulo?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))
    await esperarTurno()
    expect(ficha.comunidad?.id).toBe('navarra')
  })

  it('desactiva los botones cuando solo hay una comunidad disponible', async () => {
    const fuente = fuenteDesdeLista([crearNavarra()])
    const { ficha, raiz } = montarFicha({ fuente })
    await ficha.seleccionar('navarra')

    const anterior = raiz.querySelector<HTMLButtonElement>('.ficha__nav--anterior')
    const siguiente = raiz.querySelector<HTMLButtonElement>('.ficha__nav--siguiente')
    expect(anterior?.disabled).toBe(true)
    expect(siguiente?.disabled).toBe(true)
    expect(raiz.querySelector('.ficha__pagina')?.textContent).toBe('1 / 1')
  })

  it('ignora respuestas antiguas si se selecciona otra comunidad mientras carga', async () => {
    const fuente = fuenteDiferida([crearNavarra(), crearAndalucia()])
    const onAbrir = vi.fn()
    const { ficha, raiz } = montarFicha({ fuente, onAbrir })

    const cargaNavarra = ficha.seleccionar('navarra')
    const cargaAndalucia = ficha.seleccionar('andalucia')
    fuente.pendientes.get('andalucia')?.resolver(crearAndalucia())
    await cargaAndalucia
    expect(ficha.comunidad?.id).toBe('andalucia')
    expect(raiz.querySelector('.ficha__titulo')?.textContent).toBe('Andalucía')

    fuente.pendientes.get('navarra')?.resolver(crearNavarra())
    await cargaNavarra
    expect(ficha.estado).toBe('seleccionada')
    expect(ficha.comunidad?.id).toBe('andalucia')
    expect(raiz.querySelector('.ficha__titulo')?.textContent).toBe('Andalucía')
    expect(onAbrir).toHaveBeenCalledTimes(1)
    expect(onAbrir).toHaveBeenCalledWith(expect.objectContaining({ id: 'andalucia' }))
  })
})

describe('FichaComunidad: errores y ciclo de vida', () => {
  it('muestra el estado de error, permite reintentar y cerrar', async () => {
    let intentos = 0
    const fuente: FuenteComunidades = {
      async listar() {
        return [{ id: 'navarra', nombre: 'Navarra' }]
      },
      async cargar() {
        intentos += 1
        if (intentos === 1) throw new Error('fallo de red')
        return crearNavarra()
      },
    }
    const onError = vi.fn()
    const { ficha, raiz } = montarFicha({ fuente, onError })

    await ficha.seleccionar('navarra')
    expect(ficha.estado).toBe('error')
    expect(raiz.dataset.estado).toBe('error')
    expect(raiz.classList.contains('ficha--error')).toBe(true)
    expect(texto(raiz)).toContain('No se pudo cargar la ficha de Navarra.')
    expect(onError).toHaveBeenCalledTimes(1)
    expect(onError.mock.calls[0][1]).toBe('navarra')

    const reintentar = [...raiz.querySelectorAll<HTMLButtonElement>('.ficha__accion')].find(
      (boton) => boton.textContent === 'Reintentar',
    )
    reintentar?.click()
    await esperarTurno()
    expect(intentos).toBe(2)
    expect(ficha.estado).toBe('seleccionada')
    expect(raiz.querySelector('.ficha__titulo')?.textContent).toBe('Navarra')

    const fuenteQueFalla: FuenteComunidades = {
      async listar() {
        return [{ id: 'navarra', nombre: 'Navarra' }]
      },
      async cargar() {
        throw new Error('sin conexión')
      },
    }
    const { ficha: fichaError, raiz: raizError } = montarFicha({ fuente: fuenteQueFalla })
    await fichaError.seleccionar('navarra')
    const cerrar = [...raizError.querySelectorAll<HTMLButtonElement>('.ficha__accion')].find(
      (boton) => boton.textContent === 'Cerrar',
    )
    cerrar?.click()
    expect(fichaError.estado).toBe('sin-seleccion')
  })

  it('muestra error si la comunidad no existe en la fuente', async () => {
    const onError = vi.fn()
    const { ficha, raiz } = montarFicha({ onError })
    await ficha.seleccionar('desconocida')
    expect(ficha.estado).toBe('error')
    expect(texto(raiz)).toContain('No se pudo cargar la ficha de desconocida.')
    expect(onError.mock.calls[0][0]).toBeInstanceOf(Error)
    expect(String((onError.mock.calls[0][0] as Error).message)).toContain('No se encontró la comunidad')
  })

  it('emite ficha:estado con el detalle en cada transición', async () => {
    vi.useFakeTimers()
    const { ficha, contenedor, raiz } = montarFicha()
    const eventos: DetalleEstadoFicha[] = []
    contenedor.addEventListener('ficha:estado', (evento) => {
      eventos.push((evento as CustomEvent<DetalleEstadoFicha>).detail)
    })

    await ficha.seleccionar('navarra')
    raiz.querySelector<HTMLButtonElement>('.ficha__cerrar')?.click()
    vi.advanceTimersByTime(600)

    expect(eventos.map((evento) => evento.estado)).toEqual(['cargando', 'seleccionada', 'cerrando', 'sin-seleccion'])
    expect(eventos.map((evento) => evento.id)).toEqual(['navarra', 'navarra', 'navarra', null])
    expect(eventos[1].comunidad?.nombre).toBe('Navarra')
    expect(eventos[2].comunidad?.id).toBe('navarra')
    expect(eventos[3].comunidad).toBeNull()
  })

  it('destruir elimina la ficha del DOM, sus escuchadores y bloquea nuevas cargas', async () => {
    const { ficha, contenedor } = montarFicha()
    ficha.destruir()
    ficha.destruir()
    expect(contenedor.children).toHaveLength(0)
    await ficha.seleccionar('navarra')
    expect(ficha.estado).toBe('sin-seleccion')
    expect(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))).not.toThrow()
    expect(() => ficha.cerrar()).not.toThrow()
  })

  it('cancela el temporizador de cierre si se selecciona otra comunidad mientras se cierra', async () => {
    vi.useFakeTimers()
    const { ficha, raiz } = montarFicha()
    await ficha.seleccionar('navarra')
    raiz.querySelector<HTMLButtonElement>('.ficha__cerrar')?.click()
    expect(ficha.estado).toBe('cerrando')

    await ficha.seleccionar('andalucia')
    expect(ficha.estado).toBe('seleccionada')
    expect(raiz.classList.contains('ficha--cerrando')).toBe(false)
    vi.advanceTimersByTime(1000)
    expect(ficha.estado).toBe('seleccionada')
    expect(ficha.comunidad?.id).toBe('andalucia')
  })

  it('permite seleccionar por id ignorando espacios y entradas vacías', async () => {
    const onError = vi.fn()
    const { ficha } = montarFicha({ onError })
    await ficha.seleccionar('   ')
    expect(ficha.estado).toBe('sin-seleccion')
    await ficha.seleccionar('  navarra  ')
    expect(ficha.estado).toBe('seleccionada')
    expect(ficha.comunidad?.id).toBe('navarra')
    expect(onError).not.toHaveBeenCalled()
  })

  it('es idempotente al normalizar datos ya normalizados', () => {
    const primera = normalizarComunidad(crearNavarra())
    const segunda = normalizarComunidad(primera)
    expect(segunda).toEqual(primera)
    const comunidadCruda: Record<string, unknown> = {
      id: 'x',
      nombre: 'Equis',
      capital: 'Zeta',
      poblacion: { valor: 10, anio: 2024, fuente: 'F' },
      superficie_km2: 5,
      provincias: ['P'],
      lenguas: ['Castellano'],
      simbolos: [],
    }
    const normalizada: Comunidad = normalizarComunidad(comunidadCruda)
    expect(normalizarComunidad(normalizada)).toEqual(normalizada)
    expect(diferido<number>()).toHaveProperty('promesa')
  })
})
