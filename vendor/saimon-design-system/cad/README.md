# Capa CAD

Lo que el CAD agrega sobre **Saimon Design System**. La base (`foundation/`) nace de la
interfaz de CAD Lite y tiene todo lo que comparten los productos: marca, fundamentos y
componentes canónicos. Esta capa guarda solo lo que pertenece a pantallas o módulos del CAD.

**¿Tu producto no es un CAD (Nexus, un dashboard, un sitio)?** No necesitas esta capa.
Importa solo `foundation/`.

## Archivos

| Archivo | Qué agrega | Por qué no es base |
|---|---|---|
| `tokens.cad.css` | Alias de z-index de módulos (`--z-modal-overlay` 9999 … `--z-folio-assoc` 12000) | Nombran módulos del CAD (selector de incidentes, asociar folios, mapa de HU22). Pantallas nuevas usan las capas de la base `--z-base` … `--z-popover`. |
| `tokens.cad.css` | Tokens del login (`--login-*`) | Son de una sola pantalla, calcada de su frame de Figma. |
| `components.cad.css` | Alias de dominio de `.status`: `--por-planear`, `--planeada`, `--programada`, `--en-jornada`, `--no-disponible`, `--en-servicio` | Son el vocabulario de despacho (estados de unidad). El color sale de la variante semántica de la base. |

## Orden de carga

```html
<!-- Base -->
<link rel="stylesheet" href="foundation/tokens.css">
<link rel="stylesheet" href="foundation/components.css">
<!-- Capa CAD, siempre después de la base -->
<link rel="stylesheet" href="cad/tokens.cad.css">
<link rel="stylesheet" href="cad/components.cad.css">
```

El `style.css` del CAD importa `foundation/tokens.css` y luego `cad/tokens.cad.css`. No
importa `foundation/components.css`: las pantallas actuales siguen con sus clases propias
(ver equivalencias). `foundation/base.css` es opcional y el CAD no lo usa: ya tiene su
propio reinicio en `style.css`.

## Equivalencias con clases del CAD (congeladas)

Las clases de la izquierda **no se migran** (D-04): siguen en producción y no se amplían.
Toda pantalla nueva usa la columna derecha.

| Producto (congelado) | Base canónica |
|---|---|
| `.btn-primary`, `.modal-btn-primary`, `.gu-btn--primary`, `.hu22-btn--primary` | `.btn.btn--primary` |
| `.modal-btn-cancel`, `.gu-btn--ghost`, `.hu22-btn--ghost` | `.btn.btn--ghost` |
| `.gu-btn--danger`, `.btn-danger` | `.btn.btn--danger` |
| Input global, `.gu-input`, `.hu22-input`, `.login-input` | `.field` + `.input` |
| `.gu-status`, `.hu22-status` | `.status` (+ alias de dominio de esta capa) |
| `.modal-overlay` + `.modal-shared-*` | `.modal` |
| `.user-panel-backdrop` + `.user-panel` | `.drawer.drawer--sm` |
| `.incident-detail-panel` | `.drawer.drawer--lg` |
| `.map-geofence-panel` | No es drawer: overlay de mapa (pendiente, Fase 4) |
| `.hu22-empty`, `.gu-detail__empty` | `.blank` |
| `.units-list-empty`, `.gu-unit-empty`, `.ef-units-empty` | `.blank.blank--compact` |
| z-index 10040–10043 de paneles | `--z-modal` (2000) |

## Pendiente en esta capa (Fase 4)

Estructura de pantalla de 3 paneles, tarjeta de incidente, ítem de unidad y tarjeta de
ubicación en mapa.
