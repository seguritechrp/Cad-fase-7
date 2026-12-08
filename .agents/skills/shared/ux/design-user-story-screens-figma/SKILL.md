---
name: design-user-story-screens-figma
description: Designs in Figma the screens of an analyst's user story (HU), one story at a time - proposes the screen list, builds editable layers faithful to the existing system, one screen per Gherkin scenario, verifies against the HU and links the section in the Jira issue. Use it when a designer must turn an HU from Jira or a document into Figma screens, adjust screens after an HU changed, or design a bug fix outside an HU (diseñar HU en Figma, pantallas de la HU, maquetas, enlazar Figma en Jira).
metadata:
  area: ux
  version: "1.0.0"
  tags: "figma, user stories, hu, historias de usuario, screens, pantallas, maquetas, mockups, jira, gherkin, design, diseño"
---

# Design user-story screens in Figma

Turns each HU written by the analyst into Figma screens that match it one to
one: every business rule (`RN-xx`) and every Gherkin scenario has a screen or a
note, and nothing the HU does not ask for is added. It works for any project;
what is specific to one project lives in its **project sheet** (step 1).

It needs the Figma MCP server (`use_figma`, `get_screenshot`) and, for step 9,
an Atlassian connector that can read and edit Jira issues. Without Figma
access, stop and say so; without Jira access, skip step 9 and hand the link to
the user.

## Steps

1. **Read the project sheet.** One document per project (for example
   `<epic>-HU-estado.md` in the project's documents), or the one the user names.
   It must carry: Figma file (fileKey) and pages, palette and typography, light
   or dark theme per module, naming of sections and screens, reusable base
   screens, realistic sample data (city, institutions, folio format), who
   validates, the Jira Epic, and a status table per HU with node-ids.
   - If there is no sheet, create it with the user before designing. Ask only
     for what is missing: Figma file, Jira Epic, palette/theme, naming, sample
     data. Minimum structure: agreed rules, Jira link rule, link table
     (issue · HU · node-id · status · HU source), section inventory, design
     status per HU, pattern decisions, technical notes.
   - Verify: you can name the fileKey, the page and the HU's section (or know
     it must be created).

2. **Read the HU from its source, every time** - before proposing, adjusting or
   approving a screen. Usually Jira; if the analyst sent it as Word, Excel or
   another document because it is not in Jira yet, read that file and record
   its name and date in the sheet.
   - Extract narrative, `RN-xx`, scenarios and assumptions.
   - Compare against the version recorded in the sheet and list what changed
     (fields, field types, catalogs).
   - If the description is empty, tell the user and do not design.
   - Verify: you can list every `RN-xx` and every scenario by ID.

3. **Propose without building.** A table of screens in flow order, each with the
   `RN-xx` and scenarios it covers. Point out gaps in the HU and ask at most 2-3
   questions.

4. **Wait for the user's decision.** Record each decision in the sheet. Do not
   build until the user says so.

5. **Build** in the HU's section, following "Content rules" and "Build rules"
   below. Split large changes into several `use_figma` calls (see Traps).
   - Verify after each call: the script returned without error and the nodes
     you created exist (read them back by id).

6. **Check each screen visually** with `get_screenshot`: cut or overlapping
   text, alignment, counters, stale data left in a cloned screen, the section
   not overlapping other sections.
   - Verify: every `RN-xx` and every scenario from step 2 has its screen or its
     note.

7. **Update the project sheet**: status, node-ids, decisions, open items.

8. **Report** to the user in their language, briefly: what was built (table
   screen → `RN`/scenario), decisions you took, invented sample data and texts,
   changes detected in the HU, open items for the analyst, and one concrete
   question to continue. Prompts for other design tools go in a code block.

9. **Link the section in Jira** - only designs verified against the current HU.
   1. Match HU ↔ Figma section by **name**, never by number alone. If they do
      not match exactly, ask before writing.
   2. Read the issue (`summary`, `description`) in ADF format.
   3. Append at the end of the description, keeping everything else identical:
      a level-2 heading `Entregables`, a paragraph `Diseño en Figma:`, and an
      `embedCard` to the section URL (node-id with a dash, e.g. `19875-5943`).
      If an `Entregables` block with a Figma embed already exists, replace only
      its URL.
   4. Send the full description back in ADF.
   5. Verify: read the issue again; the end has `Entregables` and the right
      link, and nothing else changed. Ask the user to confirm the embed renders,
      since only the text is visible from here.
   - First time in a batch: link one HU, have the user confirm it in Jira, then
     do the rest.

If the HU needs a screen that does not exist in Figma, ask for a screenshot of
the real system and rebuild it first in layers as a base screen. If the
existing Figma screen is a pasted image, do not use it as a base: find a
layered version or rebuild it.

### Bugs and changes outside an HU

For a bug ticket: read the description and comments (the definition is often
in the analyst's last comment), summarize what happens, how it must look, and
what is unclear; propose screens; build them in a section named
`[Bug] <ticket> · <topic>`; link it in a comment when the description has
embedded evidence (step 9 would risk it).

## Content rules (the HU rules)

- **Only what the HU asks for**: no extra fields, columns, filters, indicators,
  help texts or state screens. If something looks useful, suggest it without
  building it, and record it as a gap for the analyst.
- **One screen per Gherkin scenario**: success, validations, no permission, no
  results, connection error (if it is in the assumptions). No "no results"
  screen or filters unless the HU has them.
- **Exact labels** from the HU, **in the order** the HU lists the fields
  (existing ones first when an `RN` says "conservar").
- **Field type from the verb**: capture → text input; select / catalog →
  dropdown with arrow; numeric value → numeric input; single choice → radio
  buttons; two states → switch. Show catalogs with the exact options of the
  `RN` (one screen with the list open).
- **Undefined data**: if the HU asks for something without defining its data,
  leave the area reserved with the note `Falta definición de datos…` and a
  purple pending note beside the screen; tell the user so the analyst defines
  it.
- **Existing modules**: do not alter their design; only add what the HU asks
  for. Do not remove existing elements even if the HU does not mention them.
- **Texts the HU does not define** but a state needs (validation messages,
  toasts): minimal, in the system's tone, and listed as invented in the report.
- **Realistic sample data** from the project's context (city, institutions,
  folio format). No other cities or generic data (`ABC123`, `Lorem`). List
  invented data in the report.

## Build rules

- It must look **exactly like the current system**: colors, typography,
  components and tone from the sheet. Reuse base screens; do not redesign.
- Everything in **editable layers**, with layer names in the team's language.
  Never paste screenshots as a screen.
- Forms with air (about 58 px per row). If a form does not fit, split it into
  two screens with a simulated scrollbar.
- Colors with a reserved meaning (e.g. priority) are not used for anything else.
- **One section per HU**: a cover plus the screens in flow order in one row,
  each with its title above it. Positions, title style and screen naming come
  from the sheet (see the example).
- **Design notes** to the right of each screen: which `RN`/scenario it covers
  and the decisions taken. Pending-definition notes in dashed purple.
- **Adjusting an HU that already has screens**: do not delete the original;
  move it to the end of the row as `Referencia · captura actual (antes del
  ajuste)`. Screens that no longer match the current HU are deleted, and the
  user is told.

## Traps (Figma Plugin API through `use_figma`)

- **Each call is atomic**: if the script throws, everything is rolled back.
  Load the fonts of every text you will change **before** setting
  `characters`; do not touch children of a node hidden or removed in the same
  script; split large steps into several calls and check each result.
- Use `await figma.setCurrentPageAsync(page)`, and `page.loadAsync()` to search
  other pages.
- **Instances**: inside an instance you cannot move, resize or add layers
  (relative transform and `textAutoResize` are not editable); only texts,
  fills, opacity and visibility change. To reorder or change fields, hide the
  original and build your own frame on top; to move a value, hide the text and
  create a new one in the frame.
- Find instance nodes by id suffix (`id.endsWith(';123:456')`) or by text with
  a regex, narrowed by position. Hidden duplicates with the same text exist.
- Call `resize()` before `textAutoResize = 'HEIGHT'`. In auto layout, set AUTO
  sizes after the resize, and `layoutAlign = 'STRETCH'` after `appendChild`.
- Repeated images (maps): reuse the `imageHash` of an existing layer;
  `createImageAsync` is not available. If an image is missing, ask the user.
- If the proxy blocks the screenshot download, call `get_screenshot` with
  `enableBase64Response`.
- **Jira**: there is no "append" - the whole description is rewritten. Never
  rewrite it as markdown: the Figma embed is lost and formatting can change.
  Use ADF. Do not touch summary, status, assignee or any other field.
- If the description is very large or has embedded images or videos that
  could be lost, do not rewrite it: give the link to the user or post it as a
  comment titled `Entregables`.
- Analysts rewrite HU often, and a rewrite deletes the `Entregables` block. At
  the start of the day, check with JQL that no HU lost it:
  `parent = <EPIC> AND description ~ "figma"`, and compare with the link table
  in the sheet.

## Example

Illustrative run (ticket key and data are made up). HU-07 "Registrar señas particulares del detenido" (Jira `PCENTRAL-1234`),
project sheet `089-HU-estado.md` (dark theme, Poppins, section names
`[HU's 089 Hidalgo] HUxx. <Jira title>`, screens at
`x = 2400 + i·(width + 200)`, `y = 373`, titles Poppins SemiBold 40 at
`y = 283`, screen names `HU07 · 0n <short state>`).

1. Sheet read: fileKey and page "089"; section for HU-07 does not exist yet.
2. HU read from Jira: `RN-01` keep existing fields, `RN-02` new catalog
   "Tipo de seña" (5 options), `RN-03` description up to 500 characters;
   scenarios: success, required field empty, connection lost. Change since last
   version: `RN-02` became a catalog (was free text).
3. Proposal:

   | # | Screen | Covers |
   |---|---|---|
   | 01 | Form with existing fields + new ones | RN-01, RN-02, RN-03, Esc. 1 |
   | 02 | "Tipo de seña" dropdown open | RN-02 |
   | 03 | Required field empty | Esc. 2 |
   | 04 | Connection lost | Esc. 3 |

   Question: does "Tipo de seña" allow more than one value?
4. User: single value. Recorded in the sheet.
5. Built in four `use_figma` calls; each read back by id.
6. `get_screenshot` per screen: screen 01 had the description cut at the
   bottom → split into "parte superior" / "parte inferior (scroll)". All `RN`
   and scenarios covered.
7. Sheet updated with node-ids and status "En revisión".
8. Report sent: invented data "Folio 089-HGO-2026-00123"; open item for the
   analyst: max length of "Tipo de seña" labels.
9. Linked in `PCENTRAL-1234`; issue re-read shows `Entregables` with the
   section link; user confirmed the embed renders.
