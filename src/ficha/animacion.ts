export const TIEMPOS_FICHA = {
  aperturaPagina: 900,
  cierrePagina: 600,
  escalonSimbolo: 90,
  retardoPrimerSimbolo: 260,
  retardoTextoSimbolo: 440,
  movimientoReducido: 150,
} as const

export function prefiereMovimientoReducido(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function duracionCierreFicha(reducido = prefiereMovimientoReducido()): number {
  return reducido ? TIEMPOS_FICHA.movimientoReducido : TIEMPOS_FICHA.cierrePagina
}
