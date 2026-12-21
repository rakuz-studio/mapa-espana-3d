import './ficha.css'
import { TIEMPOS_FICHA, duracionCierreFicha, prefiereMovimientoReducido } from './animacion'
import { calcularDensidad, etiquetaTipo, formatearDecimal, formatearEntero, formatearFecha } from './datos'
import { crear, crearMedioSvg } from './dom'
import type { Comunidad, DetalleEstadoFicha, EstadoFicha, OpcionesFicha, ResumenComunidad } from './tipos'

let secuenciaFichas = 0

export class FichaComunidad {
  private readonly raiz: HTMLElement
  private readonly contenido: HTMLElement
  private readonly anuncio: HTMLElement
  private readonly prefijo: string
  private readonly fuente: OpcionesFicha['fuente']
  private readonly callbacks: Pick<OpcionesFicha, 'onEstado' | 'onAbrir' | 'onCerrar' | 'onNavegar' | 'onError'>

  private estadoActual: EstadoFicha = 'sin-seleccion'
  private comunidadActual: Comunidad | null = null
  private idPendiente: string | null = null
  private tokenCarga = 0
  private temporizadorCierre: ReturnType<typeof setTimeout> | null = null
  private resumenes: ResumenComunidad[] | null = null
  private ultimoFoco: HTMLElement | null = null
  private destruida = false
  private readonly alPulsarTecla: (evento: KeyboardEvent) => void
  private readonly alPulsarTeclaRaiz: (evento: KeyboardEvent) => void

  constructor(opciones: OpcionesFicha) {
    secuenciaFichas += 1
    this.prefijo = `ficha-${secuenciaFichas}`
    this.fuente = opciones.fuente
    this.callbacks = {
      onEstado: opciones.onEstado,
      onAbrir: opciones.onAbrir,
      onCerrar: opciones.onCerrar,
      onNavegar: opciones.onNavegar,
      onError: opciones.onError,
    }

    this.raiz = crear('section', {
      class: 'ficha',
      'data-estado': 'sin-seleccion',
      'aria-label': 'Ficha de la comunidad',
    })
    this.anuncio = crear('p', {
      class: 'ficha__anuncio ficha-visually-hidden',
      role: 'status',
      'aria-live': 'polite',
      'aria-atomic': 'true',
    })
    this.contenido = crear('div', { class: 'ficha__contenido' })
    this.raiz.append(this.anuncio, this.contenido)
    this.raiz.style.setProperty('--ficha-apertura', `${TIEMPOS_FICHA.aperturaPagina}ms`)
    this.raiz.style.setProperty('--ficha-cierre', `${TIEMPOS_FICHA.cierrePagina}ms`)

    this.alPulsarTecla = (evento) => this.manejarTeclaGlobal(evento)
    this.alPulsarTeclaRaiz = (evento) => this.manejarTeclaRaiz(evento)
    document.addEventListener('keydown', this.alPulsarTecla)
    this.raiz.addEventListener('keydown', this.alPulsarTeclaRaiz)

    opciones.contenedor.append(this.raiz)
    this.renderizar()

    if (opciones.seleccionInicial) void this.seleccionar(opciones.seleccionInicial)
  }

  get estado(): EstadoFicha {
    return this.estadoActual
  }

  get comunidad(): Comunidad | null {
    return this.comunidadActual
  }

  async seleccionar(id: string): Promise<void> {
    if (this.destruida) return
    const idLimpio = id.trim()
    if (!idLimpio) return

    if (this.estadoActual === 'sin-seleccion' || this.estadoActual === 'error') this.capturarFoco()
    this.cancelarCierre()
    const token = ++this.tokenCarga
    this.idPendiente = idLimpio
    this.comunidadActual = null

    const nombreResumen = this.resumenes?.find((resumen) => resumen.id === idLimpio)?.nombre
    this.cambiarEstado('cargando', nombreResumen ? `Cargando ficha de ${nombreResumen}…` : 'Cargando ficha…')
    this.renderizar()

    try {
      const [comunidad] = await Promise.all([this.fuente.cargar(idLimpio), this.obtenerResumenes()])
      if (token !== this.tokenCarga || this.destruida) return
      if (!comunidad) throw new Error(`No se encontró la comunidad «${idLimpio}».`)
      this.comunidadActual = comunidad
      this.idPendiente = null
      this.cambiarEstado('seleccionada', `Ficha de ${comunidad.nombre} abierta.`)
      this.renderizar()
      this.enfocarTitulo()
      this.callbacks.onAbrir?.(comunidad)
    } catch (error) {
      if (token !== this.tokenCarga || this.destruida) return
      this.comunidadActual = null
      this.cambiarEstado('error', 'No se pudo cargar la ficha.')
      this.renderizar()
      this.callbacks.onError?.(error, idLimpio)
    }
  }

  cerrar(): void {
    if (this.destruida) return
    if (this.estadoActual === 'sin-seleccion' || this.estadoActual === 'cerrando') return

    this.tokenCarga += 1
    const comunidad = this.comunidadActual
    this.idPendiente = null

    if (this.estadoActual !== 'seleccionada') {
      this.comunidadActual = null
      this.cambiarEstado('sin-seleccion', 'Ficha cerrada.')
      this.renderizar()
      this.callbacks.onCerrar?.(comunidad)
      this.restaurarFoco()
      return
    }

    this.cambiarEstado('cerrando')
    this.callbacks.onCerrar?.(comunidad)
    this.temporizadorCierre = setTimeout(
      () => {
        this.temporizadorCierre = null
        if (this.destruida || this.estadoActual !== 'cerrando') return
        this.comunidadActual = null
        this.cambiarEstado('sin-seleccion', 'Ficha cerrada.')
        this.renderizar()
        this.restaurarFoco()
      },
      duracionCierreFicha(prefiereMovimientoReducido()),
    )
  }

  async anterior(): Promise<void> {
    await this.navegar(-1)
  }

  async siguiente(): Promise<void> {
    await this.navegar(1)
  }

  destruir(): void {
    if (this.destruida) return
    this.destruida = true
    this.tokenCarga += 1
    this.cancelarCierre()
    document.removeEventListener('keydown', this.alPulsarTecla)
    this.raiz.removeEventListener('keydown', this.alPulsarTeclaRaiz)
    this.raiz.remove()
  }

  private async navegar(paso: 1 | -1): Promise<void> {
    if (this.estadoActual !== 'seleccionada' && this.estadoActual !== 'cargando') return
    const idActual = this.comunidadActual?.id ?? this.idPendiente
    if (!idActual) return
    const resumenes = await this.obtenerResumenes()
    if (resumenes.length < 2) return
    const indice = resumenes.findIndex((resumen) => resumen.id === idActual)
    const base = indice === -1 ? (paso > 0 ? -1 : 0) : indice
    const destino = resumenes[(base + paso + resumenes.length) % resumenes.length]
    if (!destino || destino.id === idActual) return
    const direccion = paso > 0 ? 'siguiente' : 'anterior'
    await this.seleccionar(destino.id)
    if (this.estadoActual === 'seleccionada' && this.comunidadActual) {
      this.callbacks.onNavegar?.(this.comunidadActual, direccion)
    }
  }

  private manejarTeclaGlobal(evento: KeyboardEvent): void {
    if (evento.key !== 'Escape' || evento.defaultPrevented) return
    if (this.estadoActual === 'sin-seleccion' || this.estadoActual === 'cerrando') return
    evento.preventDefault()
    this.cerrar()
  }

  private manejarTeclaRaiz(evento: KeyboardEvent): void {
    if (evento.defaultPrevented || evento.altKey || evento.ctrlKey || evento.metaKey) return
    if (evento.key !== 'ArrowLeft' && evento.key !== 'ArrowRight') return
    if (this.estadoActual !== 'seleccionada' && this.estadoActual !== 'cargando') return
    evento.preventDefault()
    if (evento.key === 'ArrowLeft') void this.anterior()
    else void this.siguiente()
  }

  private async obtenerResumenes(): Promise<ResumenComunidad[]> {
    if (this.resumenes) return this.resumenes
    try {
      const lista = await this.fuente.listar()
      if (!this.resumenes) this.resumenes = Array.isArray(lista) ? lista : []
    } catch {
      if (!this.resumenes) this.resumenes = []
    }
    return this.resumenes ?? []
  }

  private capturarFoco(): void {
    const activo = document.activeElement
    if (activo instanceof HTMLElement && activo !== document.body && !this.raiz.contains(activo)) {
      this.ultimoFoco = activo
    } else if (this.ultimoFoco && !this.ultimoFoco.isConnected) {
      this.ultimoFoco = null
    }
  }

  private restaurarFoco(): void {
    const destino = this.ultimoFoco
    this.ultimoFoco = null
    if (destino && destino.isConnected) destino.focus()
  }

  private enfocarTitulo(): void {
    const titulo = this.contenido.querySelector<HTMLElement>('.ficha__titulo')
    if (titulo) titulo.focus()
  }

  private cancelarCierre(): void {
    if (this.temporizadorCierre !== null) {
      clearTimeout(this.temporizadorCierre)
      this.temporizadorCierre = null
    }
  }

  private anunciar(mensaje: string): void {
    this.anuncio.textContent = mensaje
  }

  private cambiarEstado(nuevo: EstadoFicha, anuncio?: string): void {
    this.estadoActual = nuevo
    this.raiz.dataset.estado = nuevo
    this.raiz.classList.toggle('ficha--cerrando', nuevo === 'cerrando')
    if (nuevo === 'cargando') this.raiz.setAttribute('aria-busy', 'true')
    else this.raiz.removeAttribute('aria-busy')
    if (anuncio) this.anunciar(anuncio)
    this.callbacks.onEstado?.(nuevo, this.comunidadActual)
    const detalle: DetalleEstadoFicha = {
      estado: nuevo,
      comunidad: this.comunidadActual,
      id: this.comunidadActual?.id ?? this.idPendiente,
    }
    this.raiz.dispatchEvent(new CustomEvent<DetalleEstadoFicha>('ficha:estado', { detail: detalle, bubbles: true }))
  }

  private renderizar(): void {
    if (this.destruida) return
    this.raiz.className = `ficha ficha--${this.estadoActual}`
    switch (this.estadoActual) {
      case 'sin-seleccion':
        this.contenido.replaceChildren(this.crearVacio())
        break
      case 'cargando':
        this.contenido.replaceChildren(this.crearCargando())
        break
      case 'error':
        this.contenido.replaceChildren(this.crearError())
        break
      case 'seleccionada':
        if (this.comunidadActual) this.contenido.replaceChildren(this.crearTarjeta(this.comunidadActual))
        else this.contenido.replaceChildren(this.crearVacio())
        break
      case 'cerrando':
        break
    }
  }

  private crearVacio(): HTMLElement {
    return crear(
      'div',
      { class: 'ficha__vacia' },
      crear('p', { class: 'ficha__vacia-titulo' }, 'Abre una página del libro'),
      crear('p', { class: 'ficha__vacia-texto' }, 'Elige una comunidad en el mapa o en la lista para ver su ficha.'),
    )
  }

  private nombreResumen(id: string | null): string | undefined {
    if (!id) return undefined
    return this.resumenes?.find((resumen) => resumen.id === id)?.nombre
  }

  private crearCargando(): HTMLElement {
    const nombre = this.nombreResumen(this.idPendiente)
    const botonCancelar = crear(
      'button',
      { type: 'button', class: 'ficha__cerrar', 'aria-label': 'Cancelar carga y cerrar ficha' },
      crear('span', { 'aria-hidden': 'true' }, '×'),
    )
    botonCancelar.addEventListener('click', () => this.cerrar())
    return crear(
      'div',
      { class: 'ficha__tarjeta ficha__tarjeta--cargando', 'aria-busy': 'true' },
      botonCancelar,
      crear('p', { class: 'ficha__cargando-texto' }, nombre ? `Abriendo la página de ${nombre}…` : 'Abriendo la página…'),
      crear(
        'div',
        { class: 'ficha__esqueleto', 'aria-hidden': 'true' },
        crear('span', { class: 'ficha__esqueleto-linea ficha__esqueleto-linea--titulo' }),
        crear('span', { class: 'ficha__esqueleto-linea' }),
        crear('span', { class: 'ficha__esqueleto-linea ficha__esqueleto-linea--corta' }),
      ),
    )
  }

  private crearError(): HTMLElement {
    const nombre = this.nombreResumen(this.idPendiente) ?? this.idPendiente
    const idFallido = this.idPendiente
    const reintentar = crear('button', { type: 'button', class: 'ficha__accion ficha__accion--principal' }, 'Reintentar')
    reintentar.addEventListener('click', () => {
      if (idFallido) void this.seleccionar(idFallido)
    })
    const cerrar = crear('button', { type: 'button', class: 'ficha__accion' }, 'Cerrar')
    cerrar.addEventListener('click', () => this.cerrar())
    return crear(
      'div',
      { class: 'ficha__tarjeta ficha__tarjeta--error' },
      crear('p', { class: 'ficha__error-texto' }, nombre ? `No se pudo cargar la ficha de ${nombre}.` : 'No se pudo cargar la ficha.'),
      crear('p', { class: 'ficha__error-detalle' }, 'Revisa que los datos estén disponibles e inténtalo de nuevo.'),
      crear('div', { class: 'ficha__acciones' }, reintentar, cerrar),
    )
  }

  private crearCabecera(comunidad: Comunidad, idTitulo: string): HTMLElement {
    const tituloTexto = comunidad.nombreCorto ?? comunidad.nombre
    const nombresSecundarios: string[] = []
    for (const nombre of [comunidad.nombreOficial, comunidad.nombre]) {
      if (nombre && nombre !== tituloTexto && !nombresSecundarios.includes(nombre)) nombresSecundarios.push(nombre)
    }

    const titulos = crear(
      'div',
      { class: 'ficha__titulos' },
      crear('h2', { id: idTitulo, class: 'ficha__titulo', tabindex: '-1' }, tituloTexto),
      nombresSecundarios.length > 0
        ? crear('p', { class: 'ficha__subtitulo' }, nombresSecundarios.join(' · '))
        : null,
      crear('p', { class: 'ficha__subtitulo' }, `Capital: ${comunidad.capital}`),
      comunidad.ejemplo
        ? crear('p', { class: 'ficha__sello-ejemplo', role: 'note' }, 'Datos de ejemplo · sin verificar')
        : null,
    )

    const cabecera = crear('header', { class: 'ficha__cabecera' })
    if (comunidad.banderaSvg) {
      const etiquetaBandera = `Bandera de ${tituloTexto} (simplificada${comunidad.ejemplo ? ', ejemplo' : ''})`
      cabecera.append(crearMedioSvg(comunidad.banderaSvg, etiquetaBandera, 'ficha__bandera-recorte'))
    }
    cabecera.append(titulos)
    return cabecera
  }

  private crearEscenario(comunidad: Comunidad, idSimbolos: string): HTMLElement {
    const escenario = crear(
      'section',
      { class: 'ficha__escenario', 'aria-labelledby': idSimbolos },
      crear('h3', { id: idSimbolos, class: 'ficha__subtitulo-seccion' }, 'Símbolos representativos'),
    )

    if (comunidad.simbolos.length === 0) {
      escenario.append(crear('p', { class: 'ficha__sin-simbolos' }, 'Esta comunidad aún no tiene símbolos declarados.'))
      return escenario
    }

    const figuras = crear('ul', { class: 'ficha__figuras' })
    const listaTextos = crear('ul', { class: 'ficha__simbolos-lista' })

    comunidad.simbolos.forEach((simbolo, indice) => {
      const retardoFigura = TIEMPOS_FICHA.retardoPrimerSimbolo + indice * TIEMPOS_FICHA.escalonSimbolo
      const retardoTexto = TIEMPOS_FICHA.retardoTextoSimbolo + indice * TIEMPOS_FICHA.escalonSimbolo

      const figura = crear(
        'li',
        { class: 'ficha__figura', 'data-tipo': simbolo.tipo, 'data-orden': String(indice) },
        crearMedioSvg(simbolo.svg, `Figura de cartulina de ${simbolo.nombre}`, 'ficha__figura-recorte'),
        crear('span', { class: 'ficha__figura-nombre' }, simbolo.nombre),
      )
      figura.style.setProperty('--orden', String(indice))
      figura.style.setProperty('--retardo', `${retardoFigura}ms`)
      figura.style.setProperty('--inclinacion', indice % 2 === 0 ? '-1.5deg' : '1.2deg')
      figuras.append(figura)

      const item = crear(
        'li',
        { class: 'ficha__simbolo-texto', 'data-orden': String(indice) },
        crear(
          'p',
          { class: 'ficha__simbolo-cabecera' },
          crear('strong', { class: 'ficha__simbolo-nombre' }, simbolo.nombre),
          crear('span', { class: 'ficha__simbolo-tipo' }, etiquetaTipo(simbolo.tipo)),
        ),
        crear('p', { class: 'ficha__simbolo-descripcion' }, simbolo.descripcion),
      )
      item.style.setProperty('--orden', String(indice))
      item.style.setProperty('--retardo', `${retardoTexto}ms`)
      listaTextos.append(item)
    })

    escenario.append(figuras, listaTextos)
    return escenario
  }

  private crearListaChips(lenguas: string[]): HTMLElement {
    return crear(
      'ul',
      { class: 'ficha__chips' },
      ...lenguas.map((lengua) => crear('li', { class: 'ficha__chip' }, lengua)),
    )
  }

  private crearDatos(comunidad: Comunidad): HTMLElement {
    const datos = crear('dl', { class: 'ficha__datos' })
    const agregarDato = (etiqueta: string, contenido: Node | string, ancho = false) => {
      const bloque = crear(
        'div',
        { class: `ficha__dato${ancho ? ' ficha__dato--ancho' : ''}` },
        crear('dt', { class: 'ficha__dato-etiqueta' }, etiqueta),
        crear('dd', { class: 'ficha__dato-valor' }, contenido),
      )
      datos.append(bloque)
    }

    const poblacion = comunidad.poblacion
    const contenidoPoblacion = crear(
      'span',
      null,
      crear('span', { class: 'ficha__cifra' }, `${formatearEntero(poblacion.valor)} hab.`),
      poblacion.anio > 0 ? crear('span', { class: 'ficha__dato-secundario' }, `Año ${poblacion.anio}`) : null,
    )
    if (poblacion.fuente) contenidoPoblacion.append(crear('span', { class: 'ficha__fuente' }, `Fuente: ${poblacion.fuente}`))
    agregarDato('Población', contenidoPoblacion)

    agregarDato(
      'Superficie',
      crear('span', { class: 'ficha__cifra' }, `${formatearDecimal(comunidad.superficieKm2, 2)} km²`),
    )

    const densidad = calcularDensidad(comunidad)
    if (densidad !== undefined) {
      agregarDato(
        'Densidad',
        crear('span', { class: 'ficha__cifra' }, `${formatearDecimal(densidad, 1)} hab./km²`),
      )
    }

    agregarDato('Capital', comunidad.capital)

    if (comunidad.provincias.length > 0) {
      const total = comunidad.provincias.length
      agregarDato(
        'Provincias',
        crear(
          'span',
          null,
          crear('span', { class: 'ficha__cifra' }, total === 1 ? '1 provincia' : `${total} provincias`),
          crear('span', { class: 'ficha__dato-secundario' }, comunidad.provincias.join(', ')),
        ),
        true,
      )
    }

    const oficiales = comunidad.lenguasOficiales ?? []
    const cooficiales = comunidad.lenguasCooficiales ?? []
    let contenidoLenguas: Node | string
    if (oficiales.length > 0 || cooficiales.length > 0) {
      const grupos = crear('div', { class: 'ficha__lenguas' })
      if (oficiales.length > 0) {
        grupos.append(
          crear(
            'div',
            { class: 'ficha__lengua-grupo' },
            crear('span', { class: 'ficha__lengua-grupo-titulo' }, oficiales.length === 1 ? 'Oficial' : 'Oficiales'),
            this.crearListaChips(oficiales),
          ),
        )
      }
      if (cooficiales.length > 0) {
        grupos.append(
          crear(
            'div',
            { class: 'ficha__lengua-grupo' },
            crear('span', { class: 'ficha__lengua-grupo-titulo' }, cooficiales.length === 1 ? 'Cooficial' : 'Cooficiales'),
            this.crearListaChips(cooficiales),
          ),
        )
      }
      contenidoLenguas = grupos
    } else if (comunidad.lenguas.length > 0) {
      contenidoLenguas = this.crearListaChips(comunidad.lenguas)
    } else {
      contenidoLenguas = 'No consta'
    }
    const bloqueLenguas = crear('div', null, contenidoLenguas)
    if (comunidad.notaLenguas) {
      bloqueLenguas.append(crear('p', { class: 'ficha__fuente' }, comunidad.notaLenguas))
    }
    agregarDato('Lenguas', bloqueLenguas, true)

    const presidente = comunidad.presidente
    if (presidente) {
      const bloquePresidente = crear(
        'div',
        { class: 'ficha__presidente' },
        crear('strong', { class: 'ficha__presidente-nombre' }, presidente.nombre),
        presidente.cargo ? crear('span', { class: 'ficha__presidente-cargo' }, presidente.cargo) : null,
        presidente.partido ? crear('span', { class: 'ficha__presidente-partido' }, `Partido: ${presidente.partido}`) : null,
      )
      if (presidente.desde || presidente.revisado) {
        const fechas = crear('span', { class: 'ficha__presidente-fechas' })
        if (presidente.desde) {
          fechas.append(
            'Desde el ',
            crear('time', { datetime: presidente.desde }, formatearFecha(presidente.desde)),
          )
        }
        if (presidente.desde && presidente.revisado) fechas.append(' · ')
        if (presidente.revisado) {
          fechas.append(
            crear(
              'span',
              { class: 'ficha__revision' },
              'Revisado el ',
              crear('time', { datetime: presidente.revisado }, formatearFecha(presidente.revisado)),
            ),
          )
        }
        bloquePresidente.append(fechas)
      }
      if (presidente.nota) bloquePresidente.append(crear('span', { class: 'ficha__fuente' }, presidente.nota))
      agregarDato('Presidente/a', bloquePresidente, true)
    }

    if (comunidad.gentilicio) agregarDato('Gentilicio', comunidad.gentilicio)

    return datos
  }

  private crearPie(comunidad: Comunidad): HTMLElement {
    const resumenes = this.resumenes ?? []
    const total = resumenes.length
    const indice = resumenes.findIndex((resumen) => resumen.id === comunidad.id)
    const hayNavegacion = total > 1 && indice !== -1
    const anterior = hayNavegacion ? resumenes[(indice - 1 + total) % total] : null
    const siguiente = hayNavegacion ? resumenes[(indice + 1) % total] : null

    const botonAnterior = crear(
      'button',
      {
        type: 'button',
        class: 'ficha__nav ficha__nav--anterior',
        disabled: anterior === null,
        'aria-label': anterior ? `Anterior comunidad: ${anterior.nombre}` : 'Anterior comunidad',
      },
      crear('span', { 'aria-hidden': 'true' }, '←'),
      ' Anterior',
    )
    botonAnterior.addEventListener('click', () => {
      if (!botonAnterior.hasAttribute('disabled')) void this.anterior()
    })

    const botonSiguiente = crear(
      'button',
      {
        type: 'button',
        class: 'ficha__nav ficha__nav--siguiente',
        disabled: siguiente === null,
        'aria-label': siguiente ? `Siguiente comunidad: ${siguiente.nombre}` : 'Siguiente comunidad',
      },
      'Siguiente ',
      crear('span', { 'aria-hidden': 'true' }, '→'),
    )
    botonSiguiente.addEventListener('click', () => {
      if (!botonSiguiente.hasAttribute('disabled')) void this.siguiente()
    })

    const pie = crear('footer', { class: 'ficha__pie' }, botonAnterior)
    if (indice !== -1 && total > 0) {
      pie.append(
        crear(
          'span',
          { class: 'ficha__pagina', 'aria-label': `Comunidad ${indice + 1} de ${total}` },
          `${indice + 1} / ${total}`,
        ),
      )
    } else {
      pie.append(crear('span', { class: 'ficha__pagina', 'aria-hidden': 'true' }))
    }
    pie.append(botonSiguiente)
    return pie
  }

  private crearTarjeta(comunidad: Comunidad): HTMLElement {
    const idTitulo = `${this.prefijo}-titulo`
    const idSimbolos = `${this.prefijo}-simbolos`
    const idCuriosidad = `${this.prefijo}-curiosidad`

    const botonCerrar = crear(
      'button',
      { type: 'button', class: 'ficha__cerrar', 'aria-label': 'Cerrar ficha' },
      crear('span', { 'aria-hidden': 'true' }, '×'),
    )
    botonCerrar.addEventListener('click', () => this.cerrar())

    const tarjeta = crear(
      'article',
      { class: 'ficha__tarjeta', 'aria-labelledby': idTitulo },
      crear('span', { class: 'ficha__chincheta', 'aria-hidden': 'true' }),
      botonCerrar,
      this.crearCabecera(comunidad, idTitulo),
      this.crearEscenario(comunidad, idSimbolos),
      this.crearDatos(comunidad),
    )
    if (comunidad.color) tarjeta.style.setProperty('--color-comunidad', comunidad.color)
    if (comunidad.colorAcento) tarjeta.style.setProperty('--color-acento', comunidad.colorAcento)

    if (comunidad.datoCurioso) {
      const curiosidad = crear(
        'section',
        { class: 'ficha__curiosidad', 'aria-labelledby': idCuriosidad },
        crear('h3', { id: idCuriosidad, class: 'ficha__curiosidad-titulo' }, 'Dato curioso'),
        crear('p', { class: 'ficha__curiosidad-texto' }, comunidad.datoCurioso),
      )
      if (comunidad.fuenteDatoCurioso) {
        curiosidad.append(crear('p', { class: 'ficha__fuente' }, `Fuente: ${comunidad.fuenteDatoCurioso}`))
      }
      tarjeta.append(curiosidad)
    }

    tarjeta.append(this.crearPie(comunidad))

    if (comunidad.ejemplo) {
      tarjeta.append(
        crear(
          'p',
          { class: 'ficha__nota-ejemplo', role: 'note' },
          'Datos de ejemplo para probar el componente: no son cifras ni cargos oficiales.',
        ),
      )
    }

    return tarjeta
  }
}

export function crearFichaComunidad(opciones: OpcionesFicha): FichaComunidad {
  return new FichaComunidad(opciones)
}
