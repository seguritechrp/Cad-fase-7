# cad-fase-7 - instructions for agents

This is the repo's only central file. Everything converges here: the rules, the
CLI you work with, the memory and the project data. There are no per-tool files
on purpose - Claude, Cursor or any agent that reads markdown works the same.

This project is a **ux** project: approved user stories to conceptual flows, screen prompts and ux validation

## Say what you are using

Always tell the person which capability from `.agents/` you use. Each time
you start following a skill, rule, command or subagent because it applies -
not when you only read it - write one line in this shape:

    Using skill `<name>` - <what it is for here, in their language>

`rule`, `command` and `subagent` take the same shape; not for
`using-agents-cli`, which every task reads. Each line is one use:
- a skill, each time you apply its steps to a piece of work: validating two
  endpoints one after the other is two lines;
- a rule, each time you act on it to decide something, like adding a
  dependency or running the tests the way it says - once per decision, not
  once per command it governs;
- a subagent, once per delegation.

Close every task by running `agents used` in the terminal, as its last
command, naming each capability once per `Using` line: one you used twice
goes in twice. It prints the closing line, `Capabilities used: ...`, and
counts each use. Writing the command in your answer counts nothing. If it
exits 3 there is no session: ask the person to run `agents login`, then run it
again.

    agents used skill/<name> skill/<name> rule/<name>
    agents used none

Only when you cannot run commands, write that line yourself, or
`Capabilities used: none` when nothing applied.

## Read this first

    .agents/skills/shared/transversal/using-agents-cli/SKILL.md     # read it in full

That skill is how you work in this repo: search the shared registry before
reinventing, fetch the project data, which kind of capability to create, what
`.agents/` holds, and what to run before claiming you are done. It comes down
on its own in every repo and it updates with `agents update`, which is why it
lives there and not in this file - this one is written once and never
refreshed.

If it is not there, the capability has not arrived yet:

    agents login       # a session: all but login, logout and version need it
    agents update

and if there is still nothing, this repo has no registry configured. Say so
rather than guessing a structure: the answer is in `.agents/agents.toml`.

When you start work in a repo, or before a large task, run `agents suggest`:
what to install, create or document here.

## Repo rules

<!-- The ones left as (pending) are what an agent has to invent when nobody
     writes them down, and each one will invent something different. -->
- **Brief del proyecto (leer primero):** `CAD-SAIMON-F7-contexto-claude-code.md` — §0 estado vigente, §3–4 reglas de trabajo y diseño, §9 pendientes, §12 primeros pasos. Actualizarlo al cerrar cada tanda de trabajo.
- Proyecto de diseño UX/UI (no hay código ni pruebas): el trabajo se hace en Figma (fileKey `ylwQookRI19mfptHkrJrEi`) con los MCP de Figma, Jira (`seguritechdeva.atlassian.net`) y Google Sheets.
- Idioma: responder y nombrar capas en español.
- Herramienta de apoyo: `docs/tools/md2adf.py` (Python 3) convierte descripciones de Jira a ADF para incrustar el Figma en las HU.
- Entregables para compartir (resúmenes, reportes) en `docs/`.
- **Base de la UI: Saimon Design System 2.2.0** (decisión `docs/decisions/D-001-saimon-design-system-base-ui.md`). En Figma, pantallas nuevas o rediseñadas con la colección de variables "Saimon DS 2.1.0" (mismos colores que la 2.2.0) y los componentes "· Saimon DS"; en código, la regla `.agents/rules/saimon-frontend-ui.md`.
  - `vendor/saimon-design-system/`: copia de solo lectura de `foundation/` y `cad/` (ver su `VERSION`). No se edita; para actualizar se reemplaza completa.
  - `design-system/MASTER.md`: versión que extiende, `criticidad: alta`, orden de carga, tokens propios `--f7-*` y huecos. `design-system/pages/<pantalla>.md`: lo propio de cada pantalla.
- Excepción al "no hay código": la maqueta navegable del rediseño de llamada flotante vive en `src/maqueta/` (HTML, CSS y JS puros, sin dependencias ni bundler) y sus instrucciones en `docs/plans/maqueta-llamada-flotante.md`. Léelas antes de tocar ese código.

## Where each thing goes

    src/<package>/     code
    tests/             tests
    docs/plans/        implementation plans
    docs/decisions/    design decisions, one per file
    .agents/           agent material - see the `using-agents-cli` skill

If this repo already uses a different layout, **the repo wins**: do not rearrange
it. If it uses none, use this one and write it into the rules above for whoever
comes next.

Some registry skills come from outside projects and mention their own paths - for
example `docs/superpowers/plans/`. This repo's path wins.

## Project memory

Decisions and context that cannot be derived from the code live in
`.agents/memory/INDEX.md`. Read it before starting. If you learn something that
helps the next session, add it with `agents new memory <name>`.

## Never commit a credential

A service account JSON, a `.env`, a `config.ini` with a real password: none of
them go in the repo. The trap is the one `.gitignore` cannot catch - a key
**already tracked**, which stays in the history even after you ignore it.
`agents check` reports that case as an error.
