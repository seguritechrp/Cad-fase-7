# cad-fase-7

## If you are an agent

Read **[AGENTS.md](AGENTS.md)** before doing anything in this repo. The rules, the
CLI you work with, the memory and the project data are all there.

## If you are a human

This repo's agent structure is managed by `agents`:

    uv tool install "agents<1" --no-build-package agents --index seguritech=https://us-central1-python.pkg.dev/seguritech-ai/agents-cli/simple/
    # or, with access to the GitLab repo:
    uv tool install "agents @ git+https://git.seguritech.org:92/bigdata-seguritech/code-template.git"

    agents search "<what you want to do>"    # find capabilities
    agents add <name>                        # install from the registry
    agents new skill <name> --area ai        # create a new one
    agents publish <name>                    # share with the team
    agents kb pull                            # fetch the project data
    agents check                              # validate the structure
