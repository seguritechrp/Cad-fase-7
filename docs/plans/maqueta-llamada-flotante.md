# Maqueta · Componente de llamada flotante y paneles dimensionables

Instrucciones para construir en Cursor la maqueta navegable del rediseño "Componente de
llamada flotante y paneles dimensionables" (CAD SAIMON Fase 7), con el **Saimon Design
System 2.2.0** como base de la UI (decisión `docs/decisions/D-001-saimon-design-system-base-ui.md`).
No hay HU: el diseño en Figma (versión Saimon DS) es la fuente de verdad.

## 1. Antes de escribir código, leer en este orden

1. `.agents/rules/saimon-frontend-ui.md` — la regla que manda en todo lo que se maqueta.
2. `design-system/pages/llamada-flotante.md` — medidas, equivalencias e íconos de esta pantalla.
3. `design-system/MASTER.md` — versión, criticidad alta, orden de carga, tokens `--f7-*`, huecos.
4. `vendor/saimon-design-system/` — `cad/README.md` y los CSS de `foundation/` y `cad/`.
   Para ver cómo lucen los componentes: el Kit en
   `C:\Users\richi\Documents\saimon-design-system\design-system\index.html`.

## 2. Reglas de código

- **HTML, CSS y JS puros.** Sin frameworks, sin `npm`, sin bundler, sin `package.json`.
  Externas solo Poppins y Font Awesome 6.4.0 por CDN, como dice el `MASTER.md`.
- Abre con doble clic en `index.html` (`file://`): scripts clásicos con `defer`, no ES modules.
- **Estilos solo con tokens** (`var(--token)`): ningún hex, rgb ni medida literal en el CSS
  propio, salvo dentro de la definición de un token `--f7-*` y el valor de un `@container`.
  Nada de estilos en línea.
- **`vendor/` no se edita.** Lo que falte va en `css/f7.css` con prefijo `--f7-*` o se pide
  al sistema de diseño.
- Clases canónicas primero (`.btn`, `.badge`, `.status`, `.alert`, `.tabs`, `.table`,
  `.toast`…). Lo que la base no tiene (tooltip, botón solo ícono, avatar, divisor, panel
  flotante) se arma con tokens, BEM sin prefijo de módulo, y se lista al final como candidato.
- `<button>` para toda acción; `aria-label` en botones de solo ícono; íconos decorativos con
  `aria-hidden="true"`; `:focus-visible` con `--focus-ring`; nunca `transition: all`.
- Debe funcionar en **tema oscuro y claro** (`data-theme="light"` en `<html>`).
- Nombres en español en datos y funciones; clases en inglés como la base. Sin código muerto.

## 3. Carpetas

```
src/maqueta/
├── index.html          # carga CSS/JS en el orden del MASTER.md (rutas ../../vendor/...)
├── css/
│   └── f7.css          # tokens --f7-* y estilos de esta pantalla (solo con tokens)
├── img/                # solo imágenes que vienen del Figma: mapa, logos y adjunto-ejemplo.jpg (7f)
└── js/
    ├── datos.js        # datos de ejemplo
    ├── llamada.js      # componente de llamada: estados, desplegable, no procedentes, arrastre
    ├── paneles.js      # divisores dimensionables
    ├── folio.js        # selección de folio: tarjeta, marcador en mapa y vista previa (7-dic)
    ├── captura.js      # reorganización de las secciones de la captura rápida, HU08 (7-dic)
    ├── ia.js           # simulación de la llamada con sugerencias de IA y análisis (9-dic)
    ├── visor.js        # visor de documentos involucrados: PDF/Word, video, audio, TXT, imagen (10-dic)
    └── main.js         # arranque y barra de la demo
```

No crear más archivos que estos. `img/` es solo para imágenes del Figma (mapa, logos de
corporaciones): nada de íconos, que son de Font Awesome 6.4.0 por CDN, ni decoración inventada.

## 4. Figma (fuente de verdad)

Archivo `ylwQookRI19mfptHkrJrEi`, página "Rediseños pendientes", sección **`377:102781`**
"Rediseño · Llamada flotante · Versión Saimon DS 2.1.0".
Liga: `https://www.figma.com/design/ylwQookRI19mfptHkrJrEi/CAD-Saimon-Fase-7?node-id=<id-con-guion>`

| Qué | node-id |
|---|---|
| 00 Tokens y equivalencias | `379-105006` |
| 03 Llamada en progreso | `377-102782` |
| 07 Número en lista negra | `377-103233` |
| 09 Opción A · integrada en la captura | `377-103882` |
| 11 Opción B · flotante con incidente | `377-104667` |
| 13 Paneles ensanchados (tabla) | `377-105450` |
| Componente en tema oscuro y claro | `378-103622` |
| `F7/Llamada/Componente flotante · Saimon DS` (9 variantes) | `377-97503` |
| Listado (tabla) · Saimon DS | `377-98205` |
| Divisor dimensionable · Saimon DS | `377-98361` |
| Tooltip de motivo · Saimon DS | `377-98374` |

Los estados que no tienen pantalla en esta sección (01 Sin llamada, 02 Entrante,
04 Tooltip, 05 Historial, 06 Transcripción, 08 Arrastrar, 10 Opción A desplegada,
12 Bordes) se ven como variantes del componente en `378-103622`, y su flujo en la sección
de referencia `353-97415` (diseño anterior al sistema de diseño: tomar de ahí solo el
comportamiento, no los colores).

## 5. Layout

Tres zonas a todo el alto: **listado** (izquierda, 242–420 px) · **mapa** (centro, absorbe el
resto, es el área donde flota la llamada) · **captura rápida** (derecha, 443–640 px, solo al
crear el incidente). Entre ellas, divisores dimensionables de 12 px. Solo se estiran los dos
paneles laterales. El contenido de la captura rápida es estático: se copia de `377-103882`
con `.field`/`.input` de la base.

## 6. Componente de llamada

Medidas y equivalencias en `design-system/pages/llamada-flotante.md`. De arriba abajo:

1. **Datos de la llamada** (zona para arrastrar): avatar con borde del color del estado,
   "Móvil · En progreso" (`--text-secondary`, `--font-size-xs`), número (`--font-size-2xl`
   SemiBold), cronómetro (píldora cian) y fecha "04-12-2026 · 11:42:08 hrs".
2. **Aviso de lista negra** (solo en ese estado): `.alert--warning` compacto, ícono
   `fa-user-slash`, "En lista negra por: Broma de niños".
3. **Funciones**: Remarcar, Transferir, Videollamada (`.btn--ghost` solo ícono) + **Crear
   incidente** (`.btn--primary`, ocupa el resto).
4. **No procedente**: título y 7 botones solo ícono con tooltip:
   Broma de niños `fa-child` · Llamada de prueba `fa-vial` · Llamada incompleta
   `fa-circle-half-stroke` · Llamada muda `fa-microphone-slash` · Transferencia perdida
   `fa-phone-slash` · Insultos `fa-face-angry` · Broma adolescentes `fa-person`.
5. **Contadores**: "4 Procedentes" (`.badge--success`), "1 No procedentes"
   (`.badge--warning`), "5 Totales" (tinte info). Número Bold y etiqueta Medium.
6. **Desplegar** (chevron): `.tabs` con "Transcripción llamada" e "Historial de llamadas"
   (`.tabs__count` 5), ícono de ventana independiente (sin función) y contenido con scroll.

## 7. Comportamientos

| Estado (barra de la demo) | Qué se ve |
|---|---|
| Sin llamada | variante "Sin llamada" |
| Entrante | variante "Entrante" (diseño sugerido) |
| En progreso | completo, cronómetro corriendo |
| Lista negra | En progreso + aviso |

- **Cronómetro** `mm:ss` desde que entra en progreso.
- **No procedente**: clic en un motivo → `SaimonDS.toast()` "Llamada registrada como no
  procedente: <motivo>", suma a No procedentes y Totales, y vuelve a "Sin llamada".
- **Tooltip**: con hover y con foco de teclado; no bloquea.
- **Desplegar**: abre/cierra; recuerda la última pestaña (las pestañas las maneja
  `components.js`). Transcripción: llamante en `--f7-accent-cyan` a la izquierda, operador a
  la derecha. Historial: tarjetas con borde `--accent-blue` si fue procedente,
  `--border-color` si no.
- **Arrastrar** (solo flotante): desde la zona de datos con Pointer Events y
  `setPointerCapture`; limitado al área del mapa; cursor `grab`/`grabbing`; posición en
  `localStorage`. No es modal: el mapa sigue usable.
- **Crear incidente** abre la captura rápida; desde ahí la llamada ya no muestra Crear
  incidente ni No procedente, según la opción de la barra de la demo:
  - **Opción A · integrada**: variante compacta arriba de la captura rápida, a todo el ancho;
    se quita la barra de llamada que repetía número, cronómetro y remarcar.
  - **Opción B · flotante**: sigue sobre el mapa, variante "Con incidente".
- **Divisores**: Pointer Events, mín./máx. de la sección 5, `role="separator"` con
  `aria-valuenow/min/max`, flechas mueven 16 px, anchos en `localStorage`.
- **Listado tarjetas ↔ tabla**: `container-type: inline-size` y `@container (min-width: 25rem)`;
  la tabla es `.table.table--compact`, columnas Folio · Incidente · No. llamante · Dirección ·
  Fecha, con texto truncado.
- **Barra de la demo** (claramente fuera del sistema): estado de la llamada, opción A/B,
  **tema oscuro/claro** y "Restablecer" (borra `localStorage`).

## 7b. Funcionalidades agregadas (Ricardo, 7-dic)

Los diseños de referencia de esta sección son anteriores al sistema de diseño: tomar de ellos
el contenido, el orden y el comportamiento, y hacerlos con los tokens y clases del Saimon DS
(no copiar sus colores).

1. **Marcador de la llamada en el mapa**
   - Con la llamada en progreso (o lista negra), en la ubicación de la llamada: el marcador
     redondo con ícono `fa-phone` y, encima, el **pop-up de ubicación ANI/ALI**: etiqueta
     "ANI / ALI", dirección ("Abedules 73 Villas de San Javier."), ciudad y C.P., longitud y
     latitud.
   - **Nada más**: sin el círculo de zona de coincidencia, sin los marcadores que hay dentro
     de la zona, sin la columna de íconos del pop-up y sin su botón "CREAR INCIDENTE" (crear
     incidente está en el componente de llamada).
   - Se quita cuando no hay llamada. Referencia: capa "zona de coincidencia" en
     `377-103233` (solo el marcador y el pop-up "tooltip llamada").

2. **Clic en un folio del listado** (HU07 · 02 Tarjeta desde el listado, `228-101962`;
   componente `F7/Folio/Tarjeta resumen del folio` `208-91094`)
   - El folio se resalta en el listado (en tarjetas y en tabla).
   - Aparece la **tarjeta del folio** junto al listado: misma información e íconos que la
     tarjeta del sistema, con el origen de la emergencia (ícono + texto) y sin descripción.
   - En el mapa aparece el **marcador del folio** con su etiqueta de folio (como "Etiqueta
     folio en mapa" de `24-7595`), en el color de su prioridad, siempre con texto o ícono.
   - Clic en otro folio cambia la tarjeta y el marcador; clic fuera o ✕ cierra la tarjeta.

3. **Doble clic en un folio: vista previa** (fila 06 · 02 "Resumen del incidente",
   `24-7595`, panel "Section/Incidente/Resumen (Reingeniería)")
   - Abre el panel **Resumen de incidente** junto al listado, con: encabezado del folio
     (fecha, estatus Abierto, cronómetro, folio, tipo, dirección, longitud y latitud),
     fecha/hora de los hechos, Descripción, Asignado a (logos de corporaciones), Seguimiento
     (línea de tiempo), Razonamiento por corporación e Incidentes asociados (secciones
     plegables), con scroll interno.
   - También muestra el marcador del folio en el mapa.
   - Se cierra con su botón ✕. Si la captura rápida está abierta, conviven: vista previa
     junto al listado, captura a la derecha y el mapa en el centro.
   - El ícono "Vista previa" (cuadro con flecha) de la tarjeta también la abre.

4. **Reorganización de las secciones de la captura rápida** (HU08, `228-102111`:
   01 `237-98691` predeterminado · 02 `238-97348` arrastrando · 03 `238-98087` guardado ·
   04 `238-98807` restablecer)
   - Fijos arriba, sin moverse: encabezado, fecha de los hechos y usuario creador.
   - Se reordenan arrastrando desde el asa (`fa-grip-vertical`) de su encabezado: Dirección
     del incidente, Descripción, Tipificar incidente, Asignar corporaciones.
   - Mientras se arrastra: la sección se ve levantada y un indicador marca dónde va a caer.
   - Con teclado: el asa recibe foco y las flechas arriba/abajo mueven la sección.
   - El orden se guarda en `localStorage`; toast "Orden de paneles guardado en tu perfil".
   - Botón **"Restablecer orden"** arriba a la derecha: vuelve al predeterminado; toast
     "Se restableció el orden predeterminado". (Textos de toast inventados en la HU08.)
   - Funciona igual en la Opción A (llamada integrada arriba de la captura, también fija).

## 7c. Ajustes de la revisión (7-dic, tarde)

Salen de la revisión con Óscar, Karina, Pamela y Montserrat (checklist completo en
`docs/ajustes-revision-7dic.md`). **Donde chocan con la 7b, gana esta sección.**

1. **Ubicación de la llamada en el mapa (reemplaza la 7b punto 1 completo)**
   - Se deja como en el sistema actual (Figma: capa "zona de coincidencia" en `377-103233`,
     completa):
     - marcador redondo `fa-phone` en la ubicación;
     - círculo de geocerca con degradado radial (relleno que se desvanece hacia el borde y
       borde marcado), para ver los folios cercanos; los marcadores de folios que caen
       dentro se ven;
     - pop-up ANI/ALI encima del marcador con tres partes: a la izquierda una columna de
       tres botones de ícono (`fa-phone-volume`, `fa-address-card`, `fa-arrow-right`, con
       tooltip y `aria-label`); al centro etiqueta "ANI / ALI", dirección, ciudad y C.P.,
       longitud y latitud; a la derecha el botón **"Crear incidente"** (`.btn--primary`).
   - Esas acciones viven en el pop-up del mapa: **se quitan del componente de llamada**
     flotante ("Crear incidente" y las funciones). El componente se queda con la
     información de la llamada.
   - Colores con tokens del Saimon DS (el degradado con el tinte del acento de la llamada),
     no los del Figma viejo.
2. **Componente de llamada**
   - Arriba: No procedentes e Historial. No procedentes en dos líneas.
   - Procedentes / No procedentes / Totales funcionan como pestañas: al elegir una, el
     listado de esos folios aparece debajo (no abre ventana).
   - Indicadores de ojito, en el espacio libre del componente, siempre con texto o
     `aria-label` (no solo color):
     - lista blanca: ojo blanco;
     - lista negra: ojo negro;
     - medida cautelar: ojo naranja con estrella.
   - "Regresar a la llamada" se queda donde está.
   - Dirección por defecto (sin servicio ANI): título "Default"; clic muestra la ubicación.
3. **Íconos del mapa** (arriba a la izquierda, junto a galería)
   - "Abrir mapa en otra ventana": en la maqueta basta con un toast o abrir `index.html?mapa`.
   - "Videollamada" con el logo de Cíclope (`img/ciclope.svg`, redibujo vectorial del logo;
     se reemplaza cuando llegue el original): videollamada sin número telefónico.
   - El mismo logo va en la bola roja de Cíclope.
4. **Captura rápida (HU08)**
   - Tipificar incidente y Asignar corporaciones son **una sola sección movible**; Asignar
     va debajo de Tipificar, siempre abierto (sin menú de tres puntos).
   - "Restablecer orden" se mueve a un menú de tres puntos junto a la fecha de los hechos.
   - Encabezado fijo: el scroll empieza debajo de él.
   - Barra fija arriba con la dirección del incidente (pendiente: dónde exactamente).
   - Campo Origen (de la emergencia) (pendiente: opciones).
5. **Involucrados**: un solo botón "Involucrados"; al pulsarlo aparece arriba una fila de
   íconos, uno por tipo (incluye Objetos y Dinero), cada uno con su formulario y sus
   registros. Si no hay diseño en Figma, preguntar antes de armarlo.
6. **Vista previa**: se combina con la tarjeta. La tarjeta del folio (7b punto 2) **se
   elimina**: el clic en un folio solo lo resalta y pone su marcador con el folio en el mapa.
   La vista previa suma las acciones que tenía la tarjeta, pestañas a la derecha y la opción
   de abrir en otra ventana.

**No construir todavía** (falta información):
- Flecha de estudio con pestañas "5 folios procedentes" y "Folios cercanos": Óscar pasa las HU.
  (11-dic: las dos ya tienen HU, PCENTRAL-220664 a 220667 y 220721; diseñadas en la pestaña del componente, ver 7g.)
- Flecha para sacar a otra ventana y segundo buscador: no quedaron claros en la revisión.

## 7d. IA en la llamada: sugerencias de preguntas y análisis (9-dic)

Figma: sección "Prototipo: Motor de protocolos | Sugerencia de preguntas al operador sin
repetir las ya realizadas" `364-108233`. Secuencia de sugerencias: `364-108242`,
`364-108432`, `364-108620`, `364-108808`, `364-108996`, `364-109185`, `364-109373`.
Entidades detectadas: `364-109524` (Análisis de llamada) y `364-109680` (Involucrados).
Igual que en la 7b: el Figma es anterior al Saimon DS; se toma contenido y comportamiento,
no colores. Todo lo de IA se marca como IA **con texto e ícono** (`fa-wand-magic-sparkles`)
y un borde `--f7-accent-cyan`; nunca bloquea ni tapa la transcripción (criticidad alta).
Sin HU en Jira todavía: lo que no esté aquí, preguntar.

1. **Dónde**: dentro de la pestaña "Transcripción llamada" del componente de llamada (no
   un panel aparte). Arriba de los mensajes, fijo al hacer scroll:
   - **Estado del llamante**: barra con texto ("Llamante estresado"), color de alerta y
     ícono; aparece cuando la IA lo detecta.
   - **Información mínima** con contador `n/5` y cinco chips: Tipificación, Involucrados,
     Ubicación, Descripción, Riesgos. Al cubrirse, el chip se marca (ícono `fa-check` +
     estilo seleccionado) y sube el contador.
   - Abajo de los mensajes: "Activada: Traducción automática" con ícono de idioma.
2. **Mensajes**: los del llamante llevan etiqueta de idioma ("ES") y debajo la línea
   "Traducción: …" en cursiva; las **palabras clave** van resaltadas en color con
   `--text-success` (no solo color: subrayado o peso). Mientras habla: "Hablando…".
3. **Tarjeta "Se sugiere preguntar"** (aparece como un mensaje más, del lado del operador,
   con su ícono de IA):
   - categoría (p. ej. "Involucrados") y la pregunta sugerida;
   - acciones con `aria-label` y tooltip: ▶ **Usar pregunta** (pasa a ser mensaje del
     operador), ↻ **Otra sugerencia** (cambia la redacción), 👍 **Útil** (atajo `Y`),
     👎 **No útil** (atajo `N`, la descarta y pasa a la siguiente); toast breve al calificar;
   - **Cola de sugerencias · por prioridad**: las siguientes preguntas, cada una con su
     categoría y ▶ para usarla directamente;
   - **Regla de la HU**: nunca se sugiere una pregunta ya hecha ni de una categoría ya
     cubierta; al usarse una, sale de la cola y la siguiente sube.
4. **Análisis de llamada** (entidades detectadas), nueva sección de la captura rápida, con
   dos pestañas (`.tabs`):
   - **Resumen**: "Resumen de llamada" (texto que se arma con lo dicho) con el switch
     "Agregar a descripción del incidente" (`.switch`; al activarlo copia el resumen a
     Descripción); "Tipificación" sugerida (tipo, corporación y prioridad con texto);
     "Puntos clave" (clasificación de la llamada, nivel de ruido, probabilidad de voz) y
     "Palabras clave" en chips.
   - **Involucrados**: "Involucrados detectados (n)": tarjetas con nombre, tipo ("Persona")
     y descripción; botón **"Agregar todos"** que los pasa a Involucrados con toast.
   - Es una sección más de la HU08 (se puede reordenar) y se llena conforme avanza la llamada.
5. **Simulación automática**: al poner la llamada "En progreso", la conversación avanza
   sola (un paso cada ~4 s): mensaje del operador → "Hablando…" → mensaje del llamante →
   chips, estado y análisis se actualizan → sugerencia. Si el operador no usa la sugerencia
   en ~6 s, la simulación la usa sola; ▶ permite adelantarse. En la barra de la demo:
   **Pausar / Reanudar** y **Reiniciar**. Respeta `prefers-reduced-motion` (sin
   transiciones, solo cambios de contenido).
6. **Guion** (`datos.js`, en `F7.datos.ia`; reemplaza la transcripción fija actual):
   1. Operador: "9-1-1, ¿cuál es su emergencia?" (Trad.: "9-1-1, What is your emergency?").
   2. Llamante: "Acaba de ocurrir un **choque** y hay **personas lesionadas**." → estado
      "Llamante estresado", chip Tipificación ✓ (1/5).
   3. Sugerencia: Involucrados · "¿Se encuentra usted herido? ¿Cuántas personas están
      heridas?" (otra redacción: "¿Se encuentra usted herido? ¿Hay más personas heridas?").
      Cola: Ubicación · "¿Podría pasarme la dirección del accidente?"; Riesgos · "¿Hay
      personas inconscientes?".
   4. Llamante: "Sí, hay **cuatro personas en el carro**. Están **conscientes** pero el
      **chofer está sangrando**." → Involucrados ✓ (2/5); Involucrados detectados:
      Llamante, Cuatro personas, Chofer.
   5. Sugerencia: Ubicación (cola: Riesgos). Llamante: "En **avenida Juárez**, **frente a
      la Alameda**." → Ubicación ✓ (3/5).
   6. Sugerencia: Riesgos. Llamante: "Nadie está inconsciente, pero sale humo del cofre." →
      Riesgos ✓ (4/5). Descripción ✓ (5/5) al quedar el resumen.
   7. Operador (sin sugerencia, del Figma): "Correcto. Mantenga la calma y permanezca en la
      línea. No mueva a los lesionados ni se ponga en riesgo." Fin: sin más sugerencias.
   - Resumen final: "Se presenta un accidente vehicular con daño a una persona en Avenida
     Juárez, no hay más personas heridas." Tipificación: "Accidente de vehículo automotor
     con lesionados" · Médico · prioridad Alta. Palabras clave: accidente, automóvil,
     choque, personas lesionadas, cuatro personas en el carro, avenida Juárez, frente a la
     Alameda. (Los pasos 5 a 7 completan el Figma, que llega hasta la sugerencia de
     Ubicación.)

**No incluir** (aparecen en capas del Figma pero sin pantalla): "82% Alta probabilidad |
Llamada de broma", "Llamada muda recurrente…", "¿Desea mostrar los registros previos del
llamante?". Si se quieren, preguntar.

## 7e. Vista previa del folio (10-dic)

Rediseño del panel que se abre con doble clic en un folio del listado. Toma **toda la
información** de la vista previa de Saimon Light (Figma, sección `457-119228`
"[Creación de folios]HU15-Vista Previa") y la pasa a la nueva UI con el Saimon DS.

**Figma (fuente de verdad):** página "Rediseños pendientes", sección `462-110223`
"Rediseño · Vista previa del folio · Saimon DS 2.2.0".

| Pantalla | node-id |
|---|---|
| 01 Resumen (parte superior) | `469-102973` |
| 02 Resumen (parte inferior, scroll) | `469-103232` |
| 03 Historial de llamadas | `470-103210` |
| 04 Transcripción | `470-103353` |
| 05 Involucrados · Personas | `470-103678` |
| 06 Involucrados · Vehículos | `470-103855` |
| 07 Notas | `470-103459` |
| Hoja de componentes `VP/*` | `464-102762` |
| Íconos Font Awesome 6.4.0 usados | `462-110224` |

**Medidas:** panel 387 px (`--f7-vista-previa-width`) = columna principal 331 + riel 56
(`--f7-captura-barra-width`); contenido de 307 px con 12 px de margen; botones del riel
32 px (`--f7-captura-barra-btn`). Cabecera fija con título de la pestaña, "abrir en otra
ventana" y cerrar; el cuerpo hace scroll (la barra del Figma es simulada).

**Riel (derecha), de arriba abajo:**
1. Resumen (`fa-file-circle-plus`).
2. Historial de llamadas (`fa-phone`).
3. Transcripción (`fa-microphone`). Sustituye al botón "Historial" del reloj; el
   seguimiento queda dentro del Resumen.
4. Involucrados (`fa-users`): **un solo botón**; los tipos van en un submenú dentro del
   panel (como en la captura de involucrados).
5. Notas (`fa-clipboard`).
- Separadores entre grupos. Abajo, sin cambios: Captura de datos del folio, Reactivar
  folio (deshabilitado), Asociar incidentes, Asociar llamada.
- Activo: fondo `accent-blue` e ícono `text-on-accent`; tooltip con el nombre.

**Arriba de todas las pestañas** (componentes `VP/Encabezado del folio` y
`VP/Fechas del folio`): tarjeta del folio con franja de prioridad, folio, estatus
"ABIERTO", cronómetro, tipo, No. llamante, Origen de la emergencia, dirección y
coordenadas. Debajo, dos filas: "FECHA / HORA DE CREACIÓN" y "FECHA / HORA DE LOS
HECHOS". La fecha sale de la tarjeta para no repetirla.

**01–02 Resumen**, en este orden; cada sección se pliega con su chevron:
1. Descripción.
2. Datos del llamante: Nombre, Edad, Sexo, ¿Es víctima?; contadores Procedentes (verde),
   No procedentes (naranja) y Total (azul), con número y texto; "LLAMADAS INVOLUCRADAS"
   con la tarjeta de la llamada principal.
3. Origen de la llamada: Estado, Municipio, Colonia / localidad, Calle, Latitud, Longitud.
4. Ubicación del incidente: el mismo desglose más un minimapa con pin y etiqueta de la
   dirección.
5. Asignado a: logos de las corporaciones.
6. Seguimiento: línea de tiempo (logo, fecha, estatus, "Hace …").
7. Razonamiento por corporación: selector de la corporación, Motivo, Observaciones,
   Fecha y hora, Usuario.
8. Razonamiento por cancelación ("Sin razonamiento" si no hay).
9. Incidentes asociados (plegada por omisión).

**03 Historial de llamadas:** tarjetas `VP/Tarjeta de llamada` con etiqueta del tipo:
Principal (azul), Complementada (gris) y Asociada (naranja, con Motivo y Observaciones).
Número, chip de fecha y "Tipo de llamada".

**04 Transcripción:** caja con la conversación; el operador va a la derecha con ícono de
auricular, el llamante a la izquierda en verde con ícono de onda; cada mensaje lleva
quién y la hora. Solo lectura: aquí no van las sugerencias de IA de la 7d.

**05–06 Involucrados:** submenú de tipos con los 12 de `TIPOS_INVOLUCRADOS` en
`captura.js` (mismos íconos, el Cíclope y "NUC" en texto). El tipo activo va en azul y
los tipos con registros llevan un contador rojo. Debajo: "<Tipo> involucrados en el
incidente", el buscador "Busca una opción…" y las tarjetas (foto o ícono, datos separados
por " / " y "Capturó: usuario (fecha)"). **Solo lectura:** sin editar, borrar ni
"Agregar involucrado". Un tipo sin registros muestra "Sin registros".

**07 Notas:** autor, fecha y texto de cada nota, con separador punteado; la más reciente
arriba.

**Datos de ejemplo** (folio `2600001114` ABANDONO DE PERSONA, Actopan, Hgo.; los
inventados están marcados con *):
- llamante* Rosa María Hernández López, 52, Femenino, víctima No; contadores 4 / 1 / 5;
- llamada asociada* `77 1234 5678` (16:12:40) con su motivo y observaciones;
- persona desconocida*, vehículo* HGA-123-B Nissan Versa 2019, dos notas*;
- razonamiento de Protección Civil* (SUPERV01, 16:20:14).
- Van en `F7.datos` junto al folio; no se escriben en el HTML.

**No construir:** editar desde la vista previa, el contenido de "Incidentes asociados"
(solo la sección plegada) y la vista en otra ventana (el botón solo avisa).

## 7f. Previsualización de documentos involucrados · HU SDCW-60787 (10-dic)

HU de Jira **SDCW-60787 · [Complemento involucrados]HU02-Previsualización de documentos
involucrados**
(`https://seguritechdeva.atlassian.net/browse/SDCW-60787`). Va dentro de la captura del
incidente, en Involucrados → tipo **Adjuntos** (el clip).

**Figma (fuente de verdad):** archivo `ylwQookRI19mfptHkrJrEi`, página **"Page 1"**,
sección **`478-102762`** "SDCW-60787 · [Complemento involucrados]HU02-Previsualización de
documentos involucrados" (al final de la página, debajo de "Pantallas base de Despacho").
Liga: `https://www.figma.com/design/ylwQookRI19mfptHkrJrEi/CAD-Saimon-Fase-7?node-id=478-102762`

| Qué | node-id |
|---|---|
| 01 Documentos involucrados con previsualización (ojo + tooltip) | `483-102858` |
| 02 Previsualización PDF / Word | `483-103688` |
| 03 Previsualización de video MP4 (menú ⋯ abierto) | `483-104564` |
| 04 Previsualización de audio MP3 / WAV | `483-105455` |
| 05 Previsualización de texto TXT | `483-106390` |
| 06 Previsualización de imagen JPG / PNG / JFIF | `483-107245` |
| `F7/Involucrados/Tarjeta de documento involucrado` (6 tipos) | `481-102871` |
| `F7/Tooltip (abajo)` | `481-102872` |
| `F7/Visor/Visor de documentos` (PDF, Video, Audio, Texto, Imagen) | `482-103025` |
| `F7/Visor/Menú de opciones de reproducción` | `481-102876` |
| `F7/Visor/Marca de agua` (Claro / Oscuro) | `481-102914` |
| Íconos Font Awesome 6.4.0 usados | dentro de la sección, "Íconos · Font Awesome 6.4.0" |

**Ojo con los colores.** Las pantallas del Figma usan la captura anterior al Saimon DS (barra
de tipos vertical y colores en hex). En la maqueta van **la estructura, los textos y el
comportamiento** del Figma, con **la fila de tipos horizontal que ya existe** (7c parte 6)
y **solo tokens** del Saimon DS 2.2.0 y `--f7-*`. Equivalencias:

| Figma (hex) | Token |
|---|---|
| tarjeta `#263550` | el mismo fondo que ya usan las tarjetas de persona de la maqueta |
| tile del tipo de archivo `#3E5378` | `--bg-panel-light` |
| ojo: borde `#4368F3`, ícono `#7A9AFF` | `--accent-blue` / `--status-info-text` |
| editar `#4368F3` / eliminar `#E53935` | los botones que ya tienen las tarjetas de persona |
| visor `#1E2A40` + borde `#3E5378` | `--bg-panel` + `--border-color` |
| área de visualización `#0F1A2E` | `--bg-main` |
| fondo oscurecido (negro 60 %) | nuevo `--f7-visor-fondo` |
| hoja del documento (blanco) y texto | nuevos `--f7-documento-fondo` / `--f7-documento-texto` (iguales en ambos temas) |
| tooltip `#0B111C` | el tooltip que ya existe en la maqueta |

**Imagen:** `img/adjunto-ejemplo.jpg` es la imagen exportada del Figma. Se usa en la vista
previa de imagen y como fotograma del video. No hay archivos reales de PDF, video ni audio:
todo se simula con HTML y JS (abajo), así el repo no carga archivos pesados.

**01 · Lista de documentos (RN01, RN04)**
- Al elegir Adjuntos: título "Datos del documento involucrado"; pestañas "Datos del
  documento" y "Documentos involucrados (6)" (activa la segunda); buscador "Busca una
  opción…" que filtra por nombre; y las tarjetas.
- Cada tarjeta lleva:
  - tile con el ícono del tipo y la extensión en texto (PDF, DOCX, MP4, MP3, TXT, JPG);
  - **nombre.extensión**;
  - "Capturó: usuario (fecha)";
  - tres botones de 22 px: **ojo "Previsualización de documentos"**, editar y eliminar.
- El ojo lleva tooltip "Previsualización de documentos" (hover y foco) y `aria-label`. Solo
  aparece si hay documentos; sin documentos se ve "Sin registros".

**Visor (RN02, RN03, RN04)**
- Modal de 1000×740 centrado en la pantalla, sobre un fondo oscurecido que tapa todo.
- Cabecera con el ícono del tipo, el **nombre.extensión** y cerrar.
- Se cierra con ✕, Escape o clic en el fondo. Al abrirse, el foco entra al visor y queda
  atrapado ahí; al cerrarse, vuelve al ojo que lo abrió.
- **Marca de agua** en todas las vistas: texto en diagonal (−25°) repetido en mosaico con
  "alias · perfil · IP", por ejemplo "OPERADOR911 · Operador · 10.20.4.115". Va en una
  capa encima del contenido con `pointer-events: none`. Es clara sobre fondos oscuros u
  oscura sobre la hoja blanca, a 14–26 % de opacidad.
- Por tipo:
  - **PDF / Word:**
    - hoja blanca centrada, de 3 páginas simuladas;
    - abajo: "‹ Anterior" · "Página n de 3" · "Siguiente ›";
    - Anterior se deshabilita en la página 1 y Siguiente en la 3;
    - con una sola hoja no se muestran.
  - **Video MP4:**
    - fotograma (`img/adjunto-ejemplo.jpg`) con botón reproducir al centro;
    - barra inferior: barra de avance arrastrable, reproducir/pausa, contador "00:12 /
      01:45", silenciar, volumen arrastrable, ampliar pantalla (Fullscreen API sobre el
      visor) y ⋯;
    - el avance se simula con un temporizador.
  - **Audio MP3 / WAV:** círculo con el ícono de audio, una forma de onda de barras
    (verticales; las reproducidas en azul) y los mismos controles **sin** ampliar pantalla.
  - **Menú ⋯ (video y audio):**
    - solo **Velocidad de reproducción** (submenú 0.5x, 1x, 1.5x, 2x; el valor actual a
      la derecha) y **Descargar**;
    - Descargar solo muestra un toast "Descarga simulada";
    - se cierra con Escape o clic fuera.
  - **TXT:** hoja blanca con el texto en un solo bloque. Al cargarlo se quitan los espacios
    y saltos de línea de más: `texto.replace(/\s+/g, " ").trim()`.
  - **Imagen JPG / PNG / JFIF:** la imagen ajustada al área (`object-fit: contain`).

**Datos de ejemplo** (en `F7.datos.adjuntos`, inventados):
- Informe_de_atencion_PC.pdf (3 páginas);
- Declaracion_testigo.docx;
- Video_camara_C5i_km12.mp4 (01:45);
- Audio_llamada_911.mp3 (01:45);
- Notas_paramedico.txt;
- Foto_lugar_hechos.jpg.
- "Capturó" como en el Figma. Toma los textos del informe y de las notas del Figma.

**No construir:** aceptar MP3/WAV en la carga de archivos (la nota de la HU es del
back-end), la descarga real y la reproducción real de archivos.

## 7g. Pestaña "Últimos 5 folios" en el componente de llamada (HU16, 16.1, 18.2, 18.3 y 18.4)

La primera versión (10-dic, sin HU) ya está en la maqueta (commit 443302f). El 11-dic llegaron
las HU de Jalisco que la definen, todas en DONE:

| HU | Jira | Qué pide dentro del componente de llamada |
|---|---|---|
| HU16 Últimos 5 folios cercanos | PCENTRAL-220664 | Switch folios del número / del radio configurado; orden por fecha; campos; mensaje vacío; ocultar y mostrar |
| HU16.1 Asociar llamada | PCENTRAL-220665 | Opción "Asociar llamada" con tooltip, activa en todos los estatus |
| HU18.2 Reactivar folios cerrados | PCENTRAL-220666 | "Reactivar incidente" con tooltip, solo en cerrados; cerrados en gris |
| HU18.3 Complementar información | PCENTRAL-220721 | Ojito "Complementar información" con tooltip, solo en abiertos y despachados |
| HU18.4 Vista previa | PCENTRAL-220667 | Folio subrayado abre la vista previa |

**Alcance (decisión de Ricardo, 11-dic):** solo se adapta lo que vive en el componente de
llamada. El listado, los modales de asociar llamada y de reactivar, la captura del folio y la
vista previa **no se rediseñan**: desde la pestaña solo se abren como ya existen. La HU18.4
dice "nueva pestaña" del navegador (sistema actual); en la nueva UI se abre en nuestro panel de
vista previa (7e).

**Figma (fuente de verdad):** página **"Rediseños pendientes"**, sección **`488-113730`**.
Liga: `https://www.figma.com/design/ylwQookRI19mfptHkrJrEi/CAD-Saimon-Fase-7?node-id=488-113730`

| Qué | node-id |
|---|---|
| 01 Folios del número (switch apagado) | `500-114236` |
| 02 Folios cercanos (switch encendido) | `500-114665` |
| 03 Tooltip en folio cerrado | `500-115094` |
| 04 Sin registros | `500-115529` |
| 05 Tema claro | `500-115845` |
| `F7/Llamada/Tarjeta de folio procedente` (Prioridad × Estatus = Abierto, Despachado, Cerrado) | `488-113795` |
| `F7/Llamada/Switch` (Estado = Apagado, Encendido) | `499-114368` |
| `F7/Llamada/Orden por fecha` (Orden = Descendente, Ascendente) | `499-114377` |

La parte de arriba del componente en esas pantallas (motivos, contadores) es la versión
anterior del Figma: en la maqueta se queda la de la 7c. **Lo nuevo es la fila de pestañas y el
panel.**

**Pestañas** (sin cambio respecto a la primera versión)
- **Transcripción · Procedentes · No procedentes · Últimos 5 folios**, sin conteos entre
  paréntesis; clic despliega o cambia de panel; flechas en `role="tablist"`.
- Ocultar y volver a mostrar (HU16 RN05) = plegar y desplegar la pestaña, como ya funciona.

**Renglón de controles del panel** (nuevo, arriba de la lista)
- Izquierda: **switch "Folios cercanos"** (`role="switch"`, `aria-checked`). Apagado por
  defecto = folios del número que llama. Encendido = folios dentro del radio configurado.
  Interruptor 28×16: apagado `--bg-input` con borde `--border-color` y perilla
  `--text-muted`; encendido `--accent-blue` con perilla `--text-on-accent`.
- Derecha: botón **"Fecha" con chevron** (`fa-chevron-down` = más reciente primero, por
  defecto; `fa-chevron-up` = más antiguo primero). Alterna el orden; `aria-label` "Ordenar
  por fecha, más reciente primero/más antiguo primero". Fondo `--bg-input`, borde
  `--border-color`.
- Al final, "Abrir en ventana independiente" (`fa-arrow-up-right-from-square`).
- Debajo, el encabezado: switch apagado "Últimos 5 folios del <número>"; encendido "Últimos 5
  folios generados dentro del radio configurado".

**Tarjeta** (cambios respecto a la primera versión)
- **Estatus del folio** junto al folio: etiqueta con borde de 1 px y texto 9 px SemiBold en
  mayúsculas. ABIERTO `--status-info-text`, DESPACHADO `--accent-purple`, CERRADO
  `--text-muted` (no se usan rojo, naranja ni verde: son de prioridad).
- **Folio cerrado en gris** (HU18.2/18.3): fondo `--bg-panel`, franja de prioridad
  `--text-muted`, folio y tipo `--text-secondary`. La prioridad sigue en el `aria-label`.
- **Fecha con segundos:** `dd/mm/aaaa - hh:mm:ss hrs`.
- **Ubicación completa:** "<calle y número>, entre <calle> y <calle>, Col. <colonia>,
  <municipio>, <estado> · Lat <lat>, Long <long>". Puede ocupar 3 renglones.
- **Opciones** (24 px, tooltip y `aria-label` con el texto exacto de la HU):

  | Ícono | Texto | Activa en | Al pulsar (maqueta) |
  |---|---|---|---|
  | `fa-eye` | Complementar información | Abierto, Despachado | Pliega el componente de llamada y abre el folio en la captura, como lo hace el listado; si la maqueta no tiene esa ruta, toast "Complementar información del folio <folio>: pantalla fuera de esta maqueta" |
  | `fa-folder-open` | Reactivar incidente | Cerrado | Toast "Reactivar incidente: pantalla fuera de esta maqueta" |
  | `fa-arrow-right` | Asociar llamada | Todos | Toast "Asociar llamada: pantalla fuera de esta maqueta" |

  Deshabilitada = `disabled` real, fondo `--bg-panel`, opacidad 0.35, tooltip con el motivo
  ("Reactivar incidente: solo para folios cerrados", "Complementar información: el folio
  está cerrado"). Los toasts siguen el patrón que ya usa `folio.js`.
- **Folio subrayado:** abre la vista previa (7e), igual que hoy. Su `aria-label` pasa a "Ver
  vista previa del folio <folio>".

**Vacío** (HU16 RN06): caja con "No se encontraron registros para visualizar" (11 px Medium,
texto secundario), sin ícono. Aplica a los dos modos del switch.

**Datos de ejemplo** (`F7.datos.llamada.ultimosFolios` = folios del número;
`F7.datos.llamada.foliosCercanos` = folios del radio). Cada folio suma `estatus` ("abierto",
"despachado", "cerrado"), fecha con segundos y ubicación completa. Están en el Figma; por
ejemplo:
- Número: 2600001155 Abierto Baja · 2600001149 Despachado Media · 2600001126 Cerrado Alta ·
  2600001110 Cerrado Media · 2600001098 Abierto Alta.
- Cercanos (inventados): 2600001161 ACCIDENTE VIAL CON LESIONADOS Despachado Alta ·
  2600001158 RIÑA (Botón de pánico) Abierto Media · 2600001155 Abierto Baja · 2600001151
  VEHÍCULO ABANDONADO Cerrado Media · 2600001144 INCENDIO DE CASA HABITACIÓN Cerrado Alta.
- Ubicaciones y coordenadas: copiarlas de las pantallas 01 y 02.

**No construir:** los modales de asociar llamada y de reactivar, cambios al listado o a la
captura, ni configurar el radio.

## 8. Datos de ejemplo (inventados, Hidalgo)

- Llamada: móvil `55 2891 8868`, 04-12-2026 · 11:42:08 hrs (como en Figma).
- Historial (5): folios `2600001112` (procedente), `2600001098` (procedente), `2600000977`
  (no procedente · Llamada muda) y dos más del mismo formato; direcciones en Pachuca de Soto
  y Tulancingo.
- Transcripción: 6–8 intervenciones cortas de un accidente vial (como en Figma).
- Listado: 8 filas como en Figma (`377-105450`).

## 9. Cómo se revisa

1. Doble clic en `index.html`: sin errores en consola.
2. Cada estado y opción A/B contra su pantalla o variante de la sección 4.
3. Tema claro: todo legible (contraste ≥ 4.5:1), nada se queda oscuro.
4. Buscar en `css/f7.css` hex, `rgb(` o `px` fuera de tokens `--f7-*`: no debe haber.
5. Arrastrar la llamada a las cuatro esquinas: no sale del mapa.
6. Divisores hasta los límites; recargar y comprobar que se conservan.
7. Listado > 400 px: pasa a tabla.
8. Solo con teclado: tooltips, pestañas, divisores y botones alcanzables y con foco visible.
9. 1920 y 1440 px de ancho. Celular y tableta no aplican (consola de sala de control).
10. Al final de la entrega: lista de candidatos para el sistema de diseño.
11. Llamada en progreso: marcador y pop-up ANI/ALI en el mapa, nada más; sin llamada, no hay.
12. Clic en un folio: resaltado, tarjeta y marcador; doble clic: vista previa; ✕ las cierra.
13. Vista previa y captura abiertas a la vez: nada se encima y el mapa sigue usable.
14. Reordenar secciones de la captura con mouse y con teclado; recargar conserva el orden;
    "Restablecer orden" vuelve al predeterminado.
15. Ajustes 7c: pop-up ANI/ALI con geocerca, columna de íconos y "Crear incidente" (y ya
    no en el componente de llamada); pestañas de Procedentes / No procedentes / Totales;
    tres ojitos con texto; Cíclope en los íconos del mapa; Tipificar + Asignar se mueven
    juntos; Restablecer en el menú de tres puntos; encabezado fijo al hacer scroll; sin
    tarjeta del folio.
16. IA (7d): llamada en progreso → la conversación avanza sola; chips 1/5 → 5/5; nunca se
    repite una pregunta ya hecha; ▶, ↻, Y y N funcionan con mouse y teclado; Pausar y
    Reiniciar en la barra de la demo; todo lo de IA dice "IA" con texto.
17. Análisis de llamada: Resumen e Involucrados se llenan con la llamada; el switch copia el
    resumen a Descripción; "Agregar todos" pasa los involucrados; tema claro legible.
18. Vista previa (7e): las 5 pestañas del riel contra las pantallas 01–07; secciones del
    Resumen plegables y en orden; submenú de involucrados con contador y buscador, sin
    botones de edición; tema claro legible.
19. Previsualización (7f): ojo con tooltip solo si hay documentos; visor de los 5 tipos
    contra las pantallas 01–06; marca de agua en todos; Anterior/Siguiente con límites; TXT
    sin saltos; controles de video y audio con teclado; ⋯ solo con Velocidad y Descargar;
    Escape cierra el menú y luego el visor; foco regresa al ojo.
20. Últimos 5 folios (7g, HU16–18.4): pestañas sin cortarse; switch "Folios cercanos" cambia
    lista y encabezado; "Fecha" invierte el orden; estatus visible y cerrados en gris;
    Complementar solo en abiertos/despachados, Reactivar solo en cerrados, Asociar siempre,
    con disabled real y tooltip; folio abre la vista previa; vacío "No se encontraron
    registros para visualizar"; teclado; tema claro.

## 10. Prompt inicial para Cursor

```
Lee docs/plans/maqueta-llamada-flotante.md completo y, en el orden de su sección 1, la regla
.agents/rules/saimon-frontend-ui.md, design-system/pages/llamada-flotante.md,
design-system/MASTER.md y vendor/saimon-design-system/. Construye la maqueta en
src/maqueta/ con HTML, CSS y JS puros, sin dependencias ni bundler, que abra con doble clic.
Estilos solo con los tokens del Saimon Design System 2.2.0 y los --f7-* del MASTER.md;
no edites vendor/. Usa las clases canónicas de la base antes de crear otras.
Trabaja por partes y muéstrame cada una antes de seguir:
1) layout de tres zonas con divisores dimensionables;
2) componente de llamada con sus estados y la barra de la demo (incluye tema claro);
3) desplegable con pestañas: transcripción e historial;
4) arrastre;
5) Crear incidente con las opciones A y B;
6) listado en tarjetas/tabla.
Si algo no está en el sistema de diseño o choca con el Figma, pregúntame antes de inventarlo.
Al final, lista los componentes que armaste fuera de la base como candidatos.
```

## 11. Prompt para Cursor · funcionalidades agregadas (7-dic)

```
Lee de nuevo docs/plans/maqueta-llamada-flotante.md: se agregaron la sección 7b
(funcionalidades nuevas), la carpeta img/ y los archivos js/folio.js y js/captura.js en la
sección 3, y los puntos 11 a 14 de la revisión en la sección 9. Mismas reglas de siempre:
saimon-frontend-ui, solo tokens del Saimon DS 2.2.0 y --f7-*, sin editar vendor/.
Los diseños de referencia de la 7b son anteriores al sistema de diseño: toma el contenido y
el comportamiento, no los colores.
Hazlo por partes y muéstrame cada una antes de seguir:
1) marcador de la llamada con el pop-up ANI/ALI (solo eso, sin zona ni botón);
2) clic en un folio: resaltado, tarjeta del folio y marcador en el mapa;
3) doble clic en un folio: vista previa "Resumen de incidente" junto al listado;
4) reorganizar las secciones de la captura rápida (HU08), con guardado y restablecer.
Si necesitas una imagen del Figma (logos, mapa), ponla en src/maqueta/img/.
Si algo no está claro o choca con el Figma, pregúntame antes de inventarlo.
```

## 12. Prompt para Cursor · ajustes de la revisión (7-dic, tarde)

```
Lee la nueva sección 7c de docs/plans/maqueta-llamada-flotante.md (ajustes de la revisión)
y el punto 15 de la sección 9. Donde la 7c choca con la 7b, gana la 7c: la ubicación de la
llamada vuelve completa (geocerca, íconos y Crear incidente en el pop-up) y se elimina la
tarjeta del folio. Mismas reglas: saimon-frontend-ui, solo tokens del Saimon DS 2.2.0 y
--f7-*, sin editar vendor/, sin librerías.
Hazlo por partes y muéstrame cada una antes de seguir:
1) ubicación de la llamada en el mapa: geocerca con degradado y pop-up ANI/ALI con la
   columna de íconos y "Crear incidente"; quita esas acciones del componente de llamada;
2) componente de llamada: pestañas Procedentes / No procedentes / Totales con listado,
   No procedentes en dos líneas, los tres ojitos y dirección Default;
3) íconos del mapa: abrir en otra ventana y videollamada con src/maqueta/img/ciclope.svg;
4) captura rápida: Tipificar + Asignar como una sola sección, Restablecer en menú de tres
   puntos y encabezado fijo (la barra de dirección y Origen, pregúntame antes);
5) vista previa combinada con la tarjeta (quitar la tarjeta);
6) Involucrados: pregúntame primero cómo va.
No construyas lo de "No construir todavía". Si algo no está claro, pregúntame.
```

## 13. Prompt para Cursor · IA en la llamada (9-dic)

```
Lee la nueva sección 7d de docs/plans/maqueta-llamada-flotante.md (IA en la llamada), el
archivo nuevo js/ia.js de la sección 3 y los puntos 16 y 17 de la sección 9. Revisa el
Figma de referencia (sección 364-108233) para contenido y comportamiento, no colores.
Mismas reglas: saimon-frontend-ui, solo tokens del Saimon DS 2.2.0 y --f7-*, sin editar
vendor/, sin librerías. Respeta los ajustes que ya hice en la maqueta: no rehagas nada fuera
de la 7d.
Hazlo por partes y muéstrame cada una antes de seguir:
1) guion en datos.js (F7.datos.ia) y simulación automática en ia.js, con Pausar/Reanudar y
   Reiniciar en la barra de la demo;
2) transcripción: estado del llamante, Información mínima n/5 con chips, etiqueta de idioma,
   traducción, palabras clave resaltadas y "Activada: Traducción automática";
3) tarjeta "Se sugiere preguntar" con ▶, ↻, Y, N y la cola por prioridad, sin repetir
   preguntas ya hechas;
4) sección "Análisis de llamada" en la captura rápida: pestañas Resumen e Involucrados,
   switch a Descripción y "Agregar todos".
Todo lo de IA se identifica con texto e ícono, no solo con color, y nunca bloquea la
llamada. Si algo no está claro o choca con el Figma, pregúntame antes de inventarlo.
```

## 14. Prompt para Cursor · vista previa del folio (10-dic)

```
Lee la nueva sección 7e de docs/plans/maqueta-llamada-flotante.md (Vista previa del folio)
y el punto 18 de la sección 9. Revisa en Figma la sección 462-110223 (pantallas 01 a 07 y
la hoja de componentes VP/*): es la fuente de verdad de contenido, orden y estilo.
Mismas reglas: saimon-frontend-ui, solo tokens del Saimon DS 2.2.0 y --f7-*, sin editar
vendor/, sin librerías. Trabaja sobre la vista previa que ya existe en js/folio.js; respeta
lo que ya hice en la maqueta y no toques nada fuera de la vista previa.
Hazlo por partes y muéstrame cada una antes de seguir:
1) riel: Resumen, Historial de llamadas, Transcripción, Involucrados (un solo botón) y
   Notas, con separadores, estado activo y tooltips; acciones de abajo sin cambios;
   cabecera fija con título de la pestaña;
2) encabezado del folio y fechas, y la pestaña Resumen con sus 9 secciones plegables en el
   orden de la 7e (contadores, minimapa, seguimiento, razonamientos);
3) Historial de llamadas y Transcripción;
4) Involucrados con el submenú de los 12 tipos de TIPOS_INVOLUCRADOS (reutilízalo, no lo
   copies), contador por tipo, buscador que filtra y tarjetas de solo lectura;
5) Notas.
Datos de ejemplo en F7.datos (folio 2600001114). Nada se distingue solo por color: tipos de
llamada y contadores llevan texto. Si algo no está claro o choca con el Figma, pregúntame
antes de inventarlo.
```

## 15. Prompt para Cursor · previsualización de documentos involucrados (10-dic)

```
Vamos a implementar la HU SDCW-60787 (Previsualización de documentos involucrados) dentro de
la captura del incidente → Involucrados → tipo Adjuntos (el clip).
Antes de escribir código lee en docs/plans/maqueta-llamada-flotante.md:
- la sección 7f (todo el detalle, la tabla de node-ids y la tabla de colores → tokens);
- la sección 3 (nuevo js/visor.js e img/adjunto-ejemplo.jpg);
- el punto 19 de la sección 9.
Figma (fuente de verdad de estructura, textos y comportamiento): archivo ylwQookRI19mfptHkrJrEi,
página "Page 1", sección 478-102762, pantallas 01 a 06 y componentes F7/Visor/* y
F7/Involucrados/Tarjeta de documento involucrado.
Esas pantallas usan la captura anterior al Saimon DS: NO copies sus colores ni su barra de
tipos vertical. Usa la fila de tipos horizontal que ya existe y solo tokens del Saimon DS
2.2.0 y --f7-* (los nuevos --f7-visor-fondo, --f7-documento-fondo y --f7-documento-texto en
css/f7.css, en ambos temas).
Reglas: saimon-frontend-ui, sin editar vendor/, sin librerías ni archivos de video, audio o
PDF reales (todo simulado con HTML y JS). Íconos de Font Awesome 6.4.0, los mismos del Figma.
Reutiliza lo que ya existe (tarjetas de involucrados, tooltip, toasts, botones) en vez de
copiarlo. No toques nada fuera de Involucrados → Adjuntos y del visor nuevo.
Hazlo por partes y muéstrame cada una antes de seguir:
1) datos en F7.datos.adjuntos y la lista de Adjuntos: pestañas, buscador que filtra y
   tarjetas con ojo (tooltip), editar y eliminar; "Sin registros" si no hay;
2) visor en js/visor.js: modal, fondo oscurecido, cabecera con nombre.extensión, cerrar
   (✕, Escape, clic fuera), foco atrapado y devuelto, y marca de agua;
3) PDF/Word con páginas y Anterior/Siguiente, TXT sin espacios ni saltos de más, e imagen;
4) video y audio: reproducir/pausa, avance y volumen arrastrables, contador, silenciar,
   ampliar pantalla (solo video) y menú ⋯ con Velocidad de reproducción y Descargar.
Todo usable con teclado y con aria-label. Revisa ambos temas (contraste ≥ 4.5:1) y que no
haya errores en consola. Si algo no está claro o choca con el Figma, pregúntame antes de
inventarlo.
```

## 16. Prompt para Cursor · pestaña "Últimos 5 folios" (10-dic)

```
Vamos a agregar al componente de llamada la pestaña "Últimos 5 folios" (últimos 5 folios
procedentes del número que llama). Antes de escribir código lee en
docs/plans/maqueta-llamada-flotante.md la sección 7g y el punto 20 de la sección 9.
Figma (fuente de verdad de la pestaña y del panel): archivo ylwQookRI19mfptHkrJrEi, página
"Rediseños pendientes", sección 488-113730, pantallas 01 a 04 y el componente
F7/Llamada/Tarjeta de folio procedente (488-113795). La parte de arriba del componente en
esas pantallas es la versión anterior: no la copies, deja la que ya tenemos (7c).
Reglas: saimon-frontend-ui, solo tokens del Saimon DS 2.2.0 y --f7-*, sin editar vendor/,
sin librerías. Trabaja en js/llamada.js, js/datos.js y css/f7.css; no toques nada más.
Hazlo por partes y muéstrame cada una antes de seguir:
1) pestañas: Transcripción · Procedentes · No procedentes · Últimos 5 folios (sin conteos
   entre paréntesis) y "Abrir en ventana independiente" en el encabezado del panel; que
   quepan en el ancho del componente sin cortarse;
2) datos en F7.datos.llamada.ultimosFolios y el panel con las 5 tarjetas (franja de
   prioridad con aria-label, folio, fecha, tipo, origen, ubicación) con scroll interno;
3) opciones con tooltip y aria-label: ojo y clic en el folio abren la vista previa (7e);
   Reactivar y Asociar llamada muestran su toast; estado "Sin folios procedentes".
Todo con teclado, ambos temas con contraste ≥ 4.5:1 y sin errores en consola. Si algo no
está claro o choca con el Figma, pregúntame antes de inventarlo.
```

## 17. Prompt para Cursor · ajustes de "Últimos 5 folios" por las HU (11-dic)

```
Ya tenemos la pestaña "Últimos 5 folios" (commit 443302f). Llegaron sus HU (HU16, 16.1, 18.2,
18.3 y 18.4) y hay que ajustarla. Antes de escribir código lee en
docs/plans/maqueta-llamada-flotante.md la sección 7g (reescrita) y el punto 20 de la
sección 9. Figma (fuente de verdad): archivo ylwQookRI19mfptHkrJrEi, página "Rediseños
pendientes", sección 488-113730, pantallas 01 a 05 y los componentes Tarjeta de folio
procedente (488-113795), Switch (499-114368) y Orden por fecha (499-114377). La parte de
arriba del componente en esas pantallas es la versión anterior: no la toques.
Alcance: solo el panel de la pestaña. No cambies el listado, la captura ni la vista previa;
los modales de asociar y reactivar no existen en la maqueta, así que van con toast.
Reglas: saimon-frontend-ui, solo tokens del Saimon DS 2.2.0 y --f7-*, sin editar vendor/,
sin librerías. Trabaja en js/llamada.js, js/datos.js y css/f7.css; no toques nada más.
Hazlo por partes y muéstrame cada una antes de seguir:
1) datos: estatus, fecha con segundos y ubicación completa en ultimosFolios, y la lista
   nueva foliosCercanos;
2) renglón de controles: switch "Folios cercanos" (role="switch", apagado por defecto)
   que cambia lista y encabezado; botón "Fecha" que alterna el orden (chevron abajo = más
   reciente primero); "Abrir en ventana" al final;
3) tarjeta: etiqueta de estatus, cerrados en gris, opciones con los textos de la HU y
   habilitadas según el estatus (tabla de la 7g), con disabled real y tooltip del motivo;
4) vacío "No se encontraron registros para visualizar" en los dos modos.
Todo con teclado, ambos temas con contraste ≥ 4.5:1 y sin errores en consola. Si algo no
está claro o choca con el Figma, pregúntame antes de inventarlo.
```
