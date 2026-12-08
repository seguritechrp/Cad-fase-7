---
name: design-from-user-stories
description: Runs the designer workflow from approved user stories through conceptual flows, screen prompts, and iterative UX validation. Trigger it after a backlog is approved or when design artifacts must be produced from HU.
metadata:
  area: ux
  version: "1.0.1"
  tags: "command, designer, ux, ui, flows, prompts, validation"
---

# Design from user stories

1. Collect the approved HU backlog, its RF-to-HU matrix, and any classification,
   scope, design-system, or platform constraints.
2. Verify that every HU has an actor and acceptance criteria. Mark missing
   information as a blocker instead of filling it silently.
3. Run `define-conceptual-flows`. Review the module model, navigation, screen
   inventory, and one flow per HU with the user.
4. Iterate on flows until the user confirms them. Preserve a summary of each
   change and keep PAN identifiers stable unless a screen is removed.
5. Run `generate-ux-ui-prompts` for the confirmed screen inventory. Use the
   actual design-system token and component names when they are available.
6. Deliver prompts in priority order. Each prompt must be independently usable
   and include desktop, mobile, data, states, interactions, and constraints.
7. When the user provides a generated mockup, prototype, screenshot, or HTML,
   run `validate-ux-design` against the HU, acceptance criteria, flow, prompt,
   and available design-system evidence.
8. For a rejected design, deliver the complete corrected prompt and validate
   the next artifact. After three failed rounds, stop and recommend reviewing
   the source HU or flow.
9. Finish with traceability from each approved screen to HU and from every
   unresolved finding to its source criterion.
