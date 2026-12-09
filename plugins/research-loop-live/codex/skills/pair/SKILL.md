---
name: pair
description: Pairs a passkey of the person's with this computer, so what the Research Loop Agent asks here can be allowed from the Research Loop website. Only when the person asks to pair a device for Research Loop Live.
---

# Pair a device with this computer

Run this once, with the path resolved against the folder of this file:

`node ../../../scripts/live-node.cjs pair`

It prints a link to https://airesearchloop.com/pair. Show the link to the person exactly as printed, on a line of its own, and say in one sentence, in their language, to open it within a day on the laptop or phone they will allow from. Then pass on, in their language, the line it printed after the link: Codex must have been opened again since Research Loop Live was installed, or the pairing finishes when it is.

If the launcher cannot find a compatible Node, show the detected version and executable. Explain that the plugin can use an installed Node 18 or newer without changing Codex’s default. For a custom installation, set RESEARCH_LOOP_LIVE_NODE to the absolute Node executable path in the AI client’s environment and reopen Codex. If it says the pairing could not be saved, the sandbox kept it from writing to the folder `.research-loop` in the home folder: run the same command again with escalated permissions, which asks the person first. Run nothing else.
