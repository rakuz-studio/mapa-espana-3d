/** Contornos GeoJSON → anillos en el plano de la escena (§5 y §8 de DISENO.md). */
export type Punto = [number, number]

export interface Contornos {
  features: Array<{
    properties: { id: string }
    geometry: { coordinates: Punto[][][] }
  }>
}

export interface Pieza {
  centro: Punto
  /** Polígonos relativos al centro; en cada uno, el primer anillo es el exterior. */
  poligonos: Punto[][][]
}

const COS_LAT = Math.cos((40 * Math.PI) / 180)
const ESCALA = 1.1
const ORIGEN: Punto = [-3.5, 39.3]
/** Canarias se desplaza a un recuadro bajo la península, como en el mapa escolar. */
const DESPLAZAMIENTO: Record<string, Punto> = { canarias: [7.2, 6.3] }
/** Ceuta y Melilla se amplían para que se puedan ver y pulsar. */
const AMPLIACION: Record<string, number> = { ceuta: 5, melilla: 5 }

export function proyectar(contornos: Contornos): Map<string, Pieza> {
  const piezas = new Map<string, Pieza>()
  for (const f of contornos.features) {
    const id = f.properties.id
    const [dx, dy] = DESPLAZAMIENTO[id] ?? [0, 0]
    // La cuantización del origen deja puntos repetidos y anillos sin área que rompen el triangulado.
    const limpios = f.geometry.coordinates
      .map((poligono) =>
        poligono
          .map((anillo) => anillo.filter((p, i) => i === 0 || p[0] !== anillo[i - 1][0] || p[1] !== anillo[i - 1][1]))
          .filter((anillo) => new Set(anillo.map(String)).size >= 3),
      )
      .filter((poligono) => poligono.length > 0)
    const poligonos = limpios.map((poligono) =>
      poligono.map((anillo) =>
        anillo.map(
          ([lon, lat]): Punto => [
            (lon + dx - ORIGEN[0]) * COS_LAT * ESCALA,
            (lat + dy - ORIGEN[1]) * ESCALA,
          ],
        ),
      ),
    )
    const todos = poligonos.flat(2)
    const medio = (eje: 0 | 1) => {
      const v = todos.map((p) => p[eje])
      return (Math.min(...v) + Math.max(...v)) / 2
    }
    const centro: Punto = [medio(0), medio(1)]
    const k = AMPLIACION[id] ?? 1
    piezas.set(id, {
      centro,
      poligonos: poligonos.map((poligono) =>
        poligono.map((anillo) =>
          anillo.map(([x, y]): Punto => [(x - centro[0]) * k, (y - centro[1]) * k]),
        ),
      ),
    })
  }
  return piezas
}
