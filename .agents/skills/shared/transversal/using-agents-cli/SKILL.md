---
name: using-agents-cli
description: Drives the `agents` CLI in a repo that has a .agents/ folder - searching the shared registry instead of reinventing, choosing which kind of capability to create and where it goes, proposing or retiring it, fetching the project knowledge base, what to run before claiming you are done, how to close every task by running `agents used`, and how to tell the person which capability you are using. Use it at the start of any task in such a repo, before writing code, creating files or inventing a convention, and whenever an `agents` command fails or asks you to sign in (skill, regla, registro, capacidad, publicar, proponer).
metadata:
  area: transversal
  version: "1.8.0"
---

# Working in a repo managed by `agents`

This repo's agent material is managed by the `agents` CLI. The same commands
work from Claude, from Cursor or from a bare terminal: there are no per-tool
files here on purpose.

If the shell answers that `agents` is not a known command, it is installed on
this machine but not on this process's PATH - a terminal or an editor opened
before the tool was installed carries the older environment. Call it by its
full path and say so rather than working around it:

    ~/.local/bin/agents <the same arguments>                   # macOS, Linux
    %USERPROFILE%\.local\bin\agents.exe <the same arguments>   # Windows

Do not reach for the `python -m` form: a tool install lives in its own virtual
environment, so no python on the PATH can import the package.

## 0. A session first

Every command needs a session with the review service - even the ones that
only look at this repo's files, like `list`, `new` or `link`. Without one the
command does nothing at all: no file written, nothing asked. It prints one
line on stderr and exits with **3** (not 1, which is a command's own failure,
nor 2, a command line click could not parse):

    You are not signed in to <url>. Run `agents login` first.
    Your session for <url> expired or was revoked. Run `agents login` again.

On either one, **stop and ask the person to run `agents login`**: it opens a
page where they confirm a short code, which is theirs to do, not yours. Then
run the same command again. Do not work around it - no editing `.agents/` by
hand to do what the command would have done.

A session the service no longer takes is caught before the command starts
(the CLI asks the service once, first), so a refused `init` or `update` has
written nothing and is safe to repeat as it was.

Only these run without a session: `agents login`, `agents logout`, `agents
version` and `--help` of any command. Every other command needs one,
`check`, `doctor` and `used` included, so that every use counts. The CLI's
session ends every Sunday at 20:00 (Mexico City time): after that, `agents
login` again.

## 1. Before you work: search, don't reinvent

    agents search "<what you are about to do>"     # your words, not keywords
    agents search "<...>" --area bigdata/ml        # a top-level area (gerencia), or area/sub-area
    agents list                                    # what is installed here
    agents info <name>                             # detail, versions, origin
    agents areas                                   # the valid areas and sub-areas
    agents core list <area>                        # what that area brings down on its own

It returns this repo's capabilities and the team's shared registry together,
so it reads through the review service - all of these need the session of
step 0, `list` too, although it only looks at this repo. **Read the one that applies
in full before you start.** If it is in the registry but not installed:

    agents add <name>

There is no written catalog, and that is deliberate: it is queried, not
maintained. Something published today is visible from this repo without anyone
editing a file.

### Proportionality

Some registry skills come from outside projects and their descriptions say
things like "use before any creative work", without telling a one-line change
apart from a new service. **The size of the task wins over that wording.** For
something that fits in one file and a few minutes: check whether a capability
exists, write the tests, run `agents check`. A design document for a
three-line function costs more than it gives back.

If the task takes minutes and you already know exactly what to do, `agents
list` is enough: searching four times to confirm there is nothing costs more
than it saves.

### Say which one you are using

The person you work for sees your answers, not everything you read. The moment
you decide to open a skill, rule, command or subagent - a rule you read to
learn how this repo works counts too - say so in one line, before reading it:

    Using <kind> `<name>` - <what it is for here>

    Using skill `verification-before-completion` - the checks before I call this done
    Using rule `python-uv` - how this repo adds a dependency and runs the tests

`<kind>` is `skill`, `rule`, `command` or `subagent`. `Using`, the kind and the
name in backticks stay exactly like that in any language - that is what people
search their transcripts for; what follows the dash goes in the person's
language.

- Once per capability per request: reading it again is not a new line.
- Only what you open to use. A name you saw in the search results and left
  aside is not one you are using.
- Not what every task reads: this skill, `AGENTS.md`, the memory index.
- When you hand work to a subagent, the line names that subagent.
- If you searched and nothing applies, say that instead:
  `No capability applies - working without one.`

Section 7 says how to close.

## 2. Project data that is not code

Data dictionaries, schemas, diagrams, catalogs and samples live in
`.agents/knowledge/`. If the project published knowledge, your local copy is
empty until you fetch it; in a new repo it may be genuinely empty. One run
settles it:

    agents kb pull

Read it before inventing field names, keys or formats. If you produce
something the project needs, put it there and push it with `agents kb push`.

## 3. When you learn something reusable, don't leave it in the chat

    agents new skill <name> --area <area>/<sub-area> -d "when it applies"
    agents check                 # validate before proposing
    agents propose <name>        # a leader or admin of the area reviews and publishes

`new` writes the skeleton here, but checks the area against the team's tree on
the service - so it needs the session too, like every command except the three
listed in step 0. `agents areas` prints that tree.

`agents publish <name>` goes through the same review queue as `propose`:
nobody writes the registry directly. The difference is the options: `publish`
takes `--scope` (by default it follows the folder the capability is in) and
`--distinct` (the name already belongs to another area or repo, and this is a
different capability); if you lead its area you can approve it yourself right
after, on the review page. When in doubt, `propose`.

### Ask before you file it

Two questions decide where a capability lands, and **neither is yours to
answer alone**. Ask the person, in their words, before running `agents new`:

1. **Does this belong to the area, or only to this project?** Shared means
   another team could install it tomorrow and its area's leader reviews it.
   Project means it describes this repo's schemas, services or conventions and
   stays out of everybody else's search results.
2. **If it is shared, which area?** The repo declares one, and that is the
   default — but a repo of one area can perfectly well hold a capability
   of another.

The cost of these two is not symmetric. A project capability that should have
been shared is an opportunity somebody can take later. A repo-specific one
published as shared is noise in every search in the company, and worse, advice
about schemas nobody else has heard of. When in doubt, say so and ask; do not
pick the wider one because it sounds more generous.

`agents new` asks the same question when you leave `--scope` off and there is
a terminal. Use that rather than passing `--scope shared` to skip it.

### Levels: shared, project, repo

A repo can belong to a project of several repos. Then there are three levels:

    skills/shared/<area>/<name>/   the area's: any repo can install it
    skills/project/<name>/         the project's: every repo of the project gets it
    skills/repo/<name>/            this repo's alone

In a repo that belongs to no project, `project/` is this repo's, as it always
was. `agents project show` says which one it is here. The same folders hold
rules, commands and subagents (a command carries it in `metadata.scope`).
`agents kb pull` brings the project's knowledge base (into
`.agents/knowledge/_project/`) and the repo's; `agents promote <name>` raises
one of this repo's capabilities to its project.

Which kind to create:

| kind | what for | published |
|---|---|---|
| `skill` | a procedure with steps, useful in several repos | yes |
| `rule` | a convention that always holds | yes |
| `command` | steps a human triggers on demand | yes |
| `subagent` | a role to delegate, with its own judgement | yes |
| `memory` | a fact about THIS project and why it was decided | no |

What makes a capability findable is its `description`: say **when it applies**,
not just what it is. `agents check` warns you when it stays too vague.

The writing standard for each kind is the `writing-capabilities` skill. Read it
**before** writing a new capability: `check` validates the shape, not the
content, and a capability that is found but cannot be followed charges context
without giving anything back.

Published versions are immutable: to change something, bump the version in its
frontmatter and propose again. Follow your proposal - and read the admin's
comment if it comes back rejected - on the review page your team uses.

If something that should not have gone out reached the registry:

    agents unpublish <name> --version <x>   # or --all

It deletes the packages for the whole team, so it asks for confirmation; when
several capabilities share the name it requires `--area` or `--from`. A version
that went through review can be restored from its approved proposal by whoever
may retire it, once no newer version is published; what was published without
review, as a copy, or with no area and no repo, does not come back. Use it to
fix your own mistake, not to tidy up someone else's - a leader of the area or an admin can also retire a capability, or make an
older version latest again (Versions tab), from the review page.

### The area's core

If a capability turns out to apply to every repo of an area rather than to
this one, that is the area's **core**, and its leader decides it:

    agents core list <area>          # what comes down on its own there
    agents core add <area> <name>    # leaders only; the service authorizes per area

Marking core republishes nothing: the list lives in the registry, beside the
capabilities.

## 4. Where each thing goes

    .agents/
      skills/shared/<area>[/<sub-area>]/<name>/SKILL.md   useful in any repo
      skills/project/<name>/SKILL.md          the project's (this repo's, when it is in none) - no area
      skills/repo/<name>/SKILL.md             this repo's alone - no area
      rules/<name>.md                         conventions that always hold
      rules/project/<name>.md                 conventions of the project
      rules/repo/<name>.md                    conventions of this repo alone
      commands/<name>.md                      procedures a human triggers (scope in metadata.scope)
      subagents/<name>.md                     roles to delegate
      subagents/project/<name>.md             roles of the project
      subagents/repo/<name>.md                roles of this repo alone
      memory/                                 persistent project context
      knowledge/                              project data that is not code

These are the three levels of section 3. Skills split by applicability before
they split by area, and the folder is what says which is which. A skill under
`project/` or `repo/` describes schemas or conventions that would be
misleading anywhere else; publishing follows the folder (`agents publish`
takes it as the scope unless you pass `--scope`), so it stays out of other
people's search results. A skill under `shared/` is one another team could
install tomorrow. If a project skill turns out to be generally useful, move it
to `shared/` and propose it; to raise a repo capability to its project, use
`agents promote <name>`. That is the whole point of the split being a folder
and not a note in someone's head.

### A project capability has no area

Area and scope answer different questions. Area decides who reviews a *shared*
capability and what an area brings down to its repos as core; scope decides
where a capability applies. A project capability was never going to be
distributed by area, so the area segment would only name a reviewer nobody
asked for - its reviewer comes from this repo instead.

`commands/` cannot use a folder for this at all: `agents link` symlinks the
whole folder into the tool's commands directory, and a subfolder becomes a
command prefix. A command's scope lives in its frontmatter instead:
`metadata.scope: project`.

Everything is markdown with frontmatter. Skills follow the open Agent Skills
standard (`agentskills.io`): `name` and `description` at the top level,
everything else inside `metadata`. No tool reads `.agents/` natively - that is
deliberate, so the material does not belong to one vendor. `agents link` wires
it into the paths each tool actually reads, opt-in.

A skill loads in layers: its `description` is always available, its body is
read when it applies, and the files in its folder (`references/`, `scripts/`,
`assets/`) only when needed. That is how a skill carries detail without costing
context until someone asks for it.

## 5. Project memory

Decisions and context that cannot be derived from the code live in
`.agents/memory/INDEX.md`. Read it before starting. If you learn something that
helps the next session, add it with `agents new memory <name>`.

## 6. Never commit a credential

A service account JSON, a `.env`, a `config.ini` with a real password: none of
them go in the repo. `init` seeded a root `.gitignore` that blocks the usual
names, but the trap is the one it cannot catch - a key **already tracked**,
which stays in the history even after you add it to `.gitignore`. `agents
check` reports that case as an error.

If you are writing code that needs a credential, read it from the environment
and document the variable in the repo's rules. Never inline the value, not even
"for now": every leak found in this org started as a temporary hardcode.

## 7. Before you say you are done

    agents check

Then close the task by running `agents used` in the terminal, as its last
command, with what you used - `<kind>/<name>`, the capabilities of your `Using`
lines from section 1 - or `none` when nothing applied:

    agents used skill/verification-before-completion rule/python-uv
    agents used none

It prints the closing line and counts each capability installed here. It needs
a session like every command: if it exits 3, there is none (or it ended), so
ask the person to run `agents login`, then run `agents used` again. Once it
ends with 0 there is nothing to check after it and no reason to run it a third
time. Then end
your reply with the line it printed, so the person sees it too:

    Capabilities used: skill `verification-before-completion`, rule `python-uv`
    Capabilities used: none

Writing the command or the line in your answer without running it counts
nothing. Write the line yourself only when you cannot run commands, or were told
not to call the service. If `agents used` answers `No such command 'used'`, the
CLI is older than 0.6.0: end your reply with the line yourself, and tell the
person that `agents update --cli` brings the command.

`Capabilities used:` stays in English in any language, like the `Using` line:
it is what `agents check` looks for in `AGENTS.md` and what people search for.

A reply in a fixed format - a JSON, a single value, a file - still runs
`agents used`, but does not copy its line into the reply: the line would break
whatever reads it. A task you stop to ask about is not closed yet.

`check`, `doctor` and `used` need the session like the rest; when the service
does not answer, `check` validates the shape alone and says so. Keep the tool
itself current - it tells you when there is something newer - with `update`:

    agents update
