---
name: saimon-design-system-base-ui
description: Records that CAD Fase 7 adopted the Saimon Design System (decided on 2.1.0, consumed as 2.2.0 in vendor/saimon-design-system/) as its UI base, in Figma and in mockups. Use it before designing a screen, choosing a color or component, or building a mockup for Fase 7.
metadata:
  version: 1.0.0
---

CAD Fase 7 uses the Saimon Design System 2.2.0 (base `foundation/` + `cad/` layer, repo
`C:\Users\richi\Documents\saimon-design-system`) as its UI base. In Figma, new or redesigned
screens use the local variable collection "Saimon DS 2.1.0" (Dark/Light modes) and the
"· Saimon DS" components; in code, the rule `saimon-frontend-ui` applies. Anything the base
lacks is a Fase 7 token with the `f7/` prefix and a candidate for the design system.

**Why:** Ricardo decided it on 2026-12-06 after reviewing the Saimon DS version of the
floating-call redesign: the design system becomes the base of the UI. Decision record:
`docs/decisions/D-001-saimon-design-system-base-ui.md`.
