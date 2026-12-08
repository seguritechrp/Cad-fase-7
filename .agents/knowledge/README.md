# cad-fase-7 knowledge base

Project data an agent needs in order to work, and that is not code: data
dictionaries, schemas, diagrams, screenshots, input samples, catalogs,
spreadsheets.

It mirrors the shared bucket:

    agents kb push     # upload what changed
    agents kb pull     # fetch what others uploaded
    agents kb list     # what is there

It lives under `knowledge-base/cad-fase-7/` in the registry, as individual
files - so they can be viewed and downloaded one by one from the GCS console.

Not versioned, on purpose: this is living project documentation, not an immutable
capability like a skill. Anything that needs history belongs in git.

This file is not uploaded.
