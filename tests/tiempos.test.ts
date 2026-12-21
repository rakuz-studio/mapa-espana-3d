import { describe, it, expect } from 'vitest'
import {
  DURACIONES,
  ELEVACIONES,
  ROTACION_SELECCION,
  duracion,
} from '../src/animacion/tiempos'

describe('tiempos de animación (§5 y §7 de DISENO.md)', () => {
  it('duraciones correctas', () => {
    expect(DURACIONES).toEqual({ hover: 180, despliegue: 900, repliegue: 600, escalonado: 90 })
  })

  it('elevaciones correctas', () => {
    expect(ELEVACIONES).toEqual({ reposo: 0, hover: 0.06, seleccion: 0.55 })
  })

  it('rotación de selección correcta', () => {
    expect(ROTACION_SELECCION.x).toBe(-12)
    expect(ROTACION_SELECCION.z).toBe(0.5)
  })

  it('con reduced-motion las duraciones se limitan a 150 ms', () => {
    expect(duracion(900, false)).toBe(900)
    expect(duracion(900, true)).toBe(150)
    expect(duracion(180, true)).toBe(150)
  })
})
