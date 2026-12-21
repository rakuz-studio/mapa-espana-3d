/* global URL, console */
// Genera datos/contornos.geojson desde es-atlas (MIT; límites del IGN, CC BY 4.0).
import { readFileSync, writeFileSync } from 'node:fs'

const leer = (r) => JSON.parse(readFileSync(new URL(r, import.meta.url)))
const topo = leer('../node_modules/es-atlas/es/autonomous_regions.json')
const { comunidades } = leer('../datos/comunidades.json')
const [sx, sy] = topo.transform.scale
const [tx, ty] = topo.transform.translate

const arcos = topo.arcs.map((arco) => {
  let x = 0
  let y = 0
  return arco.map(([dx, dy]) => {
    x += dx
    y += dy
    return [+(x * sx + tx).toFixed(4), +(y * sy + ty).toFixed(4)]
  })
})
const anillo = (indices) =>
  indices.flatMap((i, n) => {
    const puntos = i < 0 ? [...arcos[~i]].reverse() : arcos[i]
    return n === 0 ? puntos : puntos.slice(1)
  })

const features = comunidades.map((c) => {
  const g = topo.objects.autonomous_regions.geometries.find((r) => r.id === c.codigo_ine)
  if (!g) throw new Error(`Sin contorno para ${c.id}`)
  const poligonos = g.type === 'Polygon' ? [g.arcs] : g.arcs
  return {
    type: 'Feature',
    properties: { id: c.id },
    geometry: { type: 'MultiPolygon', coordinates: poligonos.map((p) => p.map(anillo)) },
  }
})
writeFileSync(
  new URL('../datos/contornos.geojson', import.meta.url),
  JSON.stringify({ type: 'FeatureCollection', features }),
)
console.log(features.length, 'contornos')
