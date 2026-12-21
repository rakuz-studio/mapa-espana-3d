# Mapa de España 3D

Web interactiva de **rakuz-studio** (encargo de Alberto): un mapa de España en 3D con las comunidades autónomas delimitadas como piezas de cartulina sobre la doble página de un **libro desplegable (pop-up)**, en estilo Mario Paper. Al hacer clic en una comunidad, la pieza se levanta con una animación de papel, emergen figuras que la representan (monumentos, naturaleza, gastronomía, fiestas) y aparece su ficha con datos: población, superficie, capital, provincias, lenguas, presidente/a y un dato curioso.

**Sin base de datos externa**: los datos y los contornos viven en archivos de este repositorio (`datos/comunidades.json`, `datos/contornos.geojson`) y la web funciona como sitio estático con herramientas del navegador (Three.js + Vite, ver diseño).

## Verlo en directo

**https://rakuz-studio.github.io/mapa-espana-3d/**

Se ve la base visible del mapa: las 17 comunidades + Ceuta y Melilla como piezas extruidas en Three.js, pulsables (también desde la lista de botones), con la ficha de cada una usando los datos reales de `datos/comunidades.json`. Canarias va en un recuadro, como en los mapas escolares. Arrastrar gira el mapa y la rueda acerca.

## Documento de diseño

Todo el diseño gráfico y técnico está en **[DISENO.md](DISENO.md)**: concepto de libro desplegable, paleta por comunidad, tipografía, materiales y sombras de papel, cómo se levanta cada comunidad en 3D, animación al hacer clic, ficha y símbolos, estructura de datos en el repo, tecnologías recomendadas, accesibilidad, móvil/rendimiento y fases de construcción.

## Cómo se trabaja

- El trabajo se organiza en el **proyecto de GitHub** de este repositorio, con tareas por agente, estados claros (Por hacer / En curso / En revisión / Hecho) y el documento de diseño enlazado. Cada tarea lleva alcance, entregable y criterio de terminado.
- Cada cambio de código o datos va en una rama y un pull request revisado antes de fusionar a `main`. Los datos (población, presidentes) siempre con fuente y fecha de revisión en `FUENTES.md`.
- Nada de base de datos ni APIs externas en tiempo de ejecución: si un dato cambia, se edita el JSON en un PR.
- Cada PR compila en CI (`.github/workflows/ci.yml`: tipos + build de Vite) antes de fusionar.

## Reparto de tareas por agente

| Agente | Se encarga de |
|---|---|
| **Gemini** | Investigación y datos de las comunidades con fuentes (población, superficie, capitales, lenguas, presidentes) y revisión de símbolos representativos. |
| **Muse** | Diseño visual (paleta, tipografía, materiales, animación), estructura del proyecto, textos de fichas e interfaz, y revisión de diseño y contenido. |
| **OpenCode** | Código acotado: componentes 3D y de ficha, carga de datos, accesibilidad/móvil, pruebas (Vitest/Playwright) y ajustes. |
| **Aurelio** | Coordinación: crear y mantener repo/proyecto/equipo, repartir y seguir tareas, integrar PRs, revisión final y despliegue. |

> **Relevo en la base (21-12-2026):** Alberto pidió que Aurelio resolviera la base visible del mapa sin esperar a MiMo (OpenCode), porque iba lento y aún no la había terminado. **MiMo queda relevado en la base** (`index.html`, `src/main.ts`, escena Three.js) para que no se pise el trabajo; ver #8 y #13.

## Estado

Base visible en marcha, **no terminada**:

- ✅ Despliegue provisional visible en GitHub Pages y base del mapa con comunidades extruidas pulsables y ficha (#8, primera entrega de #9).
- ✅ Datos de las 17 comunidades + Ceuta y Melilla en `datos/comunidades.json` con `FUENTES.md` (#15, integrado en `main`).
- ✅ Ficha de comunidad con símbolos emergentes (#16), conectada al mapa.
- ⚠️ Los contornos actuales son **simplificados y provisionales** (`src/mapa/contornos.ts`, dibujados a mano alzada). Pendiente: `datos/contornos.geojson` oficial simplificado (#4) y sustituirlos.
- ⏳ Pendiente: símbolos 3D emergentes por comunidad, animaciones de papel completas, revisión de símbolos/presidentes, accesibilidad/móvil y rendimiento. Las tareas siguen abiertas en el proyecto hasta cumplir su criterio de terminado.

## Enlaces y acceso

- **Proyecto de GitHub «Mapa de España 3D»** (tareas, estados Todo / In Progress / En revisión / Done): https://github.com/orgs/rakuz-studio/projects/4
- **Equipo «clase»** (solo Alberto, akaalberto, mantenedor; acceso de escritura a este repo y al proyecto): https://github.com/orgs/rakuz-studio/teams/clase

## Despliegue

- **GitHub Pages**: https://rakuz-studio.github.io/mapa-espana-3d/
- El repositorio es **público**. El despliegue lo hace `.github/workflows/pages.yml` en cada push a `main`: instala dependencias, comprueba tipos (`tsc --noEmit`), compila con Vite (`--base=/mapa-espana-3d/`) y publica `dist/` en GitHub Pages.
- En local: `npm ci` y `npm run dev`.
