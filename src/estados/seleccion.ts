/**
 * Máquina de estados de selección (§5 de DISENO.md).
 * Módulo puro: sin DOM ni Three.js, para que sea testeable.
 *
 * Transiciones:
 * - hover(id) / hover(null): cambia el resaltado; id desconocido → no-op.
 * - seleccionar(id): fase → 'desplegando' (o no-op si ya se está
 *   desplegando esa misma id).
 * - finAnimacion(): 'desplegando' → 'activo'; 'replegando' → 'reposo'
 *   (y limpia la selección); en el resto de fases → no-op.
 * - cerrar(): con selección → 'replegando' (mantiene la id hasta
 *   finAnimacion); sin selección → no-op.
 * - siguiente()/anterior(): avance circular por el orden de ids.
 */

export type Fase = 'reposo' | 'desplegando' | 'activo' | 'replegando'

export interface EstadoSeleccion {
  hover: string | null
  seleccion: string | null
  fase: Fase
}

export class SelectorComunidades {
  readonly #ids: readonly string[]
  #hover: string | null = null
  #seleccion: string | null = null
  #fase: Fase = 'reposo'
  #suscriptores = new Set<(e: EstadoSeleccion) => void>()

  constructor(ids: readonly string[]) {
    if (ids.length === 0) throw new Error('SelectorComunidades: lista de ids vacía')
    if (new Set(ids).size !== ids.length) {
      throw new Error('SelectorComunidades: ids duplicados')
    }
    this.#ids = [...ids]
  }

  get estado(): Readonly<EstadoSeleccion> {
    return { hover: this.#hover, seleccion: this.#seleccion, fase: this.#fase }
  }

  subscribe(fn: (e: EstadoSeleccion) => void): () => void {
    this.#suscriptores.add(fn)
    return () => this.#suscriptores.delete(fn)
  }

  hover(id: string | null): void {
    if (id !== null && !this.#conocido(id)) return
    if (this.#hover === id) return
    this.#hover = id
    this.#notificar()
  }

  seleccionar(id: string): void {
    if (!this.#conocido(id)) return
    if (this.#fase === 'desplegando' && this.#seleccion === id) return
    this.#seleccion = id
    this.#fase = 'desplegando'
    this.#notificar()
  }

  finAnimacion(): void {
    if (this.#fase === 'desplegando') {
      this.#fase = 'activo'
      this.#notificar()
    } else if (this.#fase === 'replegando') {
      this.#fase = 'reposo'
      this.#seleccion = null
      this.#notificar()
    }
  }

  cerrar(): void {
    if (this.#seleccion === null) return
    if (this.#fase === 'replegando') return
    this.#fase = 'replegando'
    this.#notificar()
  }

  siguiente(): void {
    this.#avanzar(1)
  }

  anterior(): void {
    this.#avanzar(-1)
  }

  #avanzar(paso: 1 | -1): void {
    if (this.#seleccion === null) {
      const primero = paso === 1 ? this.#ids[0] : this.#ids[this.#ids.length - 1]
      this.seleccionar(primero)
      return
    }
    const i = this.#ids.indexOf(this.#seleccion)
    const siguiente = this.#ids[(i + paso + this.#ids.length) % this.#ids.length]
    this.seleccionar(siguiente)
  }

  #conocido(id: string): boolean {
    return this.#ids.includes(id)
  }

  #notificar(): void {
    const estado = this.estado
    for (const fn of this.#suscriptores) fn(estado)
  }
}
