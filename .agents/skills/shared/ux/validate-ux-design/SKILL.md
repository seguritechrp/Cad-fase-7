---
name: validate-ux-design
description: Validates a mockup, screenshot, prototype, or exported HTML against its HU, Gherkin criteria, conceptual flow, generation prompt, design system, and responsive rules, then gives a scored verdict and, when needed, a complete corrected prompt. Use to approve a PAN screen.
metadata:
  area: ux
  pipeline_step: 7
  version: 1.1.0
  tags: "ux validation, design review, acceptance criteria, mockup, responsive, corrected prompt"
---

# Validate UX design (Skill 7)

When it applies: when a generated or hand-made PAN screen must be checked
against approved analysis and design inputs. Triggers include "valida esta
maqueta", "valida el PAN-XX", "qué le falta a esta maqueta".

Language: report in Spanish (Mexico).

## Inputs

Required: the visual artifact (image, HTML, or Design canvas link) and its HU.
Use when available: the flow (Skill 5), the original prompt (Skill 6), the
design-system source, and the classification device matrix. State every missing
source as a limitation; never skip a dimension silently.

## Procedure

1. Identify PAN, HU, artifact version, viewports received, and sources.
2. **Gather evidence.** For HTML or a prototype, render it at 1440, 1024, 768,
   and 390 px and click the tabs, selectors, and primary actions; record what
   was actually exercised. For a static image, only what is visible counts;
   other viewports are `Not verifiable`.
3. Evaluate five dimensions:
   1. Functional coverage and absence of unapproved scope
   2. Gherkin scenarios, business rules, validation, and visible error states
   3. Flow navigation: previous and next actions, decisions, alerts, states
   4. Design system: components, tokens, spacing, typography, component states
   5. Responsive, accessibility, and operational context (checklist from
      `responsive-design-guard`; for type A also contrast in variable light,
      touch area, and non-blocking alerts)
4. For each criterion record `✅ Pass`, `⚠️ Observation`, `❌ Fail`,
   `Not verifiable`, or `Requires human validation` (e.g. whether the tone
   fits the client), always with concrete visual or source evidence.
5. **Blocker definition.** A blocker prevents the HU's main action, violates an
   explicit acceptance criterion, contradicts approved scope, makes a critical
   action unsafe, or breaks a viewport listed as in scope (content cut off,
   horizontal page scroll, primary action unreachable). A component or token
   outside the design system is a blocker only when the HU, prompt, or a team
   rule requires that element; otherwise it is an observation. Subjective
   preference is never a blocker.
6. **Score** using only verifiable criteria:
   - `Aprobado`: 100% pass, no blockers
   - `Aprobado con observaciones`: ≥ 85% pass, no blockers
   - `Rechazado`: < 85% or at least one blocker
   Show numerator, denominator, and the excluded criteria.
7. List blockers (`B-01`…) and observations (`O-01`…) separately with
   dimension, evidence, impact, and required action.
8. If correction is needed, produce a **complete replacement prompt**, not a
   diff. List each change mapped to its finding ID. Changes without a finding
   are not allowed.
9. Track rounds in the version table. After three rejected rounds, stop prompt
   tuning and recommend reviewing the HU, acceptance criteria, or flow.

## Next steps by verdict

- Aprobado: export (HTML → html.to.design → Figma, or keep in the Design
  canvas), designer fine-tuning, analyst + director review, client delivery.
- Aprobado con observaciones: designer decides when to apply them; record the
  decision in the Skill 6 screen register.
- Rechazado: regenerate with the corrected prompt in a new conversation and
  validate again.

## Output options

Closing menu from `apply-seguritech-document-format`: `W` Word
(`ADI-VAL-[CLIENTE]-01`), `PD` PPT Demostrativa, `N`.

## Completion criteria

Verdict, evidence-based checklist, score calculation, blockers, observations,
limitations (including viewports not verified), and next action. A corrected
prompt, when required, is immediately usable and introduces no unrelated
changes.
