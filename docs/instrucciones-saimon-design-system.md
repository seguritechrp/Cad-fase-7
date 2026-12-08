# Instrucciones para el proyecto Saimon Design System

Para pegar en el chat del repo `saimon-design-system`. Es lo que le falta a la base
para que CAD Fase 7 pueda maquetar el rediseño de la llamada flotante (y las
pantallas del CAD que sigan) sin inventar estilos.

> **Actualización 6-dic:** el punto 1 ya está hecho (2.2.0 publicada, commit `6a7b4b2`). Falta la etiqueta de git por versión.

Revisión hecha el 6-dic-2026 sobre la copia local: 2.1.0 publicada (commit
`4b068d7`) más trabajo de la Fase 4 P1 sin commit (`.tabs`, `.table`, `.toast`,
`.alert`, `.switch`, `.check`, `foundation/components.js`, `--text-on-accent`,
`--control-*`, `--toast-width`).

```
Vamos a dejar el Saimon Design System listo para que los productos CAD empiecen a
maquetar con él. El primer consumidor es CAD Fase 7 (rediseño "componente de
llamada flotante y paneles dimensionables"). Antes de cambiar nada, preséntame el
plan por tareas y espera mi OK. Sigue AGENTS.md, el plan de consolidación y D-18
(semver), con capturas antes/después en ambos temas (D-10) por cada cambio visual.

1. Publicar lo que ya está hecho (Fase 4 P1)
   - El repo tiene sin commit tabs, tabla, toast, alerta, switch, casilla y
     foundation/components.js, más --text-on-accent, --control-* y --toast-width.
   - Termina su revisión (teclado, ambos temas, página en el Kit, entrada en
     saimon-design-system.md, contraste medido), y publícalo como 2.2.0 en el
     CHANGELOG.
   - Pon una etiqueta de git por versión (v2.1.0 en 4b068d7, v2.2.0 en la nueva),
     para que los productos copien una versión exacta con
     `git archive v2.2.0 foundation cad`.
   - Documenta en el README que components.js es opcional y cómo se carga.

2. Fundamentos que el CAD necesita ya (Fase 3)
   - 3.6: subir de Nexus --accent-cyan (#22d3ee, con su -rgb y su valor de tema
     claro). El CAD lo usa para indicadores nuevos en tiempo real (cronómetro de la
     llamada). Si como texto no llega a 4.5:1, agrega un --text-info-live o
     equivalente.
   - 3.7: la capa "criticidad alta" en la base, activable con `criticidad: alta`
     en el MASTER.md del producto.
   - 3.8: escala para pantalla grande (1920×1080, monitores de sala).
   - Resolver los pendientes de contraste de 2.1.0: extremo claro de .btn--primary
     en oscuro (3.26), y --text-muted, --accent-red y --accent-blue como texto en
     el oscuro del CAD.

3. Componentes que pide el rediseño (adelantar de la Fase 4)
   - Botón solo de ícono: .btn--icon (cuadrado, tamaños normal y --sm), con
     aria-label obligatorio. Hoy no hay forma canónica de hacerlo.
   - Tooltip (P2): para botones de solo ícono; aparece con hover y con foco, no
     bloquea, con su token de retardo.
   - Menú desplegable (P2).
   - Avatar (P3): círculo con ícono o iniciales y borde del color de estado.
   - Tarjeta (P3): base para la tarjeta de incidente.
   - Contador como chip o badge con número grande y etiqueta (Procedentes / No
     procedentes / Totales): define si es una variante de .badge o un componente
     nuevo.

4. Capa CAD (cad/), Fase 4
   - Estructura de pantalla de 3 paneles (listado · mapa · panel de captura) con
     divisor dimensionable: tokens de ancho mínimo y máximo por panel, ancho del
     divisor y su asa, estados reposo / arrastrando / foco, rol separator con
     aria-valuenow/min/max y movimiento con flechas.
   - Panel flotante sobre el mapa (overlay no bloqueante y arrastrable): sustituye
     al pendiente .map-geofence-panel. Superficie, borde, sombra, z-index (capa de
     la base, no un alias de cinco cifras) y estado "arrastrando".
   - Tarjeta de incidente y su versión en tabla para el listado (el listado cambia
     de tarjetas a tabla al ensancharse, con container query).
   - Ítem de unidad y tarjeta de ubicación en mapa (ya están en el plan).

5. Cómo lo consumen los productos
   - Documenta en el README el procedimiento: copiar foundation/ y cad/ de una
     etiqueta a vendor/saimon-design-system/ del producto, con un archivo VERSION
     ("Saimon Design System x.y.z — copia de solo lectura. No editar").
   - Plantilla de design-system/MASTER.md de producto: versión que extiende,
     criticidad, orden de carga del CSS, sección de tokens propios con prefijo,
     huecos conocidos.
   - 5.4: alinea plantillas/prompt-maqueta-hu.md con la skill
     generate-ux-ui-prompts y con la regla saimon-frontend-ui (ya publicada): hoy
     menciona Tailwind, Bootstrap, Lucide y mobile-first, que chocan con la base.
   - D-17 pendiente: servir Font Awesome 6.4.0 desde el propio repo para salas sin
     internet, o dejar documentado que el CDN es obligatorio.

6. Espejo en Figma (7.3)
   - Biblioteca de Figma con los tokens como variables (colección con modos Oscuro
     y Claro) y los componentes canónicos, para que las pantallas de los productos
     se diseñen con los mismos valores. CAD Fase 7 ya tiene una colección local
     "Saimon DS 2.1.0" que puede servir de punto de partida.

Al terminar cada tarea: CHANGELOG, capturas antes/después en ambos temas y la tabla
de avance del plan actualizada.
```
