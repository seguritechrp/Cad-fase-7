# D-001 · Saimon Design System como base de la UI de Fase 7

**Estado:** Decidido · 6 de diciembre de 2026
**Decide:** Diseño (Ricardo)

## Contexto

- El Figma de Fase 7 usaba colores propios (panel `#132142`, primario `#4368F3`, contadores
  sólidos) que no coinciden con el Saimon Design System 2.1.0 (`--bg-panel #1B2E50`,
  `--accent-blue #2D68F8`, `.badge` con tinte).
- Se armó en Figma la versión Saimon DS del rediseño de llamada flotante (sección
  `377:102781`, página Rediseños pendientes) para compararla.

## Decisión

Fase 7 adopta el **Saimon Design System** (base + capa CAD) como base de la UI. Se decidió
sobre la 2.1.0; el repo consume la **2.2.0** (mismos colores, más componentes).

- **Figma:** las pantallas nuevas o rediseñadas usan la colección de variables
  "Saimon DS 2.1.0" (modos Oscuro y Claro) y los componentes "· Saimon DS". Lo que la base
  no tiene va como token propio `f7/` y se propone al sistema de diseño.
- **Código (maquetas):** regla `.agents/rules/saimon-frontend-ui.md`; el CSS se carga por
  capas desde una copia de solo lectura del sistema de diseño.

## Consecuencias

- La versión Saimon DS del rediseño de llamada flotante pasa a ser la vigente; la
  original queda como referencia (no se borra). Siguen las dos opciones A y B.
- Las HU01–HU08 aprobadas no se rehacen por esta decisión.
- La maqueta de Cursor espera a que el repo tenga `vendor/saimon-design-system/` y
  `design-system/MASTER.md`.
- Lo que la base debe agregar está en `docs/instrucciones-saimon-design-system.md`.
