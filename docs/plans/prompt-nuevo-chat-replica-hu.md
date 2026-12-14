Proyecto CAD SAIMON Fase 7 (Figma `ylwQookRI19mfptHkrJrEi`). Responde en español, breve.

Antes de hacer nada, lee:
1. `AGENTS.md` y el brief `CAD-SAIMON-F7-contexto-claude-code.md`, empezando por la §00 (respuestas a las dudas, avance de la réplica e ids de los bloques del panel v2) y la §11 (trampas técnicas).
2. `docs/plans/replica-maqueta-en-hu.md`: la tarea, el inventario por HU, las respuestas a las dudas y la sección "Avance" (método que ya funcionó).
3. `docs/plans/actualizacion-figma-desde-maqueta.md`, sección "Avance": qué cambió en el diseño.

Tarea: seguimos replicando en las HU aprobadas de Page 1 el rediseño de "Rediseños pendientes" (`347:103719`). **HU01, HU02 y HU03 ya están hechas** (con la prioridad + tipo de incidente en el encabezado del panel cuando hay tipificación). Sigue con **HU04 (SDCW-88361)** y después HU05 → HU08. Las dudas abiertas ya están respondidas (HU07 se rehace con la vista previa; HU08 respeta el orden de su RN-08).

Cómo quiero que trabajes:
- Usa el skill `figma-diseno-hu-cad-saimon`.
- HU por HU y en orden: relee la HU en Jira, propón qué pantallas cambian y qué choca con sus RN, y espera mi OK.
- Método ya probado: mapa limpio (mismas capas ocultas), clonar Controles, Accesos rápidos y llamada flotante desde HU01 · 03 (`228:90385`), ocultar el panel viejo e insertar una instancia de `F7/Captura/Panel de captura (v2)` `541:105860`; el estado de cada pantalla se prende con bloques opcionales ocultos del componente (si falta uno, se agrega al componente copiándolo del panel viejo). Si hay tipificación, prender también "Prioridad y tipo de incidente" `556:111298`. Recolocar anotaciones sobre los elementos nuevos.
- Verifica cada pantalla con captura. Usa los componentes que ya existen y no dupliques diseño. Lo que la HU pide y el rediseño no tiene se queda. No borres nada; oculta lo que sobra.
- Al cerrar cada HU, actualiza la fila del índice `89:44633`, el brief y el plan.
- Cierra cada tarea con `agents used …` (la sesión de `agents login` vence el 20-dic).
