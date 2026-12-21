/** Punto de entrada: datos → estado → escena 3D + ficha + lista (§12 fase 1). */
import { fetchComunidades, type Comunidad } from './datos/cargar'
import { SelectorComunidades } from './estados/seleccion'
import { crearEscena } from './escena/escena'
import { renderFicha } from './componentes/ficha'
import { hayMovimientoReducido } from './animacion/tiempos'
import './style.css'
// `?url` hace que Vite copie el JSON al build; sin esto no llega a `dist/`.
import urlComunidades from '../datos/comunidades.json?url'
import urlContornos from '../datos/contornos.geojson?url'

function obligatorio(id: string): HTMLElement {
  const el = document.getElementById(id)
  if (!el) throw new Error(`Falta el contenedor #${id} en index.html`)
  return el
}

const arrancar = async (): Promise<void> => {
  const contEscena = obligatorio('escena')
  const contFicha = obligatorio('ficha')
  const listaUl = obligatorio('lista-comunidades')
  const anuncio = obligatorio('anuncio')

  const comunidades: Comunidad[] = await fetchComunidades(urlComunidades)

  const respuesta = await fetch(urlContornos)
  if (!respuesta.ok) throw new Error(`Contornos: HTTP ${respuesta.status}`)
  const contornos = await respuesta.json()

  const selector = new SelectorComunidades(comunidades.map((c) => c.id))
  const porId = new Map(comunidades.map((c) => [c.id, c]))

  // Lista HTML accesible (§10): mismos estados que el clic 3D
  const botones = new Map<string, HTMLButtonElement>()
  for (const c of comunidades) {
    const li = document.createElement('li')
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.textContent = c.nombre_corto
    btn.addEventListener('click', () => selector.seleccionar(c.id))
    li.appendChild(btn)
    listaUl.appendChild(li)
    botones.set(c.id, btn)
  }

  const escena = crearEscena({
    contenedor: contEscena,
    contornos,
    comunidades: comunidades.map(({ id, nombre, color, acento }) => ({
      id,
      nombre,
      color,
      acento,
    })),
    reducedMotion: hayMovimientoReducido(),
    callbacks: {
      onHover: (id) => selector.hover(id),
      onSeleccion: (id) => selector.seleccionar(id),
    },
  })

  const callbacks = {
    onCerrar: () => selector.cerrar(),
    onAnterior: () => selector.anterior(),
    onSiguiente: () => selector.siguiente(),
  }

  let renderizado: string | null = null
  selector.subscribe((estado) => {
    escena.aplicarEstado(estado)

    const sel = estado.seleccion
    if (sel !== renderizado) {
      renderizado = sel
      renderFicha(contFicha, sel ? porId.get(sel)! : null, callbacks)
      if (sel) {
        const c = porId.get(sel)!
        anuncio.textContent = `Comunidad seleccionada: ${c.nombre}`
      } else {
        anuncio.textContent = 'Selección cerrada'
      }
    }

    for (const [id, btn] of botones) {
      const activo = id === sel
      btn.classList.toggle('activo', activo)
      btn.setAttribute('aria-pressed', String(activo))
    }
  })

  // Esc cierra (§10)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') selector.cerrar()
  })

  // Estado inicial para la escena
  escena.aplicarEstado(selector.estado)
}

arrancar().catch((e: unknown) => {
  const msg = e instanceof Error ? e.message : String(e)
  document.body.insertAdjacentHTML(
    'beforeend',
    `<p class="error-carga" role="alert">No se pudo cargar el mapa: ${msg}</p>`,
  )
  console.error(e)
})
