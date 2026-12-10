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
├── img/                # solo imágenes que vienen del Figma: mapa y logos de corporaciones
└── js/
    ├── datos.js        # datos de ejemplo
    ├── llamada.js      # componente de llamada: estados, desplegable, no procedentes, arrastre
    ├── paneles.js      # divisores dimensionables
    ├── folio.js        # selección de folio: tarjeta, marcador en mapa y vista previa (7-dic)
    ├── captura.js      # reorganización de las secciones de la captura rápida, HU08 (7-dic)
    ├── ia.js           # simulación de la llamada con sugerencias de IA y análisis (9-dic)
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
