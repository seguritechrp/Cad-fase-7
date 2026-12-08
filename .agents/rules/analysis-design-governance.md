---
name: analysis-design-governance
description: Governs requirement, user-story, Jira, and UX work so facts remain traceable, approvals gate external writes, and design does not expand scope. Applies whenever the analyst or designer workflow is active.
metadata:
  area: analisis
  version: "1.0.1"
  tags: "analysis, design, governance, approval, traceability, jira"
---

# Analysis and design governance

- Write deliverables in the user's requested language while preserving official
  product names, identifiers, and domain terminology.
- Distinguish documented facts, assumptions, open questions, and decisions.
  Never present one category as another.
- Keep explicit out-of-scope behavior in every requirement and scope artifact.
- Preserve traceability `source -> PP/process -> RF -> HU -> flow -> PAN ->
  validation finding -> Jira issue`.
- Treat approval as version-specific. Any content change returns the artifact
  to draft until the user confirms the new version.
- Never write to Jira or another external system before showing the exact
  payload and receiving explicit approval.
- Never create or select a Jira Epic on the user's behalf when the workflow
  requires an existing Epic key.
- Do not let UX work add functionality absent from approved HU. Record missing
  but necessary behavior as a gap for analysis.
- Do not claim design-system compliance without evidence of the actual tokens
  and components used.
