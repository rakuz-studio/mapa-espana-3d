/** Ficha de comunidad (§6 de DISENO.md): tarjeta de papel en HTML. */
import type { Comunidad } from '../datos/cargar'
import { hayMovimientoReducido } from '../animacion/tiempos'
import './ficha.css'

export interface FichaCallbacks {
  onCerrar(): void
  onAnterior(): void
  onSiguiente(): void
}

const nf = new Intl.NumberFormat('es-ES')

function dato(valor: string | null | undefined, pendiente = 'Pendiente'): string {
  return valor ?? pendiente
}

/** Renderiza la ficha; `c === null` limpia el contenedor. */
export function renderFicha(
  contenedor: HTMLElement,
  c: Comunidad | null,
  cb: FichaCallbacks,
): void {
  if (c === null) {
    contenedor.innerHTML = ''
    return
  }

  const reduced = hayMovimientoReducido()

  contenedor.innerHTML = ''
  const art = document.createElement('article')
  art.className = 'ficha'
  art.setAttribute('aria-labelledby', 'ficha-titulo')
  art.style.setProperty('--color', c.color)
  if (reduced) {
    art.style.opacity = '0'
  } else {
    art.style.transform = 'translateX(110%)'
  }

  const lenguas = [...c.lenguas_oficiales, ...c.lenguas_cooficiales].join(' · ')
  const simbolos =
    c.simbolos.length > 0
      ? c.simbolos
          .map(
            (s) =>
              `<li class="ficha__simbolo"><strong>${s.nombre}</strong><span>${s.descripcion}</span></li>`,
          )
          .join('')
      : '<li class="ficha__pendiente">Símbolos pendientes de investigación</li>'

  art.innerHTML = `
    <button class="ficha__cerrar" type="button" aria-label="Cerrar ficha">×</button>
    <h3 class="ficha__titulo" id="ficha-titulo">${c.nombre}</h3>
    <p class="ficha__subtitulo">${dato(c.gentilicio)} · capital: ${c.capital}</p>
    <dl class="ficha__datos">
      <dt>Población</dt><dd>${nf.format(c.poblacion.valor)} hab. (${c.poblacion.anio})</dd>
      <dt>Superficie</dt><dd>${nf.format(c.superficie_km2)} km²</dd>
      <dt>Densidad</dt><dd>${nf.format(c.densidad_hab_km2)} hab/km²</dd>
      <dt>Provincias</dt><dd>${c.provincias.length}: ${c.provincias.join(', ')}</dd>
      <dt>Lenguas</dt><dd>${dato(lenguas)}</dd>
      <dt>Presidente/a</dt><dd>${c.presidente.nombre} · ${c.presidente.partido} · desde ${c.presidente.desde}</dd>
      <dt>Dato curioso</dt><dd>${c.dato_curioso ? c.dato_curioso.texto : 'Pendiente de investigación'}</dd>
    </dl>
    <h4 class="ficha__subtitulo2">Símbolos</h4>
    <ul class="ficha__simbolos">${simbolos}</ul>
    <div class="ficha__nav">
      <button type="button" data-accion="anterior">← Anterior</button>
      <button type="button" data-accion="siguiente">Siguiente →</button>
    </div>
  `

  art.querySelector('.ficha__cerrar')?.addEventListener('click', cb.onCerrar)
  art.querySelector('[data-accion="anterior"]')?.addEventListener('click', cb.onAnterior)
  art.querySelector('[data-accion="siguiente"]')?.addEventListener('click', cb.onSiguiente)

  contenedor.appendChild(art)

  // Entrada: desliza desde la derecha (§6)
  requestAnimationFrame(() => {
    if (reduced) {
      art.style.opacity = '1'
    } else {
      art.style.transform = 'translateX(0)'
    }
  })
}
