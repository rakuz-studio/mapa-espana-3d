import ejemplo from '../../../datos/ejemplo-comunidades.json'
import { crearFichaComunidad, fuenteDesdeLista } from '../index'
import type { EstadoFicha, FuenteComunidades } from '../tipos'
import './ejemplo.css'

const contenedor = document.querySelector<HTMLElement>('#ficha')
const estadoActual = document.querySelector<HTMLElement>('#estado-actual')
const cargaLenta = document.querySelector<HTMLInputElement>('#carga-lenta')

if (contenedor && estadoActual) {
  const fuenteBase = fuenteDesdeLista(ejemplo)
  const fuente: FuenteComunidades = {
    listar: () => fuenteBase.listar(),
    async cargar(id) {
      if (cargaLenta?.checked) await new Promise((resolver) => setTimeout(resolver, 900))
      return fuenteBase.cargar(id)
    },
  }

  const ficha = crearFichaComunidad({
    contenedor,
    fuente,
    onEstado(estado: EstadoFicha, comunidad) {
      estadoActual.textContent = comunidad ? `${estado} · ${comunidad.id}` : estado
      contenedor.dataset.estado = estado
    },
  })

  document.querySelector('#btn-navarra')?.addEventListener('click', () => {
    void ficha.seleccionar('navarra')
  })
  document.querySelector('#btn-andalucia')?.addEventListener('click', () => {
    void ficha.seleccionar('andalucia')
  })
  document.querySelector('#btn-cerrar')?.addEventListener('click', () => {
    ficha.cerrar()
  })

  void ficha.seleccionar('navarra')
}
