---
name: saimon-frontend-ui
description: Governs every UI built or reviewed in HTML, CSS and vanilla JavaScript for a Saimon product (CAD, Nexus, dashboards, mockups, sites) - styles come only from the Saimon Design System layers the project imports, never invented; plus code quality, UX principles, an optional high-criticality layer for control rooms, and an accessibility checklist. Applies whenever an agent builds, designs, improves or reviews a screen, component or mockup (maqueta, maquetación, pantalla, frontend, UI, interfaz, design system, tokens).
metadata:
  area: ux
  version: "1.0.0"
  tags: "frontend, ui, html, css, javascript, design system, saimon design system, tokens, maqueta, maquetación, pantalla, accessibility, accesibilidad, cad, nexus, control room, sala de control"
---

# Saimon front-end UI

## Where styles come from

- Read the project's design-system files **before** writing or changing any
  HTML or CSS, in this order; the first one that defines a value wins:
  1. `design-system/pages/<screen>.md` — overrides for that screen only;
  2. `design-system/MASTER.md` — the product's own tokens and decisions, and
     the Saimon Design System version it extends;
  3. the CAD layer (`cad/tokens.cad.css`, `cad/components.cad.css`) — only in
     a CAD product;
  4. the base (`foundation/tokens.css`, `foundation/components.css`,
     optionally `foundation/base.css`).
- Never introduce a color, font, size, spacing, radius, shadow, z-index or
  duration that none of those defines. If the project has no
  `design-system/MASTER.md`, ask before writing any style; never assume a
  generic palette.
- Load the CSS in layer order: `foundation/` first, then `cad/` (CAD only),
  then the product's own files.
- Import the base; never copy its tokens into the product. A product file holds
  only its own tokens (with its own prefix, e.g. `--nx-*`) and overrides it
  documents in its `MASTER.md` with the reason. Why: copied tokens drift from
  the base and stop receiving its fixes.
- Do not edit the base or CAD files inside a product: they are a read-only copy
  of a published version. A missing value is requested for the base, not
  patched locally.
- If a suggestion (from a tool, a library or another agent) falls outside these
  tokens, do not apply it; say "This does not match the project's design
  system; using its tokens instead" and continue with them.
- Use the canonical classes before building new ones: `.btn` (`--primary`,
  `--ghost`, `--danger`, `--sm`, `--block`), `.field` + `.input`, `.status`,
  `.badge`, `.chip`, `.modal`, `.drawer`, `.blank`. BEM without a module
  prefix.
- A component the base lacks (tabs, table, toast, tooltip, menu...) is built
  only from existing tokens, and listed at the end of the deliverable as a
  candidate for the design system.
- Small colored text uses `--text-success`, `--text-warning` or
  `--text-danger`, not the `--accent-*` colors: accents do not reach 4.5:1 as
  text.
- Icons: Font Awesome Free 6.4.0, solid style, as the design system defines.

## Code quality (HTML, CSS, vanilla JavaScript)

- Use semantic HTML: `<button>` for actions (never `<div onclick>`), a `<label>`
  tied to every input, headings in order without skipping levels.
- Write accessibility attributes (`aria-label`, `alt`, `role`) in the first
  version of the markup, not as a later patch.
- In CSS, use `var(--token)` only; no hex values or literal sizes. No inline
  styles. Group rules by component.
- Never `transition: all`: name the property and use the duration and easing
  tokens.
- In JavaScript, use descriptive names; separate data logic from UI logic once
  a file grows; extract any validation or transformation repeated in two
  places; comment the why, not the what.
- Do not add a framework or a build step unless the person asks.

## UX principles (every project)

1. Give immediate visible feedback to every action (click, submit, save), with
   a loading state when the work takes longer.
2. Never use color as the only signal: pair every state color with text or an
   icon.
3. Ask for confirmation only for destructive or irreversible actions. Why:
   too many confirmations get ignored.
4. Keep what the main decision of the screen needs visible without scrolling
   when reasonable.
5. Make the most important element the first one perceived (size, contrast,
   position).

## High-criticality layer (control rooms: C5, emergencies, real-time monitoring)

Apply it only when the product's `MASTER.md` says `criticidad: alta` or the
person asks for it. Then also:

1. Minimize clicks for critical actions; a frequent task over 2-3 clicks needs
   a shorter path (shortcuts, inline actions, predicted values).
2. Never require scrolling to see what triggers an urgent decision (active
   alert, priority incident).
3. Make feedback instant: no animation or transition that adds perceived
   latency to a critical action.
4. Never cover an active view (e.g. a map with units moving) with a blocking
   modal during an event; use side panels or non-blocking notifications.
5. Reinforce urgency colors with text or icons, always: operators on long shifts
   cannot rely on telling red from orange.

## Accessibility checklist (always)

- Text contrast at least 4.5:1 against the real background of the active theme;
  check both themes (`data-theme="light"`).
- Visible focus with `:focus-visible` and `--focus-ring`.
- Respect `prefers-reduced-motion`.
- Decorative icons with `aria-hidden="true"`; functional icons with an
  accessible label.
- Text and badges do not clip or break at narrow widths or browser zoom.
- Long chips and tags wrap or use a `+n` disclosure, never hidden overflow
  with no alternative.
- `cursor: pointer` on every clickable element.
