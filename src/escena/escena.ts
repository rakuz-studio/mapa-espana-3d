/**
 * Escena 3D del libro desplegable (§1, §4 y §5 de DISENO.md).
 *
 * Las piezas usan los contornos reales de `datos/contornos.geojson`.
 */
import * as THREE from 'three'
import gsap from 'gsap'
import {
  DURACIONES,
  ELEVACIONES,
  ROTACION_SELECCION,
  duracion,
} from '../animacion/tiempos'
import type { EstadoSeleccion } from '../estados/seleccion'
import { proyectar, type Contornos, type Pieza } from './mapa'

export interface PiezaInfo {
  id: string
  nombre: string
  color: string
  acento: string
}

export interface EscenaCallbacks {
  onHover(id: string | null): void
  onSeleccion(id: string): void
}

export interface OpcionesEscena {
  contenedor: HTMLElement
  comunidades: PiezaInfo[]
  contornos: Contornos
  reducedMotion?: boolean
  callbacks: EscenaCallbacks
}

export interface Escena {
  aplicarEstado(e: EstadoSeleccion): void
  dispose(): void
}

const GRIS = new THREE.Color('#8f8f96')

function formas({ poligonos }: Pieza): THREE.Shape[] {
  const puntos = (anillo: [number, number][]) => anillo.map(([x, y]) => new THREE.Vector2(x, y))
  return poligonos.map(([exterior, ...huecos]) => {
    const forma = new THREE.Shape(puntos(exterior))
    forma.holes = huecos.map((h) => new THREE.Path(puntos(h)))
    return forma
  })
}

export function crearEscena(o: OpcionesEscena): Escena {
  const reducedMotion = o.reducedMotion ?? false
  const ancho = o.contenedor.clientWidth || 800
  const alto = o.contenedor.clientHeight || 600

  const escena = new THREE.Scene()
  escena.background = new THREE.Color('#FFF6E5')

  const camara = new THREE.PerspectiveCamera(35, ancho / alto, 0.1, 100)
  // La cámara se aleja en pantallas estrechas para que quepa el mapa (§11).
  const encuadrar = () => {
    const d = Math.max(1, 1.45 / camara.aspect)
    camara.position.set(0, 13 * d, 10 * d)
    camara.lookAt(0, 0, 0.3)
  }
  encuadrar()

  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(ancho, alto)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  o.contenedor.appendChild(renderer.domElement)

  // Luz cálida desde arriba-izquierda + relleno (§4)
  const sol = new THREE.DirectionalLight('#fff3d6', 2.2)
  sol.position.set(-6, 9, 6)
  sol.castShadow = true
  sol.shadow.mapSize.set(2048, 2048)
  escena.add(sol)
  escena.add(new THREE.HemisphereLight('#ffffff', '#e8d7b4', 1.1))

  // Página del libro
  const pagina = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 16),
    new THREE.MeshStandardMaterial({ color: '#FFF6E5', roughness: 1, metalness: 0 }),
  )
  pagina.rotation.x = -Math.PI / 2
  pagina.position.y = -0.01
  pagina.receiveShadow = true
  escena.add(pagina)

  // Piezas
  const contornos = proyectar(o.contornos)
  const piezas = new Map<string, THREE.Mesh>()
  const coloresBase = new Map<string, THREE.Color>()

  o.comunidades.forEach((c) => {
    const pieza = contornos.get(c.id)
    if (!pieza) throw new Error(`Sin contorno para "${c.id}"`)
    const geo = new THREE.ExtrudeGeometry(formas(pieza), {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.015,
      bevelSegments: 2,
    })
    geo.rotateX(-Math.PI / 2) // la extrusión sube en +Y y el norte queda al fondo
    const matCara = new THREE.MeshStandardMaterial({
      color: c.color,
      roughness: 0.9,
      metalness: 0,
    })
    const matCanto = new THREE.MeshStandardMaterial({
      color: c.acento,
      roughness: 0.9,
      metalness: 0,
    })
    const malla = new THREE.Mesh(geo, [matCara, matCanto])
    malla.position.set(pieza.centro[0], 0, -pieza.centro[1])
    malla.castShadow = true
    malla.receiveShadow = true
    malla.userData.id = c.id
    escena.add(malla)
    piezas.set(c.id, malla)
    coloresBase.set(c.id, new THREE.Color(c.color))
  })

  // Raycasting
  const raycaster = new THREE.Raycaster()
  const puntero = new THREE.Vector2()
  let hoverActual: string | null = null

  function idBajoPuntero(ev: PointerEvent): string | null {
    const rect = renderer.domElement.getBoundingClientRect()
    puntero.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1
    puntero.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1
    raycaster.setFromCamera(puntero, camara)
    const tocadas = raycaster.intersectObjects([...piezas.values()], false)
    return tocadas.length > 0 ? (tocadas[0].object.userData.id as string) : null
  }

  const onPointerMove = (ev: PointerEvent) => {
    const id = idBajoPuntero(ev)
    if (id !== hoverActual) {
      hoverActual = id
      o.callbacks.onHover(id)
      renderer.domElement.style.cursor = id ? 'pointer' : 'default'
    }
  }
  const onClick = (ev: PointerEvent) => {
    const id = idBajoPuntero(ev)
    if (id) o.callbacks.onSeleccion(id)
  }
  renderer.domElement.addEventListener('pointermove', onPointerMove)
  renderer.domElement.addEventListener('click', onClick)

  // Estado → animación (§5)
  let seleccion: string | null = null

  function moverA(id: string, y: number, ms: number, ease: string) {
    const malla = piezas.get(id)
    if (!malla) return
    gsap.to(malla.position, {
      y,
      duration: duracion(ms, reducedMotion),
      ease,
      overwrite: 'auto',
    })
  }

  function atenuar(id: string, atenuado: boolean, ms: number) {
    const malla = piezas.get(id)
    const base = coloresBase.get(id)
    if (!malla || !base) return
    const mat = (malla.material as THREE.MeshStandardMaterial[])[0]
    const destino = atenuado
      ? base.clone().lerp(GRIS, 0.45)
      : base.clone()
    gsap.to(mat.color, {
      r: destino.r,
      g: destino.g,
      b: destino.b,
      duration: duracion(ms, reducedMotion),
      overwrite: 'auto',
    })
  }

  function aplicarEstado(e: EstadoSeleccion): void {
    const sel = e.seleccion
    if (sel !== seleccion) {
      // Piezas que salen de la selección vuelven a reposo
      if (seleccion && seleccion !== sel) {
        const anterior = piezas.get(seleccion)
        if (anterior) {
          gsap.to(anterior.rotation, {
            x: 0,
            z: 0,
            duration: duracion(DURACIONES.repliegue, reducedMotion),
            ease: 'power2.inOut',
            overwrite: 'auto',
          })
        }
        moverA(seleccion, ELEVACIONES.reposo, DURACIONES.repliegue, 'power2.inOut')
        atenuar(seleccion, false, DURACIONES.repliegue)
      }
      seleccion = sel
      if (sel) {
        moverA(sel, ELEVACIONES.seleccion, DURACIONES.despliegue, 'back.out(1.4)')
        const malla = piezas.get(sel)
        if (malla && !reducedMotion) {
          gsap.to(malla.rotation, {
            x: (-ROTACION_SELECCION.x * Math.PI) / 180,
            z: (ROTACION_SELECCION.z * Math.PI) / 180,
            duration: duracion(DURACIONES.despliegue, reducedMotion),
            ease: 'back.out(1.4)',
            overwrite: 'auto',
          })
        }
      }
      // El resto se atenúa (§5)
      for (const id of piezas.keys()) {
        if (id !== sel) atenuar(id, sel !== null, DURACIONES.despliegue)
      }
    }

    // Hover (sin interferir con la pieza seleccionada)
    for (const [id, malla] of piezas) {
      const yObjetivo =
        id === sel
          ? ELEVACIONES.seleccion
          : e.hover === id
            ? ELEVACIONES.hover
            : ELEVACIONES.reposo
      if (Math.abs(malla.position.y - yObjetivo) > 0.001 && id !== sel) {
        gsap.to(malla.position, {
          y: yObjetivo,
          duration: duracion(DURACIONES.hover, reducedMotion),
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
    }
  }

  // Bucle de render con pausa si la pestaña no se ve (§11)
  let visible = true
  const onVisibility = () => {
    visible = !document.hidden
  }
  document.addEventListener('visibilitychange', onVisibility)
  renderer.setAnimationLoop(() => {
    if (visible) renderer.render(escena, camara)
  })

  const resize = new ResizeObserver(() => {
    const w = o.contenedor.clientWidth || 1
    const h = o.contenedor.clientHeight || 1
    camara.aspect = w / h
    camara.updateProjectionMatrix()
    encuadrar()
    renderer.setSize(w, h)
  })
  resize.observe(o.contenedor)

  return {
    aplicarEstado,
    dispose() {
      renderer.setAnimationLoop(null)
      document.removeEventListener('visibilitychange', onVisibility)
      resize.disconnect()
      renderer.domElement.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('click', onClick)
      gsap.globalTimeline.clear()
      for (const malla of piezas.values()) {
        malla.geometry.dispose()
        const mats = malla.material as THREE.MeshStandardMaterial[]
        mats.forEach((m) => m.dispose())
      }
      pagina.geometry.dispose()
      ;(pagina.material as THREE.Material).dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
