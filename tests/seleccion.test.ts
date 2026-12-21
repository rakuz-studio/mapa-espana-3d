import { describe, it, expect } from 'vitest'
import { SelectorComunidades } from '../src/estados/seleccion'

const IDS = ['galicia', 'asturias', 'cantabria']

describe('SelectorComunidades', () => {
  it('lanza con ids vacíos o duplicados', () => {
    expect(() => new SelectorComunidades([])).toThrow()
    expect(() => new SelectorComunidades(['a', 'a'])).toThrow()
  })

  it('ignora ids desconocidos en hover y selección', () => {
    const s = new SelectorComunidades(IDS)
    s.hover('no-existe')
    s.seleccionar('no-existe')
    expect(s.estado).toEqual({ hover: null, seleccion: null, fase: 'reposo' })
  })

  it('recorre el ciclo completo: seleccionar → finAnimacion → cerrar → finAnimacion', () => {
    const s = new SelectorComunidades(IDS)
    s.seleccionar('asturias')
    expect(s.estado.fase).toBe('desplegando')
    s.finAnimacion()
    expect(s.estado).toEqual({ hover: null, seleccion: 'asturias', fase: 'activo' })
    s.cerrar()
    expect(s.estado.fase).toBe('replegando')
    expect(s.estado.seleccion).toBe('asturias')
    s.finAnimacion()
    expect(s.estado).toEqual({ hover: null, seleccion: null, fase: 'reposo' })
  })

  it('siguiente/anterior avanzan con wrap circular', () => {
    const s = new SelectorComunidades(IDS)
    s.siguiente()
    expect(s.estado.seleccion).toBe('galicia')
    s.siguiente()
    s.siguiente()
    s.siguiente()
    expect(s.estado.seleccion).toBe('galicia') // wrap
    s.anterior()
    expect(s.estado.seleccion).toBe('cantabria') // wrap inverso
    s.anterior()
    expect(s.estado.seleccion).toBe('asturias')
  })

  it('sin selección, siguiente empieza por el primero y anterior por el último', () => {
    const a = new SelectorComunidades(IDS)
    a.siguiente()
    expect(a.estado.seleccion).toBe('galicia')
    const b = new SelectorComunidades(IDS)
    b.anterior()
    expect(b.estado.seleccion).toBe('cantabria')
  })

  it('subscribe notifica solo en cambios reales y se puede desuscribir', () => {
    const s = new SelectorComunidades(IDS)
    const vistas: string[] = []
    const off = s.subscribe((e) => vistas.push(e.fase))
    s.seleccionar('galicia')
    s.seleccionar('galicia') // no-op en fase desplegando
    expect(vistas).toEqual(['desplegando'])
    off()
    s.seleccionar('asturias')
    expect(vistas).toEqual(['desplegando'])
  })

  it('el estado devuelto es copia inmutable', () => {
    const s = new SelectorComunidades(IDS)
    const e = s.estado
    ;(e as { hover: string | null }).hover = 'galicia'
    expect(s.estado.hover).toBeNull()
  })

  it('finAnimacion en fase reposo/activo es no-op', () => {
    const s = new SelectorComunidades(IDS)
    s.finAnimacion()
    expect(s.estado.fase).toBe('reposo')
    s.seleccionar('galicia')
    s.finAnimacion()
    s.finAnimacion()
    expect(s.estado.fase).toBe('activo')
  })
})
