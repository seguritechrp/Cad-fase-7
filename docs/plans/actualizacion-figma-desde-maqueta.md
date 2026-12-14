# Actualizar Figma con la maqueta (11-dic)

Comparación de la maqueta publicada (GitHub Pages, commit `c2cb4b1`, 1920×1080) contra el
Figma (`ylwQookRI19mfptHkrJrEi`, página "Rediseños pendientes", sección `377:102781` y las
secciones 7e, 7f y 7g). Ricardo marca en la última columna qué se lleva al Figma: **Sí**,
**No** (fue ajuste de maqueta que no va) o **Duda**.

## Diferencias encontradas

### A. Componente de llamada (`377:97503`, 9 variantes → todas las pantallas)

| # | Qué | Figma hoy | Maqueta hoy | ¿Llevar? |
|---|---|---|---|---|
| A1 | Ancho | 400 px | ~465 px | |
| A2 | Etiqueta de motivos | "NO PROCEDENTE" (mayúsculas) | "No procedentes" | |
| A3 | Motivos | 14 (2 × 7) | 20 (2 × 10), íconos nuevos | |
| A4 | Contadores (Procedentes / No procedentes / Totales) | Visibles | **Ya no están** | |
| A5 | Pestañas | Solo al desplegar ("Transcripción llamada", "Historial (5)") | Siempre visibles: Transcripción · Procedentes · No procedentes · Últimos 5 folios | |
| A6 | Cronómetro | Chip cian | Chip verde | |
| A7 | Fecha | Una línea | Puede ir en dos | |
| A8 | Redimensionar | No hay | Ícono abajo a la derecha | |
| A9 | Entrante | Variante propia | "Móvil · Llamada entrante", anillo naranja, ya trae motivos y pestañas | |
| A10 | Sin llamada | Variante propia | Barra "Sin llamada entrante" del ancho del componente | |
| A11 | Lista blanca | No existe | Chip blanco arriba a la derecha "En lista blanca por: Número verificado · Dependencia" | |
| A12 | Lista negra | Pantalla 07 | Chip "En lista negra por: <motivo>" arriba a la derecha | |
| A13 | Medida cautelar | No existe | Chip naranja "Medida cautelar: Orden de protección vigente" | |

### B. Pestañas del componente

| # | Qué | Figma hoy | Maqueta hoy | ¿Llevar? |
|---|---|---|---|---|
| B1 | Transcripción | Transcripción simple | "Información mínima 0/5" con chips (Tipificación, Involucrados, Ubicación, Descripción, Riesgos), traducción en cursiva, "IA · Activada: Traducción automática" y casilla "Llenar información incidente" | |
| B2 | Procedentes | Línea de tiempo de "Historial" | Línea de tiempo con "FOLIO… \| tipo", franja de prioridad y dirección | |
| B3 | No procedentes | Mezclado en Historial | Pestaña propia con motivo | |
| B4 | Últimos 5 folios | Sección `488:113730` (ya al día) | Igual al Figma; solo revisar textos | |

### C. Captura con llamada ("Crear incidente")

| # | Qué | Figma hoy (09 Opción A) | Maqueta hoy | ¿Llevar? |
|---|---|---|---|---|
| C1 | Dónde queda la llamada | Integrada arriba de la captura ("Captura rápida") | Sigue flotante sobre el mapa, compacta (sin motivos, con pestañas) | |
| C2 | Encabezado del folio | Folio + "Prioridad baja" + Atendido | Folio + Atendido (sin chip de prioridad) | |
| C3 | Barra lateral de la captura | ~16 íconos | 8 íconos, con contador rojo en involucrados | |
| C4 | Secciones | Bloques sin título | Secciones con asa de arrastre (⠿) y título: Descripción, Tipificar, Dirección | |
| C5 | Fecha y hora | Campo solo | Campo + menú ⋮ | |

### D. Mapa y pantalla general

| # | Qué | Figma hoy | Maqueta hoy | ¿Llevar? |
|---|---|---|---|---|
| D1 | Herramientas del mapa | No hay | Barra vertical a la izquierda: acercar, alejar, capas, ubicación de la llamada, abrir en otra ventana, configuración | |
| D2 | Botones abajo a la derecha | 3 + logo centrado | 4: notas, historial, GeoIT, videollamada | |
| D3 | "33 Incidentes activos" y caja Latitud/Longitud "IR" | Abajo a la izquierda | No están | |
| D4 | Burbuja ANI/ALI con "Crear incidente" | Solo en Opción A | Visible en "En progreso" | |
| D5 | Marcadores de incidentes en el mapa | Sí | No (mapa real sin marcadores) | |

### E. Vista previa del folio y visor (comparado 13-dic)

La tarjeta del folio ya no existe (la reemplazó la vista previa, que se abre con doble clic) y el
análisis de llamada vive en la pestaña Transcripción del componente de llamada (ya en Figma).

| # | Qué | Figma hoy (sección Vista previa, 01–07) | Maqueta hoy | ¿Llevar? |
|---|-----|------------------------------------------|-------------|----------|
| E1 | Encabezado del folio | Tipo en mayúsculas, No. llamante, origen, dirección en negritas, barra naranja a la izquierda | Chip de prioridad "BAJA" + "30201 – Abuso de confianza", Longitud/Latitud, municipio y estado, "Origen de la emergencia" con ícono; tarjeta con borde azul (como el folio de la captura) | |
| E2 | Riel de la vista previa | 5 íconos arriba | Agrega "IA · Análisis de llamada" (varita) y contador rojo en Involucrados | |
| E3 | Secciones del resumen | Título con dos puntos y línea; contadores rellenos; tarjeta de llamada con chip de fecha azul | Títulos en barra con fondo y flecha; contadores con borde de color; tarjeta "LLAMADA PRINCIPAL" con fecha a la derecha y "Tipo de llamada · Móvil" | |
| E4 | Involucrados · Documentos | No existe (solo Personas y Vehículos) | Botón Adjuntos con contador → "Datos del documento involucrado", pestañas "Datos del documento / Documentos involucrados (6)", buscador y tarjetas de documento (tipo PDF/DOCX/MP4…, nombre, "Capturó: …", botones ver/editar/eliminar) | |
| E5 | Visor de documentos | No existe | Modal con el nombre del archivo, hoja blanca con marca de agua "usuario · rol · IP" y paginación "Anterior · Página 1 de 3 · Siguiente" | |

## Hallazgo en la maqueta (no es de Figma)

Al abrir la maqueta, la consola marca:
`Maqueta: falló el arranque de «IA en la llamada» TypeError: F7.llamada.obtenerEstado is not a function`
(`js/main.js:276`). `F7.llamada` no expone `obtenerEstado`, así que la IA no arranca en la
demo. Corrección para Cursor: exponer `obtenerEstado: function () { return estado; }` en
`F7.llamada` (`js/llamada.js`, objeto público al final).

## Avance

- **13-dic · Paso 2 hecho (A1–A13):** componente `377:97503` a 464 px, 20 motivos (íconos nuevos en
  `349:97235`), sin contadores, pestañas siempre visibles, cronómetro verde, asa de redimensionar,
  Entrante con anillo naranja, indicador de escenario y variantes nuevas **Lista blanca**
  (`515:116343`) y **Medida cautelar** (`515:116418`). Hoja de temas `378:103622` reacomodada.
  Pantallas 03, 07 y 11 se actualizaron solas. Pendiente: contenido de las pestañas (B) y
  "Sin llamada" aún muestra botones de acción que la maqueta no tiene.

- **13-dic · Paso B hecho (B1–B3):** variante Transcripción con IA (aviso "Llamante estresado",
  Información mínima 3/5 con chips, mensajes con traducción y palabras clave, etiqueta IA,
  sugerencia "IA · Se sugiere preguntar" con acciones y pie "IA · Activada / Llenar información
  incidente"); "Historial" renombrada a **Procedentes** (4 tarjetas compactas FOLIO | tipo);
  variante nueva **No procedentes** (`519:115876`); "Sin llamada" sin botones de acción. Hoja de
  temas al día en oscuro y claro. Íconos nuevos en `349:97235`.
- Detalle visto en la maqueta: los íconos de "IA · Se sugiere preguntar" y del pie
  (`fa-wand-magic-sparkles`, `fa-language`) salen como cuadro vacío porque les falta la clase
  `fas` en `js/llamada.js:360` y `js/llamada.js:440` (`icono("fas fa-…")`).

- **13-dic · Paso C hecho (C1–C5):** pantalla 09 (Opción A) marcada "(descartada)" con aviso, sin
  borrarla. Pantalla 13: llamada integrada oculta y en su lugar la flotante (Con incidente).
  Panel de captura de 11 y 13: sin "Captura rápida" ni chip de prioridad; fecha con menú ⋮ y
  "Operador 911" bajo la etiqueta; secciones Descripción / Tipificar / Dirección con asa y línea
  superior; barra lateral nueva como variante `Tamaño=Rediseño (agrupado)` (`521:116010`) del
  componente `225:90232`: 7 íconos en 5 grupos (Captura rápida, Llamante · Notas · Involucrados
  con contador · Resultados, Líneas de acción · IA Análisis). Las demás pantallas de HU siguen con
  la barra anterior (no se tocó la variante XL · L).

- **13-dic · Paso D hecho (D1–D5):** componentes nuevos `F7/Mapa/Controles` (`524:115984`:
  acercar/alejar, galería, ubicación de la llamada, abrir en otra ventana, configuración) y
  `F7/Mapa/Accesos rápidos` (`524:116010`: notas, historial, GeoIT, Cíclope) en las pantallas 03,
  07, 11 y 13. Ocultos (no borrados): "33 Incidentes activos", caja Latitud/Longitud "IR", logo
  central, botones anteriores y todos los marcadores de incidentes. Burbuja ANI/ALI agregada en 03
  (En progreso). En 11 la llamada flotante se separó del panel de captura (tapaba la barra lateral).
  La sección creció a 3075 de alto y las secciones de abajo bajaron 1057 px.

- **13-dic · Paso E hecho (E1–E5, sección Vista previa `462:110223`):** E1 `VP/Encabezado del
  folio` con chip de prioridad + "10302 – Abandono de persona" (código inventado), coordenadas,
  municipio/estado y origen con ícono, borde azul; No. llamante y dirección quedan ocultos (no
  borrados). E2 `VP/Riel` con "IA · Análisis de llamada" y contador 7 en Involucrados. E3 títulos
  de sección en barra sin dos puntos, contadores con borde de color y tarjeta de llamada con la
  fecha a la derecha y "Tipo de llamada · Móvil". E4 pantalla nueva **08 · Involucrados ·
  Documentos** (`530:116222`) con `VP/Pestañas del documento` y `VP/Tarjeta de documento`
  (`530:116190`). E5 pantalla nueva **09 · Visor de documentos** (`530:116575`) con
  `VP/Visor de documentos` (`530:116540`). Con esto la actualización de Figma desde la maqueta
  queda completa (falta solo la revisión de Ricardo).

## Plan

1. **Ricardo marca la tabla** (Sí / No / Duda) y dice cuáles pidió dirección.
2. **Componente de llamada primero** (`377:97503`): A1–A13 y pestañas B1–B3. Con el
   componente al día se actualizan solas las pantallas 03, 07, 09, 11, 13 y la hoja de
   temas `378:103622`.
3. **Pantallas nuevas de estados**: lista blanca y medida cautelar, junto a la 07.
4. **Captura** (C1–C5): si C1 es "Sí", la Opción A deja de ser la vigente; se marca como
   descartada y no se borra.
5. **Mapa** (D1–D5) en las pantallas de la sección.
6. **Revisión manual** de lo de la sección E.
7. Capturas de verificación en tema oscuro y claro; actualizar el índice de Figma, el plan
   de la maqueta (§4) y el brief.
