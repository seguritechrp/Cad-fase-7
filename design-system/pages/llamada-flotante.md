# Pantalla · Llamada flotante y paneles dimensionables

Sobrescribe o agrega solo para esta pantalla. Lo demás sale de `../MASTER.md` y de la base.
Figma: sección `377:102781` ("Versión Saimon DS"), componentes `F7/... · Saimon DS`.

## Medidas de la pantalla

Tokens de pantalla con prefijo `--f7-llamada-*` / `--f7-panel-*`, definidos en el CSS propio:

| Token | Valor | Uso |
|---|---|---|
| `--f7-llamada-width` | `25rem` (400) | componente flotante |
| `--f7-llamada-icon-btn` | `2.25rem` (36) | botones Remarcar / Transferir / Videollamada |
| `--f7-llamada-motivo-btn-w` / `-h` | `3rem` × `2.125rem` (48×34) | botones de No procedente |
| `--f7-llamada-avatar` | `2.5rem` (40) | avatar flotante |
| `--f7-llamada-avatar-compacto` | `2rem` (32) | avatar de la llamada integrada en la captura (Opción A) |
| `--f7-llamada-icon-btn-compacto` | `1.875rem` (30) | Remarcar / Transferir / Videollamada integrados (Opción A) |
| `--f7-llamada-scroll-alto` | `15.625rem` (250) | contenido desplegado flotante |
| `--f7-llamada-scroll-alto-compacto` | `12.5rem` (200) | contenido desplegado integrado (Opción A) |
| `--f7-panel-listado-min` / `-max` | `15.125rem` / `26.25rem` (242 / 420) | panel del listado |
| `--f7-panel-captura-min` / `-max` | `27.6875rem` / `40rem` (443 / 640) | panel de captura |
| `--f7-divisor-width` | `0.75rem` (12) | divisor; asa de 12×40 |

El resto de tokens `--f7-*` (avatar, línea de tiempo, listado, captura, corporaciones, mapa) están
definidos y comentados con su medida de Figma al inicio de `src/maqueta/css/f7.css`.

## Ubicación de la llamada en el mapa (ajustes 7c · 1; reemplaza 7b · 1)

Figma: capa "zona de coincidencia" `377:103233` (completa). Lógica en `js/llamada.js` (`construirMarcador`).

- Tokens: `--f7-marcador-llamada` `5.5rem` (88) · `--f7-marcador-geocerca` `27.5rem` (440) · `--f7-marcador-acciones-w` `2.125rem` (34) · `--f7-marcador-crear-w` `8.5rem` (136) · `--f7-marcador-y` `58%` · `--f7-marcador-popup-max` `18rem` · `--f7-marcador-flecha` `1rem`.
- **Geocerca**: círculo con degradado radial `rgba(var(--accent-blue-rgb), .42 → .18 → .04)` y borde `--accent-blue`. `pointer-events: none` para que se vean y usen el mapa y los marcadores de folio que caen dentro.
- **Punto**: círculo `--accent-blue` con `fa-phone` en `--text-on-accent` y `--shadow-md`.
- **Pop-up ANI/ALI** (encima del punto; es lo único del marcador que recibe el puntero): columna izquierda azul con tres botones (`fa-phone-volume` Remarcar, `fa-address-card` Datos del llamante, `fa-arrow-right` Asociar llamada), cada uno con tooltip y `aria-label`; centro con etiqueta "ANI / ALI", dirección, ciudad/C.P., longitud y latitud; derecha botón **"Crear incidente"** (`.btn--primary`). Se deshabilita cuando ya hay un incidente abierto.
- Esas acciones **salen del componente de llamada** flotante: la tarjeta solo lleva la información de la llamada (y No procedente / contadores / desplegable).
- Solo con la llamada en progreso o en lista negra.

## Componente de llamada (ajustes 7c · 2)

- **No procedente**: 20 botones compactos en 2 filas de 10 (`grid-template-columns: repeat(10, minmax(0, 1fr))`, `--f7-llamada-width: 27.5rem`, `--f7-llamada-motivo-btn-h: 1.875rem`), cada uno con ícono FA 6.4.0 y tooltip.
- **3 tabs siempre visibles (sin contadores duplicados ni Totales)**: Transcripción llamada, Procedentes (N) y No procedentes (N). Al elegir cualquiera se despliega su contenido; volver a pulsar el tab activo (o el chevron) lo contrae.
- **Indicador por escenario** (en la barra de la demo: Lista blanca, Lista negra y Medida cautelar como estados independientes; nunca los tres a la vez): lista blanca muestra ojo blanco, lista negra ojo negro y medida cautelar solo estrella naranja (`--f7-llamada-ojo: 1.5rem`), siempre con `aria-label` y tooltip.
- **Botón "Default"**: vive en los controles del mapa (`.map__controles`, arriba a la izquierda), fuera del componente de llamada; alterna el pop-up entre ANI/ALI y la ubicación por defecto.
- **Redimensionado dinámico**: asa en la esquina inferior derecha (`.llamada__redimensionar`, `--f7-llamada-resizer: 1.25rem`) con soporte de mouse, táctil y teclado (flechas); en vertical llega hasta el borde inferior del mapa sin tope fijo, y guarda el tamaño en `localStorage` (`f7-maqueta:llamada-tamano`).

## Folio seleccionado: resaltado, tarjeta y marcador (funcionalidades 7b · 2)

Figma: HU07 · 02 `228:101962`, componente `F7/Folio/Tarjeta resumen del folio` `208:91094`, "Etiqueta folio en mapa" `228:102102`.

- **Resaltado** (tarjetas y tabla a la vez): fondo `rgba(var(--accent-blue-rgb), .18)` y barra izquierda `--f7-listado-indicador` (4) en `--accent-blue`. En la tabla se usa la clase `is-selected` de la base. El folio de cada fila es un `<button>` con `aria-current="true"` en el seleccionado; el clic en cualquier parte de la fila también selecciona.
- **Tarjeta** (`--f7-folio-resumen-width` `22.3125rem` = 357): `--bg-panel`, borde `--border-color`, `--shadow-lg`, franja izquierda `--f7-folio-franja` (4) del color de la prioridad. Encabezado: ícono de origen (`--f7-folio-icono` 30), folio en `--text-danger` / `--text-warning` / `--text-success`, tipo, No. llamante, íconos (`fa-eye`, `fa-up-right-from-square`, `fa-xmark`, área `--f7-folio-btn` 24) y cronómetro (`fa-clock`, tinte `--accent-blue`, texto `--status-info-text`). Debajo: origen de la emergencia, separador y ubicación y fechas. **Sin descripción.** Barra derecha (`--f7-folio-barra` 32, tinte `--accent-blue`): Reactivar `fa-folder-open` (siempre deshabilitado: folio abierto), Asociar incidentes `fa-arrow-right-arrow-left`, Asociar llamada `fa-arrow-right` (solo con llamada en progreso o lista negra). `fa-folder-open` es el más cercano a la "carpeta con flecha" del Figma (FA 6.4.0 gratis no la tiene).
- **Marcador**: círculo `--f7-folio-marcador` (34) con `fa-triangle-exclamation`, color de prioridad (`--accent-red` / `--accent-orange` / `--accent-green`), dos aros `--f7-folio-halo-1` (10) y `--f7-folio-halo-2` (16) con ese color al 35% y 18%, y etiqueta con el folio arriba (`--bg-header-top`, `--border-color`, `--font-size-sm`). Ícono en `--bg-main` (con blanco el naranja no llegaba a 3:1). No recibe el puntero.
- **Cierre**: ✕, Escape (con foco en la tarjeta o el listado), clic en el mapa (el iframe de Google no pasa sus clics: se detecta con el `blur` de la ventana). Tocar la llamada, la captura o la barra de la demo no la cierra.
- Los datos del folio (origen, entre calles, coordenadas, sector, subcentro, hechos, cronómetro y posición en el mapa) son inventados salvo los del folio `2600001112`, que son los del Figma. El catálogo real de orígenes sigue pendiente (HU07).

## Vista previa del folio: "Resumen de incidente" (funcionalidades 7b · 3)

Se abre con doble clic en un folio (o con el ícono "Vista previa" de la tarjeta). Figma: panel `24:7595`, línea de tiempo `24:8180`.

- **Posición**: columna propia entre el listado y el mapa (`.layout--vista`: listado | `--f7-vista-previa-width` `24.1875rem` = 387 + márgenes | mapa; con la captura abierta, 4 columnas). No superpone nada: el marcador del folio y la captura siguen visibles. Superficie igual a la captura rápida (`--bg-panel`, `--border-color`, `--shadow-lg`, `--border-radius-md`). Mientras está abierta, la tarjeta del folio se oculta y el clic en otro folio solo cambia el contenido.
- **Encabezado del folio**: reutiliza `.folio-card` con franja `--f7-folio-franja` del color de la prioridad, estatus "Abierto" y cronómetro (`fa-clock` en `--text-warning`). Los textos de los estatus usan `--text-primary`: con el color del DS daban 4.13:1 (advertencia, oscuro) y 4.02:1 (info, claro).
- **Secciones plegables** con `<details>`/`<summary>` y chevron `fa-chevron-down` que gira al abrir (sin transición): Descripción, Asignado a (logos), Seguimiento (línea de tiempo punteada con scroll interno de `--f7-vista-seguimiento-alto` `21.5rem` = 344, enfocable con teclado), Razonamiento por corporación e Incidentes asociados (botones que cambian la vista al folio asociado). Abiertas por defecto: Descripción, Asignado a y Seguimiento.
- **Cierre**: ✕ (devuelve el foco al ícono de la tarjeta) o Escape con foco en la vista o el listado. Con la vista cerrada vuelve la tarjeta. Clic en el mapa no la cierra.
- Los datos (descripción, corporaciones asignadas, razonamientos, etapas del seguimiento, asociados) son inventados salvo los del folio `2600001112`. "Abrir en ventana independiente" solo avisa con un toast.

## Reorganizar las secciones de la captura (funcionalidades 7b · 4, HU08)

Figma: HU08 `228:102111` (01 `237:98691` predeterminado · 02 `238:97348` arrastrando · 03 `238:98087` guardado · 04 `238:98807` restablecer). Lógica en `js/captura.js`.

- **Fijos arriba**: encabezado del folio, fecha de los hechos y "Operador 911". Se reordenan cuatro secciones (`.capture-seccion`): Dirección del incidente, Descripción del incidente, Tipificar incidente y Asignar corporaciones, en ese orden predeterminado (el de la HU08; antes la maqueta tenía la dirección al final). Cada una lleva su encabezado con asa `fa-grip-vertical` (área `--f7-captura-asa` 24, `--text-secondary`), título y, si aplica, su acción (ventana independiente, "Asignar sugeridas").
- **Arrastre** (mouse y táctil, con eventos de puntero, `touch-action: none` en el asa): la sección se levanta como una tarjeta solo con su encabezado (`position: fixed`, borde `--accent-blue`, `--shadow-lg`, posición en `--f7-arrastre-x/y/ancho`) y un espacio punteado "Soltar aquí" (`--f7-captura-destino-alto` 44, borde `--accent-blue`, tinte `.12`, texto `--text-primary`) marca dónde caerá. Cerca del borde del panel se desplaza el contenido. Escape cancela. Sin animaciones.
- **Teclado**: el asa es un `<button>` con `aria-label` "Mover la sección …" y la instrucción en `aria-describedby`; las flechas arriba y abajo mueven la sección y el foco se queda en el asa. Cada cambio se anuncia en una región `role="status"` ("Tipificar incidente: posición 2 de 4."; en los extremos, "ya está al principio / al final").
- **Guardado**: `F7.almacen` (`f7-maqueta:captura-orden`, lista de ids; si no trae las cuatro secciones se usa el orden predeterminado). Toast de éxito "Orden de paneles guardado en tu perfil" (con teclado, una sola vez al dejar de mover). "Restablecer orden" (ghost, `fa-rotate-left`, a la derecha bajo "Operador 911") borra la clave y avisa "Se restableció el orden predeterminado". El botón "Restablecer" de la barra de la demo también lo borra.
- Funciona igual en la Opción A (la llamada integrada queda arriba de la captura, fija). Contraste ≥ 4.5 en textos; el borde punteado del destino da 2.86 en oscuro y 6.7 en claro, pero lo que lo identifica es el texto "Soltar aquí" y su posición.
- Clase `.f7-solo-lectores` (texto solo para lectores de pantalla): el sistema no la trae.

## Listado: tarjetas ↔ tabla (parte 6)

- El cuerpo del listado es un contenedor (`container-type: inline-size`); desde `25rem` (400 px) de ancho pasa de tarjetas a tabla con `@container (min-width: 25rem)`. En `@container` el valor va literal en rem.
- La tabla es `.table-wrap` + `.table.table--compact` de la base (Figma 377:98205): encabezado con texto normal en `--text-primary` sobre `--bg-panel-light`, ícono `fa-sort`, texto de celda `--font-size-2xs`, incidente y dirección a dos líneas con puntos suspensivos, fecha en dos líneas.
- Reparto de columnas: `--f7-tabla-col-folio` 18% · `-incidente` 22% · `-llamante` 20% · `-direccion` 23% · `-fecha` 17%.
- Fila con el puntero encima: `--border-color` (el fondo gris de la fila de Figma 377:105450).
- Los íconos de orden son decorativos, igual que en las tarjetas: la ordenación no está en esta maqueta.

## Crear incidente (parte 5)

- La captura rápida (panel y divisor) no existe hasta pulsar **Crear incidente**; el mapa ocupa ese ancho.
- Con el incidente abierto la llamada ya no muestra **Crear incidente** ni **No procedente**:
  - **Opción B · flotante** (Figma 377:97860): sigue sobre el mapa, misma tarjeta sin esos dos bloques.
  - **Opción A · integrada** (Figma 377:97891 y 377:97923): se muestra arriba de la captura, sobre `--bg-input`,
    con las acciones a la derecha y los contadores con el chevron en la misma fila; la tarjeta del mapa se oculta.
- Sin llamada, la captura abierta se queda abierta (se puede seguir capturando). El botón "Cerrar captura" de la barra de la demo es solo de la maqueta.
| `--f7-listado-tabla-desde` | `25rem` (400) | container query: tarjetas → tabla (en `@container` va el valor literal en rem) |

## Equivalencias con la base

| Elemento | Base |
|---|---|
| Superficie del flotante | `--bg-panel`, borde `--border-color`, `--border-radius-md`, `--shadow-lg`, padding `--spacing-md` |
| Crear incidente | `.btn.btn--primary` (con ícono `fa-circle-plus`) |
| Remarcar / Transferir / Videollamada | `.btn.btn--ghost` cuadrado, solo ícono, con `aria-label` y tooltip |
| Motivos de No procedente | `.btn.btn--primary` solo ícono + tooltip con el motivo |
| Contadores | `.badge--success` (Procedentes), `.badge--warning` (No procedentes), `.status--info` como tinte para Totales |
| Aviso de lista negra | `.alert.alert--warning` compacto, texto `--text-warning` |
| Pestañas Transcripción / Historial | `.tabs` + `.tabs__count` (Historial (5)) |
| Listado ancho | `.table.table--compact` dentro de `.table-wrap` |
| Toast de No procedente | `SaimonDS.toast({...})` |
| Cronómetro | píldora `--radius-pill`, fondo `rgba(var(--f7-accent-cyan-rgb), .16)`, texto `--f7-accent-cyan` |
| Divisor | línea `--border-color-light`; arrastrando y foco: `--accent-blue` + `--focus-ring` |
| Tooltip | `--bg-header-top`, borde `--border-color`, `--font-size-xs`, `--z-popover` (candidato) |
| Panel flotante sobre el mapa | `--z-overlay` (no bloquea el mapa) |

## Íconos (Font Awesome 6.4.0, sólido)

`fa-mobile-screen-button` · `fa-rotate-right` · `fa-arrow-right-arrow-left` · `fa-video` ·
`fa-circle-plus` · `fa-child` · `fa-vial` · `fa-circle-half-stroke` · `fa-microphone-slash` ·
`fa-phone-slash` · `fa-face-angry` · `fa-person` · `fa-user-slash` · `fa-chevron-down` /
`fa-chevron-up` · `fa-up-right-from-square` · `fa-arrows-left-right` · `fa-phone`.

## Candidatos para el sistema de diseño

Tooltip · botón solo de ícono · avatar · divisor dimensionable · panel flotante arrastrable
sobre el mapa · `--accent-cyan` · fila seleccionable del listado (resaltado + barra) · tarjeta
resumen del folio · marcador de folio en el mapa (círculo con aros + etiqueta) · sección plegable (`<details>` con
chevron) · línea de tiempo de seguimiento (etapas con logo y línea punteada) · sección
reordenable (asa + encabezado, tarjeta levantada y espacio "Soltar aquí") · texto solo para
lectores de pantalla (`.f7-solo-lectores`).
