# Mapa de España 3D — Diseño gráfico y técnico

> Proyecto de rakuz-studio encargado por Alberto. Web interactiva con un mapa de España en 3D, comunidades autónomas delimitadas y levantadas como piezas de papel, estilo Mario Paper / libro desplegable (pop-up). Sin base de datos externa: todo vive en archivos del propio repositorio y se ejecuta con herramientas del navegador.

## 1. Concepto visual: libro desplegable de papel

- La escena es una **doble página abierta** de un libro infantil: fondo de papel crema con textura sutil de fibra, lomo central apenas insinuado y bordes de página con sombra suave.
- Sobre la página, la península, Baleares, Canarias, Ceuta y Melilla aparecen como **piezas recortadas de cartulina** con grosor, apoyadas sobre la página como en un diorama desplegable. Canarias se presenta en su recuadro clásico de mapa escolar, también de papel, para no deformar la escala; Ceuta y Melilla como dos pestañas pequeñas en el borde inferior.
- Cada comunidad es una pieza independiente con su color, su contorno troquelado (borde blanco de 2–3 px como pegatina) y una ligera rotación inicial (-0,5° a 0,5°) para que parezca pegada a mano.
- Al pasar el ratón, la pieza se despega un poco (sube 4 px, sombra más difusa, cursor de mano). Al hacer clic, se levanta del todo (ver §5) y emergen sus símbolos.
- Elementos decorativos de papel: nubes planas con sombra, sol recortado en una esquina, olas de cartulina azul en el mar, brújula dibujada, título como rótulo de cartulina con letras recortadas. Nada fotorrealista: todo plano, con contorno y sombra de papel.

## 2. Paleta

Base papel: crema `#FFF6E5`, papel sombra `#F3E5C8`, tinta `#2B2B3A`, borde pegatina `#FFFFFF`.

Una familia por comunidad (colores vivos pero de cartulina, nunca neón), agrupados por vecindad para que no se confundan limítrofes. Ejemplos de partida (a cerrar en la tarea de diseño):

| Comunidad | Color base | Acento |
|---|---|---|
| Galicia | `#4FA3A5` | `#2F6F73` |
| Asturias | `#5B8DEF` | `#3563B8` |
| Cantabria | `#7FB069` | `#4E7A3E` |
| País Vasco | `#E4572E` | `#A93B1B` |
| Navarra | `#F2B134` | `#C07F12` |
| La Rioja | `#9B5DE5` | `#6D3BB0` |
| Aragón | `#EF476F` | `#B81E4B` |
| Cataluña | `#FFD166` | `#D9A404` |
| Castilla y León | `#C97B4A` | `#8F5228` |
| Madrid | `#E63946` | `#A31E2B` |
| Castilla-La Mancha | `#E9C46A` | `#B98F2E` |
| Extremadura | `#6A994E` | `#43662E` |
| C. Valenciana | `#F4842C` | `#BC5A12` |
| Murcia | `#F15BB5` | `#B72E83` |
| Andalucía | `#2A9D8F` | `#17695F` |
| Baleares | `#00B4D8` | `#0077A3` |
| Canarias | `#FF9F1C` | `#C96F00` |
| Ceuta / Melilla | `#8D99AE` | `#5C677D` |

Regla de contraste: texto sobre pieza solo si supera 4.5:1; en caso contrario, etiqueta en tarjeta blanca de papel.

## 3. Tipografía

- Titulares y rótulos: fuente redonda y juguetona tipo **Baloo 2** o **Fredoka** (Google Fonts, con `font-display: swap`), peso 600–700, leve rotación en el título principal.
- Texto y datos: **Nunito** o **Atkinson Hyperlegible** (legibilidad y accesibilidad), 400/700.
- Cifras de población con tabular-nums para que no bailen al cambiar de ficha.
- Sin fuentes de sistema para titulares: el carácter de libro infantil lo da la tipografía.

## 4. Materiales y sombras

- Material principal: `MeshStandardMaterial` (o Lambert si rinde mal) con rugosidad alta (0.9) y sin metalicidad: cartulina mate. Textura de papel generada por canvas (ruido suave) reutilizada en todas las piezas, no imágenes pesadas.
- Cantos de la pieza en tono más oscuro del color base (como el corte de la cartulina) y cara superior lisa.
- Sombras: una luz direccional cálida desde arriba-izquierda con sombra suave (PCFSoft, mapa 2048 en escritorio, 1024 en móvil) + luz ambiental/hemisférica para que ningún color se apague. Sombra de contacto falsa (plano con degradado) bajo la pieza levantada para reforzar el efecto pop-up.
- Fondo mar: papel azul claro con olas recortadas en capas (planos con forma de onda) que se mueven muy despacio.

## 5. Cómo se levanta cada comunidad en 3D

- Geometría: contorno real de cada comunidad (GeoJSON simplificado, ver §8) convertido a `THREE.Shape` y extruido con `ExtrudeGeometry` (profundidad ≈ 0.18 unidades, bisel pequeño 0.02 para el borde troquelado). Proyección: lon/lat a plano con corrección de latitud media; escala única para península y Baleares, Canarias en recuadro con su propia escala declarada.
- Reposo: la pieza yace sobre la página (z = 0), con su color y, opcionalmente, su nombre en etiqueta de papel si cabe.
- Hover/foco: sube 0.06 unidades en 180 ms con easing `easeOutCubic`, sombra se difumina, contorno blanco se engrosa visualmente (escala 1.01).
- **Clic (selección)**: animación de despliegue en 3 tiempos (≈900 ms total):
  1. La pieza se levanta y gira levemente hacia la cámara (rotación X -12°, z +0.55) como si una pestaña de papel la empujara desde el lomo, con leve rebote `easeOutBack`.
  2. Los símbolos de la comunidad (3–5 figuras planas de papel montadas en pestañas, tipo standees) emergen escalonados cada 90 ms: suben, se enderezan y hacen un pequeño balanceo (rotación Z ±3° amortiguada).
  3. Entra la ficha de datos (§6) como tarjeta de papel que se desliza desde la derecha (o desde abajo en móvil) con sombra y chincheta decorativa.
- Las demás piezas bajan a reposo y se atenúan al 55 % de saturación para dar foco sin desaparecer. Clic en el mar o en «Cerrar» repliega todo con la animación inversa (600 ms).
- Cámara: perspectiva suave (fov 35), ligera inclinación; al seleccionar, un leve desplazamiento (parallax) hacia la comunidad, sin zoom brusco. Arrastrar rota la vista unos grados (limitado a ±18°) para sentir el 3D sin perder el mapa; rueda/pellizco hace zoom limitado.

## 6. Ficha de cada comunidad

Tarjeta de papel con:

- Nombre oficial y nombre corto, capital autonómica.
- **Símbolos representativos** (3–5 figuras emergentes + lista en la ficha): monumento o lugar, naturaleza/fauna, gastronomía, fiesta o tradición, personaje o elemento cultural. Ejemplos a validar por investigación: Galicia — catedral de Santiago, pulpo, rías; Andalucía — Alhambra, olivo, flamenco; Cataluña — Sagrada Familia, castells, calçots; Madrid — Puerta de Alcalá / oso y madroño, bocadillo de calamares; Canarias — Teide, drago, papas arrugadas. Evitar tópicos ofensivos y símbolos partidistas; cada símbolo con una frase breve de por qué representa a la comunidad.
- **Datos**: población (con año y fuente, INE), superficie km², densidad, nº de provincias, capital, lenguas oficiales si aplica, **presidente/a de la comunidad** (nombre, partido y desde cuándo, con fecha de revisión: es el dato que más caduca), gentilicio y un dato curioso verificado.
- Bandera autonómica simplificada en SVG propio (sin copiar imágenes con derechos) como pegatina en la esquina de la tarjeta.
- Botones «Anterior / Siguiente comunidad» para recorrer el libro como páginas.

## 7. Animación: principios

- Todo movimiento es de papel: rebote leve, balanceo, nada de elasticidades exageradas ni giros 3D completos.
- Duraciones: hover 180 ms, despliegue 900 ms, repliegue 600 ms, entrada de símbolos escalonada 90 ms.
- Librería de animación: **GSAP** (timelines y easings) o, si se quiere cero dependencias, un pequeño tween propio con `requestAnimationFrame`. Decisión en fase 1; preferencia inicial GSAP por fiabilidad.
- `prefers-reduced-motion`: sin rebote ni balanceo, cambios instantáneos o fundidos de 150 ms, cámara fija.

## 8. Datos sin base de datos externa

Todo en el repo, versionado y revisable en pull requests:

```
datos/
  comunidades.json      # ficha completa de las 17 CC. AA. + Ceuta y Melilla
  contornos.geojson     # límites simplificados (fuente: IGN / datos abiertos, licencia citada)
  fuentes.md            # de dónde sale cada dato, fecha de consulta y revisión
src/
  ...                   # código de la web
public/
  simbolos/             # SVG propios de símbolos y banderas simplificadas
```

- `comunidades.json`: un objeto por comunidad con `id`, `nombre`, `capital`, `poblacion {valor, anio, fuente}`, `superficie_km2`, `provincias[]`, `lenguas[]`, `presidente {nombre, partido, desde, revisado}`, `simbolos[{nombre, tipo, descripcion, svg}]`, `color`, `dato_curioso`, `fuentes[]`.
- El navegador carga el JSON/GeoJSON con `fetch` desde el mismo sitio (o importado en el bundle). Sin API, sin claves, sin servidor: funciona como web estática (GitHub Pages u hosting estático) e incluso abriendo el build local.
- Actualizar datos = editar el JSON en un PR con fuente y fecha; la revisión de presidentes/población se hace al menos una vez al año (tarea recurrente en el proyecto).
- GeoJSON simplificado (topojson-simplify o mapshaper) para que pese poco (< 300 KB) manteniendo reconocibles los contornos.

## 9. Tecnologías de navegador recomendadas

- **3D: Three.js** (WebGL) — extrusión de formas, sombras suaves, raycasting para clic/hover. Alternativa ligera si se descarta WebGL: CSS 3D transforms + SVG, pero se pierde el grosor real de cartulina; Three.js es la recomendada.
- **Build: Vite** + TypeScript (o JavaScript con tipos JSDoc si se prefiere simplicidad). Sin framework pesado: la escena es un canvas y la ficha un componente; si crece, valorar Preact/Svelte. Decisión en fase 1.
- Animación: GSAP. Iconos/símbolos: SVG propios inline.
- Pruebas: Vitest para datos/lógica (validar `comunidades.json` contra un esquema) y Playwright para humo (carga, clic en una comunidad, ficha visible) en escritorio y móvil.
- Calidad: ESLint + Prettier; despliegue estático (GitHub Pages) desde `main`.

## 10. Accesibilidad

- El canvas no es la única vía: lista/buscador de comunidades en HTML (botones reales) que selecciona lo mismo que el clic 3D; navegación completa por teclado (Tab + Enter, flechas entre comunidades, Esc cierra).
- Ficha en HTML semántico (`article`, encabezados, lista de datos), foco gestionado al abrir/cerrar, `aria-live` anuncia la comunidad seleccionada.
- Contraste AA, foco visible con contorno de papel, objetivos táctiles ≥ 44 px, texto alternativo y descripción de cada símbolo.
- `prefers-reduced-motion` respetado (§7); opción de pausar el movimiento decorativo (olas/nubes).

## 11. Móvil y rendimiento

- Diseño responsive: mapa a pantalla completa, ficha como hoja inferior deslizable, símbolos algo más pequeños, cámara más alejada en vertical.
- Rendimiento: geometrías extruidas una sola vez y reutilizadas, materiales compartidos por color, texturas por canvas, `devicePixelRatio` limitado a 2 (1.5 en móvil), sombras 1024 en móvil, pausa de render cuando la pestaña no se ve o no hay animación (render bajo demanda).
- Presupuesto: JS inicial < 350 KB gzip (Three.js incluido), datos < 300 KB, primera pintura útil < 2,5 s en 4G. Fallback sin WebGL: mapa SVG plano clicable con la misma ficha.

## 12. Fases de construcción

1. **Base**: repo, Vite + Three.js, página/libro, una comunidad extruida de prueba, cámara y luz. Decisión GSAP/framework.
2. **Mapa completo**: 17 CC. AA. + Ceuta y Melilla extruidas desde GeoJSON, colores, hover y selección con despliegue (§5).
3. **Datos y símbolos**: `comunidades.json` completo con fuentes, SVG de símbolos y banderas, ficha HTML.
4. **Pulido visual**: textura de papel, olas/nubes/sol, tipografía, microanimaciones, sonido opcional de papel (apagado por defecto).
5. **Accesibilidad y móvil**: lista alternativa, teclado, reduced-motion, hoja inferior, fallback SVG.
6. **Pruebas y despliegue**: Vitest + Playwright, presupuesto de rendimiento, GitHub Pages, revisión final de datos (presidente/población con fecha).

## 13. Reparto de trabajo

Ver README y el proyecto de GitHub: Gemini investiga datos y símbolos con fuentes; Muse diseña, estructura y revisa textos; OpenCode implementa código acotado y pruebas; Aurelio coordina, integra y revisa. Cada tarea del proyecto lleva alcance, entregable y criterio de terminado.
