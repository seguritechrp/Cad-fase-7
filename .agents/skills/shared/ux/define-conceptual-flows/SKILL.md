---
name: define-conceptual-flows
description: Translates approved user stories into one user-visible flow per HU, a conceptual module model, navigation map, and globally numbered screen inventory with viewports and visible states. Use after backlog approval and before UX prompts or mockups.
metadata:
  area: ux
  pipeline_step: 5
  version: 1.1.0
  tags: "ux flows, conceptual model, navigation, screens, user stories, states"
---

# Define conceptual flows (Skill 5)

When it applies: after HU approval, as the bridge from functional analysis to
screen design. Triggers include "genera los flujos", "modelo conceptual", "qué
pantallas necesitamos", "cómo se navega el sistema".

Language: write the deliverable in Spanish (Mexico). Node labels may stay in
Spanish: [INICIO], [PANTALLA], [PASO], [SISTEMA], [ALERTA], [DECISIÓN],
[FIN OK], [FIN ERROR].

## Inputs

- Ideal: Skill 4 HU with Gherkin, RN, traceability, and priorities, plus the
  classification sheet (device matrix, design system).
- Minimum: HU with acceptance criteria.
- Partial: only RF. Produce flows per RF, status `BORRADOR`, and list missing
  HU as a blocker to final design.

## Procedure

1. Read the backlog, classification, priorities, and dependencies. Preserve HU,
   RF, RN, actor, module, and priority names exactly.
2. **Part 1 — Conceptual model**
   - Solution vision (3–5 sentences, readable on its own)
   - Actors and permissions
   - Modules mapped to HU
   - Main navigation, entry point, and actor-specific restrictions
   - Screen inventory: `PAN-01`, `PAN-02`… with name, actors, HU, priority,
     **target viewports** (from the device matrix) and **visible states**
     (primary, empty, loading, error, permission, critical)
3. Derive screens only from user-visible actions and responses. Reuse the same
   PAN ID when several HU share a screen. An obvious but undocumented screen
   (login, permission denied) is a gap, not approved scope.
4. **Part 2 — One flow per HU**, ordered P1 → P2 → P3:
   - Header: HU, RF, module, priority, actor, screens, precondition,
     postcondition
   - Complete happy path first; alternates and errors afterwards, each naming
     the step where it branches
   - Applicable business rules (only those that change what the user sees)
   - Concrete designer notes, including mobile behavior when it differs
5. Every step has a subject ("Actor: selecciona…", "Sistema: muestra…").
   Backend processes invisible to the user are not steps.
6. Every decision documents all outcomes. Use nested decisions or a named
   alternate path when there are more than two.
7. Map each Gherkin scenario to at least one path. Scenarios with no visible
   support become gaps.
8. **Part 3 — Closing**: flow summary and complexity table; gaps table with
   columns `#, Gap, HU/PAN, Acción requerida, ¿Bloquea diseño? (Sí/No)`;
   review checklist; status and next step.
9. Review with the user. Keep PAN IDs stable through edits; never recycle a
   removed ID within the same backlog version.

## Recurrent gaps to check

Thresholds without numbers; precedence between two statuses shown together;
empty-state and permission-denied messages; default date ranges for large
lists; page size owner; what a click on an indicator does; data that is not
available for some products or deployments (show "No disponible", never 0).

## Mission-critical notes (type A)

Add to every relevant flow: alerts never block an active call or the primary
action; confirmations use the minimum steps; capture works without keyboard
where possible; irreversible actions require explicit confirmation with
consequences; time-sensitive data shows elapsed time.

## Output options

Closing menu from `apply-seguritech-document-format`: `W` Word
(`ADI-FLU-[CLIENTE]-01`), `PC` PPT Comercial, `PD` PPT Demostrativa, `N`.

## Completion criteria

One flow per HU; no orphan screen; every visible acceptance scenario has a
path; navigation has no unexplained dead end; every PAN lists viewports and
states; gaps say whether they block design. Status stays `LISTO PARA REVISIÓN`
until the user confirms the flows.
