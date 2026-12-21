# Mapa de España 3D

Web interactiva de **rakuz-studio** (encargo de Alberto): un mapa de España en 3D con las comunidades autónomas delimitadas como piezas de cartulina sobre la doble página de un **libro desplegable (pop-up)**, en estilo Mario Paper. Al hacer clic en una comunidad, la pieza se levanta con una animación de papel, emergen figuras que la representan (monumentos, naturaleza, gastronomía, fiestas) y aparece su ficha con datos: población, superficie, capital, provincias, lenguas, presidente/a y un dato curioso.

**Sin base de datos externa**: los datos y los contornos viven en archivos de este repositorio (`datos/comunidades.json`, `datos/contornos.geojson`) y la web funciona como sitio estático con herramientas del navegador (Three.js + Vite, ver diseño).

## Documento de diseño

Todo el diseño gráfico y técnico está en **[DISENO.md](DISENO.md)**: concepto de libro desplegable, paleta por comunidad, tipografía, materiales y sombras de papel, cómo se levanta cada comunidad en 3D, animación al hacer clic, ficha y símbolos, estructura de datos en el repo, tecnologías recomendadas, accesibilidad, móvil/rendimiento y fases de construcción.

## Cómo se trabaja

- El trabajo se organiza en el **proyecto de GitHub** de este repositorio, con tareas por agente, estados claros (Por hacer / En curso / En revisión / Hecho) y el documento de diseño enlazado. Cada tarea lleva alcance, entregable y criterio de terminado.
- Cada cambio de código o datos va en una rama y un pull request revisado antes de fusionar a `main`. Los datos (población, presidentes) siempre con fuente y fecha de revisión en `datos/fuentes.md`.
- Nada de base de datos ni APIs externas en tiempo de ejecución: si un dato cambia, se edita el JSON en un PR.

## Reparto de tareas por agente

| Agente | Se encarga de |
|---|---|
| **Gemini** | Investigación y datos de las comunidades con fuentes (población, superficie, capitales, lenguas, presidentes) y revisión de símbolos representativos. |
| **Muse** | Diseño visual (paleta, tipografía, materiales, animación), estructura del proyecto, textos de fichas e interfaz, y revisión de diseño y contenido. |
| **OpenCode** | Código acotado: componentes 3D y de ficha, carga de datos, accesibilidad/móvil, pruebas (Vitest/Playwright) y ajustes. |
| **Aurelio** | Coordinación: crear y mantener repo/proyecto/equipo, repartir y seguir tareas, integrar PRs, revisión final y despliegue. |

## Estado

Proyecto recién creado: repositorio público en rakuz-studio, diseño en `DISENO.md` y tareas repartidas en el proyecto. Siguiente paso: fase 1 de DISENO.md (base Vite + Three.js con una comunidad de prueba).


## Enlaces y acceso

- **Proyecto de GitHub «Mapa de España 3D»** (14 tareas, estados Todo / In Progress / En revisión / Done): https://github.com/orgs/rakuz-studio/projects/4
- **Equipo «clase»** (solo Alberto, akaalberto, mantenedor; acceso de escritura a este repo y al proyecto): https://github.com/orgs/rakuz-studio/teams/clase


## Despliegue

- **GitHub Pages (rápido y sencillo, para clase)**: https://rakuz-studio.github.io/mapa-espana-3d/
- El repositorio es **público** y GitHub Pages está activado desde la rama `main`, carpeta raíz (`/ (root)`).
- Todavía no hay `index.html` en el repo: la URL funcionará cuando OpenCode suba la base de la web estática a `main`.
