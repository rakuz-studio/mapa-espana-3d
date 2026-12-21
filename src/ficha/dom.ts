export type AtributosElemento = Record<string, string | number | boolean | undefined | null>

export function crear<K extends keyof HTMLElementTagNameMap>(
  etiqueta: K,
  atributos?: AtributosElemento | null,
  ...hijos: (Node | string | null | undefined)[]
): HTMLElementTagNameMap[K] {
  const elemento = document.createElement(etiqueta)
  if (atributos) {
    for (const [nombre, valor] of Object.entries(atributos)) {
      if (valor === undefined || valor === null || valor === false) continue
      if (nombre === 'class') elemento.className = String(valor)
      else elemento.setAttribute(nombre, valor === true ? '' : String(valor))
    }
  }
  for (const hijo of hijos) {
    if (hijo === null || hijo === undefined) continue
    elemento.append(typeof hijo === 'string' ? document.createTextNode(hijo) : hijo)
  }
  return elemento
}

const PATRON_SVG_INSEGURO = /<\s*(script|foreignObject|iframe|object|embed)\b|\son[a-z]+\s*=|javascript:|data:text\/html/i

export function esSvgInlineSeguro(svg: string): boolean {
  return /^\s*<svg[\s>]/i.test(svg) && !PATRON_SVG_INSEGURO.test(svg)
}

export function resolverUrlRecurso(recurso: string): string {
  const limpio = recurso.trim()
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|\.{1,2}\/)/i.test(limpio)) return limpio
  const base = import.meta.env.BASE_URL || '/'
  const baseConBarra = base.endsWith('/') ? base : `${base}/`
  return `${baseConBarra}${limpio.replace(/^\.?\//, '')}`
}

export function crearMedioSvg(recurso: string | undefined, etiqueta: string, clase: string): HTMLElement {
  const contenedor = crear('div', { class: clase, role: 'img', 'aria-label': etiqueta })
  const limpio = recurso?.trim()
  if (limpio && esSvgInlineSeguro(limpio)) {
    contenedor.innerHTML = limpio
    const svg = contenedor.querySelector('svg')
    svg?.setAttribute('aria-hidden', 'true')
    svg?.setAttribute('focusable', 'false')
    return contenedor
  }
  if (limpio && !limpio.startsWith('<')) {
    contenedor.append(crear('img', { src: resolverUrlRecurso(limpio), alt: '', loading: 'lazy', decoding: 'async' }))
    return contenedor
  }
  contenedor.classList.add(`${clase}--vacio`)
  contenedor.append(crear('span', { class: 'ficha__figura-letra', 'aria-hidden': 'true' }, etiqueta.replace(/^Figura de cartulina de\s+/i, '').charAt(0).toUpperCase() || '?'))
  return contenedor
}
