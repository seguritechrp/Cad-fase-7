# CAD Fase 7 · sistema de diseño del producto

Extiende **Saimon Design System 2.2.0** (base + capa CAD), copia de solo lectura en
`vendor/saimon-design-system/` (ver su `VERSION`). Decisión: `docs/decisions/D-001-saimon-design-system-base-ui.md`.

criticidad: alta

Es el CAD 9-1-1 de una sala de control C5: aplica la capa de criticidad alta de la regla
`saimon-frontend-ui` (acciones críticas en pocos clics, nada urgente fuera de vista, sin
animaciones que agreguen espera, nunca un modal bloqueante sobre el mapa activo, color siempre
con texto o ícono).

## Cómo se resuelve un valor

1. `design-system/pages/<pantalla>.md` (solo esa pantalla)
2. este `MASTER.md`
3. capa CAD: `vendor/saimon-design-system/cad/`
4. base: `vendor/saimon-design-system/foundation/`

Si no existe en ninguno, se pregunta; no se inventa.

## Orden de carga

```html
<!-- Tipografía e íconos: iguales en todos los productos (D-17: Font Awesome 6.4.0 fijo) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<!-- Base -->
<link rel="stylesheet" href="vendor/saimon-design-system/foundation/tokens.css">
<link rel="stylesheet" href="vendor/saimon-design-system/foundation/base.css">
<link rel="stylesheet" href="vendor/saimon-design-system/foundation/components.css">
<!-- Capa CAD -->
<link rel="stylesheet" href="vendor/saimon-design-system/cad/tokens.cad.css">
<link rel="stylesheet" href="vendor/saimon-design-system/cad/components.cad.css">
<!-- Propio de CAD Fase 7 (tokens f7 y estilos de la pantalla) -->
<link rel="stylesheet" href="css/f7.css">
<!-- Comportamiento opcional de la base: pestañas, toasts, tabla -->
<script src="vendor/saimon-design-system/foundation/components.js" defer></script>
```

Las rutas son relativas a la raíz del repo; desde `src/maqueta/` llevan `../../` delante.
Tema oscuro por defecto (`:root`); claro con `data-theme="light"` en `<html>`.

## Propio de CAD Fase 7

Prefijo `--f7-*`. Nunca redefinir un token de la base: lo que falte se pide al sistema de
diseño (`docs/instrucciones-saimon-design-system.md`) y mientras tanto vive aquí.

| Token | Oscuro | Claro | Por qué |
|---|---|---|---|
| `--f7-accent-cyan` | `#22d3ee` | `#0d6e8a` (antes `#0e7490`: 4.28 sobre el tinte del cronómetro; ahora 4.61) | Indicadores nuevos en tiempo real (cronómetro de la llamada, voz del llamante). Viene de Nexus (`--accent-cyan`); la base lo sube en la Fase 3.6. Al llegar, se borra este y se usa el de la base. |
| `--f7-accent-cyan-rgb` | `34, 211, 238` | `13, 110, 138` | Para tintes `rgba(var(--f7-accent-cyan-rgb), .16)`. |

En Figma el mismo token es la variable `f7/accent-cyan (propuesto)` de la colección
"Saimon DS 2.1.0" (los valores de color no cambiaron en la 2.2.0).

## Huecos conocidos (no existen en la base 2.2.0)

Se arman solo con tokens existentes y se listan al final de cada entrega como candidatos
para el sistema de diseño:

- Tooltip, menú desplegable, avatar, tarjeta (Fase 4 P2–P3).
- Botón solo de ícono (`.btn` cuadrado con `aria-label`).
- Capa CAD: estructura de 3 paneles con divisor dimensionable, panel flotante sobre el mapa,
  tarjeta de incidente.

Ya existen en la 2.2.0 y se usan tal cual: `.btn`, `.field`/`.input`, `.status`, `.badge`,
`.chip`, `.modal`, `.drawer`, `.blank`, `.tabs`, `.table`, `.alert`, `.toast`, `.check`,
`.switch`, y `foundation/components.js`.

## Pantallas

| Pantalla | Archivo | Figma |
|---|---|---|
| Llamada flotante y paneles dimensionables | `pages/llamada-flotante.md` | sección `377:102781` |
