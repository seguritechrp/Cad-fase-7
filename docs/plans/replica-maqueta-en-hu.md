# Replicar en las HU aprobadas el diseño actualizado desde la maqueta

Fecha: 13-dic-2026 · Pidió: Ricardo · Estado: **por empezar (nuevo chat)**

## Qué se pide

Ricardo: "todos estos cambios también se deben aplicar en las plantillas de las historias de
usuario… las que tienen que estar actualizadas son las historias de usuario… replícalo en todas
las que aparecen como aprobadas".

El diseño ya está hecho en la página **"Rediseños pendientes"** (`347:103719`); ahora hay que
llevarlo a las secciones de HU de **Page 1** (`0:1`), bloque aprobado por gerencia.

## Origen (ya terminado, ver `actualizacion-figma-desde-maqueta.md` → "Avance")

| Pieza | Dónde está | Id |
|---|---|---|
| Componente de llamada flotante (todos los estados, pestañas Transcripción con IA / Procedentes / No procedentes / Últimos 5 folios, 20 motivos, chips de escenario) | set `F7/Llamada/Componente flotante · Saimon DS` | `377:97503` |
| Variante con incidente (flotante sobre la captura) | `Estado=Con incidente (flotante)` | `377:97860` |
| Barra lateral de la captura agrupada (7 íconos, contador en Involucrados) | variante `Tamaño=Rediseño (agrupado)` del set `225:90232` | `521:116010` |
| Panel de captura nuevo (sin "Captura rápida" ni chip de prioridad; fecha con ⋮ y "Operador 911" bajo la etiqueta; secciones Descripción / Tipificar / Dirección con asa y línea) | pantallas 11 `377:104667` y 13 `377:105450` → `Panel de captura (v2)` | `377:104764` |
| Controles del mapa (izquierda) | `F7/Mapa/Controles` | `524:115984` |
| Accesos rápidos del mapa (notas, historial, GeoIT, Cíclope) | `F7/Mapa/Accesos rápidos` | `524:116010` |
| Mapa limpio: sin marcadores, sin "33 Incidentes activos", sin Latitud/Longitud "IR"; burbuja ANI/ALI con llamada en progreso | pantallas 03, 07, 11, 13 | — |
| Vista previa del folio (reemplaza a la **tarjeta del folio**; se abre con doble clic en el listado) | sección `462:110223`, pantallas 01–09 | — |
| Documentos involucrados y visor | 08 `530:116222`, 09 `530:116575`; `VP/Tarjeta de documento` `530:116190`, `VP/Visor de documentos` `530:116540` | — |
| Íconos FA nuevos | frame `349:97235` (`F7/Ícono/<nombre>`) | — |

La Opción A (llamada integrada en la captura, pantalla 09 de la sección de llamada) quedó
**descartada**: la llamada siempre flota sobre el mapa.

## Destino: HU aprobadas (Page 1, bloque arriba de la línea amarilla)

Inventario del 13-dic (instancias que habría que cambiar):

| HU | Sección | Pantallas | Qué usa hoy |
|---|---|---|---|
| HU01 Captura (SDCW-88358) | `228:90278` | 12 | Listado 10 · tooltip llamada 10 · Botones flotantes del operador 10 · Captura 8 · Barra lateral 6 |
| HU02 Llamante y origen (SDCW-88359) | `228:95250` | 6 | Listado 4 · Captura 4 · tooltip 4 · Botones flotantes 4 · Barra lateral 1 |
| HU03 Clasificación (SDCW-88360) | `228:96101` | 6 | Listado 4 · Captura 4 · tooltip 4 · Botones flotantes 4 · Barra lateral 4 |
| HU04 Involucrados (SDCW-88361) | `228:97918` | 5 | Listado 3 · Captura 3 · tooltip 3 · Botones flotantes 3 |
| HU05 Notas (SDCW-88362) | `228:100780` | 5 | Listado 3 · Captura 3 · tooltip 3 · Botones flotantes 3 · Barra lateral 3 |
| HU06 Folio, resultados, líneas (SDCW-88363) | `228:100993` | 5 | Listado 3 · Captura 3 · tooltip 3 · Botones flotantes 3 · Barra lateral 1 |
| HU07 Tarjeta del folio (SDCW-88364) | `228:101852` | 9 | `F7/Folio/Tarjeta resumen del folio` 7 · Folio/Captura 6 · Barra lateral 6 · … |
| HU08 Paneles (SDCW-88377) | `228:102111` | 7 | Listado 5 · Captura 5 · Barra lateral 5 · Botones flotantes 5 |

Componentes viejos a sustituir: `F7/Mapa/Botones flotantes del operador` `220:88537` →
Controles + Accesos rápidos; barra de llamada integrada en la captura → componente flotante;
barra lateral `Tamaño=XL · L` → `Rediseño (agrupado)`; `F7/Folio/Tarjeta resumen del folio`
`208:91094` → vista previa (solo HU07).

## Cómo hacerlo (propuesta para el nuevo chat)

1. Releer cada HU en Jira antes de tocarla (el analista las reescribe) y, por HU, **proponer**
   qué pantallas cambian y qué conflicto hay con sus RN; esperar el OK de Ricardo.
2. Hacer una pantalla piloto (HU01 · 02 por ejemplo), verificar con captura, y luego replicar
   al resto en orden HU01 → HU08 (memoria: secciones juntas y en orden de llegada).
3. Lo que la HU pide y el rediseño no tiene **se conserva** (p. ej. campos, mensajes de error,
   notas moradas de CA). No borrar: ocultar lo que sobra.
4. Al terminar cada HU: captura, actualizar fila del índice `89:44633` y el brief.

## Dudas abiertas para Ricardo (preguntar al empezar)

- **HU07**: la HU pide la "tarjeta de información del folio" y en el rediseño ya no existe
  (la reemplazó la vista previa). ¿Se rehace HU07 con la vista previa o se deja la tarjeta?
- **HU08**: el orden de secciones de la maqueta (Descripción → Tipificar → Dirección) ¿coincide
  con el orden predeterminado de RN-08?
- **HU01 · 01 Seleccionar punto en el mapa**: el mapa sin marcadores ¿aplica también ahí?
- **Listado de incidentes**: no se rediseñó (decisión del 11-dic: "el listado no lo
  modificamos"); confirmar que en las HU queda igual.

### Respuestas de Ricardo (13-dic)

- **HU07**: se rehace con la **vista previa**; la tarjeta vieja se oculta (no se borra). Lo que la
  HU pida y la vista previa no tenga se agrega o va a la nota morada.
- **HU08**: se respeta el **orden de la HU** (RN-08), aunque difiera de la maqueta.
- **HU01 · 01**: también **mapa limpio**.
- **Listado**: queda igual, pero donde aplique se anota que el **doble clic abre la vista previa**.

## Avance

- **14-dic · Piloto HU01 · 03 hecho** (`228:90385`, renombrada "Captura del incidente"). El panel de
  captura v2 de la pantalla 11 ahora es componente **`F7/Captura/Panel de captura (v2)` `541:105860`**
  (el id `377:104764` ya no existe). En la HU: panel anterior oculto (`228:90482`) + instancia
  `541:105861`; mapa limpio (21 capas ocultas, las mismas que en la 11); instancias de llamada
  flotante (Con incidente), Controles y Accesos rápidos copiadas de la 11 en la misma posición;
  anotaciones fuera del panel. Método para el resto: el mismo; en pantallas con estado propio
  (descripción capturada, Guardar descripción, búsqueda, GeoIT) se sobrescriben textos en la
  instancia y lo que no exista en el panel v2 se encima como capa aparte.
- **14-dic · HU01 completa (10 pantallas).** En vez de encimar capas, al componente se le agregaron
  bloques opcionales ocultos (ids en el brief §00) que cada pantalla prende por override. 01: mapa
  limpio sin llamada; 02: llamada Entrante y barra vieja oculta; 04–10: panel v2 con su estado;
  10: llamada en x 300. Anotaciones recolocadas sobre los elementos nuevos. Nota morada: CA-07
  nueva + doble clic del listado. Índice: fila HU01 actualizada. Pendiente: revisión de Ricardo.
  Detalle menor: en 08–10 la segunda fila de corporaciones y algunos campos GeoIT se cortan a la
  derecha igual que en el diseño anterior.
- **14-dic · HU02 completa (4 pantallas).** Jira sin cambios desde el 3-dic. Videollamada dentro
  de la llamada flotante (variante `Estado=Videollamada` `550:97874`; falta agregarla a la hoja de
  temas `378:103622`). Bloques nuevos del panel: Origen de la llamada, Datos del llamante (normal y
  ocultos). Pendiente menor: en 02 y 03 la barra lateral sigue marcando activo el ícono de captura
  (el aro señala Llamante). Índice y nota morada actualizados.
- **14-dic · HU03 completa (4 pantallas).** Catálogo cerrado/abierto y bloque Subconjunto ·
  Motivos · Macroevento agregados al panel v2 (ids en el brief). Índice actualizado; nota morada
  sin cambios (sigue el pendiente del catálogo real de Subconjuntos).
- **14-dic · Prioridad + tipo en el encabezado** (pedido de Ricardo): fila `556:111298` en el panel
  v2, prendida en todas las pantallas con tipificación (HU01 08–10, HU02 01, HU03 03–04).
- **14-dic · HU04 completa (3 pantallas).** Involucrados como la maqueta (lista / formulario con
  "Regresar", fila de 13 tipos con Botón de pánico). Bloques nuevos del panel v2 y decisiones en el
  brief §00. 01 Agregar persona, 02 Personas registradas (1) con contadores, 03 Validación (Tipo de
  implicado en rojo). Títulos y descripciones actualizados; nota morada con RN-03, 089 y doble clic
  del listado. Índice actualizado. Pendiente: búsqueda por medida cautelar (sin captura).
- **14-dic · HU05 completa (3 pantallas).** Bloque Notas del incidente en el panel v2 (ids en el
  brief §00), Notas activo en la barra, ventana independiente recorrida a x 304, anotaciones y
  tooltip de Bitácora recolocados. Índice y nota morada actualizados.
- **14-dic · HU06 completa (3 pantallas).** Bloques Líneas de acción y Resultados en el panel v2
  (ids en el brief §00); anotaciones recolocadas (01 apunta al usuario creador). Índice y nota
  morada actualizados.
- **14-dic · HU07 rehecha (5 pantallas).** HU reescrita el 8-dic: un clic abre la vista previa; acciones
  de la tarjeta → HU07.1 (SDCW-88675, pendiente de diseño). Copias de la vista previa ajustadas
  (RN-07, RN-11), pantallas viejas 06–07 ocultas, notas de "doble clic" corregidas a "un clic" en
  HU01, HU04, HU05 y HU06. Detalle en el brief §00. Índice y nota morada actualizados.
- **14-dic · HU08 completa (5 pantallas).** Bloque Tipificar + Asignar unido (RN-16, CA-17); 3 bloques de
  orden ocultos nuevos en el panel v2; "Restablecer orden" en el menú ⋮ junto a la fecha. Detalle en el
  brief §00.
- Réplica HU01–HU08 terminada.
- **14-dic · HU07.1 diseñada (7 pantallas)** en sección nueva entre HU07 y HU08. Detalle en el brief §00.
  Figma vinculado en Jira (14-dic).
- **14-dic · Cierre:** HU01–HU08 y HU07.1 marcadas como realizadas en el índice. En Jira, las 9 HU tienen
  su ventana de Figma (HU07 revinculada el 14-dic).

## Pendientes ajenos (no son de este trabajo)

- Maqueta: `js/main.js:276` llama `F7.llamada.obtenerEstado()` que no existe (la IA no arranca);
  íconos sin clase `fas` en `js/llamada.js:360` y `:440`. Los corrige Ricardo con Cursor.
- Nada está en commit (Ricardo hace los commits).
