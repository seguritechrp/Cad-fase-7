---
name: generate-ux-ui-prompts
description: Generates one self-contained UX/UI design prompt per confirmed PAN screen for Claude Design or Figma Make, using approved flows, real design-system components, mandatory responsive behavior, realistic data, and every visible state. Use when a designer needs reproducible screen prompts.
metadata:
  area: ux
  pipeline_step: 6
  version: 1.1.0
  tags: "ux prompts, ui prompts, claude design, figma make, screens, design system, responsive"
---

# Generate UX/UI prompts (Skill 6)

When it applies: after conceptual flows and the screen inventory are confirmed.
Triggers include "genera los prompts de diseño", "prompt de PAN-XX", "prepara
los prompts para Claude Design / Figma Make".

Language: prompts and notes in Spanish (Mexico) unless the user asks otherwise.

## 1. Choose the generator

| Criterion | Claude Design | Figma Make |
|---|---|---|
| Output | Navigable prototype in a Design canvas; HTML export | Native editable Figma layers |
| Design system | Design systems in the Claude account (e.g. SAIMON Vision and its themes) or a loaded md/tokens file | Published Seguritech Figma library |
| Best for | Client demos, fast validation, complex interactions | Hand-off to design/dev refinement |
| To Figma | html.to.design extension | Already in Figma |

Record the choice and the reason. The prompt stays tool-neutral except for
block 1.

## 2. Confirm the design source

1. Ask which design system applies when more than one fits (for example CAD
   Saimon dark, SAIMON Vision with a named theme, or the current client
   portal). Use the classification sheet when it already says.
2. Use real token and component names from that source. For Figma Make, use
   the exact library names (e.g. `Button/Primary`).
3. If the source is unavailable, use clearly marked placeholders such as
   `[color/primary/500]` and do not claim compliance. Put hex fallback values
   only in the internal notes, labeled with their origin (screenshot, script,
   design-system file).
4. When the user shares screenshots of an existing product, instruct the
   generator to treat them as the exact visual reference and list what to
   match (typography, navigation, tabs, buttons, table headers).

Known sources: `design-system-cad-saimon.md` (dark mode default, Poppins,
full-screen app shell with 3 panels and internal scroll, semantic colors red =
critical, orange = warning, green = ok, blue = primary/selected).

## 3. Prompt structure

Generate prompts in priority order P1, P2, P3. Each prompt is copied between
the `━━━` delimiters and contains, in order:

1. **Design-system context** — 1A Claude Design: "Usa el sistema de diseño
   [nombre / tema] que tienes cargado…"; 1B Figma Make: "Usa los componentes
   de la librería de Seguritech publicada en este equipo…".
2. **Identity** — PAN ID, name, module, actor, HU, priority.
3. **Purpose** — one sentence; previous step; next step.
4. **Desktop layout** — target 1440 px (and the fit rule when one applies, e.g.
   "todo cabe en 1440×900 sin scroll vertical; las pestañas reparten el
   contenido; título, filtros y KPI quedan fijos").
5. **Responsive (mandatory)** — behavior at 1024, 768, and 390 px following
   `responsive-design-guard`; or a documented desktop-only constraint with its
   reason and minimum width.
6. **Components in visual-hierarchy order** with realistic domain content: real
   column names, plausible folios, names, dates, figures that add up across
   KPIs, charts, and tables.
7. **States** — the primary state to draw plus empty, loading, validation,
   error, permission, and critical states that apply.
8. **Interactions** — navigation, what each click does, and which tabs,
   selectors, and filters must work in the prototype; tooltips for secondary
   detail.
9. **Constraints** — business rules and acceptance criteria that change what is
   seen; accessibility (contrast ≥ 4.5:1, color never the only signal, "X de Y"
   text next to gauges, touch targets ≥ 44 px); operational context; visual
   tone; information density.

## 4. Rules

- One prompt per screen by default. If the user asks for several screens in
  one prompt, write a shared visual base block plus one section per artboard,
  and say that it departs from the default.
- For an alternative proposal, label it (Propuesta B) and start with "Qué
  cambia respecto a la propuesta A".
- Keep example data coherent between related screens (same client, same
  totals) and say which entity is used.
- Client-facing screens use plain language: no logs, internal IDs, or
  validation jargon.
- Unknown data is never drawn as 0: use "No disponible" with the reason.
- Missing real data uses visible placeholders such as `[Cámara 17]`, never
  invented records presented as real.
- Type A screens use critical/operative tone and include `StatusIndicator`,
  `AlertCritical`, and `TimerBadge` where the flow needs them; no alert may
  block the primary action.
- Screens meant to be printed or exported (proposals, quotes) must work as a
  horizontal PDF.
- Only generator instructions go inside the prompt. Assumptions, open
  decisions, attachments to include, and hex fallbacks go in "Notas internas".
- Never add features absent from the flows; record them as gaps.

## 5. Document wrapper

Header: project, client, version, date, total prompts, platforms, sources.
Designer instructions: chosen tool, new conversation or canvas per prompt,
attachments to include, P1 first, export path (HTML → html.to.design →
Figma, or keep in the Design canvas). Close with: summary, gaps table with
"¿Bloquea generación?", selected tool and reason, and the screen register:

| PAN | Nombre | Herramienta (CD/FM) | Estado | En Figma | Observaciones |

## Output options

Closing menu from `apply-seguritech-document-format`: `W` Word
(`ADI-PRO-[CLIENTE]-01`), `PD` PPT Demostrativa, `N`.

## Completion criteria

Every confirmed PAN has one usable prompt; every component and state traces to
a flow or criterion; desktop and responsive behavior are explicit; unknown
tokens are labelled; example data is coherent; no prompt introduces
unapproved scope.
