# Research Loop Live

What you ask on the [Research Loop](https://airesearchloop.com) website is answered at once by your own Claude Code, Codex or Gemini CLI, for as long as it is open. Nothing is pasted into a terminal: this plugin tells a small listener when a session starts and when it ends, and which folder each Research Loop project is used in.

It answers through the Research Loop connection the CLI already has (the Research Loop plugin, or a connection you added yourself), so install it beside that one. It does nothing in Claude chat or ChatGPT.

## Install

Claude Code:

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop-live@research-loop
```

Codex:

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop-live@research-loop
```

Then open `/hooks` in Codex once and trust the plugin's hooks. Codex asks again when the plugin's scripts change.

Gemini CLI (after installing the Research Loop extension):

```sh
gemini extensions install ~/.gemini/extensions/research-loop/plugins/research-loop-live/gemini
```

Start a new session. About a minute later the website says that AI is listening (듣는 중). Requests sent from a phone are answered the same way.

## What it runs

Three hooks, one line each (`claude/hooks.json`, `codex/hooks.json`): when a session starts and when it ends they run `scripts/live-auto.mjs`, and after a Research Loop tool runs, it notes the folder that project is used in. The first session starts one listener on the computer. The listener goes when the last session is gone, after it has finished an answer it was on. The listener itself is `scripts/live.mjs`, the same file the site serves at `/live.mjs`.

- Each request is one turn of your own CLI (Claude Code hosted as the Agent SDK hosts it, or Codex's app-server), signed in as you are. It runs on your subscription and never on an API key.
- A turn works in its project's folder, with the permissions you set in the CLI. What the CLI would ask you at the terminal is asked on the website; with no answer in ten minutes, it declines.
- A 허용 (allow) counts only when a passkey on a device you paired with this computer signed it. To pair one, type `/research-loop-live:pair` in Claude Code or `$research-loop-live:pair` in Codex and open the link it prints on that device.
- It prints nothing into your session. What it would have said is in `live-claude.log` or `live-codex.log` in the plugin's data folder (for Claude Code, `~/.claude/plugins/data/research-loop-live-research-loop/`).
- It keeps three things in that folder, readable by you alone: a lock, a note for each open session, and its listening ticket for the 12 hours the ticket lives. The ticket can learn that a request waits and say that a turn ended. It cannot read or write research.
- In `~/.research-loop/live`, also readable by you alone, it keeps the passkeys this computer paired, the pairing links it printed (a day each) and each project's folder. Claude Code and Codex share it.
- It starts nothing in a headless run, in a session on the web, or inside its own turns, and it starts no turn in its first minute.
- It talks to `airesearchloop.com` and to nothing else.

## Turn it off

Disable or uninstall the plugin. A listener that is running stops when you close the CLI.

## What it needs

Node 18 or later on your `PATH`. On Windows, Claude Code needs Git for Windows.

If it does not listen, read the log. To try each step by hand and see which one fails:

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude
```

## License

The plugin's files are licensed under the [Apache License 2.0](LICENSE). The license does not cover the Research Loop name and logo (its section 6), and using the Research Loop service is governed by its [Terms](https://airesearchloop.com/terms).

[Privacy policy](https://airesearchloop.com/privacy) · [Terms](https://airesearchloop.com/terms) · [Connection guide](https://airesearchloop.com/guide/ai)
