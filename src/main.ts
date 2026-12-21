// Base visible del mapa de España 3D (#8 y primera entrega de #9).
//
// Escena Three.js con las 17 comunidades + Ceuta y Melilla extruidas como
// piezas de cartulina, pulsables con ratón/táctil y también desde la lista
// accesible de botones. Al seleccionar se abre la ficha (#16) con los datos
// reales de datos/comunidades.json (#15).
//
// Contornos provisionales simplificados (src/mapa/contornos.ts) hasta que
// llegue el GeoJSON oficial de #4. MiMo queda relevado en esta base por
// decisión de Alberto (21-12-2026); ver #8 y #13.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { crearFichaComunidad, fuenteDesdeLista } from './ficha/index.js';
import { CONTORNOS, proyectar } from './mapa/contornos.js';
import datosComunidades from '../datos/comunidades.json';
import './estilos.css';
import './ficha/ficha.css';

const contenedorMapa = document.querySelector<HTMLElement>('#mapa');
const contenedorFicha = document.querySelector<HTMLElement>('#ficha');
const lista = document.querySelector<HTMLElement>('#lista-comunidades');
const estado = document.querySelector<HTMLElement>('#estado');

if (!contenedorMapa || !contenedorFicha || !lista || !estado) {
  throw new Error('Falta algún contenedor del mapa en index.html');
}

const nombres = new Map(CONTORNOS.map((c) => [c.id, c.nombre]));
const botones = new Map<string, HTMLButtonElement>();
let seleccionada: string | null = null;

// La ficha se crea antes que la escena para que la lista funcione
// aunque WebGL no esté disponible.
const ficha = crearFichaComunidad({
  contenedor: contenedorFicha,
  fuente: fuenteDesdeLista(datosComunidades),
  seleccionInicial: 'navarra',
  onAbrir: (comunidad) => marcarSeleccion(comunidad.id),
  onNavegar: (comunidad) => marcarSeleccion(comunidad.id),
  onCerrar: () => marcarSeleccion(null),
  onError: (_error, id) => {
    estado!.textContent = `No se pudo abrir la ficha de ${nombres.get(id) ?? id}.`;
  },
});

function marcarSeleccion(id: string | null): void {
  seleccionada = id;
  for (const [botonId, boton] of botones) {
    boton.setAttribute('aria-pressed', String(botonId === id));
  }
  estado!.textContent = id
    ? `Comunidad seleccionada: ${nombres.get(id) ?? id}.`
    : 'Pulsa una comunidad del mapa o de la lista para ver su ficha.';
}

function seleccionar(id: string): void {
  marcarSeleccion(id);
  void ficha.seleccionar(id);
}

for (const contorno of CONTORNOS) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.textContent = contorno.nombre;
  boton.setAttribute('aria-pressed', 'false');
  boton.addEventListener('click', () => seleccionar(contorno.id));
  botones.set(contorno.id, boton);
  lista.append(boton);
}

marcarSeleccion('navarra');

interface Pieza {
  id: string;
  grupo: THREE.Group;
  materiales: THREE.MeshStandardMaterial[];
  alturaObjetivo: number;
}

const piezas: Pieza[] = [];
const mallasPulsables: THREE.Mesh[] = [];

function crearPieza(contorno: (typeof CONTORNOS)[number]): Pieza {
  const grupo = new THREE.Group();
  const materiales: THREE.MeshStandardMaterial[] = [];
  const color = new THREE.Color(contorno.color);

  for (const poligono of contorno.poligonos) {
    const forma = new THREE.Shape();
    poligono.forEach((punto, indice) => {
      const [x, y] = proyectar(contorno.id, punto);
      if (indice === 0) forma.moveTo(x, y);
      else forma.lineTo(x, y);
    });
    forma.closePath();

    const geometria = new THREE.ExtrudeGeometry(forma, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 1,
    });
    const material = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.85,
      metalness: 0,
    });
    const malla = new THREE.Mesh(geometria, material);
    malla.castShadow = true;
    malla.receiveShadow = true;
    malla.userData['id'] = contorno.id;
    grupo.add(malla);
    materiales.push(material);
    mallasPulsables.push(malla);

    // Borde de tinta, como el contorno dibujado de una pieza de papel.
    const puntosBorde = poligono.map((punto) => {
      const [x, y] = proyectar(contorno.id, punto);
      return new THREE.Vector3(x, y, 0.32);
    });
    const borde = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(puntosBorde),
      new THREE.LineBasicMaterial({ color: 0x22304a, transparent: true, opacity: 0.55 }),
    );
    grupo.add(borde);
  }

  // Madrid va ligeramente por encima para poder pulsarla dentro de la meseta.
  if (contorno.id === 'madrid') grupo.position.z = 0.04;

  return { id: contorno.id, grupo, materiales, alturaObjetivo: 0 };
}

function iniciarEscena(): void {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch {
    contenedorMapa!.innerHTML =
      '<p class="sin-webgl">Este navegador no ha podido iniciar WebGL, así que el mapa 3D no se puede dibujar aquí. La lista de comunidades y la ficha siguen funcionando.</p>';
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  contenedorMapa!.append(renderer.domElement);

  const rotulo = document.createElement('div');
  rotulo.className = 'rotulo';
  rotulo.hidden = true;
  contenedorMapa!.append(rotulo);

  const escena = new THREE.Scene();
  escena.background = new THREE.Color(0xa8d8e8);

  const camara = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camara.position.set(0.2, -5.8, 16.2);

  const controles = new OrbitControls(camara, renderer.domElement);
  controles.target.set(0.2, -1.05, 0);
  controles.enableDamping = true;
  controles.dampingFactor = 0.08;
  controles.minDistance = 7;
  controles.maxDistance = 24;
  controles.maxPolarAngle = Math.PI * 0.72;
  controles.enablePan = false;

  escena.add(new THREE.AmbientLight(0xffffff, 0.95));
  const sol = new THREE.DirectionalLight(0xffffff, 1.6);
  sol.position.set(-6, 4, 10);
  sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048);
  escena.add(sol);

  // Base de papel/mar sobre la que se apoyan las piezas.
  const base = new THREE.Mesh(
    new THREE.PlaneGeometry(15.5, 11.5),
    new THREE.MeshStandardMaterial({ color: 0xbfe0ec, roughness: 1 }),
  );
  base.position.set(0.2, -0.9, -0.06);
  base.receiveShadow = true;
  escena.add(base);

  // Recuadro inset de Canarias, como en los mapas escolares.
  const inset = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-5.35, -4.55, 0.02),
      new THREE.Vector3(-2.05, -4.55, 0.02),
      new THREE.Vector3(-2.05, -6.0, 0.02),
      new THREE.Vector3(-5.35, -6.0, 0.02),
    ]),
    new THREE.LineBasicMaterial({ color: 0x22304a, transparent: true, opacity: 0.6 }),
  );
  escena.add(inset);

  for (const contorno of CONTORNOS) {
    const pieza = crearPieza(contorno);
    piezas.push(pieza);
    escena.add(pieza.grupo);
  }

  const raycaster = new THREE.Raycaster();
  const puntero = new THREE.Vector2();
  let sobrevolada: string | null = null;
  let inicioPulsacion: { x: number; y: number } | null = null;

  function idBajoPuntero(evento: PointerEvent): string | null {
    const rect = renderer.domElement.getBoundingClientRect();
    puntero.x = ((evento.clientX - rect.left) / rect.width) * 2 - 1;
    puntero.y = -((evento.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(puntero, camara);
    const impactos = raycaster.intersectObjects(mallasPulsables, false);
    const id = impactos[0]?.object.userData['id'];
    return typeof id === 'string' ? id : null;
  }

  renderer.domElement.addEventListener('pointermove', (evento) => {
    sobrevolada = idBajoPuntero(evento);
    renderer.domElement.style.cursor = sobrevolada ? 'pointer' : 'grab';
    if (sobrevolada) {
      const rect = contenedorMapa!.getBoundingClientRect();
      rotulo.textContent = nombres.get(sobrevolada) ?? sobrevolada;
      rotulo.style.left = `${evento.clientX - rect.left}px`;
      rotulo.style.top = `${evento.clientY - rect.top}px`;
      rotulo.hidden = false;
    } else {
      rotulo.hidden = true;
    }
  });

  renderer.domElement.addEventListener('pointerdown', (evento) => {
    inicioPulsacion = { x: evento.clientX, y: evento.clientY };
  });

  renderer.domElement.addEventListener('pointerup', (evento) => {
    if (!inicioPulsacion) return;
    const distancia = Math.hypot(
      evento.clientX - inicioPulsacion.x,
      evento.clientY - inicioPulsacion.y,
    );
    inicioPulsacion = null;
    // Si ha arrastrado, era girar el mapa, no seleccionar.
    if (distancia > 6) return;
    const id = idBajoPuntero(evento);
    if (id) seleccionar(id);
  });

  renderer.domElement.addEventListener('pointerleave', () => {
    sobrevolada = null;
    rotulo.hidden = true;
  });

  function redimensionar(): void {
    const ancho = contenedorMapa!.clientWidth;
    const alto = Math.max(contenedorMapa!.clientHeight, 560);
    renderer.setSize(ancho, alto);
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
  }

  new ResizeObserver(redimensionar).observe(contenedorMapa!);
  redimensionar();

  const reloj = new THREE.Clock();
  function animar(): void {
    requestAnimationFrame(animar);
    const delta = Math.min(reloj.getDelta(), 0.05);
    for (const pieza of piezas) {
      pieza.alturaObjetivo =
        pieza.id === seleccionada ? 0.45 : pieza.id === sobrevolada ? 0.18 : 0;
      const baseZ = pieza.id === 'madrid' ? 0.04 : 0;
      pieza.grupo.position.z +=
        (baseZ + pieza.alturaObjetivo - pieza.grupo.position.z) *
        Math.min(1, delta * 10);
      const brillo =
        pieza.id === seleccionada ? 0.12 : pieza.id === sobrevolada ? 0.05 : 0;
      for (const material of pieza.materiales) {
        material.emissive.setScalar(brillo);
      }
    }
    controles.update();
    renderer.render(escena, camara);
  }
  animar();
}

iniciarEscena();
