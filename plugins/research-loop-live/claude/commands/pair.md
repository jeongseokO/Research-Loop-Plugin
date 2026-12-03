---
description: Pair a passkey of yours with this computer, so what its Agent asks can be allowed from the Research Loop website
allowed-tools: Bash(node:*)
disable-model-invocation: true
---
!`node "${CLAUDE_PLUGIN_ROOT}/scripts/live-node.cjs" pair`

Above is what the Research Loop Live listener printed. If it holds a link to https://airesearchloop.com/pair, show the link to the person exactly as printed, on a line of its own, and say in one sentence, in their language, to open it within a day on the laptop or phone they will allow from. Otherwise say what it says. Run nothing else.
