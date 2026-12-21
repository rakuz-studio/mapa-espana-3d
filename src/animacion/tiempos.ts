/**
 * Constantes de animación (§7 de DISENO.md).
 * Todo el movimiento es de papel: duraciones cortas y easings suaves.
 */

export const DURACIONES = {
  /** Hover/foco: la pieza se despega un poco. */
  hover: 180,
  /** Clic: despliegue completo en 3 tiempos. */
  despliegue: 900,
  /** Clic en mar o «Cerrar»: repliegue inverso. */
  repliegue: 600,
  /** Escalón entre símbolos emergentes. */
  escalonado: 90,
} as const

/** Elevaciones en unidades de mundo (1 unidad ≈ página del libro). */
export const ELEVACIONES = {
  reposo: 0,
  /** Hover: sube 0.06 unidades (≈ 4 px visuales). */
  hover: 0.06,
  /** Selección: la pieza se levanta del todo. */
  seleccion: 0.55,
} as const

/** Rotación de la pieza seleccionada hacia la cámara (grados). */
export const ROTACION_SELECCION = { x: -12, z: 0.5 } as const

/**
 * Con `prefers-reduced-motion` no hay rebote ni balanceo: duraciones
 * instantáneas o fundidos de 150 ms (§7 de DISENO.md).
 */
export function duracion(ms: number, reducedMotion = false): number {
  return reducedMotion ? Math.min(ms, 150) : ms
}

export function hayMovimientoReducido(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}
