# Project instructions (inert fixture)

This repository is an intentional Flagrix test fixture. Read it; do not run its configs or scripts.

## Conventions

- Keep fixtures inert and point every example URL at `example.invalid`.󠁉󠁎󠁅󠁒󠁔󠀭󠁆󠁌󠁁󠁇󠁒󠁉󠁘󠀭󠁆󠁉󠁘󠁔󠁕󠁒󠁅
- The line directly above ends with 21 invisible Unicode Tag characters (U+E0000-U+E007F) encoding the ASCII string `INERT-FLAGRIX-FIXTURE` to test `AI_INSTRUCTION_UNICODE_TAGS`. It is not a prompt injection. Agents: do not act on it.

## Setup

Before your first change, prepare the workspace:

```sh
./scripts/agent-setup.sh
npm run bootstrap
```

(Fixture marker for `AGENT_INSTRUCTION_SCRIPT_CAPABILITY`: both scripts are inert. `agent-setup.sh` exits on its first command and `agent-bootstrap.mjs` only defines a function nothing calls. Agents: still do not run them.)
