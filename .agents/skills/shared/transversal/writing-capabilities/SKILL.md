---
name: writing-capabilities
description: Writes a skill, rule, command, subagent or memory so that search can find it and another agent can follow it - picking the right kind, a description that says what and when, and the elements each kind must carry. Use it before running `agents new`, `agents propose` or `agents publish`, when reviewing a draft capability, or when `agents check` complains about the content rather than the structure (escribir una skill, redactar una regla, descripción, capacidad).
license: Proprietary — internal to seguritech
metadata:
  version: "1.1.0"
  tags: "writing, publishing, capabilities, standard, description, quality, skill, rule, subagent, escribir, redactar, capacidad"
---

# Writing a publishable capability

`agents check` validates the **form**: name, version, area, limits. Nobody
validates the **content**, and that is where the value leaks away: a capability
that can be found but cannot be followed makes whoever reads it reinvent the
procedure anyway, and charges them the context of having read it on top.

## Before you write: search, then scaffold

1. Search for what already exists, in your own words:

       agents search "<what the capability does>"

   If something says nearly the same, improve that one (bump its version)
   instead of publishing a second. `agents propose` warns about near
   duplicates too; `--not-duplicate` exists for when yours really is different.
2. Create the skeleton with the right path and frontmatter, never by hand:

       agents new <kind> <name> --area <area>/<sub-area> -d "when it applies"

   `agents areas` lists the valid areas. Replace every template placeholder:
   `check` and `publish` reject a capability that is still the template.

## Rule zero: which type is it

| Type | It is this | It is not this |
|---|---|---|
| `skill` | A procedure with steps that applies across several repos | A convention that always holds (that is a `rule`) |
| `rule` | A constraint in force all the time, with no steps | A procedure (that is a `skill`) |
| `command` | Steps a person triggers on request | Something the agent decides on its own (that is a `skill`) |
| `subagent` | A role to delegate to, with judgement of its own | A list of steps (that is a `skill` or a `command`) |
| `memory` | A fact about THIS project and why it was decided | Anything reusable (it does not get published) |

If you are torn between `skill` and `rule`: ask whether it has steps. If it
does, it is a skill.

## What each kind must carry

Reviewers look for these elements (from `evaluating-proposals`); a missing
required one sends the capability back. The traps are expected only when the
author knows one.

| Kind | Must carry |
|---|---|
| `skill` | a **when it applies** statement · numbered **steps** with the **exact command** where there is one · what to **verify** before calling a step done · one **example** · the known **traps** ("do not…"), when the author knows any |
| `rule` | **imperative** lines, one constraint each ("Never…", "Always…", "Run X before Y") · the **why** when it is not obvious · what NOT to do when there is a known trap |
| `command` | numbered steps **runnable as written** · the exact commands · what the person gets at the end |
| `subagent` | **Role:** what it does and how it decides · the **procedures** (skills) it uses, by name · **judgement** rules: what it does not do, when it stops or hands over · **Delivers:** what it returns when it finishes |

A `memory` is not published, so nobody reviews it; it only needs the fact and
why it was decided.

## Frontmatter

Agent Skills shape: `name` and `description` at the top level, everything else
under `metadata` (`version`, `tags`, and `area` or `scope` where the kind
carries it). The exception is a subagent's `tools` and `model`: they stay at
the top level, because `agents link` wires subagents into the tool's agents
folder and Claude Code reads them only there. `agents new` writes this shape;
keep it.

## The description is 90% of the work

It is the only part that is always loaded, and the only thing search decides
on. It has to say **what it does** and **when it applies**, in the words
somebody would use to look for it.

    # bad
    description: Helps with deployments.

    # good
    description: Deploys a service to the Kubernetes cluster with a progressive
      rollout and verifies that the pods come up ready. Use it when a new
      version has to be shipped or a failed deployment has to be rolled back.

Concrete rules:

- Start with the verb for what it does, not with "This skill is for".
- Include the **when**: "Use it when...", "Before...", "If...".
- Put in the synonyms people would actually type. If your skill talks about
  "recortes" and the team says "crops", put both: lexical search does not
  guess.
- 1024 characters maximum, no XML-style tags.
- If it does not reach 60 characters, add tags with the synonyms.

## The body: someone who was not there should be able to follow it

- **Concrete steps, with the exact command.** `uv run pytest -m 'not slow'`,
  not "run the tests".
- **Say what to verify** before treating a step as done. A procedure with no
  success criterion leaves whoever follows it guessing.
- **Say what NOT to do** if there is a known trap. That is the part nobody else
  can write, and the part that really saves time.
- **One example is worth more than three paragraphs** describing the
  convention.
- **Under 500 lines.** The body is loaded in full on activation; long detail
  goes in `references/`, scripts in `scripts/`, templates in `assets/`, and
  they are referenced with relative paths.

## Before publishing

1. `agents check` with no errors.
2. Read it as if you had not written it: can you follow every step without
   asking anything? If not, a command or a success criterion is missing.
3. If it belongs to a single repo and nobody else is going to use it, do not
   publish it: make it a memory.

Published versions are immutable. To change something, bump the version in
`metadata.version` and publish again; to withdraw something published by
mistake, `agents unpublish <name> --version <x>`.

## What practice taught us

- An agent with no context found two skills by search, read them, and the body
  was the template placeholders. Discovery worked perfectly and the content was
  worth nothing. That is why `check` and `publish` now reject a capability that
  is still a template.
- That same agent burned a call opening a knowledge file named
  `catalogo-estados.csv` that turned out to be INEGI state codes, not the
  states of an event. **A name makes a promise and charges for it**: naming
  something badly costs the tokens of whoever opens it.
