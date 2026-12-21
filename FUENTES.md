# Fuentes y verificación de datos — Mapa de España 3D

> Registro oficial de fuentes enlazadas de todos los datos contenidos en [`datos/comunidades.json`](datos/comunidades.json) y [`datos/resumen-espana.json`](datos/resumen-espana.json).
> **Fecha de comprobación general:** `2026-12-21` · **Entidades cubiertas:** 17 comunidades autónomas + 2 ciudades autónomas (19 fichas completas).

## 1. Fuentes generales oficiales

| Ámbito | Organismo / Operación | Fecha de referencia / revisión | Comprobado | Enlace oficial |
|---|---|---|---|---|
| **Población (19 entidades y total España: 49.618.622 hab.)** | Instituto Nacional de Estadística (INE) — *Censo Anual de Población 2021-2026* (tabla `67988`: Población según comunidad autónoma y provincia y sexo) | `2026-01-01` (actualización INE `2026-11-24`) | `2026-12-21` | [INE tabla 67988](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) · [API INE Tempus](https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/67988?nult=2) |
| **Superficie (km²) y códigos territoriales (total suma 19 entidades: 506.020,70 km²)** | Instituto Geográfico Nacional (IGN) — *Información Geográfica Destacada: Comunidades autónomas* (BDDAE / NGMEP, licencia **CC BY 4.0 ign.es, 2025**) | Revisión IGN `2025-10-23` | `2026-12-21` | [IGN_INFOGEO_CCAA.xlsx](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) · [Portal IGN](https://www.ign.es/web/ign/portal/comunidades-autonomas) |
| **Denominación oficial de provincias (50 provincias + 2 ciudades autónomas)** | Instituto Geográfico Nacional (IGN) — *Información Geográfica Destacada: Provincias* (BDDAE / NGMEP, **CC BY 4.0 ign.es, 2025**) | Revisión IGN `2025-10-23` | `2026-12-21` | [IGN_INFOGEO_PROVINCIAS.xlsx](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_PROVINCIAS.xlsx) |
| **Presidentes/as actuales** | Boletín Oficial del Estado (BOE) — Reales Decretos de nombramiento vigentes + portales autonómicos | Vigentes a `2026-12-21` | `2026-12-21` | Ver sección 2 (enlace directo al BOE en cada entidad) |
| **Estatutos, capitales y lenguas cooficiales** | Constitución Española (art. 3) y Estatutos de Autonomía consolidados en el BOE | Texto consolidado vigente | `2026-12-21` | Ver sección 2 (enlace directo a cada Estatuto en el BOE) |
| **Patrimonio, parques nacionales, DOP/IGP y fiestas** | UNESCO (WHC / ICH), Ministerio de Cultura, MITECO, MAPA, CSIC, BOE y portales oficiales de turismo autonómico | Vigentes a `2026-12-21` | `2026-12-21` | Ver sección 2 (cada dato enlazado individualmente) |

### Notas metodológicas

- **Población:** Se utilizan cifras definitivas (`FK_TipoDato = 1`) del *Censo Anual de Población* a 1 de enero de 2026 (tabla `67988` del INE). La suma de las 17 comunidades y 2 ciudades autónomas coincide exactamente con el total nacional (`49.618.622`).
- **Superficie:** Se utilizan los valores exactos con dos decimales de la base cartográfica oficial del IGN (`IGN_INFOGEO_CCAA.xlsx`, revisión `2025-10-23`, BDDAE/NGMEP, licencia CC BY 4.0). La suma exacta de las 19 entidades es `506.020,70 km²` (puede diferir en unas decenas de km² respecto a la cifra histórica redondeada de `505.990 km²` de anuarios anteriores del INE por actualizaciones geométricas digitales).
- **Densidad:** `densidad_hab_km2` se calcula automáticamente como `poblacion.valor / superficie_km2` redondeado a 2 decimales.
- **Lenguas cooficiales:** Se distingue rigurosamente entre lenguas con estatus jurídico de **cooficialidad** (catalán en Cataluña e Illes Balears, occitano/aranés en Cataluña, valenciano en Comunitat Valenciana, gallego en Galicia, euskera en País Vasco y en la zona vascófona de Navarra) y las lenguas o modalidades lingüísticas con protección estatutaria sin cooficialidad (asturiano/bable, aragonés, catalán de Aragón, leonés, gallego en Castilla y León, modalidad andaluza y modalidades propias en Extremadura).

---

## 2. Fuentes detalladas por comunidad y ciudad autónoma

### 01. Andalucía (`andalucia`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 2/2007, de 19 de marzo (Estatuto de Autonomía para Andalucía)](https://www.boe.es/buscar/act.php?id=BOE-A-2007-5825) — Capital/sede: **Sevilla**. Provincias: Almería, Cádiz, Córdoba, Granada, Huelva, Jaén, Málaga, Sevilla. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **8.757.649 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **87.598,86 km²** (99,97 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Juan Manuel Moreno Bonilla** (PP) — Presidente de la Junta de Andalucía; en el cargo de forma ininterrumpida desde `2019-01-18` (mandato actual desde `2026-07-05`). Nombramiento: [Real Decreto 558/2026, de 3 de julio (BOE-A-2026-14503)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-14503) · [Portal institucional](https://www.juntadeandalucia.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **La Alhambra de Granada** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/314/).
  2. **Lince ibérico en Doñana** (`naturaleza`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/685/).
  3. **Flamenco** (`cultura`) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/flamenco-00363).
- **Plato típico:** **Gazpacho andaluz** — [Turismo de Andalucía (Junta de Andalucía)](https://www.andalucia.org/listing/gazpacho-andaluz/20480102/).
- **Fiesta principal:** **Feria de Abril de Sevilla** (Sevilla; Fiesta de Interés Turístico Internacional (BOE núm. 41, 16 de febrero de 1980)) — [BOE (BOE-A-1980-3772)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-1980-3772).
- **Dato curioso:** [MITECO — Red de Parques Nacionales (Sierra Nevada)](https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/sierra-nevada/valores-naturales/valores-naturales-medio-natural.html).

### 02. Aragón (`aragon`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 5/2007, de 20 de abril (Estatuto de Autonomía de Aragón)](https://www.boe.es/buscar/act.php?id=BOE-A-2007-8444) — Capital/sede: **Zaragoza**. Provincias: Huesca, Teruel, Zaragoza. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **1.383.146 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **47.739,65 km²** (28,97 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Jorge Antonio Azcón Navarro** (PP) — Presidente de Aragón; en el cargo de forma ininterrumpida desde `2023-08-11` (mandato actual desde `2026-04-30`). Nombramiento: [Real Decreto 367/2026, de 29 de abril (BOE-A-2026-9361)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-9361) · [Portal institucional](https://www.aragon.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Basílica de Nuestra Señora del Pilar** (`monumento`) — [Turismo de Aragón](https://www.turismodearagon.com/ficha/basilica-de-nuestra-senora-del-pilar-zaragoza/).
  2. **Parque Nacional de Ordesa y Monte Perdido** (`naturaleza`) — [MITECO — Red de Parques Nacionales](https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/ordesa.html).
  3. **La Jota aragonesa** (`tradicion`) — [BOE — Real Decreto 600/2023 (BOE-A-2023-16638)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-16638).
- **Plato típico:** **Ternasco de Aragón asado** — [MAPA — Calidad Diferenciada](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/carnes/igp_ternasco_aragon).
- **Fiesta principal:** **Fiestas del Pilar** (Zaragoza; Fiesta de Interés Turístico Internacional (Resolución de 23 de septiembre de 2019, BOE-A-2019-14399)) — [BOE (BOE-A-2019-14399)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2019-14399).
- **Dato curioso:** [MITECO — Red de Parques Nacionales (Ordesa y Monte Perdido)](https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/ordesa.html).

### 03. Principado de Asturias (`asturias`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 7/1981, de 30 de diciembre (Estatuto de Autonomía del Principado de Asturias)](https://www.boe.es/buscar/act.php?id=BOE-A-1982-634) — Capital/sede: **Oviedo**. Provincias: Asturias. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **1.022.524 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **10.605,70 km²** (96,41 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Adrián Barbón Rodríguez** (PSOE) — Presidente del Principado de Asturias; en el cargo de forma ininterrumpida desde `2019-07-20` (mandato actual desde `2023-07-27`). Nombramiento: [Real Decreto 693/2023, de 19 de julio (BOE-A-2023-16738)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-16738) · [Portal institucional](https://www.asturias.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Santa María del Naranco** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/312/).
  2. **Oso pardo cantábrico** (`naturaleza`) — [MITECO — Estrategia de conservación del oso pardo cantábrico](https://www.miteco.gob.es/es/biodiversidad/publicaciones/pbl-fauna-flora-estrategias-oso-cantabrico.html).
  3. **Cultura sidrera asturiana** (`gastronomia`) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/es/RL/cultura-de-la-sidra-asturiana-01959).
- **Plato típico:** **Fabada asturiana** — [MAPA — IGP Faba Asturiana](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/legumbres/igp_fabastur).
- **Fiesta principal:** **Descenso Internacional del Sella (Fiesta de las Piraguas)** (Arriondas y Ribadesella; Fiesta de Interés Turístico Internacional (BOE núm. 41, 16 de febrero de 1980)) — [BOE (BOE-A-1980-3772)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-1980-3772).
- **Dato curioso:** [MITECO — Red de Parques Nacionales (Picos de Europa)](https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/picos-europa/historia.html).

### 04. Illes Balears (`illes-balears`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 1/2007, de 28 de febrero (Estatuto de Autonomía de las Illes Balears)](https://www.boe.es/buscar/act.php?id=BOE-A-2007-4233) — Capital/sede: **Palma**. Provincias: Illes Balears. Lenguas cooficiales: catalán.
- **Población (2026, ref. `2026-01-01`):** **1.263.555 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **4.991,70 km²** (253,13 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Margarita Prohens Rigo** (PP) — Presidenta de las Illes Balears; en el cargo de forma ininterrumpida desde `2023-07-07` (mandato actual desde `2023-07-07`). Nombramiento: [Real Decreto 603/2023, de 6 de julio (BOE-A-2023-15738)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-15738) · [Portal institucional](https://www.caib.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Catedral de Santa María de Palma (La Seu)** (`monumento`) — [Turismo de las Illes Balears (AETIB)](https://www.illesbalears.travel/index.php/es/mallorca/catedral-la-seu-catedral-de-mallorca).
  2. **Praderas de Posidonia oceanica** (`naturaleza`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/417/).
  3. **Taula de la Menorca Talayótica** (`cultura`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/1528/).
- **Plato típico:** **Ensaimada de Mallorca** — [MAPA — Calidad Diferenciada](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/pana_paste/igp_ensaimada_mallorca).
- **Fiesta principal:** **El Canto de la Sibila (El Cant de la Sibil·la)** (Iglesias de Mallorca; Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO (2010)) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/chant-of-the-sybil-on-majorca-00360).
- **Dato curioso:** [CSIC](https://www.csic.es/es/actualidad-del-csic/descubren-que-la-posidonia-oceanica-es-la-especie-mas-longeva-de-la-biosfera).

### 05. Canarias (`canarias`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 1/2018, de 5 de noviembre (Estatuto de Autonomía de Canarias)](https://www.boe.es/buscar/act.php?id=BOE-A-2018-15138) — Capital/sede: **Santa Cruz de Tenerife y Las Palmas de Gran Canaria**. Provincias: Las Palmas, Santa Cruz de Tenerife. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **2.279.631 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **7.445,58 km²** (306,17 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Fernando Clavijo Batlle** (Coalición Canaria (CC)) — Presidente de Canarias; en el cargo de forma ininterrumpida desde `2023-07-14` (mandato actual desde `2023-07-14`). Nombramiento: [Real Decreto 644/2023, de 13 de julio (BOE-A-2023-16293)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-16293) · [Portal institucional](https://www.gobiernodecanarias.org) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Volcán del Teide** (`naturaleza`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/1258/).
  2. **San Cristóbal de La Laguna** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/929/).
  3. **Silbo Gomero** (`tradicion`) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/whistled-language-of-the-island-of-la-gomera-canary-islands-the-silbo-gomero-00172).
- **Plato típico:** **Papas arrugadas con mojo** — [MAPA — Calidad Diferenciada](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/hortalizas/dop_papas_antiguas_canarias).
- **Fiesta principal:** **Carnaval de Santa Cruz de Tenerife** (Santa Cruz de Tenerife; Fiesta de Interés Turístico Internacional (Resolución de 18 de enero de 1980, BOE-A-1980-12711)) — [BOE (BOE-A-1980-12711)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-1980-12711).
- **Dato curioso:** [UNESCO World Heritage Centre / MITECO](https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/teide.html).

### 06. Cantabria (`cantabria`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 8/1981, de 30 de diciembre (Estatuto de Autonomía para Cantabria)](https://www.boe.es/buscar/act.php?id=BOE-A-1982-635) — Capital/sede: **Santander**. Provincias: Cantabria. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **597.389 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **5.330,20 km²** (112,08 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **María José Sáenz de Buruaga Gómez** (PP) — Presidenta de la Comunidad Autónoma de Cantabria; en el cargo de forma ininterrumpida desde `2023-07-05` (mandato actual desde `2023-07-05`). Nombramiento: [Real Decreto 568/2023, de 3 de julio (BOE-A-2023-15471)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-15471) · [Portal institucional](https://www.cantabria.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Palacio de la Magdalena** (`monumento`) — [Turismo de Cantabria](https://turismodecantabria.com/blog/la-magdalena-un-bosque-de-cuento/).
  2. **Teleférico de Fuente Dé (Picos de Europa)** (`naturaleza`) — [Turismo de Cantabria](https://turismodecantabria.com/descubrela/folletos-turisticos/teleferico-fuente-de-y-aliva/).
  3. **Bisonte de la Cueva de Altamira** (`cultura`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/310/).
- **Plato típico:** **Cocido montañés** — [Turismo de Cantabria](https://turismodecantabria.com/blog/cantabria-a-fuego-lento-platos-y-productos-para-saborear-el-territorio/).
- **Fiesta principal:** **Guerras Cántabras** (Los Corrales de Buelna; Fiesta de Interés Turístico Internacional (Resolución de 31 de mayo de 2019, BOE-A-2019-9390)) — [BOE (BOE-A-2019-9390)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2019-9390).
- **Dato curioso:** [Ministerio de Cultura — Museo Nacional y Centro de Investigación de Altamira](https://www.cultura.gob.es/mnaltamira/cueva-altamira/descubrimiento.html).

### 07. Castilla y León (`castilla-y-leon`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 14/2007, de 30 de noviembre (Estatuto de Autonomía de Castilla y León)](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20635) — Capital/sede: **Valladolid**. Provincias: Ávila, Burgos, León, Palencia, Salamanca, Segovia, Soria, Valladolid, Zamora. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **2.419.967 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **94.216,91 km²** (25,69 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Alfonso Fernández Mañueco** (PP) — Presidente de la Junta de Castilla y León; en el cargo de forma ininterrumpida desde `2019-07-12` (mandato actual desde `2026-06-11`). Nombramiento: [Real Decreto 476/2026, de 10 de junio (BOE-A-2026-12615)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-12615) · [Portal institucional](https://www.jcyl.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Acueducto de Segovia** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/311/).
  2. **Las Médulas (León)** (`naturaleza`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/803/).
  3. **Camino de Santiago Francés (vieira y bordón)** (`tradicion`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/669/).
- **Plato típico:** **Lechazo asado de Castilla y León** — [MAPA — Calidad Diferenciada](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/carnes/igp_lechazocastilla).
- **Fiesta principal:** **Semana Santa de Valladolid** (Valladolid; Fiesta de Interés Turístico Internacional (BOE núm. 41, 16 de febrero de 1980)) — [BOE (BOE-A-1980-3772)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-1980-3772).
- **Dato curioso:** [UNESCO World Heritage Centre (Atapuerca) / IGN](https://whc.unesco.org/en/list/989/).

### 08. Castilla-La Mancha (`castilla-la-mancha`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 9/1982, de 10 de agosto (Estatuto de Autonomía de Castilla-La Mancha)](https://www.boe.es/buscar/act.php?id=BOE-A-1982-20820) — Capital/sede: **Toledo**. Provincias: Albacete, Ciudad Real, Cuenca, Guadalajara, Toledo. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **2.157.999 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **79.447,44 km²** (27,16 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Emiliano García-Page Sánchez** (PSOE) — Presidente de la Junta de Comunidades de Castilla-La Mancha; en el cargo de forma ininterrumpida desde `2015-07-04` (mandato actual desde `2023-07-08`). Nombramiento: [Real Decreto 602/2023, de 6 de julio (BOE-A-2023-15835)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-15835) · [Portal institucional](https://www.castillalamancha.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Molinos de viento de La Mancha** (`monumento`) — [Turismo de Castilla-La Mancha](https://www.turismocastillalamancha.es/es/cultura-y-patrimonio/molinos/toledo/molinos-de-viento-del-cerro-calderico).
  2. **Parque Nacional de las Tablas de Daimiel** (`naturaleza`) — [MITECO — Red de Parques Nacionales](https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/daimiel/ficha-tecnica.html).
  3. **Cerámica artesanal de Talavera y El Puente del Arzobispo** (`cultura`) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/artisanal-talavera-of-puebla-and-tlaxcala-mexico-and-ceramics-of-talavera-de-la-reina-and-el-puente-del-arzobispo-spain-making-process-01462).
- **Plato típico:** **Pisto manchego** — [Turismo de Castilla-La Mancha](https://www.turismocastillalamancha.es/es/enogastronomia/raiz-culinaria/recetas/pisto-manchego).
- **Fiesta principal:** **Procesión del Corpus Christi de Toledo** (Toledo; Fiesta de Interés Turístico Internacional (BOE núm. 41, 16 de febrero de 1980)) — [BOE (BOE-A-1980-3772)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-1980-3772).
- **Dato curioso:** [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/1313/).

### 09. Cataluña (`cataluna`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 6/2006, de 19 de julio (Estatuto de Autonomía de Cataluña)](https://www.boe.es/buscar/act.php?id=BOE-A-2006-13087) — Capital/sede: **Barcelona**. Provincias: Barcelona, Girona, Lleida, Tarragona. Lenguas cooficiales: catalán, occitano (aranés).
- **Población (2026, ref. `2026-01-01`):** **8.206.276 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **32.112,65 km²** (255,55 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Salvador Illa Roca** (PSC-PSOE) — Presidente de la Generalitat de Cataluña / President de la Generalitat de Catalunya; en el cargo de forma ininterrumpida desde `2024-08-10` (mandato actual desde `2024-08-10`). Nombramiento: [Real Decreto 839/2024, de 9 de agosto (BOE-A-2024-16602)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-16602) · [Portal institucional](https://www.gencat.cat) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Basílica de la Sagrada Família** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/320/).
  2. **Montaña de Montserrat** (`naturaleza`) — [Turismo de Cataluña (catalunya.com)](https://www.catalunya.com/es/continguts/patrimoni-natural/parque-natural-de-la-montana-de-montserrat-17-17004-6).
  3. **Castells (torres humanas)** (`tradicion`) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/human-towers-00364).
- **Plato típico:** **Calçotada (Calçot de Valls con salsa romesco)** — [MAPA — Calidad Diferenciada](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/hortalizas/igp_calcotvalls).
- **Fiesta principal:** **La Patum de Berga** (Berga (Barcelona); Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO (Obra Maestra 2005; Lista Representativa 2008)) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/patum-of-berga-00156).
- **Dato curioso:** [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/988/).

### 10. Comunitat Valenciana (`comunitat-valenciana`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 5/1982, de 1 de julio (Estatuto de Autonomía de la Comunitat Valenciana)](https://www.boe.es/buscar/act.php?id=BOE-A-1982-17235) — Capital/sede: **València**. Provincias: Alacant/Alicante, Castelló/Castellón, València/Valencia. Lenguas cooficiales: valenciano.
- **Población (2026, ref. `2026-01-01`):** **5.532.115 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **23.265,23 km²** (237,78 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Juan Francisco Pérez Llorca** (PP) — President de la Generalitat Valenciana; en el cargo de forma ininterrumpida desde `2025-12-02` (mandato actual desde `2025-12-02`). Nombramiento: [Real Decreto 1080/2025, de 28 de noviembre (BOE-A-2025-24162)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-24162) · [Portal institucional](https://www.gva.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Ciudad de las Artes y las Ciencias (L'Hemisfèric)** (`monumento`) — [Turismo de la Comunitat Valenciana](https://www.comunitatvalenciana.com/es/valencia/valencia/parques-de-ocio/hemisferic).
  2. **Parque Natural de l'Albufera** (`naturaleza`) — [Turismo de la Comunitat Valenciana](https://www.comunitatvalenciana.com/es/valencia/valencia/espacios-naturales/parque-natural-de-l-albufera).
  3. **Monumento fallero (Fallas de Valencia)** (`tradicion`) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/valencia-fallas-festivity-00859).
- **Plato típico:** **Paella valenciana** — [BOE (BOE-A-2022-4133) / MAPA DOP Arroz de Valencia](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2022-4133).
- **Fiesta principal:** **Las Fallas de Valencia** (València y municipios de la Comunitat Valenciana; Patrimonio Cultural Inmaterial de la Humanidad UNESCO (2016) y Fiesta de Interés Turístico Internacional (1980, BOE-A-1980-3772)) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/valencia-fallas-festivity-00859).
- **Dato curioso:** [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/en/RL/irrigators-tribunals-of-the-spanish-mediterranean-coast-the-council-of-wise-men-of-the-plain-of-murcia-and-the-water-tribunal-of-the-plain-of-valencia-00171).

### 11. Extremadura (`extremadura`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 1/2011, de 28 de enero (reforma del Estatuto de Autonomía de Extremadura)](https://www.boe.es/buscar/act.php?id=BOE-A-2011-1638) — Capital/sede: **Mérida**. Provincias: Badajoz, Cáceres. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **1.055.980 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **41.633,60 km²** (25,36 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **María Guardiola Martín** (PP) — Presidenta de la Comunidad Autónoma de Extremadura; en el cargo de forma ininterrumpida desde `2023-07-17` (mandato actual desde `2026-04-24`). Nombramiento: [Real Decreto 361/2026, de 22 de abril (BOE-A-2026-8873)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-8873) · [Portal institucional](https://www.juntaex.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Teatro Romano de Mérida** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/es/list/664).
  2. **Buitre negro en el Parque Nacional de Monfragüe** (`naturaleza`) — [MITECO — Reservas de la Biosfera (Monfragüe)](https://www.miteco.gob.es/es/parques-nacionales-oapn/reservas-biosfera-mab/programa-mab-espana/nuestras-reservas-de-la-biosfera/monfrague.html).
  3. **Jamón ibérico de bellota (DOP Dehesa de Extremadura)** (`gastronomia`) — [MAPA — Calidad Diferenciada](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/jamon/dop_jamonextremadura).
- **Plato típico:** **Migas extremeñas** — [Turismo de Extremadura](https://turismoextremadura.com/que-hacer/gastronomia).
- **Fiesta principal:** **Semana Santa de Cáceres** (Cáceres; Fiesta de Interés Turístico Internacional (Resolución de 11 de abril de 2011, BOE-A-2011-6856)) — [BOE (BOE-A-2011-6856)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2011-6856).
- **Dato curioso:** [UNESCO World Heritage Centre (Conjunto Arqueológico de Mérida)](https://whc.unesco.org/es/list/664).

### 12. Galicia (`galicia`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 1/1981, de 6 de abril (Estatuto de Autonomía para Galicia)](https://www.boe.es/buscar/act.php?id=BOE-A-1981-9564) — Capital/sede: **Santiago de Compostela**. Provincias: A Coruña, Lugo, Ourense, Pontevedra. Lenguas cooficiales: gallego.
- **Población (2026, ref. `2026-01-01`):** **2.729.828 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **29.583,91 km²** (92,27 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Alfonso Rueda Valenzuela** (PP) — Presidente de la Xunta de Galicia; en el cargo de forma ininterrumpida desde `2022-05-14` (mandato actual desde `2024-04-13`). Nombramiento: [Real Decreto 380/2024, de 11 de abril (BOE-A-2024-7204)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-7204) · [Portal institucional](https://www.xunta.gal) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Catedral de Santiago de Compostela** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/347/).
  2. **Hórreo gallego** (`tradicion`) — [Turismo de Galicia (Xunta de Galicia)](https://www.turismo.gal/que-visitar/destacados/horreos-pazos-e-cruceiros/horreos?langId=es_ES).
  3. **Islas Cíes (Parque Nacional das Illas Atlánticas)** (`naturaleza`) — [MITECO — Red de Parques Nacionales](https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/islas-atlanticas.html).
- **Plato típico:** **Polbo á feira (Pulpo á feira)** — [Turismo de Galicia (Xunta de Galicia)](https://www.turismo.gal/todos-os-plans/detalle-plan?nid=190227000259&langId=es_ES).
- **Fiesta principal:** **A Rapa das Bestas de Sabucedo** (Sabucedo, A Estrada (Pontevedra); Fiesta de Interés Turístico Internacional (Resolución de 21 de junio de 2007, BOE-A-2007-14205)) — [BOE (BOE-A-2007-14205)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2007-14205).
- **Dato curioso:** [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/1312/).

### 13. Comunidad de Madrid (`madrid`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 3/1983, de 25 de febrero (Estatuto de Autonomía de la Comunidad de Madrid)](https://www.boe.es/buscar/act.php?id=BOE-A-1983-6317) — Capital/sede: **Madrid**. Provincias: Madrid. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **7.162.167 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **8.027,47 km²** (892,21 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Isabel Natividad Díaz Ayuso** (PP) — Presidenta de la Comunidad de Madrid; en el cargo de forma ininterrumpida desde `2019-08-19` (mandato actual desde `2023-06-23`). Nombramiento: [Real Decreto 542/2023, de 22 de junio (BOE-A-2023-14826)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-14826) · [Portal institucional](https://www.comunidad.madrid) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Puerta de Alcalá** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/es/list/1618).
  2. **El Oso y el Madroño** (`cultura`) — [Ayuntamiento de Madrid — Patrimonio y Paisaje](https://patrimonioypaisaje.madrid.es/portales/monumenta/es/Monumentos-y-Edificios-Singulares/Monumentos/Oso-y-Madrono/?vgnextfmt=default&vgnextoid=e608091d1b9c4510091d1b9c45102e085a0aRCRD&vgnextchannel=8fac3cb702aa4510VgnVCM1000008a4a900aRCRD).
  3. **Sierra de Guadarrama** (`naturaleza`) — [MITECO — Red de Parques Nacionales](https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/guadarrama.html).
- **Plato típico:** **Cocido madrileño** — [Comunidad de Madrid](https://www.comunidad.madrid/noticias/2026/02/04/comunidad-madrid-declara-bien-interes-cultural-cocido-madrileno-preservar-su-legado).
- **Fiesta principal:** **El Motín de Aranjuez** (Aranjuez; Fiesta de Interés Turístico Internacional (Resolución de 23 de julio de 2014, BOE-A-2014-8344)) — [BOE (BOE-A-2014-8344)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2014-8344).
- **Dato curioso:** [UNESCO World Heritage Centre](https://whc.unesco.org/es/list/1618).

### 14. Región de Murcia (`murcia`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 4/1982, de 9 de junio (Estatuto de Autonomía para la Región de Murcia)](https://www.boe.es/buscar/act.php?id=BOE-A-1982-15031) — Capital/sede: **Murcia**. Provincias: Murcia. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **1.605.838 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **11.316,17 km²** (141,91 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Fernando López Miras** (PP) — Presidente de la Región de Murcia; en el cargo de forma ininterrumpida desde `2017-05-03` (mandato actual desde `2023-09-11`). Nombramiento: [Real Decreto 752/2023, de 7 de septiembre (BOE-A-2023-19118)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-19118) · [Portal institucional](https://www.carm.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Catedral de Murcia** (`monumento`) — [Turismo Región de Murcia](https://www.turismoregiondemurcia.es/es/ciudad_cultural/).
  2. **Mar Menor** (`naturaleza`) — [Turismo Región de Murcia (ITREM)](https://www.turismoregiondemurcia.es/es/ruta_mar_menor_y_la_manga/).
  3. **Los Caballos del Vino** (`tradicion`) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/es/RL/los-caballos-del-vino-00860).
- **Plato típico:** **Caldero del Mar Menor** — [Turismo Región de Murcia](https://blog.turismoregiondemurcia.es/es/turismo/caldero).
- **Fiesta principal:** **Los Caballos del Vino** (Caravaca de la Cruz; Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO (diciembre de 2020)) — [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/es/RL/los-caballos-del-vino-00860).
- **Dato curioso:** [UNESCO — Patrimonio Cultural Inmaterial](https://ich.unesco.org/es/RL/tribunales-de-regantes-del-mediterraneo-espanol-el-consejo-de-hombres-buenos-de-la-huerta-de-murcia-y-el-tribunal-de-las-aguas-de-la-huerta-de-valencia-00171).

### 15. Comunidad Foral de Navarra (`navarra`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 13/1982, de 10 de agosto (LORAFNA — Comunidad Foral de Navarra)](https://www.boe.es/buscar/act.php?id=BOE-A-1982-20824) — Capital/sede: **Pamplona**. Provincias: Navarra. Lenguas cooficiales: euskera.
- **Población (2026, ref. `2026-01-01`):** **689.970 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **10.392,16 km²** (66,39 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **María Victoria Chivite Navascués** (PSN-PSOE) — Presidenta de la Comunidad Foral de Navarra; en el cargo de forma ininterrumpida desde `2019-08-06` (mandato actual desde `2023-08-17`). Nombramiento: [Real Decreto 727/2023, de 16 de agosto (BOE-A-2023-18498)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-18498) · [Portal institucional](https://www.navarra.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Palacio Real de Olite** (`monumento`) — [Turismo de Navarra (Visit Navarra)](https://www.visitnavarra.es/es/olite).
  2. **Castildetierra en las Bardenas Reales** (`naturaleza`) — [Turismo de Navarra (Visit Navarra)](https://www.visitnavarra.es/es/bardenas-reales).
  3. **Puente románico del Camino de Santiago en Navarra** (`cultura`) — [UNESCO World Heritage Centre](https://whc.unesco.org/es/list/669).
- **Plato típico:** **Pimientos del Piquillo de Lodosa** — [MAPA — Calidad Diferenciada](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/hortalizas/dop_pimientopiquillo).
- **Fiesta principal:** **Fiestas de San Fermín (Sanfermines)** (Pamplona; Fiesta de Interés Turístico Internacional (BOE núm. 41, 16 de febrero de 1980)) — [BOE (BOE-A-1980-3772)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-1980-3772).
- **Dato curioso:** [Turismo de Navarra (Visit Navarra) / MITECO](https://www.visitnavarra.es/es/selva-de-irati).

### 16. País Vasco (`pais-vasco`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 3/1979, de 18 de diciembre (Estatuto de Autonomía para el País Vasco)](https://www.boe.es/buscar/act.php?id=BOE-A-1979-30177) — Capital/sede: **Vitoria-Gasteiz**. Provincias: Araba/Álava, Bizkaia, Gipuzkoa. Lenguas cooficiales: euskera.
- **Población (2026, ref. `2026-01-01`):** **2.253.927 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **7.234,27 km²** (311,56 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Imanol Pradales Gil** (EAJ-PNV) — Presidente del Gobierno Vasco / Lehendakari; en el cargo de forma ininterrumpida desde `2024-06-22` (mandato actual desde `2024-06-22`). Nombramiento: [Real Decreto 586/2024, de 21 de junio (BOE-A-2024-12645)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-12645) · [Portal institucional](https://www.euskadi.eus) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Puente de Vizcaya (Puente Colgante)** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/1217/).
  2. **San Juan de Gaztelugatxe** (`naturaleza`) — [Turismo Euskadi (Gobierno Vasco)](https://turismo.euskadi.eus/es/san-juan-de-gaztelugatxe/webtur00-recursostop/es/).
  3. **Pelota vasca (Cesta punta)** (`tradicion`) — [Turismo Euskadi (Gobierno Vasco)](https://turismo.euskadi.eus/webtur00-pagcont/es/contenidos/informacion/deporte_vasco/es_def/pelota_Vasca.html).
- **Plato típico:** **Marmitako** — [Turismo Euskadi (Gobierno Vasco)](https://turismo.euskadi.eus/es/platos-pinchos/marmitako/webtur00-content/es/).
- **Fiesta principal:** **Tamborrada de San Sebastián (Donostia)** (San Sebastián / Donostia; Fiesta de Interés Turístico (BOE de 1 de junio de 1965)) — [BOE (1 de junio de 1965)](https://www.boe.es/boe/dias/1965/06/01/pdfs/A07908-07909.pdf).
- **Dato curioso:** [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/1217/).

### 17. La Rioja (`la-rioja`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 3/1982, de 9 de junio (Estatuto de Autonomía de La Rioja)](https://www.boe.es/buscar/act.php?id=BOE-A-1982-15030) — Capital/sede: **Logroño**. Provincias: La Rioja. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **329.817 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **5.045,09 km²** (65,37 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Gonzalo Capellán de Miguel** (PP) — Presidente de la Comunidad Autónoma de La Rioja; en el cargo de forma ininterrumpida desde `2023-06-30` (mandato actual desde `2023-06-30`). Nombramiento: [Real Decreto 566/2023, de 28 de junio (BOE-A-2023-15140)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-15140) · [Portal institucional](https://www.larioja.org) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Monasterios de San Millán de Yuso y Suso** (`monumento`) — [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/805/).
  2. **Viñedos y barrica de vino DOCa Rioja** (`gastronomia`) — [MAPA — Calidad Diferenciada (DOCa Rioja)](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/vcprd/dop_rioja).
  3. **Icnitas de dinosaurios de La Rioja** (`naturaleza`) — [Gobierno de La Rioja — Reserva de la Biosfera](https://www.larioja.org/medio-ambiente/es/reserva-biosfera/valores/naturaleza/valores-naturales/icnitas).
- **Plato típico:** **Patatas a la riojana** — [MAPA — IGP Chorizo Riojano](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/dop-igp/detalle/embu_otros/igp_chorizo_riojano).
- **Fiesta principal:** **Batalla del Vino de Haro** (Haro; Fiesta de Interés Turístico Nacional (Resolución de 22 de marzo de 2011, BOE-A-2011-6071)) — [BOE (BOE-A-2011-6071)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2011-6071).
- **Dato curioso:** [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/805/).

### 18. Ceuta (`ceuta`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 1/1995, de 13 de marzo (Estatuto de Autonomía de Ceuta)](https://www.boe.es/buscar/act.php?id=BOE-A-1995-6358) — Capital/sede: **Ceuta**. Provincias: Ciudad autónoma sin división provincial. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **84.129 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **19,87 km²** (4.233,97 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Juan Jesús Vivas Lara** (PP) — Presidente de la Ciudad de Ceuta; en el cargo de forma ininterrumpida desde `2001-02-10` (mandato actual desde `2023-06-22`). Nombramiento: [Real Decreto 523/2023, de 19 de junio (BOE-A-2023-14604)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-14604) · [Portal institucional](https://www.ceuta.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Murallas Reales y Foso de San Felipe** (`monumento`) — [Turismo de Ceuta](https://turismodeceuta.com/ceuta/nuestras-perlas/ciudad-amurallada/).
  2. **Casa de los Dragones** (`cultura`) — [Turismo de Ceuta](https://turismodeceuta.com/conoce-ceuta-en-un-fin-de-semana/).
  3. **Monte Hacho** (`naturaleza`) — [Turismo de Ceuta](https://turismodeceuta.com/ceuta/nuestras-perlas/ciudad-amurallada/).
- **Plato típico:** **Pinchitos morunos** — [Turismo de Ceuta](https://turismodeceuta.com/delicias-gastronomicas-de-verano-los-pinchitos-morunos/).
- **Fiesta principal:** **Fiestas Patronales de Santa María de África** (Ciudad Autónoma de Ceuta; Fiestas Patronales oficiales de la Ciudad Autónoma de Ceuta (sin declaración estatal de Interés Turístico Nacional o Internacional en el BOE)) — [Turismo de Ceuta](https://turismodeceuta.com/ceuta/conoce-ceuta/cuatro-culturas/la-patrona-de-ceuta/).
- **Dato curioso:** [Turismo de Ceuta](https://turismodeceuta.com/ceuta/nuestras-perlas/ciudad-amurallada/).

### 19. Melilla (`melilla`)

- **Estatuto, denominación oficial, capital y lenguas:** [LO 2/1995, de 13 de marzo (Estatuto de Autonomía de Melilla)](https://www.boe.es/buscar/act.php?id=BOE-A-1995-6359) — Capital/sede: **Melilla**. Provincias: Ciudad autónoma sin división provincial. Lenguas cooficiales: ninguna (solo castellano oficial).
- **Población (2026, ref. `2026-01-01`):** **86.715 hab.** — [INE — Censo Anual de Población (a 1 de enero de 2026, tabla 67988)](https://www.ine.es/jaxiT3/Tabla.htm?t=67988) *(comprobado `2026-12-21`)*.
- **Superficie y densidad:** **14,24 km²** (6.089,54 hab./km²) — [Instituto Geográfico Nacional (IGN — BDDAE / NGMEP) (rev. `2025-10-23`)](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx) *(comprobado `2026-12-21`)*.
- **Presidencia actual:** **Juan José Imbroda Ortiz** (PP) — Presidente de la Ciudad de Melilla; en el cargo de forma ininterrumpida desde `2023-07-08` (mandato actual desde `2023-07-08`). Nombramiento: [Real Decreto 605/2023, de 7 de julio (BOE-A-2023-15836)](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-15836) · [Portal institucional](https://www.melilla.es) *(comprobado `2026-12-21`)*.
- **Símbolos representativos (3):**
  1. **Melilla la Vieja** (`monumento`) — [Turismo de Melilla](https://www.melillaturismo.com/descubre/melilla-la-vieja/).
  2. **Arquitectura Modernista del Ensanche** (`cultura`) — [Turismo de Melilla](https://www.melillaturismo.com/descubre/arquitectura/).
  3. **Ensenada de los Galápagos** (`naturaleza`) — [Turismo de Melilla](https://www.melillaturismo.com/listing/ensenada-de-los-galápagos/25539102/).
- **Plato típico:** **Cuscús melillense y cocina marinera del mar de Alborán** — [Turismo de Melilla](https://www.melillaturismo.com/descubre/gastronomia/).
- **Fiesta principal:** **Feria de Melilla (Fiestas Patronales de Nuestra Señora de la Victoria)** (Ciudad Autónoma de Melilla; Fiestas Patronales oficiales de la Ciudad Autónoma de Melilla (sin declaración estatal de Interés Turístico Nacional o Internacional en el BOE)) — [Ciudad Autónoma de Melilla](https://www.melilla.es/melillaportal/contenedor.jsp?seccion=s_fact_d4_v1.jsp&contenido=45755&nivel=1400&tipo=2&evento=1).
- **Dato curioso:** [Turismo de Melilla](https://www.melillaturismo.com/descubre/arquitectura/).

---

## 3. Datos caducos y procedimiento de revisión periódica

Los datos viven únicamente en archivos JSON versionados en este repositorio (sin base de datos ni APIs externas en tiempo de ejecución). Para mantener la exactitud, se recomienda revisar al menos **una vez al año** (y tras cada cita electoral autonómica):

1. **Presidentes y presidentas autonómicos (`presidente.*`):**
   - **Cuándo revisar:** Tras cada elección autonómica (próximo gran ciclo ordinario previsto en **mayo de 2027** para 12 comunidades y las 2 ciudades autónomas) o ante cualquier dimisión, cese o moción de censura.
   - **Cómo comprobar:** Verificar el Real Decreto de nombramiento en el [BOE](https://www.boe.es/) y actualizar `nombre`, `partido`, `desde`, `mandato_actual_desde`, `nombramiento_boe`, `url_fuente` y `fecha_comprobacion`.
2. **Población (`poblacion.*`) y densidad (`densidad_hab_km2`):**
   - **Cuándo revisar:** Anualmente entre noviembre y diciembre, cuando el INE publica el nuevo *Censo Anual de Población* en la [tabla 67988](https://www.ine.es/jaxiT3/Tabla.htm?t=67988).
   - **Cómo comprobar:** Actualizar `valor`, `anio`, `fecha_referencia`, `fecha_comprobacion`, recalcular `densidad_hab_km2` y actualizar `datos/resumen-espana.json`.
3. **Superficie (`superficie_km2`) y división territorial:**
   - **Cuándo revisar:** Anualmente si el IGN publica una nueva versión de [`IGN_INFOGEO_CCAA.xlsx`](https://www.ign.es/resources/ane/Informacion_Geografica_Destacada/IGN_INFOGEO_CCAA.xlsx).
4. **Reconocimientos culturales (UNESCO, BIC, DOP/IGP, Fiestas de Interés Turístico):**
   - **Cuándo revisar:** Revisión anual ligera por si alguna fiesta o plato adquiere nueva distinción oficial (como ocurrió en febrero de 2026 con el cocido madrileño como BIC).

---

## 4. Qué falta por verificar o completar

1. **Validación visual/editorial de los 3 símbolos por comunidad (Issue #3 / Muse y Aurelio):** Los 3 símbolos por entidad están verificados culturalmente y acompañados de una `nota_visual_papel` descriptiva para standees estilo Paper Mario, pero falta que **Muse** valide el encaje visual/artístico y cree los SVG finales (fuera del alcance de investigación de datos) y que **Aurelio** apruebe la lista definitiva.
2. **Comprobación manual en navegador de URLs detrás de WAF/403:** En la verificación HTTP automatizada de las 140 URLs únicas de `datos/comunidades.json` el `2026-12-21`, **0 URLs devolvieron 404**. Sin embargo, 3 dominios aplican bloqueo automático (`HTTP 403`) a clientes sin navegador (`whc.unesco.org`, `turismodecantabria.com` y `www.larioja.org`). Sus rutas exactas se confirmaron mediante búsqueda indexada oficial, pero conviene hacer clic manual en navegador al revisar el PR.
3. **Contornos geográficos `datos/contornos.geojson` (Issue #4):** Este PR cubre únicamente los archivos JSON de datos de las 19 entidades y `FUENTES.md`, sin tocar código 3D ni generar todavía el GeoJSON simplificado de contornos (recomendación preliminar: partir de la **BDDAE / Líneas límite jurisdiccionales del IGN** con licencia **CC BY 4.0 ign.es** a través del Centro de Descargas del CNIG y simplificar a <300 KB).
4. **Enlace de `datos/comunidades.schema.json` con tests automáticos (OpenCode):** El esquema JSON Schema (Draft 2020-12) queda listo en [`datos/comunidades.schema.json`](datos/comunidades.schema.json) para integrarlo en las futuras pruebas de Vitest cuando exista la base del proyecto.
5. **Próximas elecciones autonómicas de 2027:** Aunque las 19 presidencias están verificadas en el BOE a `2026-12-21` (incluidos el relevo de la Comunitat Valenciana de diciembre de 2025 y las reelecciones de Extremadura, Aragón, Castilla y León y Andalucía en 2026), los mandatos de 12 comunidades y las 2 ciudades autónomas expiran en 2027 y deberán revisarse tras la formación de los nuevos gobiernos.
