# CAD SAIMON · Fase 7 — Contexto para continuar en Claude Code

> Documento de traspaso. **Última actualización: 14-dic-2026.** Este archivo reúne todo el contexto del proyecto: los chats anteriores ya no hacen falta. Léelo así: §0 (estado vigente), reglas (§3–4), estructura (§5–6) y pendientes (§9). Las §8–8k son **historial** (IDs y decisiones de cada tanda).
> Resumen de ajustes por HU para compartir: [docs/resumen-ajustes-HU-SDCW-88357.md](docs/resumen-ajustes-HU-SDCW-88357.md).

---

## 0. Estado vigente al 14-dic-2026 (leer primero)

**El diseño del flujo de captura está terminado.** Las 9 HU del lote SDCW-88357 (HU01–HU08 y HU07.1)
están diseñadas con el rediseño de la maqueta (llamada flotante, panel de captura v2, vista previa),
marcadas **✓ realizada** en el índice y con su ventana de Figma en "Entregables" de Jira (verificado
por Ricardo el 14-dic). Jira sigue en POR HACER: ese estatus lo mueve la analista, no nosotros.

### Historias de usuario del flujo de captura (Jira, padre SDCW-88357 "[Rediseño y mejoras]")

| HU | Jira | Sección Figma | Pantallas | Estado | Pendiente |
|---|---|---|---|---|---|
| HU01 Captura desde el mapa | SDCW-88358 | `228:90278` | 10 | ✓ Realizada | — |
| HU02 Datos del llamante y origen | SDCW-88359 | `228:95250` | 4 | ✓ Realizada | — |
| HU03 Clasificación | SDCW-88360 | `228:96101` | 4 | ✓ Realizada | Catálogo real de Subconjuntos |
| HU04 Involucrados y medida cautelar | SDCW-88361 | `228:97918` | 3 | ✓ Realizada | Búsqueda por medida cautelar (sin captura del sistema; el índice aún dice "falta medida cautelar") |
| HU05 Registro de notas | SDCW-88362 | `228:100780` | 3 | ✓ Realizada | CA-05 (validaciones y texto) con la analista |
| HU06 Folio, resultados, líneas de acción | SDCW-88363 | `228:100993` | 3 | ✓ Realizada | — |
| HU07 Rediseño de la vista previa del folio | SDCW-88364 | `228:101852` | 5 | ✓ Realizada | Cierre de la vista previa; edición de involucrados (pendientes de la HU) |
| HU07.1 Unificación de la tarjeta con la vista previa | SDCW-88675 | `583:103068` | 7 | ✓ Realizada (aprobación de gerencia por confirmar) | ¿Más acciones además de las 5?; ícono y resultado de Poste cercano propuestos por nosotros |
| HU08 Reorganización de paneles | SDCW-88377 | `228:102111` | 5 | ✓ Realizada | — |

### Decisiones vigentes del rediseño
- La llamada **siempre flota** sobre el mapa; la videollamada va dentro de la llamada flotante.
- La **tarjeta del folio se retira**: **un clic** en el folio (listado o mapa) abre la **vista previa**; sus
  acciones (Captura de datos, Reactivar, Asociar incidente, Asociar llamada, Poste cercano) van en el
  riel de la vista previa y entre calles/sector/subcentro en su encabezado (HU07.1).
- Captura de datos de un folio existente abre la **pantalla actual** de captura; el panel v2 solo se usa al
  crear un folio desde una llamada entrante.
- Al tipificar, el encabezado del folio muestra chip de prioridad + "código – tipo".
- Involucrados como la maqueta: fila de 13 tipos (incluye Botón de pánico; Cámara de comercio = Dispositivos),
  lista o formulario con "Regresar".
- HU08: Tipificar + Asignar corporaciones son un solo bloque; orden predeterminado Dirección → Descripción →
  bloque; "Restablecer orden" en el menú ⋮ junto a la fecha de los hechos.
- El listado de incidentes no se rediseña. Mapa: controles a la izquierda, 4 accesos abajo a la derecha.

### Páginas del archivo Figma (`ylwQookRI19mfptHkrJrEi`)
- **Page 1** (`0:1`): componentes `34:11673` → índice `89:44633` → HU01 … HU07 → **HU07.1** → HU08 →
  línea amarilla `250:100814` → bloque pendiente de aprobación (Filas 07–29) → Extra `61:17774` →
  Referencia de Despacho `89:44875` → SDCW-60787 `478:102762`. Las secciones de las Filas 05 (`18:9717`)
  y 06 (`24:7022`) y el nodo `244:98994` **ya no existen** (verificado 14-dic).
- **Rediseños pendientes** (`347:103719`): origen del rediseño; ahí vive el componente
  **`F7/Captura/Panel de captura (v2)` `541:105860`** (ver §6). No se edita desde las HU: en las HU se
  usan copias o instancias.
- **Protocolo** (`127:63469`): 5 HU de Sugerencias (SDCW-88587…88591), de otra persona; fuera de nuestro flujo
  salvo que Ricardo diga.

### Comentarios de Figma
- Ver §8k (estado al 4-dic). No se revisaron en las sesiones del 13 y 14-dic: al retomar, listar los no
  resueltos y compararlos.

## 1. Quién y qué

- **Usuario:** Ricardo Pérez López, diseñador UX/UI en Seguritech. Responder siempre **en español, directo y concreto**.
- **Proyecto:** propuesta de mejoras a la UI del **CAD SAIMON** (centro de atención y despacho de emergencias 9-1-1). No es un rediseño total: son mejoras puntuales sobre el sistema existente.
- **Foco principal:** recepción de llamada y captura del incidente del **perfil Operador telefónico** (vista con mapa). Objetivo: captura más ágil, menos clics, navegación fluida.
- También incluye despacho y unidades, radio, responsivo (CAD y 089), panel de telefonía e IA Advisor, según el Excel de alcance.
- **Vista con mapa = operador**; **vista con tarjetas o tabla al centro = despacho**.
- Contexto de uso: el operador trabaja bajo presión, con la llamada en vivo, turnos largos, teclado y mouse. Priorizar rapidez, foco, legibilidad y mínimos clics.

## 2. Fuentes de verdad

| Recurso | Dato |
|---|---|
| Excel de alcance (Google Sheet) | ID `1bkBmJ9sjIl5xznlC218fVjg8lTCjuSnerdGpnHNuDoY`, pestaña **`' Requiere Autorización con Pablo'`** (el nombre **empieza con espacio**). Filas de datos 5 a 29; encabezado en fila 4. Columna **S = "Estatus Prototipo"**. Leer siempre la versión vigente con la API, no exportaciones. |
| Figma de trabajo | **CAD Saimon – Fase 7**, fileKey `ylwQookRI19mfptHkrJrEi`, Page 1 (`0:1`). Hay otra página "Sugerencias \| CADSAIMON" (`127:63469`) que no se usa. |
| Figma de referencia Hidalgo | **CAD Saimon - Migración Hidalgo**, fileKey `70o1TseeFG6S3uuTMLT77k`. Páginas Bloque 1, 2, 3, "Bloque 4 nuevas funcionalidades" (CAD) y "089". Solo lectura/referencia. |
| Figma Reingeniería | fileKey `wIyw3XbgyQIqYfb0U9MeTR`. Solo como base de **componentes** (paneles). |
| Jira | cloudId `seguritechdeva.atlassian.net`. Proyectos SDCW, PCENTRAL, INNOVA. Releer la HU en Jira antes de proponer o ajustar (el analista las reescribe). |
| Doc del proyecto en claude.ai | `claude/cad-f7-captura-agil-estado.md` (este archivo lo reemplaza como fuente en Claude Code). |

Conectores/MCP necesarios en Claude Code: **Figma** (use_figma, get_screenshot, get_comments, get_metadata), **Google Sheets** (get_values, update_values), **Atlassian/Jira** (getJiraIssue). Íconos: Font Awesome 6 Free (`npm i @fortawesome/fontawesome-free`, carpeta `svgs/solid` y `svgs/regular`) insertados con `figma.createNodeFromSvg`.

Si algo no está en el Sheet, en Figma o en la documentación: **preguntar a Ricardo; no inventar campos, flujos ni reglas de negocio**.

## 3. Forma de trabajo (obligatoria)

1. Por cada mejora: **Problema actual → Propuesta → Justificación UX → Impacto en el flujo** (clics/pasos ahorrados).
2. **Una HU o un ajuste a la vez.** Proponer primero (pantallas y estados) y **esperar el OK de Ricardo antes de construir**.
3. En Figma: conservar la pantalla actual y construir la propuesta al lado (antes/después) con sus estados.
4. Nombre de frames: `[CAD F7 - <Bloque>] HU XX - <Pantalla> - Actual / Propuesta` (o `Fila NN - …`).
5. Cada sección: portada al inicio, pasos con **Título paso** (Poppins SemiBold 44) y **Descripción paso** (Poppins 24, ancho = pantalla), flechas `F7/Flecha flujo`, anotaciones magenta `#D946EF` (`F7/Anotación clic` = aro, `F7/Anotación etiqueta` = píldora).
6. Verificar **cada pantalla con `get_screenshot`** y corregir traslapes, textos cortados y alineación.
7. Al terminar: actualizar Excel (columna S), el **índice de Figma** (`89:44633`) y este documento.
8. Reportar breve: qué se construyó, decisiones tomadas por mí, datos de ejemplo inventados y qué falta.
9. Prompts para Claude Design/Figma Make: **siempre en bloques de código markdown**.
10. **HU de un lote de Jira:** una sección por HU, en el orden del lote (rank/numeración HUxx), nombre `<clave> · <summary de Jira>`, portada con etiqueta de aprobación, y al final del flujo una **nota morada** (borde punteado `#A855F7`) con "Criterios sin pantalla" y "Pendientes para la analista".
11. **Validar contra la HU** (skill `validate-ux-design`): cada RN y cada CA debe tener pantalla o nota. Reportar CA cubiertos/total y bloqueantes.
12. **Jira:** el conector solo devuelve la descripción en markdown; para agregar el Figma se reconstruye en **ADF** (script [docs/tools/md2adf.py](docs/tools/md2adf.py): `python -I docs/tools/md2adf.py <json de searchJiraIssuesUsingJql en markdown> <salida.json>`; edita el diccionario `SECTIONS` clave→node-id antes de usarlo) y se agrega al final `## Entregables` + "Diseño en Figma:" + `embedCard` (layout wide). Nunca reescribir como markdown. Primero una HU, Ricardo confirma que la ventana se ve, luego el resto.
13. **Antes de construir, revisar comentarios nuevos** del Figma (`get_comments` con `resolved:false`) y ubicar cada uno en su pantalla; preguntar dudas sin implementar si Ricardo lo pide así.

## 4. Reglas de diseño

- Respetar el diseño existente del CAD: tema oscuro azul marino, colores, iconografía, componentes y espaciados actuales. Tipografía de lo nuevo: **Poppins** (en las tablas de despacho existentes hay Roboto).
- **Solo lo que pide el ticket/HU.** Si algo viene de otro prototipo (Saimon Nexus, Saimon Lite) y el ticket no lo pide, no se pone. Las referencias de otros sistemas se toman como **funcionalidad** y se adaptan a la UI de Fase 7, no se replican tal cual.
- **No inventar campos** en formularios; usar los existentes y sus **etiquetas exactas**.
- **Placeholders estándar del CAD** ("Seleccione una opción...", "Introduzca …", "Busca una opción...").
- **Todo elemento nuevo se crea como componente** en la sección "Referencia · [CAD F7] Componentes de la propuesta" (`34:11673`) y en pantallas se usan instancias.
- **Botones de acción en filas de tabla: solo ícono.**
- **Nada encimado:** al crear o crecer una sección, recorrer las secciones de abajo (separación **400 px**) y verificar por código que ningún nodo de primer nivel de la página se traslape (incluidos nodos sueltos que pegue Ricardo).
- **Componentes completos y legibles:** ningún campo encimado ni cortado; si no cabe, **scroll** (scroll simulado: riel `#1C2A42` + indicador `#7A8BA8`, 6 px, radio 3) y, si hace falta, dos pantallas (parte superior / parte inferior).
- Las etiquetas de anotación van **fuera del panel**, sobre el mapa, sin tapar botones.
- **Colores:** no usar rojo/amarillo/verde para indicadores nuevos. Indicador = ícono + color: cian `#22D3EE`, naranja `#FB923C`, fucsia `#EC4899`; azul `#4368F3` = acción/selección/TX. Excepción: prioridad del incidente usa los colores del sistema (**verde = baja (por defecto), amarilla = media, roja = alta**).
- Paleta panel operador: fondo panel `#132142`, inputs `#263550` con borde `#778BBA` 0.5 px, radio 4; texto secundario `#9EACCD`/`#A2B4C7`; paneles `#263550`, internos `#3E5378`.
- Cuando hay duda de enfoque: presentar **Opción A / Opción B** en la misma sección.
- Cambios por comentarios de revisión: **duplicar como "v2"** en una fila nueva de la misma sección y ajustar ahí (se conserva la versión revisada).
- Datos de ejemplo realistas; avisar siempre cuáles son inventados.
- **Estilos del sistema confirmados por Ricardo (1-dic):**
  - Validación de campo: borde `#FF6D6D` y debajo "*mensaje" Poppins Medium del mismo color (ref. Hidalgo Bloque 1 `13:7590`).
  - Error del sistema: **notificación roja** (`#E8242A`, texto blanco) en la **esquina superior derecha** (componente `F7/Notificación de error` `236:97523`).
  - Datos del llamante ocultos: se cifran con **asteriscos** como contraseña.
  - Botón principal/acción ("Atendido", "Guardar" habilitado): azul sólido `#4368F3` con texto blanco. Deshabilitado: `#3E5378` con texto `#7A8BA8`.
  - Ventana independiente = **pestaña nueva del navegador** (barra de pestañas + barra de direcciones), horizontal.
  - Origen de la emergencia = ícono (superior izquierdo en la tarjeta) **+ texto** "Origen de la emergencia: …".
- **Íconos como en Hidalgo:** Resultados = lista con casillas; Líneas de acción = bandera con palomita; Dinero involucrado = $; Objetos involucrados = caja.
- **Acuerdo Ricardo–Karina:** no se diseñan los formularios de los demás tipos de involucrado (solo Personas).

## 5. Estructura del Figma Fase 7 (Page 1)

**Orden vigente: ver §0.** Resumen: componentes (arriba izq.) → índice → bloque aprobado (HU01–HU07, HU07.1, HU08) → línea amarilla → bloque pendiente (Filas 07–29) → Extra → Referencia de Despacho. Al reapilar (400 px) **respetar la línea amarilla**: reapilar arriba y abajo de ella por separado y mover la línea entre ambos bloques.

- `89:44633` **00 · Índice y avance**: frame "Índice y avance" con filas "Fila NN" / "Fila HUxx"; columnas Fila · Funcionalidad (liga a la sección) · Estatus Excel · Aprobación gerencia · Avance (último hijo de la fila). Filas HU: `231:97519` (HU01) … `231:97573` (HU07), `587:105927` (HU07.1), `231:97582` (HU08).
- Una sección por fila del Excel (`Fila NN · [Bloque] …`) y una por HU de Jira (`SDCW-xxxxx · [Rediseño y mejoras]HUxx-…`).

Fuera de secciones (a la derecha de la sección de la fila 05): pantallas de referencia de involucrados pegadas por Ricardo "SaimonCAD_Home_Llamada_Captura_Involucrados/Personas 1–4" (`186:87107`, `186:87165`, `186:87223`, `186:87281` + conectores). Bases 089 originales: `136:63957` (llamada entrante) y `138:67303` (captura).

### IDs de secciones
| Fila | Sección | Fila | Sección |
|---|---|---|---|
| 05 | `18:9717` | 18 | `69:18359` |
| 06 | `24:7022` | 19 | `28:6750` |
| 07 | `89:44553` | 20 | `41:11850` |
| 08 | `89:44558` | 21 | `89:44598` |
| 09 | `89:44563` | 22 | `89:44603` |
| 10 | `89:44568` | 23 | `53:10465` |
| 11 | `89:44573` | 24 | `83:37793` |
| 12 | `89:44578` | 25 | `89:44608` |
| 13 | `89:44583` | 26–29 | `89:44613` / `89:44618` / `89:44623` / `89:44628` |
| 14 | `80:30701` | | |
| 15 | `76:23288` | | |
| 16 | `89:44588` | | |
| 17 | `89:44593` | | |

### Pantallas base
- **Operador captura** (base `18:13536`, 1920×1028): frame "Mapa" con listado "Group 8809" (242 px) y "Map"; panel "Section/Incidente/Captura (Reingeniería)" a la derecha (x1469, 443 px; componente **remoto**); contadores "Group 634"; botón central "Group 8517"; botones del mapa "Component 15" (Group 8213 mundo, Frame 533 historial, Frame 535 notas, Frame 538 chat, Frame 537 transacción); "coordenadas". Operador consulta (`24:7595`): resumen a la izquierda (x250, 443 px).
- **Despacho** (base `56:12955`, 1876×885): unidades izquierda ("Group 13985", 283 px), fondo "Rectangle 5992", encabezado "Group 13947", tabla "Group 13933", pie "Group 13945", columna derecha x1510 ("Notas del Incidente" + pestañas "Group 9313" + "Descripción"), barra lateral azul "Group 13934" x1839. Vista tarjetas `56:13201`.

## 6. Componentes locales (sección `34:11673`)

- Generales: F7/Encabezado de sección `34:11695` · F7/Anotación clic `34:11696` · F7/Anotación etiqueta `34:11698` · F7/Flecha flujo `34:11700` · F7/Toast éxito `34:11704` · F7/Espacio para soltar `34:11706` · F7/Restablecer orden `34:11708` · F7/Fondo de modal `82:37826` · F7/Panel colapsado `94:44665`.
- Admin: Switch `40:11843` · Fila campo de formulario `40:11888` · Fila espacio para soltar `40:11889` · Menú subopción `40:11895` · Lista tipos de campo `40:11896` · Modal crear campo `40:11913` · Fila formulario de involucrado `45:10160` · Modal crear formulario `45:10174` · Fila categoría de incidente `51:10422` · Modal editar categoría `51:10441`.
- Catálogos: F7/Ícono de categoría `49:10403` (variantes Médico, Protección civil, Seguridad, Servicios públicos, Asistencia, Otros servicios, Improcedentes) · F7/Marcador de incidente `49:10458`.
- Despacho: propuestas de listado `60:14615`, `60:14643`, `60:14668`, `60:14711`, `60:14754` · **Unidad tarjeta (2 columnas)** `66:18398` · Fila 18: `66:18435`, `66:18444`, `66:18445` · Fila 15: `75:23175`, `75:23233`, `75:23322`, `75:23323`, `75:23337` · Fila 14: `79:30740`, `79:30748` · Fila 24: Ícono de unidad `82:37230`, `82:37255`, `82:37301`, `82:37505`, `82:37578`, `82:37649`, `82:37791`.
- Radio (filas 16–17): `94:44580`, `94:44617`, `94:44630`, `94:44631`, `94:44637`, `94:44649`, `94:44657`, `94:44676`, **Widget de radio** `94:45217`, Botón flotante de mapa `99:57516`, `99:55230`, `99:55362`.
- Responsivo (fila 21): Tabla de incidentes (responsiva) `117:57950` · Unidades colapsadas `118:57837` · Botón notas de barra lateral `118:57854` · Operador/Listado colapsado `123:60882`.
- Fila 10: Folio posiblemente relacionado `156:82362` · Bloque posiblemente relacionados `156:82363`.
- Fila 06 v2: **F7/Folio/Tarjeta resumen del folio** `208:91094` (357 px; misma info e íconos que la tarjeta del mapa del sistema actual; íconos Font Awesome).
- Involucrados (30-nov): Botón Dispositivos involucrados `223:89821` · Botón Videollamadas involucradas `223:89827` · Botón NUC involucrados `223:89832` · **F7/Captura/Barra lateral de funciones del incidente** set `225:90232` (Tamaño XL · L `223:89931`, M `225:90192`, S `225:90210`; reemplaza al Sidebar remoto `2:887` en todas las pantallas).
- Involucrados (1-dic): Botón Dinero involucrado `275:100716` · Botón Objetos involucrados `275:100719` (después de NUC).
- HU07/HU05/notas: **F7/Folio/Tarjeta resumen del folio** `208:91094` (rehecha: sin descripción, con origen; datos del folio 2600001112) · **F7/Notificación de error** `236:97523` · **F7/Notas/Separador entre notas** `226:90276`.
- Organización: **F7/Etiqueta de aprobación** `261:100622` (Estado=Aprobada / Pendiente) · **F7/Mapa/Botones flotantes del operador** `220:88537`.
- Fila 05 v2: **Datos del llamante** `202:90827` · **Formulario GeoIT** `188:89185` · **Botón ventana independiente** `188:89299` · **Personas involucradas** `189:89185` · **Tarjeta de persona involucrada** `196:90963` · **Listado de incidentes (actual)** `190:89185` (242×1028).

- **Rediseño (13–14-dic, página Rediseños pendientes):** **F7/Captura/Panel de captura (v2)** `541:105860`
  con bloques opcionales ocultos que cada pantalla prende por override (lista completa e ids en §8j):
  captura, tipificación, corporaciones, dirección (búsqueda/GeoIT/origen), datos del llamante,
  involucrados (tipos, lista, formulario), notas, líneas de acción, resultados, fila de prioridad
  `556:111298` y los 3 órdenes de HU08. Llamada flotante: set `377:97503` (incluye `Estado=Videollamada`
  `550:97874`). Vista previa: `VP/Encabezado del folio` `466:102811` (filas ocultas entre calles y
  sector/subcentro), `VP/Riel` `467:103045` (botón oculto Poste cercano), `VP/Botón del riel`
  `464:102801`, íconos "Íconos · Font Awesome 6.4.0" (nuevo `Ícono/video` `583:107389`).

## 7. Estado por fila del Excel

> Nota 14-dic: las secciones de las Filas 05 (`18:9717`) y 06 (`24:7022`) ya no existen en Page 1; sus filas de esta tabla son históricas.

| Fila | HU / ticket | Estatus Excel (col. S) | Estado del diseño |
|---|---|---|---|
| 05 | Captura desde el mapa (sin ticket) | **EN PROCESO** (30-nov) | v2 con 16 pantallas por comentarios de la analista. Falta cierre/finalización. Ver §8. |
| 06 | Consulta de información del folio | LISTO | Hecha (`24:7022`). **v2 por validar (30-nov)**: pantalla 02 v2 `208:91134` en segunda fila, por comentario de Karina (`2028217494`). Ver §8b. |
| 07 | SDCW-77414 HU026 despacho listado/tarjeta | LISTO | Sección con propuestas de listado de unidades A–D (puestas por Ricardo). **Faltan pantallas de Fase 6.** |
| 08 | PCENTRAL-323691 Voice Blaster | LISTO | **Faltan pantallas de Fase 6.** |
| 09 | SDCW-76384 HU11 Asistente IA | LISTO | 11 pantallas de Fase 6 pasadas. Sin pantallas para RN02–03 y RN08–12. |
| 10 | SDCW-76392 HU19 Asociación sugerida | EN SAIMON LITE | Fase 6 + complemento F7 (bloque "Posiblemente relacionados (n)") `156:82382`, `156:82549`. Por validar. |
| 11 | SDCW-76324 HU015 Perfil masivo | LISTO | Fase 6 + complemento F7 `155:82270` (paneles vacíos, RN08). Por validar. |
| 12 | SDCW-77260 HU019 Multi-idioma | LISTO | Fase 6 + complementos F7 EN `155:82397`, PT `155:82439`. Por validar. |
| 13 | SDCW-77378 HU024 Mensajes al asociar | LISTO | 4 pantallas de Fase 6. |
| 14 | SDCW-77415 HU027 Priorizar folio | LISTO | Hecha + pantalla de Fase 6 de referencia al final. |
| 15 | Recomendación de unidad | LISTO | Hecha. |
| 16 | INNOVA-182215 Radio desde el CAD | PENDIENTE | Construida (Opción A, Opción B y vista operador `99:57517`, `99:57726`, `99:57935`, `114:57959`). **Por validar.** |
| 17 | INNOVA-182216 Grabación de radio en el folio | PENDIENTE | Construida (`99:55364`…`99:55885`). **Por validar.** |
| 18 | Priorizar unidades por sector | LISTO | Hecha. |
| 19, 20, 23 | Paneles dinámicos, campos dinámicos involucrados, iconografía | LISTO | Hechas. |
| 21 | INNOVA-182220 Responsivo CAD | PENDIENTE | Construida (hoja de reglas `110:57251` + 15 pantallas L/M/S). **Por validar.** |
| 22 | INNOVA-182221 Responsivo 089 | PENDIENTE | Construida: llamada XL `143:65223`, L `143:66107`, M `143:66965`, S `143:67844`, S listado `143:68723`; captura XL `144:67426`, L `144:68571`, M `144:69495`, S `144:70782`. **Por validar.** |
| 24 | Equipamiento en unidades médicas | PENDIENTE | HU-02 construida (por validar). **HU-01 (Administración) espera captura del catálogo de unidades.** |
| 25 | INNOVA-182224 Panel de telefonía | PENDIENTE | **Espera captura del panel actual.** |
| 26–29 | IA Advisor (INNOVA-182225/6/7; 29 sin ticket) | — | **EN PAUSA** desde 27-nov (instrucción de dirección). Marcadas en índice y portadas. |

Puntos de quiebre responsivos aprobados: **XL ≥1920 · L 1600×900 · M 1366×768 · S 1280×720**.

## 8. Fila 05 v2 — detalle (trabajo más reciente)

La analista **Karina Valenzuela** dejó 32 comentarios (27-nov) en las pantallas originales 01 `18:9718`, 02 `18:9859`, 03 `18:10643`, 07 `18:14325`, 08 `18:15078`. Se duplicó el flujo en una **segunda fila** de la sección `18:9717` ("v2 (ajustes analista)").

**Pantallas v2:** 01 `173:83255` · 02 `173:83396` · 03 `173:83536` · 04 `173:83676` · 05 `173:83816` · 06 `173:83956` · 07 `173:84096` · 08 `173:84236` · 09 Origen de la llamada `183:85764` · 10 Líneas de acción `184:86059` · 11 GeoIT parte superior `193:89279` · 12 GeoIT parte inferior `193:89876` · 13 Personas involucradas · Datos personales `193:90785` · 14 Personas involucradas (1) `193:91482` · 15 GeoIT desde el botón del mapa `195:90675` · 16 Datos del llamante `202:90884`.

**Cambios aplicados:**
- Todas: listado de incidentes actual (instancia de `190:89185`; el original "Group 8809" oculto) · botones del mapa solo notas, historial y mundo (chat y transacción ocultos) · sin control "150 m · Zona de coincidencia".
- Panel de captura ("Panel de captura (v2)", desacoplado): barra de llamada (número, cronómetro, **Remarcar**) · tarjeta del folio con "Estado, Municipio" y píldora verde "Prioridad baja" (sin fecha de creación) · "Usuario creador" bajo la fecha de los hechos · "Asignar corporaciones" (antes "Asignar unidades") con **botón** azul "Asignar sugeridas" y corporaciones en **2 filas** (18 íconos) · "Dirección del incidente" con botón de **ventana independiente** y pestañas Ingresar dirección (con "Guardar dirección") / Buscar = **GeoIT** (ícono de mundo) / **Origen de la llamada** · contadores: descripción 4000, Calle 50, Núm. ext./int. 10, Entre calles 50, Referencia 400, C.P. 15 · placeholders estándar · scroll simulado donde no cabe (09 y 12 muestran la parte inferior).
- 08 Notas: "Escribe una nota y presiona Enter para enviar", contador 0/4000, tooltip "Bitácora", separador entre notas, anotación de ventana independiente.
- 09 Origen de la llamada (sistema actual): copiar, Colonia, Calle*, Nro. Exterior, Estado*, Municipio*, C.P., Latitud, Longitud, Limpiar campos / Guardar dirección + anotación "visible según permiso del perfil".
- 10 Líneas de acción (Hidalgo HU49): ícono en barra lateral; pestañas Videovigilancia / Operador / Despacho; 7 líneas de Operador.
- 11–12 GeoIT (réplica del sistema actual) con scroll; 12 lleva la anotación de permiso de Guardar.
- 13–14 Personas involucradas (patrón de "Personas 1–4" con campos del sistema actual); datos de ejemplo inventados ("Juan Fernández Rodríguez 'El Ferras'").
- 15 GeoIT desde el botón del mundo del mapa: panel junto a la captura + polígono del sector. "Capas de mapa" = **Mostrar / ocultar polígonos** (no hay panel de capas aparte).
- 16 Datos del llamante ("el otro de Hidalgo" que mencionó Karina): ícono de teléfono de la barra lateral; Nombre/s, A. Paterno, A. Materno, Años, Sexo, Nacionalidad, Teléfono del llamante (+52), ¿Es víctima?, Ocultar datos del llamante.

**Decisiones de Ricardo (30-nov):** botón Guardar visible según permiso (solo anotación) · placeholders estándar del CAD · "Asignar sugeridas" como botón · corporaciones en 2 filas · conservar separador entre notas · nota máx. 4000 · prioridades verde/amarilla/roja = baja/media/alta · fila 05 = EN PROCESO.

**Pendiente de la fila 05:** flujo de **cierre y finalización** del botón "Atendido por operador 911" (Ricardo conseguirá captura o explicación: qué pasa al dar clic, confirmación, motivo/tipo de cierre, estatus final, diferencia cierre vs. finalización). Referencias parciales en Hidalgo: Bloque 1 "Finalización de llamadas al tipificar improcedente" (`1264:3291`) y Bloque 2 HU04 "Pop up vista rápida" (`10802:9927`).

**Comentarios de Figma:** no se pueden resolver ni borrar por API. Ricardo los resuelve a mano. Ya atendidos todos menos el de "Te faltan flujos de este botón, cierre y finalización" (id `2026537731`). Para listarlos: `get_comments` con `resolved:false`.

## 8b. Fila 06 v2 — resumen con la info de la tarjeta del mapa (30-nov, Claude Code)

- **Comentario de Karina** (`2028217494`, sobre `24:7595`): el panel "Resumen de incidente" junto al listado debe mostrar la información de la **tarjeta del folio que aparece sobre el mapa** en el sistema actual (Ricardo compartió captura del sistema de Hidalgo).
- **Construido:** sección `24:7022` creció a 2940 px de alto (segunda fila); se desplazaron +1400 px todas las secciones de abajo (separación de 400 px verificada, sin traslapes nuevos). Título `208:91303`, descripción `208:91304`, pantalla **02 v2** `208:91134`, instancia de la tarjeta `208:91575`, anotación `208:91664`. La original `24:7595` se conserva.
- **Tarjeta** (`208:91094`): ícono de categoría · folio · tipo · No. llamante / tipo de línea · íconos ver, ventana independiente y cerrar · cronómetro · dirección con C.P. · Entre calles · Latitud/Longitud · Sector · Subcentro · Fecha/Hora de creación · Fecha/Hora de los hechos · descripción del incidente · barra derecha con 3 íconos (el de arriba es aproximado: `file-export`; ⇄ `right-left`; → `arrow-right`). Barra izquierda roja = prioridad alta (igual al marcador del folio en el mapa).
- **Corrección de Ricardo (30-nov):** el componente junto al listado lleva **solo lo que trae la tarjeta**. En la v2 se ocultaron (no se borraron): encabezado "Resumen de incidente", tarjeta anterior "Folio/Captura", todo el bloque "Content" (fecha de los hechos, descripción, Asignado a, Seguimiento, Razonamiento por corporación, Incidentes asociados), el scrollbar y la **barra lateral de navegación**. Se quitó el fondo del panel; el contenedor `208:91267` ahora mide 373×297 y solo muestra la tarjeta.
- **Decisión de Ricardo:** poner los mismos íconos tal cual, sin definir aún qué hace cada uno; el "-" de la tarjeta es la descripción del incidente (texto simulado).
- **Datos inventados:** No. llamante 4731234567 / MÓVIL · Entre calles: Calle Fresnos y Calle Olmos · Latitud 21.01858 / Longitud -101.25817 · Sector: Guanajuato Centro · Subcentro: C4 Guanajuato. La descripción se reutilizó de la pantalla original.

## 8c. Listado de incidentes actualizado (30-nov, Claude Code)

- Ricardo compartió captura del listado actual del sistema (Hidalgo) y pidió que el listado del operador se vea **igual**.
- Se actualizó el componente maestro **F7/Operador/Listado de incidentes (actual)** `190:89185` → cambia en las **16 pantallas de la fila 05 v2** y en la 02 v2 de la fila 06.
  - Buscador con borde `#9EACCD`; contadores con íconos (amarillo `?`, cian mano, gris `x`) y valores 0 / 656 / 0; switch "Creados por mí" claro.
  - 8 tarjetas reconstruidas con los **datos reales de la captura** (folios 2600001114 a 2600001106, Hidalgo): ícono en círculo blanco + folio (color de prioridad: amarillo `#FFD21F`, rojo `#E8242A`, verde `#3DBE3D`) + tipo en negritas; "No. llamante:" con valor en negritas; dirección en mayúsculas; fecha alineada a la derecha.
  - Paginación: "100" y control de páginas con flechas grises y "1" al centro.
  - **Íconos aproximados** (Font Awesome; no se pueden copiar de la captura): pin (location-dot), celular, persona (child-reaching), mapa (ferroviario), logo "SES" dibujado.
- **Fila 06 v2** (`208:91134`): Group 8809 oculto, instancia del listado `214:91531`; resaltado movido al primer folio; la tarjeta `208:91094` ahora trae los datos del folio **2600001114** tomados de la captura del sistema (barra izquierda amarilla, ícono pin en círculo blanco). La descripción "adulto mayor solo y desorientado…" es **inventada**.
- El marcador rojo "Group 617" y la etiqueta del folio en la 02 v2 los movió Ricardo al centro: **al seleccionar un incidente el mapa se centra en él**.
- **Replicado (30-nov):** el listado anterior (`Group 8809`, componente remoto `2:70`) se cambió por `190:89185` con `swapComponent` en **29 pantallas de Fase 7**: fila 05 originales (8), fila 06 (01 y 02), 16 (4), 17 (4), 19 (4), 20 (3), 21 (3: captura L y S, consulta L) y 23 (1). Los resaltados "Folio seleccionado" de 6 pantallas (06·02, 17 ×4, 21 consulta L) se alinearon al primer folio (y 161, alto 93).
- **No se cambió** en filas 09 y 10 (pantallas de Diseño Fase 6, 254×1080; la fila 10 tiene el bloque "Posiblemente relacionados" dentro del listado). **Decisión de Ricardo (30-nov): se quedan así.** Las 22 instancias ocultas de `2:70` se dejaron.
- Ojo: en las pantallas con panel de resumen/captura anterior, el folio del panel sigue siendo el de ejemplo (FOLIO…345, Guanajuato) y ya no coincide con el listado de Hidalgo.
- **Tarjeta `208:91094` ajustada a la paleta del CAD:** fondo `#263550`, barra de acciones `#3E5378`, separadores `#3E5378`; folio amarillo de prioridad SemiBold 12, tipo Bold 11, "No. llamante" Regular 11 + valor Bold, datos en SemiBold 11 (como la tarjeta del sistema), descripción Regular 11, interlineado 118 % (igual que el listado).

## 8d. Botones flotantes del mapa (30-nov, Claude Code)

- Por comentarios de Karina, se **eliminaron los botones de chat (`bi:chat-dots`) y transacción (`uil:transaction`)** de los botones flotantes del mapa del operador en **todas** las pantallas (63 grupos "Component 15/16"; 126 botones borrados, no ocultos). Quedan **notas · historial · mundo (GeoIT)**, alineados a la derecha con el mismo espaciado.
- **Corrección de Ricardo (30-nov):** el primer intento editó cada grupo a mano y quedaron distintos (en la fila 05 v2 con espaciado de 134 px). **Se rehízo con componente:** nuevo component set **F7/Mapa/Botones flotantes del operador** `220:88537` (sección `34:11673`), variantes `Asistente IA=No` `220:88494` (notas · historial · mundo, 177 px, separación 21 px) y `Asistente IA=Sí` `220:88514` (avatar Saimon IA + los 3).
- Los 63 grupos sueltos se sustituyeron por **instancias "Botones flotantes del mapa"** (53 "No", 10 "Sí" en fila 09), alineadas al mismo borde derecho y altura que tenían. Cualquier cambio futuro se hace en el componente.
- En RN15 y RN16/17 (fila 09, Fase 6) hay dos filas de botones porque el diseño original de Fase 6 ya traía dos grupos.

## 8e. Tipos de involucrado completos en la barra lateral (30-nov, Claude Code)

- **Comentario de Karina** (`2028650264`, sobre `173:83396`): "te faltan mas involucrados, como videollamadas". **Indicación de Ricardo:** solo agregar 3 íconos **debajo del clip** (Adjuntos) en la barra lateral del panel de captura: **Dispositivos involucrados** (cámara), **Videollamadas involucradas** (círculo blanco con punto rojo) y **NUC involucrados** (texto "NUC"). Sin pantallas nuevas.
- **Componentes nuevos** (sección `34:11673`, x3000): Botón Dispositivos involucrados `223:89821` · Botón Videollamadas involucradas `223:89827` · Botón NUC involucrados `223:89832` (32×32, ícono 20 px blanco; la cámara y la videollamada son SVG dibujados, aproximados a la captura del sistema).
- **F7/Captura/Barra lateral de funciones del incidente** `223:89931`: copia local del Sidebar remoto (`2:887`, Type=Funciones incidente) con los 3 botones tras el clip.
- **Replicado:** las 36 instancias del Sidebar remoto (filas 05 originales y v2, 06, 17, 19, 20, 21, 23) se cambiaron con `swapComponent` a `223:89931`, conservando el botón activo de cada pantalla (Incidente, Notas o Personas). En las 7 barras **desacopladas** de la fila 05 v2 (pantallas 09–16) se insertaron instancias de los 3 botones bajo el clip (antes de "Líneas de acción" donde existe).
- **Responsivo (decisión de Ricardo, 30-nov): scroll en la barra.** La barra es ahora el component set `225:90232` con variante **Tamaño**: `XL · L` `223:89931` (1000 px, sin scroll), `M` `225:90192` (757 px) y `S` `225:90210` (709 px), estas dos con scroll simulado (riel `#1C2A42` + indicador `#7A8BA8`, 6 px, x48) y el contenido en la parte superior. Aplicado en la fila 21: M `124:61475`, `124:63813`; S `124:62091`, `124:62707`, `124:64201`. En las pantallas donde la barra va anidada en el panel remoto, la instancia conserva 1000 px (no se puede redimensionar) y el panel la recorta; el riel se ve igual.

## 8f. Separador de notas y nuevas HU de Jira (30-nov, Claude Code)

- **Separador entre notas** (pedido de Ricardo): componente **F7/Notas/Separador entre notas** `226:90276` (línea punteada 1 px `#778BBA`, guion 2/3, 353 px). Insertado entre las 3 notas de la pantalla 08 v2 (`173:84236`, lista `173:88588`). La 08 original vive dentro del panel remoto y no se tocó.
- **El flujo de captura se separó en HU** bajo la épica/padre **SDCW-88357** ("[Rediseño y mejoras]"), todas POR HACER (30-nov): HU01 SDCW-88358 Captura desde el mapa (base, config. global, permisos) · HU02 SDCW-88359 Datos del llamante y origen de la llamada (+ ocultar datos, videollamada) · HU03 SDCW-88360 Clasificación (orden de tipos, motivos adicionales, subconjuntos, macroevento) · HU04 SDCW-88361 Involucrados y búsqueda por medida cautelar · HU05 SDCW-88362 Registro de notas (ventana independiente, Enter o botón) · HU06 SDCW-88363 Usuario creador, resultados y líneas de acción · HU07 SDCW-88364 Tarjeta de información del folio · HU08 SDCW-88377 Reorganización de paneles · Tarea SDCW-88378 ajustes de la tarjeta (pantalla 02 · Resumen del incidente, revisión de Karina).
- **Decisión de Ricardo (30-nov): duplicar** las pantallas en una sección por HU e **incrustar el Figma en cada HU como ventana** (embedCard), no como URL suelta.
- **Secciones creadas** (nombre = `<clave> · <summary de Jira>`, portada + pantallas numeradas `HU0X · NN · …` + flechas):
  - HU01 SDCW-88358 `228:90278`: v2 01, 02, 03, 07, 11, 12, 15.
  - HU02 SDCW-88359 `228:95250`: v2 09 Origen de la llamada, 16 Datos del llamante.
  - HU03 SDCW-88360 `228:96101`: v2 04, 05, 06 (tipificación).
  - HU04 SDCW-88361 `228:97918`: v2 13, 14 (personas involucradas).
  - HU05 SDCW-88362 `228:100780`: v2 08 Notas.
  - HU06 SDCW-88363 `228:100993`: v2 02 (usuario creador), 10 Líneas de acción.
  - HU07 SDCW-88364 `228:101852`: fila 06 · 01 Listado, 02 v2 Resumen (tarjeta).
  - HU08 SDCW-88377 `228:102111`: fila 19 · 01–04 (paneles dinámicos).
  - Orden en la página: fila 05 → HU01…HU06 → fila 06 → HU07 → filas 07…19 → HU08 → fila 20…; reapilado con 400 px, sin traslapes.
- **Faltan pantallas por HU** (esperan capturas/definición): HU02 Videollamada · HU03 Motivos adicionales, Subconjuntos, Macroevento · HU04 demás tipos de involucrado y búsqueda por medida cautelar · HU05 notas en ventana independiente · HU06 Resultados · HU07 acciones, Origen de la emergencia y estados (tarea SDCW-88378) · HU08 revisar contra RN-05/RN-14 · cierre/finalización (no está en ninguna HU).
- **Jira:** el conector devuelve la descripción solo en markdown; se reconstruye en ADF (negritas, cursivas, viñetas) y se agrega al final `## Entregables` + "Diseño en Figma:" + embedCard (layout wide). **Las 8 HU enlazadas (30-nov)**: Ricardo confirmó que la ventana se ve bien en HU01 y se hicieron HU02–HU08; en cada una se releyó el texto y quedó igual + bloque Entregables. La tarea SDCW-88378 no se enlazó (no es HU). Si un analista reescribe una HU, revisar que no se pierda el bloque (JQL `parent = SDCW-88357 AND description ~ "figma"`).
- **Índice actualizado (30-nov):** filas HU01–HU06 tras la fila 05, HU07 tras la 06 y HU08 tras la 19 (`231:97519`…`231:97582`), con liga a su sección, "Jira: POR HACER" y avance/faltantes. El frame del índice ahora crece solo (AUTO).
- **Match HU ↔ Figma: solo por tema, NO validado RN por RN.** Discrepancias detectadas (30-nov):
  - HU07: la tarjeta muestra la **descripción** del incidente (RN-08 lo prohíbe); falta **Origen de la emergencia** y su ícono (911); acciones sin mapear a sus nombres; faltan estados (CA-10/12/14/15/18).
  - HU08: las pantallas de la fila 19 usan el **panel anterior** (sección "Fecha y descripción" movible, "Dirección", "Código postal", sin usuario creador); orden predeterminado distinto al de RN-08; la pantalla "Secciones colapsadas" no la pide la HU. Sí tiene "Restablecer orden".
  - HU01: la 01 muestra la ubicación de la **llamada** (ANI/ALI) con "Crear incidente", no la selección de un punto cualquiera del mapa (CA-01); sin notas de config. global/permisos (CA-03 a CA-06).
  - HU02–HU06: lo que hay coincide con la HU, pero cada una tiene faltantes (ver lista arriba) y ninguna tiene nota de permiso activo/inactivo ni de rediseño inactivo.
- **Validación CA por CA (30-nov, skill validate-ux-design; solo desktop 1920, evidencia = textos visibles de cada pantalla).** CA cubiertos: HU01 2/7 · HU02 2/5 · HU03 0/5 (orden del catálogo requiere validación humana) · HU04 1/6 · HU05 2/6 · HU06 1/5 · HU07 4/18 · HU08 6/16. Todas **Rechazado** por ahora; buena parte de los faltantes son solo notas (rediseño inactivo, otro perfil, permiso inactivo).
  - Bloqueantes: HU07 descripción en la tarjeta (RN-08) · HU08 orden predeterminado distinto (RN-08), fecha de los hechos movible y sin usuario creador (RN-06), pantalla "Secciones colapsadas" fuera de alcance.
  - Observaciones: HU01·03 muestra "FOLIO-" (en las demás FOLIO9867678234) · HU03 "Notificación de hallazgo" sin código 502 · HU05 muestra a la vez Enter y botón (RN-03 dice según configuración) · HU06 Líneas de acción incluye "Videollamada Carbyne." (pista de qué es Videollamada en HU02).
- **HU07 y HU08 reconstruidas (30-nov, OK de Ricardo: "el diseño casi igual, solo reacomodar orden/textos").**
  - **Tarjeta `208:91094` (cambia también la fila 06 · 02 v2):** sin descripción (oculta, RN-08) · ícono de origen (celular) + fila "Origen de la emergencia: Botón de pánico App móvil" bajo el encabezado (Ricardo: el ícono superior izquierdo es el origen; complementarlo con texto) · datos reales del folio **2600001112** ABUSO DE CONFIANZA (captura de Ricardo) · acciones renombradas según RN-09 · borde y folio en verde. En las pantallas que la usan, el resaltado del listado pasó al folio 1112 (y 360), la etiqueta del mapa dice 2600001112 y el marcador central es verde.
  - Estados por override en la instancia: acción deshabilitada = opacidad 35 %, sin permiso = oculta, origen inactivo = texto oculto.
  - Nuevo componente **F7/Folio/Error al cargar la tarjeta** `236:97523` (borde e ícono naranja; texto **sugerido**, la HU no lo define).
  - HU07 `228:101852`: 01 Listado · 02 Tarjeta desde el listado `228:101962` · 03 Desde el mapa `236:97527` · 04 Folio cerrado `236:97916` · 05 Sin llamada activa `236:98303` · 06 Sin permiso + origen oculto `236:98690` · 07 Error `236:99077` · nota morada `236:99427` (CA-15/16/17 y pendientes: catálogo de orígenes, texto del error).
  - HU08 `228:102111`: se borraron los duplicados de la fila 19 (los originales siguen en la fila 19). Nuevas sobre el panel v2 (base HU03·03 con datos): 01 Orden predeterminado `237:98691` · 02 Arrastrando `238:97348` · 03 Orden guardado `238:98087` · 04 Restablecer `238:98807` · 05 Inactiva `238:99532` · nota `238:100254`. Fijos arriba: encabezado, fecha de los hechos, usuario creador; contenedor "Paneles reorganizables" (Dirección, Descripción, Tipificar, Asignar) con asa (grip) en cada encabezado, "Restablecer orden" arriba a la derecha y scroll simulado. Toasts inventados: "Orden de paneles guardado en tu perfil", "Se restableció el orden predeterminado".
- **Faltantes HU01–HU06 (30-nov, "sí, sigue"):**
  - HU01: nueva **01 · Seleccionar punto en el mapa** `239:99373` (sin llamada: barra de llamada oculta, recuadro "PUNTO" con dirección, coordenadas y "Crear incidente", pin azul; CA-01). Las demás se renumeraron 02–08. Corregido "FOLIO-" → FOLIO9867678234 en la 04.
  - HU05 · 02 rehecha (1-dic, Ricardo): la ventana es una **pestaña de navegador** (barra de pestañas y de direcciones estilo Chrome oscuro, URL inventada "cad-saimon/captura/notas/FOLIO9867678234") y **horizontal** 1160×640; dentro, la lista de notas a todo lo ancho y sin el botón de ventana independiente.
  - HU05: nueva **02 · Notas en ventana independiente** `239:99839` (ventana sobre el mapa con las notas; nota 4 inventada "Se solicita apoyo de ambulancia en el lugar." también en la captura; CA-03/CA-04).
  - Notas moradas "CA sin pantalla y pendientes" en HU01–HU06 (y=1400 de cada sección). Siguen esperando captura/definición: Videollamada y datos ocultos (HU02), Motivos adicionales/Subconjuntos/Macroevento (HU03), demás involucrados y medida cautelar y mensaje de validación (HU04), validación de nota (HU05), Resultados y guardado (HU06).
- **Insumos de Ricardo y pantallas nuevas (30-nov, segunda tanda):**
  - Ricardo pegó arriba del índice la pantalla actual de videollamada: `244:98994` "Desde diseño actual" (nodo suelto, referencia).
  - **Reglas del sistema aprendidas:** datos del llamante ocultos = se cifran con asteriscos como contraseña · **notificación de error** = cuadro rojo en la esquina superior derecha · **validación de campo** = borde `#FF6D6D` y debajo "*mensaje" Poppins Medium en el mismo color (referencia Hidalgo Bloque 1 `13:7590`).
  - **Acuerdo Ricardo–Karina:** no se diseñan los formularios de los demás tipos de involucrado (son demasiados).
  - HU02: casilla "Ocultar datos del llamante" desmarcada en la 02 · **03 Datos del llamante ocultos** `246:99160` (asteriscos) · **04 Videollamada** `246:99877` (bloque `244:99036` clonado bajo la barra de llamada, escalado a 357 px). Se corrigió el componente Datos del llamante `202:90827`: "Fila apellidos" ahora horizontal (los inputs de apellidos no se veían).
  - HU03: **04 Clasificación completa** `246:100658`: Subconjunto bajo el tipo (valor simulado "Choque contra objeto fijo"), Motivos adicionales y Macroevento como selectores.
  - HU04: **03 Validación al guardar involucrado** `246:101413` (formulario desacoplado; Tipo de implicado en rojo + "*Seleccione el tipo de implicado", sugerido).
  - HU05: **03 Nota que no cumple validaciones** `246:102423` (área de texto en rojo + "*Escribe una nota antes de registrarla", sugerido).
  - HU06: **03 Resultados** `247:100556` (catálogo de Hidalgo: 8 resultados con casilla y cantidad, Total de involucrados, Guardar; botón nuevo en la barra lateral; cantidades de ejemplo 2, 1, total 3). **Ícono de Resultados (Ricardo, 1-dic):** lista con casillas, igual que Hidalgo (FA `list-check`). **Líneas de acción (Ricardo, 1-dic): ícono cambiado a bandera con palomita (como Hidalgo)** en los 9 botones "Button/Icon Líneas de acción" (fila 05 v2 09–12, HU01 06–07, HU02 01, HU06 02–03). Son marcos desacoplados, no componente: si se agregan pantallas nuevas, copiar el ícono de uno de ellos.
  - HU07·07: el componente de error ahora es **F7/Notificación de error** `236:97523` (rojo `#E8242A`, texto blanco) arriba a la derecha.
  - Pendientes que quedan: búsqueda por medida cautelar (HU04), confirmar textos de validación, catálogo real de Subconjuntos, ícono de Resultados vs. Líneas de acción.
- (histórico) Propuesta: rehacer HU07 (7 pantallas: listado, tarjeta desde listado y desde mapa, folio cerrado, sin llamada activa, acción sin permiso + origen oculto, error) y HU08 (5 pantallas sobre el panel v2: predeterminado, arrastrando, personalizado guardado, restablecer, reorganización inactiva).

## 8g. Aprobación de gerencia y orden de secciones (1-dic, Claude Code)

- **Regla de Ricardo:** las secciones de HU van **en el orden en que llegan las historias** (HU01…HU08 seguidas), no intercaladas por fila del Excel. Ricardo movió HU08 (SDCW-88377) justo debajo de la fila 06 / HU07.
- **Línea amarilla** `250:100814` (rectángulo 42125×140, puesto por Ricardo) entre HU08 y la fila 07: **arriba = HU aprobadas por gerencia**, **abajo = pendientes** (falta visto bueno para liberar presupuesto).
- Componente **F7/Etiqueta de aprobación** `261:100622` (variantes `Estado=Aprobada` cian con palomita, `Estado=Pendiente` naranja con reloj, texto "APROBADA" / "PENDIENTE DE APROBACIÓN"). Instancia en la esquina superior izquierda (80, 72) de cada portada:
  - Aprobadas: fila 05, HU01–HU07, fila 06, HU08.
  - Pendientes: filas 07 a 29 (la fila 07 tiene 2 portadas, ambas etiquetadas). "Extra" y "Referencia" no llevan etiqueta.
- Si una HU cambia de estado: cambiar la variante de su instancia (o moverla de lado de la línea amarilla) **y** el texto de la columna "Aprobación gerencia" del índice.
- **Índice (1-dic):** nueva columna "Aprobación gerencia" (entre Estatus Excel y Avance; Funcionalidad bajó a 940 px): "✓ Aprobada" `#0E7490` / "◷ Pendiente" `#C2410C`. La fila HU08 se movió debajo de HU07 (mismo orden que las secciones). Subtítulo: "Actualizado: 1-dic-2026".
- La sección de componentes `34:11673` ahora está arriba a la izquierda (x -7879, y -22541), movida por Ricardo.

## 8h. Comentarios de Ricardo del 1-dic (aplicados)

- **Textos en todas las pantallas:** pestaña "Ingresar dirección" → **"Dirección del incidente"** (53; en marcos desacoplados la pestaña ahora se ajusta al texto) · se quitó la etiqueta **"Usuario creador:"** (queda solo "Operador 911", 39) · **"Nombre(s) del llamante"** en el componente Datos del llamante.
- **Botón "Atendido"** en azul sólido `#4368F3` con texto/ícono blancos en las 62 apariciones (antes `#778BBA`, parecía deshabilitado).
- **Origen de la emergencia** en el encabezado del folio de los 43 paneles de captura v2: fila "Origen de la emergencia: Botón de pánico App móvil" con ícono de celular, bajo Estado/municipio (no aplica a los paneles remotos de las pantallas originales).
- **Barra lateral:** nuevos componentes **F7/Involucrados/Botón Dinero involucrado** `275:100716` ($) y **Botón Objetos involucrados** `275:100719` (caja), después de NUC en el componente de la barra (3 variantes; scroll de M/S recalculado con 884 px) y en las 17 barras desacopladas.
- **Catálogo de tipificación:** buscador "Busca una opción..." arriba de las categorías en las 4 pantallas con el catálogo abierto (HU03 01–02 y fila 05 v2 04–05).
- **GeoIT** (componente `188:89185`): botón de ventana independiente "Abrir mapa en ventana independiente" en el encabezado (junto a Mostrar/ocultar polígonos); espacio del encabezado flexible.
- **Notas:** casilla marcada **"Presiona Enter para enviar"** bajo el campo de nota en las 5 áreas de nota (HU05 01–03, pestaña y fila 05 v2 08). En la pestaña del navegador (HU05·02) se agregó arriba el **folio y "Prioridad baja"**.
- **HU01:** dos pantallas nuevas tras la 04 — **05 Guardar descripción deshabilitado** `276:101237` (sin texto, botón `#3E5378`) y **06 Guardar descripción habilitado** `276:101947` (con texto, azul). Solo en este escenario, no en todas las pantallas. HU01 queda con 10 pantallas (renumeradas).
- Reapilado respetando la línea amarilla (aprobadas arriba / pendientes abajo); se cerró el hueco entre filas 19 y 20.

## 8i. Rediseños pendientes · Componente de llamada flotante y paneles dimensionables (4-dic, Claude Code)

- **Pedido de Ricardo:** reducir el componente de llamada (barra de 1315×132 sobre el mapa) a uno **flotante y arrastrable** que no choque con la captura; mismo contenido que hoy + **transcripción**. Paneles **dimensionables**: solo listado (242–420 px) y captura (443–640 px), rangos propuestos "de momento". Al ensanchar el listado (≥ 400 px) pasa de **tarjetas a tabla**. Insumos: 3 propuestas (expandido con historial, colapsado, sin llamada) y video de un sistema con divisores arrastrables. Se maquetará después en Cursor.
- **Íconos del encabezado (Ricardo):** Remarcar, Transferir, Videollamada.
- **Sección** `353:97415` en la página `347:103719`: portada `353:97416` (etiqueta Pendiente) · 00 Barra actual `353:97426` · 01 Sin llamada `353:97886` · 02 Entrante (sugerida) `353:98369` · 03 En progreso con captura `353:98948` · 04 Tooltip de motivo `355:98700` · 05 Historial `355:99287` · 06 Transcripción `355:100274` · 07 Lista negra `355:101232` · 08 Arrastrar `355:102164` · 09 Bordes arrastrables `355:103331` · 10 Paneles ensanchados `355:103774` · nota morada (decisiones/pendientes).
- **Componentes nuevos** (sección `34:11673`, marco `349:97234` al fondo): **F7/Llamada/Componente flotante** `352:97655` (400 px, auto layout; variantes Estado = Sin llamada, Entrante, En progreso, Lista negra, Historial, Transcripción) · **F7/Llamada/Tooltip de motivo** `353:97411` (propiedad de texto Motivo) · **F7/Panel/Divisor dimensionable** `353:97410` (Reposo / Arrastrando) · **F7/Operador/Listado de incidentes (tabla)** `352:97656` (420 px; columnas Folio, Incidente, No. llamante, Dirección, Fecha; mismos datos que las tarjetas) · íconos F7/Ícono/* (Font Awesome 6.7.2) en `349:97234`.
- Contenido del componente: asa ⋮⋮, tipo de línea + estado, número, cronómetro (cian), Remarcar/Transferir/Videollamada, Crear incidente, onda de audio, fecha/hora, contadores Procedentes/No procedentes/Totales (colores de la barra actual), 7 motivos de No procedente (solo ícono + tooltip), aviso de lista negra naranja, pestañas Transcripción llamada / Historial de llamadas (n) con ventana independiente y scroll.
- **Pendientes:** OK de Ricardo · estado Entrante sin captura · ¿quitar la barra de llamada del panel de captura (duplica número/cronómetro/Remarcar)? · el historial desplegado puede tapar el recuadro ANI/ALI (se resuelve arrastrando) · al ensanchar la captura la cuadrícula de corporaciones no se reacomoda del todo · datos inventados (fecha de llamada, historial con folios 1098/0977 y direcciones de Pachuca/Tulancingo, transcripción, rangos de ancho).
- **Ajustes de Ricardo (4-dic, segunda ronda, aplicados directo sin v2 porque "todavía estamos probando"):** sin onda de audio ni asa (se arrastra desde la zona de datos) · orden: **datos de la llamada → fila de funciones (Remarcar, Transferir, Videollamada, botón "Crear incidente") → No procedente → desglose** · **al crear el incidente** desaparecen No procedentes y Crear incidente y se quita la **barra de llamada de la captura** (número, cronómetro, Remarcar) para no repetir. Ricardo duda entre integrar o dejar flotando → dos opciones en la sección.
  - Variantes nuevas: `Con incidente (flotante)` `360:98253` · `Integrado en captura` `360:98316` (377×108, va en el panel en lugar de la barra de llamada) · `Integrado desplegado` `360:98384` (pestañas + 200 px con scroll).
  - Pantallas rehechas (las anteriores 03–10 se borraron): 03 En progreso `361:101303` · 04 Tooltip `361:101846` · 05 Historial `361:102397` · 06 Transcripción `361:103000` · 07 Lista negra `361:103574` · 08 Arrastrar `361:104122` · **09 Opción A integrada** `361:104670` · **10 Opción A desplegada** `361:105421` · **11 Opción B flotante** `361:106230` · 12 Bordes arrastrables `362:101211` · 13 Paneles ensanchados `362:101698` (12–13 con la Opción A). Índice: fila R01 `355:105153`.
  - **Pendiente:** se quedan **las dos opciones (A y B)** hasta que decidan (Ricardo, 4-dic); no borrar ninguna.
- **Maqueta en Cursor (6-dic):** Ricardo la construye en Cursor en esta misma carpeta. Instrucciones para Cursor en `docs/plans/maqueta-llamada-flotante.md` (reglas de código, carpetas, node-ids, tokens, comportamientos, datos de ejemplo y prompt inicial). Código en `src/maqueta/`: **HTML, CSS y JS puros**, sin npm ni bundler, abre con doble clic (scripts `defer`, sprite inline); única dependencia externa Poppins. Ya existe `src/maqueta/assets/iconos.svg` (18 íconos Font Awesome Free 6.7.2, CC BY 4.0). Confirmado por Ricardo (6-dic): alcance = lo diseñado en §8i, datos simulados, barra de controles de demo para cambiar estado y Opción A/B; mapa como fondo CSS salvo que Ricardo deje `assets/mapa.png`.
- **Saimon Design System (6-dic):** Ricardo decide que el sistema de diseño (`C:\Users\richi\Documents\saimon-design-system`, versión 2.1.0; base `foundation/` + capa `cad/`) será la base de la UI. Regla instalada: `.agents/rules/saimon-frontend-ui.md` (estilos solo de los tokens, FA 6.4.0, accesibilidad, criticidad alta). La maqueta en Cursor queda **en pausa** (aviso en `docs/plans/maqueta-llamada-flotante.md`) hasta alinear: `vendor/saimon-design-system/`, `design-system/MASTER.md`, tokens y FA 6.4.0 (borrar `src/maqueta/assets/iconos.svg`, que es 6.7.2).
  - Instrucciones para el repo del sistema de diseño (lo que le falta para maquetar): `docs/instrucciones-saimon-design-system.md`. Ojo: la copia local tiene la Fase 4 P1 sin commit (tabs, tabla, toast, alerta, switch, casilla, `components.js`).
  - **Figma · versión Saimon DS:** colección de variables **"Saimon DS 2.1.0"** `VariableCollectionId:377:97469` (modos Oscuro `377:0` / Claro `377:1`; colores de la base, `f7/accent-cyan (propuesto)`, `tint/*` con alfa para fondos al 14–18 %, espaciados y radios). Las transparencias de pintura sobre variables no se ven en instancias: usar variables `tint/*`.
  - Componentes nuevos (marco `349:97234`): `F7/Llamada/Componente flotante · Saimon DS` `377:97503` (9 variantes; botones secundarios como `.btn--ghost`; contadores como `.badge`) · Listado (tabla) · Saimon DS `377:98205` · Divisor · Saimon DS `377:98361` · Tooltip · Saimon DS `377:98374`. Originales intactos.
  - Sección **`377:102781`** "Rediseño · Llamada flotante · Versión Saimon DS 2.1.0" (página Rediseños pendientes, debajo de la original): 00 Tokens y equivalencias `379:105006` · 03 `377:102782` · 07 `377:103233` · 09 Opción A `377:103882` · 11 Opción B `377:104667` · 13 ensanchados `377:105450` · Componente oscuro/claro `378:103622` · nota `379:105166`. En las pantallas solo se re-ligaron a tokens los colores del shell que coinciden; prioridades, marcadores y estatus conservan sus colores. Índice R01 actualizado.
  - **ADOPTADA (Ricardo, 6-dic):** el Saimon DS es la base de la UI de Fase 7 → `docs/decisions/D-001-saimon-design-system-base-ui.md`. La versión Saimon DS del rediseño es la vigente; la sección original `353:97415` se renombró "(referencia, antes de Saimon DS)" y no se borra. Las HU01–HU08 aprobadas no se rehacen por esto.
  - **Repo listo para maquetar (6-dic):** `vendor/saimon-design-system/` = **2.2.0** (commit `6a7b4b2`, ya trae tabs, tabla, toast, alerta, casillas y `components.js`) con `VERSION` · `design-system/MASTER.md` (criticidad alta, orden de carga, `--f7-accent-cyan`, huecos) · `design-system/pages/llamada-flotante.md` (medidas `--f7-*`, equivalencias, íconos FA 6.4.0) · instrucciones de Cursor rehechas con prompt (`docs/plans/maqueta-llamada-flotante.md`) · borrado el sprite FA 6.7.2. Verificado con página temporal (borrada): tokens en oscuro y claro correctos; Poppins, FA y `components.js` no se pudieron probar en la vista del navegador (sin red / instantánea). CLI agents 0.8.1.
  - **Maqueta (7-dic):** Ricardo ya la construye en Cursor (`src/maqueta/` con `img/` para mapa y logos). Agregó al alcance (plan §7b y prompt §11): **marcador de la llamada + pop-up ANI/ALI** (solo eso: sin zona de coincidencia, sin íconos ni "CREAR INCIDENTE" del pop-up) · **clic en folio** → resaltado + tarjeta (HU07·02) + marcador del folio · **doble clic** → vista previa = panel "Resumen de incidente" de la fila 06·02 `24:7595`, junto al listado, se cierra con ✕ · **HU08** reorganizar secciones de la captura con asa, guardado y "Restablecer orden".
  - Pendiente: que la base suba `--accent-cyan`, `.btn--icon`, tooltip, avatar, shell de 3 paneles con divisor y panel flotante sobre mapa.
  - Revisión 7-dic tarde (Óscar, Karina, Pamela, Montserrat): checklist en `docs/ajustes-revision-7dic.md`, pasado al plan como sección 7c (gana sobre la 7b: la ubicación de la llamada vuelve completa —geocerca, íconos y "Crear incidente" en el pop-up ANI/ALI— y esas acciones salen del componente de llamada; ojitos lista blanca/negra/medida cautelar; se elimina la tarjeta del folio; Tipificar + Asignar en una sola sección; logo Cíclope redibujado en `src/maqueta/img/ciclope.svg`) y prompt para Cursor en la sección 12. Pendiente: HU de "5 folios / folios cercanos" (Óscar) y validar alcance con Uriel.
  - IA en la llamada (9-dic): Figma `364:108233` (motor de protocolos: sugerencia de preguntas sin repetir + entidades detectadas). Sin HU en Jira. Ricardo eligió: ambas partes, dentro de la pestaña Transcripción del componente de llamada, con información mínima n/5, estado del llamante, palabras resaltadas y traducción, simulación automática. Plan sección 7d (+ js/ia.js, revisión 16–17) y prompt sección 13. Después de la maqueta: actualizar Figma con los ajustes que Ricardo hizo en ella.
  - **Avance de la maqueta (7-dic):** hechas las 6 partes en `src/maqueta/` (layout de 3 zonas con divisores, llamada con estados, desplegable transcripción/historial, arrastre sobre el mapa de Google, Crear incidente, listado tarjetas ↔ tabla desde 400 px). Revisión final contra la sección 9 del plan hecha con Edge headless: sin errores de consola, sin literales fuera de tokens, contraste ≥ 4.5 en ambos temas salvo `folio-card__meta` en oscuro (4.4). Cambio de token: `--f7-accent-cyan` claro pasó de `#0e7490` a `#0d6e8a` (el valor de la variable en Figma sigue siendo el anterior). Decisiones: mapa = iframe de Google Maps; `img/` solo para imágenes de Figma (logos); la **captura rápida solo aparece al pulsar "Crear incidente"**; con incidente abierto la llamada pierde "Crear incidente" y "No procedente" (Opción B: sigue flotando; Opción A: se integra arriba de la captura y la tarjeta del mapa se oculta); sin llamada la captura abierta permanece; "Cerrar captura" es solo control de la demo. Borradas las `img/mapa-*.svg` (ya no se usan). Candidatos para el sistema de diseño: tooltip, botón de solo ícono, avatar de llamada, divisor dimensionable, panel flotante arrastrable sobre el mapa, input con contador, input con ícono, botón de corporación, tarjeta de incidente, tarjeta de folio, tarjetas de línea de tiempo de llamadas, llamada compacta integrada en un panel, listado tarjetas ↔ tabla por ancho. Decidido por Ricardo: el mapa angosto a 1440 px con ambos paneles al máximo se deja así.
  - **Funcionalidades 7b (7-dic):** parte 1 (marcador ANI/ALI) hecha. **Parte 2 hecha (clic en folio)** con `js/folio.js`: resaltado en tarjetas y tabla, tarjeta resumen del folio (Figma `228:101962`/`208:91094`, sin descripción, con barra Reactivar/Asociar incidentes/Asociar llamada) y marcador con etiqueta en el color de la prioridad; se cierra con ✕, Escape o clic en el mapa. Probado en el navegador en ambos temas y con listado en tarjetas y tabla; contraste ≥ 4.5 en texto. Datos del folio inventados salvo `2600001112`. **Parte 3 hecha (doble clic → vista previa "Resumen de incidente")**: columna propia junto al listado (`.layout--vista`), con folio, hechos, Descripción, Asignado a, Seguimiento (línea de tiempo con scroll), Razonamiento por corporación e Incidentes asociados (secciones `<details>`); convive con la captura abierta; se cierra con ✕ o Escape y también se abre con el ícono de la tarjeta. Probado en ambos temas, contraste ≥ 4.5 en texto. **Parte 4 hecha (HU08, `js/captura.js`)**: las cuatro secciones de la captura (Dirección, Descripción, Tipificar, Asignar corporaciones; orden predeterminado el de la HU08) se reordenan con el asa (mouse, táctil y flechas del teclado), el orden se guarda en `localStorage` y "Restablecer orden" vuelve al predeterminado, con los toasts de la HU. Con esto quedan hechas las partes 1 a 4 de la 7b.
  - **Ajustes 7c (7-dic tarde / 9-dic):** **partes 1 a 6 hechas** en `src/maqueta/`:
    - **Parte 1:** ubicación completa de la llamada (geocerca con degradado, pop-up ANI/ALI con columna de íconos y "Crear incidente"; acciones fuera del componente de llamada).
    - **Parte 2:** componente de llamada (20 motivos No procedente en 2×10; 3 tabs desplegables centrados; escenarios Sin llamada, Entrante, En progreso, Lista blanca, Lista negra, Medida cautelar con ojitos/estrella; redimensionado con asa guardado en `localStorage`).
    - **Parte 3:** íconos del mapa reubicados según referencia del sistema actual: arriba a la izquierda en columna vertical (`.map__controles`: Zoom +/-, Galería, **Ubicación de la llamada** `#mapa-default`, Abrir mapa en otra ventana, Configuración) y abajo a la derecha en fila circular +20 % (`.map__acciones`: Notas, Historial, GeoIT y **Cíclope** con `img/ciclope.svg`; botón de ventana quitado de Dirección).
    - **Parte 4:** captura rápida flotando sobre el mapa a la derecha (dentro de `<main class="map">`, con divisor `.divider--capture`; `.map__acciones` se recorre a la izquierda cuando abre); encabezado fijo sin título "Captura rápida" ni flecha; municipio y "Origen de la emergencia" en `--text-primary` (blanco en oscuro); "Operador 911" bajo "Fecha/ hora de los hechos:" en la misma altura del selector; "Restablecer orden" en menú de tres puntos junto a la fecha; orden predeterminado **Descripción (+25 % alto) → Tipificar + Asignar (una sola sección movible, 2×10 corporaciones) → Dirección** (Entre calle 1/2 en 2 columnas, ritmo vertical compacto). Pendiente solo barra fija de dirección si aplica.
    - **Parte 5:** tarjeta flotante del folio eliminada (clic simple solo resalta y pone marcador en el mapa); vista previa ("Resumen de incidente") flota sobre el mapa a la izquierda (recorre `.map__controles`), suma No. llamante y Origen de la emergencia, y su barra lateral derecha (`.vista-previa__rail`) queda idéntica a `.capture__rail` (mismo fondo `--bg-main`, ancho, padding, íconos `--font-size-2xl`, agrupación 3+1+1: Resumen/Llamadas/Historial · Notas · Involucrados, más las acciones del folio al fondo).
    - **Parte 6:** un solo botón **Involucrados** (`fa-users`) en la barra lateral que oculta la captura y abre la pestaña de Involucrados con fila superior de 12 tipos (incluye Cíclope, NUC, Dinero y Objetos), formulario y registros por tipo.
  - **Estado del repo:** último commit `5cc6560` (en `main` de seguritechrp/Cad-fase-7). Los cambios de las partes 2 a 6 de la 7c aún no están en commit; subirlos con `git add` + `git commit` + `git push` cuando Ricardo lo pida.
- **Vista previa del folio (10-dic, Figma hecho):** sección `462:110223` "Rediseño · Vista previa del folio · Saimon DS 2.2.0" en "Rediseños pendientes", con toda la información de Saimon Light (`457:119228` HU15-Vista Previa). 7 pantallas 387×1012: 01/02 Resumen (superior e inferior con scroll simulado) `469:102973`/`469:103232`, 03 Historial de llamadas `470:103210`, 04 Transcripción `470:103353`, 05/06 Involucrados Personas/Vehículos `470:103678`/`470:103855`, 07 Notas `470:103459`. Componentes `VP/*` en `464:102762` e íconos FA 6.4.0 en `462:110224`. Decisiones aprobadas por Ricardo: riel Resumen · Historial de llamadas · Transcripción · Involucrados (un solo ícono `fa-users` con submenú de los 12 tipos) · Notas; orden del Resumen (Descripción → Datos del llamante con contadores y llamadas → Origen → Ubicación con minimapa → Asignado a → Seguimiento → Razonamientos → Incidentes asociados); datos de ejemplo folio 2600001114 Actopan. Decisiones mías: la fecha sale de la tarjeta a dos filas "creación/hechos"; Transcripción sustituye al botón del reloj (Seguimiento queda en el Resumen); involucrados de solo lectura. Inventados: llamante, llamada asociada, persona, vehículo, notas, razonamiento. Fotos de involucrados = marcador "foto (reemplazar)". Plan §7e, revisión 18 y prompt §14 para Cursor.
- **SDCW-60787 · [Complemento involucrados]HU02-Previsualización de documentos involucrados (10-dic, Figma hecho, por validar):** sección `478:102762` al final de Page 1 (y≈63866). Base: pantalla HU04·02 (`228:98325`) clonada, con el botón Adjuntos (clip) activo. 6 pantallas: 01 lista "Documentos involucrados (6)" con botón ojo "Previsualización de documentos" + tooltip (RN01, RN04) `483:102858`; 02 PDF/Word con Anterior · Página 1 de 3 · Siguiente `483:103688`; 03 MP4 con reproducir, contador, silenciar, volumen, ampliar y menú ⋯ (Velocidad de reproducción, Descargar) `483:104564`; 04 MP3/WAV `483:105455`; 05 TXT `483:106390`; 06 imagen `483:107245`. Visor = modal de 1000×740 centrado sobre la pantalla con fondo oscurecido; marca de agua diagonal "alias · perfil · IP" (RN03). Componentes en "Componentes · HU02 Previsualización": `F7/Involucrados/Tarjeta de documento involucrado` (6 tipos), `F7/Tooltip (abajo)`, `F7/Visor/Menú de opciones de reproducción`, `F7/Visor/Marca de agua` (Claro/Oscuro), `F7/Visor/Visor de documentos` (5 tipos) e íconos FA. Decisiones mías (Ricardo no eligió y se tomaron las recomendadas): sección en Page 1 y visor en modal. Inventados: nombres de archivos, textos del informe y de las notas, "OPERADOR911 · Operador · 10.20.4.115". Fotograma del video e imagen = mapa marcado "(reemplazar)". La nota de la HU sobre aceptar MP3/WAV en la carga no se diseñó. Índice: fila C02. **Para Cursor:** plan §7f (node-ids, tabla hex → tokens, comportamiento simulado sin archivos reales), §3 (nuevo `js/visor.js` e `img/adjunto-ejemplo.jpg` exportada del Figma), revisión 19 y prompt §15.
- **Últimos 5 folios procedentes (10-dic, sin HU, pedido de Óscar):** sección `488:113730` en "Rediseños pendientes" (debajo de la vista previa). 4 pantallas del componente de llamada: 01 oscuro `489:113739`, 02 tooltip `489:114148`, 03 sin folios `489:114563`, 04 claro `489:114870`; componente `F7/Llamada/Tarjeta de folio procedente` `488:113795` (Prioridad Alta/Media/Baja). Decisiones mías: tarjetas en vez de tabla (el componente mide 400 px); pestañas sin conteos entre paréntesis y "Transcripción llamada" → "Transcripción" para que quepan; "abrir en ventana" baja al encabezado del panel. Opciones: ojo = vista previa, carpeta = reactivar, flecha = asociar llamada (por confirmar con la HU). 4 folios tomados de la captura del sistema; el 2600001098 es inventado. Plan §7g, revisión 20 y prompt §16.
- **Últimos 5 folios · ajuste por HU (11-dic):** llegaron PCENTRAL-220664 (HU16 folios cercanos), 220665 (HU16.1 asociar), 220666 (HU18.2 reactivar), 220721 (HU18.3 complementar) y 220667 (HU18.4 vista previa), todas DONE. Decisión de Ricardo: solo se adapta lo que vive en el componente de llamada; listado, modales, captura y vista previa no se rediseñan. Figma rehecho en `488:113730`: 01 número `500:114236`, 02 cercanos `500:114665`, 03 tooltip cerrado `500:115094`, 04 sin registros `500:115529`, 05 claro `500:115845`; tarjeta `488:113795` ahora Prioridad × Estatus (Abierto/Despachado/Cerrado, cerrados en gris), Switch `499:114368`, Orden por fecha `499:114377`. Ojito = Complementar información (abiertos/despachados), carpeta = Reactivar incidente (cerrados), flecha = Asociar llamada (todos). Folios cercanos inventados. Cursor ya hizo la primera versión (443302f): plan §7g reescrito, revisión 20 y prompt §17.
- **Actualizar Figma con la maqueta (11–13 dic):** comparación y plan en `docs/plans/actualizacion-figma-desde-maqueta.md` (26 diferencias, Ricardo aprobó todas). Hechos: paso 2 (componente de llamada), B (Transcripción con IA, Procedentes, variante No procedentes) y C (captura de 11 y 13, barra lateral agrupada `521:116010`, 09 Opción A marcada descartada); ver "Avance" del documento. D (mapa: `F7/Mapa/Controles` y `F7/Mapa/Accesos rápidos`, sin marcadores ni "33 Incidentes activos"). E (vista previa: encabezado, riel con IA, secciones; pantallas nuevas 08 Documentos involucrados y 09 Visor). Actualización completa; pendiente revisión de Ricardo. Ojo: al ligar variables con `setBoundVariableForPaint` usar como color base el valor del modo Oscuro, si no el texto puede verse negro.

## 8j. Réplica del rediseño en las HU y HU07.1 (13 y 14-dic, Claude Code)

**Tarea (ya terminada):** replicar en las HU aprobadas (Page 1, HU01–HU08) el diseño que ya se actualizó desde la
maqueta en la página "Rediseños pendientes". Plan, ids de origen/destino, inventario por HU y
dudas abiertas: **`docs/plans/replica-maqueta-en-hu.md`**. Detalle de lo que cambió en el diseño
(pasos 2, B, C, D, E): `docs/plans/actualizacion-figma-desde-maqueta.md` → "Avance".

Decisiones vigentes del rediseño (13-dic):
- La llamada **siempre flota** sobre el mapa (Opción A descartada). Sin llamada no hay botones de acción.
- La **tarjeta del folio ya no existe**: la reemplaza la **vista previa** (un clic en el folio, HU07 reescrita el 8-dic; antes se decía doble clic).
- El análisis de llamada (IA) vive en la pestaña Transcripción del componente de llamada.
- Los documentos involucrados y el visor viven en Involucrados → Adjuntos de la vista previa.
- El **listado de incidentes no se rediseña**.
- Mapa: controles a la izquierda, 4 accesos abajo a la derecha, sin marcadores ni "33 Incidentes activos".
- Trampa técnica: al ligar variables con `setBoundVariableForPaint`, sembrar el color con el valor
  del modo Oscuro (`valuesByMode['377:0']`); con {0,0,0} el texto puede salir negro.

Respuestas de Ricardo (13-dic): HU07 se rehace con la vista previa (la tarjeta se oculta); HU08
respeta el orden de su RN-08; HU01 · 01 también con mapa limpio; listado igual, con nota de que el
doble clic abre la vista previa.

**Avance de la réplica (14-dic):**
- **HU01 replicada** (10 pantallas, verificadas con captura; falta revisión de Ricardo). Panel de
  captura v2 convertido en componente **`F7/Captura/Panel de captura (v2)` `541:105860`** (en la
  pantalla 11 de Rediseños) con bloques opcionales ocultos que cada HU prende por override:
  Guardar descripción (deshabilitado `545:105890` / habilitado `545:105893`), tipificación
  seleccionada `545:105896`, corporaciones asignadas `545:105898` y seleccionadas `546:108379`,
  dirección por búsqueda `545:105995` y GeoIT `545:106066`. Paneles anteriores ocultos, no borrados.
  02 usa la llamada en estado Entrante; 10 mueve la llamada a x 300 para no tapar el panel GeoIT.
  Nota morada con la CA-07 nueva (captura de datos de folio existente → pantalla actual).
- **HU02 replicada** (4 pantallas, verificadas; falta revisión de Ricardo). Decisión de Ricardo:
  la **videollamada va dentro de la llamada flotante** → variante nueva `Estado=Videollamada`
  `550:97874` del set `377:97503` (la de Con incidente + bloque de video). Panel v2 con bloques
  nuevos: Origen de la llamada `550:97666`, Datos del llamante `550:97762` y ocultos `550:97818`.
  En 01 se simula el scroll (se oculta fecha/descripción) para que quepa Guardar dirección; en 04
  la llamada con video va a x 292 para no tapar la burbuja ANI/ALI.
- **HU03 replicada** (4 pantallas, verificadas; Jira sin cambios desde el 3-dic). Bloques nuevos
  del panel v2: Catálogo de tipificación `554:98590`, Catálogo · categoría abierta `554:98847`,
  Subconjunto · Motivos adicionales · Macroevento `554:99147`. Nota morada sin cambios.
- **Encabezado con prioridad (pedido de Ricardo, 14-dic):** al tipificar, el encabezado del folio
  muestra chip de prioridad + "código – tipo" (fila `556:111298` del panel v2, copiada de la
  variante Alta de `VP/Encabezado del folio`; tipo recortado con "…"). Prendida en HU01 08–10,
  HU02 01 y HU03 03–04; anotaciones recolocadas. Aplicarla en toda pantalla nueva con tipificación.
- **HU04 replicada** (3 pantallas, verificadas; Jira sin cambios desde el 7-dic). Decisión de Ricardo
  (14-dic): Involucrados **como la maqueta**: un solo botón en la barra (activo + contador), fila de
  tipos arriba y vista **lista** ("Personas involucradas en el incidente", buscador, tarjeta con
  Eliminar/Editar, "+ Agregar involucrado") o **formulario** con "Regresar" (sin pestañas Datos
  personales / Personas involucradas). Bloques nuevos del panel v2: Tipos `561:100442` (13: los 12
  de la maqueta + **Botón de pánico** con ícono de mano; Dispositivos = cámara de comercio), Lista
  de personas `561:100530`, Formulario de persona `561:100557` y su validación `561:100693`. Cada
  pantalla oculta "Frame 1160445060" (secciones de captura) y prende los suyos; barra lateral con
  Involucrados activo por override (íconos ligados a variables). Nota morada con RN-03 (Resultados
  y Líneas de acción en HU06, Transcripción en la llamada) y 089. La sección creció 180 px y lo de
  abajo bajó 180. Pendiente: medida cautelar (sin captura) y revisión de Ricardo.
- **HU05 replicada** (3 pantallas, verificadas; Jira sin cambios desde el 3-dic). Notas ya coincidía
  con la maqueta: solo cambió el entorno. Bloque nuevo del panel v2 **Notas del incidente**
  `565:102975` (copiado del panel viejo, 357×856, campo de nota abajo) con opcionales ocultos
  **Nota 4** `565:103045` y **Nota con validación** `565:103046` (en 03 se oculta "Nota con opción
  Enter"). Barra lateral con Notas activo. En 02 la ventana independiente y sus anotaciones se
  recorrieron a x 304 para no tapar los Controles. Nota morada: Accesos rápidos → notas y doble clic
  del listado. Pendiente: CA-05 (validaciones y texto) con la analista; revisión de Ricardo.
- **HU06 replicada** (3 pantallas, verificadas; Jira sin cambios desde el 3-dic). 01 usa el panel v2
  por omisión (usuario creador "Operador 911" bajo la fecha; anotación cambiada a "Usuario creador
  del folio (no editable)", sin fila de prioridad porque no hay tipificación). Bloques nuevos del
  panel v2 copiados del panel viejo: **Líneas de acción** `570:101553` y **Resultados** `570:101583`
  (02 y 03, con prioridad + tipo y su botón activo en la barra). Nota morada: doble clic del listado.
- **HU07 rehecha con la vista previa** (5 pantallas, verificadas). Jira cambió el 8-dic: la HU ahora es
  "Rediseño de la vista previa del folio" y se abre con **un solo clic** (no doble clic); la tarjeta
  se retira y sus acciones e info (Captura de datos, Reactivar, Asociar incidente/llamada, Poste
  cercano; entre calles, sector, subcentro) pasaron a **HU07.1 SDCW-88675** (sin Figma ni sección).
  Decisiones de Ricardo (14-dic): seguir la HU (un clic; notas moradas de HU01, HU04–HU06
  corregidas), ocultar las pantallas viejas 06–07 (y reusar los frames 04–05), y ajustar **copias**
  de la vista previa sin tocar las de Rediseños. Pantallas: 01 Listado (mapa limpio), 02 Vista previa
  desde el listado, 03 desde el mapa, 04 Resumen (scroll), 05 Involucrados. En las copias: sin
  "Ubicación del incidente" (RN-11), dirección en texto en el encabezado y fila nueva "Registró
  folio · OPERADOR911" (RN-07), Botón de pánico en los tipos. Mapa limpio salvo el marcador del
  folio seleccionado con etiqueta 2600001114 (RN-12); folio resaltado en el listado; Controles a
  x 649 (a la derecha de la vista previa) y Accesos rápidos a x 1720. Sección +180 px.
- **HU08 replicada** (5 pantallas, verificadas). Jira 10-dic: Tipificar incidente + Asignar corporaciones
  son un solo bloque que se mueve junto (RN-16, CA-17); orden predeterminado Dirección → Descripción →
  bloque (RN-08). En el panel v2 `541:105860` se agregaron 3 bloques ocultos en su columna:
  "HU08 · Orden predeterminado" `576:101499` (con "Menú de opciones · Restablecer orden" oculto
  `576:102848`), "HU08 · Orden personalizado" `576:102853` y "HU08 · Arrastrando bloque" `576:104202`
  (espacio "Soltar aquí" + bloque levantado solo con encabezados). Los tres a 357 px, sin estirar
  (layoutAlign INHERIT), con la tipificación 10104 seleccionada. Instancias: 01 `576:113519`, 02
  `576:120705`, 03 `576:127891`, 04 `576:135077` (menú ⋮ abierto, como la maqueta), 05 `576:142263`
  (sin asas ni menú ⋮). Llamada flotante, Controles y Accesos clonados; toasts bajo la llamada.
  Nota morada con CA-17 y la llamada fuera del encabezado. Índice actualizado.
- **HU07.1 diseñada** (SDCW-88675, 7 pantallas, verificadas). Sección nueva `583:103068` entre HU07 y
  HU08 (y 7075; HU08 y todo lo de abajo bajaron 2434 px; índice agrandado y fila nueva tras HU07).
  Pantallas: 01 acciones + entre calles/sector/subcentro, 02 Captura de datos (pantalla actual = panel
  anterior), 03 Reactivar con folio cerrado, 04 reactivado (toast), 05 Asociar incidente (resultado en
  Incidentes asociados), 06 Asociar llamada (llamada en Llamadas involucradas), 07 Poste cercano (marcador
  en el mapa). Componentes: ícono nuevo `Ícono/video` `583:107389`; botón oculto "Poste cercano al
  incidente" en las 5 variantes de VP/Riel; filas ocultas "entre calles" y "sector y subcentro" en las 3
  variantes de VP/Encabezado del folio. Decisiones (Ricardo 14-dic): ícono de cámara de video para el
  poste y solo clic + resultado para asociar (sin redibujar modales). Datos inventados: entre calles
  Av. Juárez y Calle Hidalgo, poste PCH-0142 a 85 m. Figma vinculado en Jira (Entregables, embed a la sección `583-103068`) el 14-dic.
- **14-dic · HU01–HU08 y HU07.1 marcadas como realizadas** en el índice (✓ … · realizada), por indicación
  de Ricardo. Revisión de Entregables en Jira: HU01–HU06, HU08 y HU07.1 tienen la ventana de Figma de su
  sección; HU07 (SDCW-88364) la había perdido al reescribirse el 8-dic; **revinculada el 14-dic** (`228-101852`).

## 8k. Estado al 4-dic-2026 (histórico; lo vigente está en §0)

### Orden de la página (Page 1, de arriba hacia abajo)
1. `34:11673` **Referencia · Componentes de la propuesta** (arriba a la izquierda, x -10181; la movió Ricardo).
2. `89:44633` **00 · Índice y avance** (columnas: Fila · Funcionalidad · Estatus Excel · **Aprobación gerencia** · Avance).
3. **Bloque APROBADO por gerencia** (arriba de la línea amarilla): Fila 05 `18:9717` → HU01 `228:90278` → HU02 `228:95250` → HU03 `228:96101` → HU04 `228:97918` → HU05 `228:100780` → HU06 `228:100993` → HU07 `228:101852` → Fila 06 `24:7022` → HU08 `228:102111`.
4. **Línea amarilla** `250:100814` (separador puesto por Ricardo).
5. **Bloque PENDIENTE de aprobación** (abajo de la línea): Filas 07 a 29, luego Extra `61:17774` y Referencia de Despacho `89:44875`.
6. Nodo suelto arriba del índice: `244:98994` "Desde diseño actual" (pantalla actual de videollamada, referencia).

### Historias de usuario del flujo de captura (Jira, padre SDCW-88357 "[Rediseño y mejoras]")

| HU | Jira | Sección Figma | Pantallas | Estado | Falta |
|---|---|---|---|---|---|
| HU01 Captura desde el mapa | SDCW-88358 | `228:90278` | 10 | Aprobada · por validar | — |
| HU02 Datos del llamante y origen | SDCW-88359 | `228:95250` | 4 | Aprobada · por validar | — |
| HU03 Clasificación | SDCW-88360 | `228:96101` | 4 | Aprobada · por validar | Catálogo real de Subconjuntos |
| HU04 Involucrados y medida cautelar | SDCW-88361 | `228:97918` | 3 | Aprobada · por validar | **Búsqueda por medida cautelar** (falta captura) |
| HU05 Registro de notas | SDCW-88362 | `228:100780` | 3 | Aprobada · por validar | Confirmar validaciones de nota |
| HU06 Folio, resultados, líneas de acción | SDCW-88363 | `228:100993` | 3 | Aprobada · por validar | — |
| HU07 Tarjeta de información del folio | SDCW-88364 | `228:101852` | 7 | Aprobada · por validar | Catálogo de orígenes; texto de error |
| HU08 Reorganización de paneles | SDCW-88377 | `228:102111` | 5 | Aprobada · por validar | **Comentario nuevo de Ricardo (4-dic): "añadir paneles dimensionables"** |

- Las 8 HU tienen el **Figma incrustado (embedCard) al final de la descripción** en Jira (bloque "Entregables"). Tarea SDCW-88378 (ajustes de la tarjeta, de Karina) cubierta por HU07; no se enlazó.
- Cada sección de HU: portada con etiqueta **APROBADA**, pantallas `HU0X · NN · …` con título/descripción/flechas, y **nota morada** (CA sin pantalla + pendientes para la analista).

### Comentarios de Figma sin resolver (al 4-dic)
- **Nuevos, sin atender:**
  - Ricardo (4-dic) `2035413025`: "añadir paneles dimensionables" — posición absoluta (612, 9970), justo arriba de la sección **HU08**. Confirmar con Ricardo a qué pantallas aplica.
  - Karina (2-dic), **Fila 07 HU026 (pendiente de aprobación)** — listado de unidades:
    - Opción C · Tabla compacta `146:69511`: "falta un botón que se llama recargar unidades de fuerza" · "te falta el tipo de unidad, patrulla, ambulancia y eso" · "título de la sección" · "contador" · "abrir notas en ventana independiente".
    - Opción B · Agrupada por estatus `146:69191`: "falta el sector" · "falta el nombre de la etapa".
  - Karina (2-dic) **Fila 13** `151:77763`: "falta validar nomás el diseño, si es este o el otro".
  - Karina (2-dic) **Fila 09** RN01 `152:84092`: "el diseño actual es distinto, ¿se cambiará?".
- **Ya atendidos, falta que Ricardo los marque como resueltos:** los 11 de Ricardo del 1-dic (`2030117897` … `2030146421`) y los viejos de Karina `2028217494` (fila 06) y `2026536857` (separador de notas). La API no puede resolver comentarios.

### Revisión del 4-dic (inicio de sesión) y nueva página
- **Jira (lote SDCW-88357):** SDCW-88378 se **reescribió como Historia** "HU08-Aplicación de permisos por estado en los componentes rediseñados" (9 RN, 7 CA; choca de número con SDCW-88377). Sin sección ni Entregables. HU01–HU07 editadas el 3-dic 22:50 en bloque (conservan Entregables; HU01 sin cambio de alcance visible). **5 HU nuevas de Sugerencias** (SDCW-88587…88591, protocolos/transcripción/IA) ya enlazadas por otra persona a `305:98710` en la página **"Protocolo"** (`127:63469`, antes "Sugerencias | CADSAIMON"). Falta decidir con Ricardo si entran a nuestro flujo.
- **Nueva página "Rediseños pendientes"** (`347:103719`): rediseños **sin HU**, basados solo en diseño. Las HU01–HU08 no se tocan. Ver §8i.

### Reglas nuevas desde el 30-nov (resumen; detalle en §3–4 y §8g–8h)
- Secciones de HU **juntas y en el orden en que llegan** las historias (no por fila del Excel).
- Etiqueta de aprobación en cada portada (`F7/Etiqueta de aprobación`) + columna en el índice; respetar la línea amarilla al reapilar.
- Validar cada HU **RN por RN y CA por CA** antes de dar por terminado; lo que no lleva pantalla va en la nota morada.
- Estilos del sistema: validación de campo = borde `#FF6D6D` + "*mensaje" abajo; error = **notificación roja arriba a la derecha**; datos ocultos = asteriscos.

---

## 9. Pendientes globales (al 14-dic, orden sugerido)

**Flujo de captura (SDCW-88357) — diseño terminado; solo cierres:**
1. Commit de los cambios locales (lo hace Ricardo): brief, `docs/plans/*` (incluye 3 planes nuevos sin
   registrar), `docs/tools/md2adf.py` y cambios en `.agents/skills/` que no hizo Claude en esta sesión.
2. HU04: decidir si la búsqueda por medida cautelar sigue (falta captura del sistema actual); si no,
   quitar "falta medida cautelar" del índice.
3. Dudas para la analista (Karina): HU07.1 (¿más acciones?; ícono/resultado de Poste cercano), HU07
   (cierre de la vista previa; edición de involucrados), HU05 CA-05, catálogo de Subconjuntos (HU03).
4. HU07.1: confirmar si gerencia la aprobó (portada dice "POR APROBAR", índice "Por confirmar").
5. Si Karina reescribe una HU, revisar que no pierda "Entregables" en Jira (pasó con HU07 el 8-dic).
   Para volver a vincular: skill `jira-vincular-figma-hu` + `docs/tools/md2adf.py` (lista de secciones).
6. SDCW-88378 (HU08 de permisos por estado): sin sección ni diseño; decidir con Ricardo.

**Fuera del flujo de captura (sin cambios desde el 4-dic):**
7. Comentarios de Karina en Filas 07, 09 y 13 (§8k) y el de Ricardo "paneles dimensionables" (HU08).
8. Filas del Excel: validación de 10, 11, 12, 16, 17, 21, 22 y 24; pantallas de Fase 6 de filas 07 y 08;
   fila 25 espera captura del panel de telefonía; fila 24 HU-01 espera catálogo de unidades; 26–29 en pausa.
9. Excel columna S sin tocar desde el 30-nov: pasar a LISTO lo que Ricardo apruebe.
10. Sesión de `agents login`: vence el 20-dic (pedir a Ricardo `agents login`).

## 10. Aprendizajes de negocio

- En captura el operador **no asigna unidades, solo corporaciones** (unidades = perfil Despacho).
- Los campos de dirección deben estar siempre visibles. Tipificación por categoría (Catálogo Nacional 9-1-1). La consulta del folio se abre desde el listado de la izquierda.
- Estatus de unidad (despacho): rosa = asignada · amarillo = en traslado · blanco = disponible · rojo = arribó. Asignación = arrastrar la unidad al folio; varias unidades = Ctrl + clic.
- Botones redondos del borde inferior del mapa (operador): notas, historial y mundo (GeoIT); abren paneles a la derecha.
- CAD actual: fecha de creación solo en la tarjeta del listado; bajo "Fecha de los hechos" va el usuario creador; la sección se llama "Dirección del incidente"; campo "C.P."; botón Guardar depende de permiso del perfil.
- Dirección del incidente tiene 3 pestañas: Dirección del Incidente (Google Maps), mundito = **GeoIT**, **Origen de la llamada**. El mapa de la captura tiene botón de ventana independiente.
- Involucrados: barra de tipos (persona, vehículo, domicilio, teléfono, arma, sustancia, objeto, cámara, otro, NUC); formulario de personas con NUC, grupo delictivo, modus operandi, imagen y observaciones (1000).
- En el 089 la captura de la denuncia es un **modal grande sobre el mapa**, no un panel lateral.
- Saimon Lite: el listado muestra arriba "*Incidentes posiblemente relacionados (n)".
- Hidalgo: "Origen de la llamada" es una pestaña junto a Dirección; las Líneas de acción se registran por área (Videovigilancia, Operador, Despacho).
- **Al seleccionar un incidente, el mapa se centra en él** (marcador + etiqueta del folio al centro). Ricardo movió así el marcador en la fila 06 v2 (30-nov).
- **Regla de componentes (Ricardo, 30-nov):** todo cambio a un componente se replica en **todas** las pantallas donde aparece ese elemento (cambiar instancias antiguas por la nueva).
- Ya existe un switch oculto "Solo disponibles" en el panel de unidades de despacho (`56:13124`).

## 11. Aprendizajes técnicos (Figma Plugin API vía use_figma)

- `use_figma` es **atómico**: si hay un error no se aplica nada; reintentar corregido. Declarar variables sin repetir nombres en el mismo script.
- Para tocar capas **ocultas dentro de una instancia** (prender un bloque opcional), poner `figma.skipInvisibleInstanceChildren = false` al inicio: si no, `findOne`/`findAll` no las ven. Crear la instancia y aplicarle overrides en llamadas separadas.
- `await figma.setCurrentPageAsync(page)` antes de trabajar; en otros archivos `page.loadAsync()`.
- Cargar fuentes antes de editar texto (`figma.loadFontAsync({family:'Poppins',style})`; en textos existentes `await figma.loadFontAsync(t.fontName)`). Arial puede fallar: usar try/catch.
- **No clonar un nodo después de convertirlo en componente**; clonar primero.
- El panel de captura del operador es componente **remoto**: para modificarlo, `detachInstance()` en la pantalla y desacoplar también sus instancias internas; dentro de una instancia no se puede insertar ni borrar hijos. Después de `detachInstance`, volver a leer los hijos (el id cambia).
- El panel v2 tiene **capas ocultas duplicadas** (p. ej. otro "Asignar sugeridas" en "Frame 1160445054"): filtrar por nodos visibles al buscar por texto.
- En el panel v2, la columna "Frame 1160445086" mide 377 px si se oculta su scrollbar: fijar contenido nuevo a **357 px**.
- Cambiar tamaño de pantallas: **`resizeWithoutConstraints`** (`resize` aplica restricciones y mueve elementos).
- `resize()` deja ambos ejes FIXED: después poner `primaryAxisSizingMode/counterAxisSizingMode='AUTO'` si debe crecer. `layoutSizingHorizontal='FILL'` solo después de `appendChild`.
- Hijos HUG de auto layout pueden quedar más angostos que su contenido fijo: fijar tamaño de los hijos.
- En WRAP, un hijo FILL no ocupa la línea completa: partir la cuadrícula.
- En component sets no repetir nombre entre propiedad de texto y de variante; al clonar variantes se pierden `componentPropertyReferences`: reasignarlas.
- Instancias anidadas no se pueden redimensionar dentro de otra instancia.
- Redimensionar una instancia de listado escala sus hijos: regresar al tamaño original, desacoplar y crecer con `resizeWithoutConstraints` clonando tarjetas.
- Pantallas con auto layout en el frame raíz: superpuestos con `layoutPositioning='ABSOLUTE'`.
- Scroll simulado: poner el frame de contenido en `layoutMode='NONE'`, `clipsContent=true`, desplazar hijos con `y -= offset`, y dibujar riel + indicador a la derecha.
- Al clonar pantallas que eran pasos de otra HU, quitar anotaciones heredadas.
- **No se puede copiar entre archivos de Figma**: Ricardo pega las pantallas en Fase 7 y yo las acomodo.
- Comentarios: solo lectura (`get_comments`).
- `get_screenshot` con `enableBase64Response:true` para ver la imagen; `maxDimension` 1400–1920 para revisar detalle.
- Bloques nuevos dentro de una columna auto layout de un componente: si tienen `layoutAlign='STRETCH'` se estiran en la instancia aunque el principal mida 357; poner `layoutAlign='INHERIT'`.
- Bloques ocultos en un componente: el alto AUTO puede quedar mal mientras están ocultos; fijar alto/recorte igual que el bloque base.
- Jira: `getJiraIssue` con `adf` puede devolver markdown; para reescribir la descripción se convierte con `docs/tools/md2adf.py` (agregar la HU a su lista SECTIONS) y se envía en ADF con el `embedCard` al final. La búsqueda de texto de Jira no indexa las URL de los embed: revisar "Entregables" leyendo la descripción.
- Al insertar una sección nueva entre HU: bajar todo lo de abajo (excepto el índice) el alto + 400 y agrandar el índice si su tabla crece.
- Tras cada cambio que crezca una sección: reapilar secciones (excepto el índice) en orden de `y` con 400 px de separación y comprobar traslapes de todos los nodos de primer nivel.

## 12. Primer paso al retomar en Claude Code

1. Leer `AGENTS.md`, este archivo (§0 primero) y la memoria (`.agents/memory/INDEX.md` y la de Claude).
2. Crear sesión de Figma sobre `ylwQookRI19mfptHkrJrEi` y verificar índice `89:44633`, componentes `34:11673`,
   panel v2 `541:105860` y las secciones de §0.
3. Listar comentarios sin resolver (`get_comments`) y compararlos con §8k: avisar cuáles son nuevos.
4. Revisar en Jira el lote (`parent = SDCW-88357 ORDER BY rank`): HU nuevas o reescritas, y que todas
   conserven "Entregables".
5. Preguntar a Ricardo qué sigue (pendientes de §9) y proponer antes de construir.
