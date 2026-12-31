# Research Loop Live

Research Loop Live delivers a request from the [Research Loop](https://airesearchloop.com) website or phone to your own Claude Code, Codex or Gemini CLI. Install it on the computer where your research files live.

It answers through the Research Loop connection the CLI already has (the Research Loop plugin, or a connection you added yourself), so install it beside that one. It does nothing in Claude chat or ChatGPT.

## Install

In Claude Code, open `/plugin` and choose **Research Loop Live**. The terminal equivalent is below.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop-live@research-loop
```

In Codex, use `/plugins` to install **Research Loop Live**. The terminal equivalent is below.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop-live@research-loop
```

Then open `/hooks` in Codex once and trust the plugin's hooks. Codex asks again when the plugin's scripts change.

Gemini CLI (after installing the Research Loop extension):

```sh
gemini extensions install ~/.gemini/extensions/research-loop/plugins/research-loop-live/gemini
```

Reopen the AI client once after installing: a session that was already open does not start the listener. Then look for **Listening** beside the AI in the website’s composer.

To approve actions from the website, pair the device you will approve from. Enter `/research-loop-live:pair` in Claude Code or Gemini CLI, or `$research-loop-live:pair` in Codex, and open the link on that laptop or phone within a day. Pairing finishes when the listener on this computer takes it, usually within a minute. In Claude Code and Gemini CLI the pair command starts the listener first if it is not running, so you can pair without reopening.

## Choose how Live requests approval

In **Settings → AI connections**, expand the AI you connected. Under **My computer**, choose **Run permissions** for the computer that runs the CLI and press **Apply**. You can also select the model name or the lock in the conversation composer. If the control is missing, update the Live listener on the work computer. Let current work finish before restarting a client.

A device paired with that computer signs any choice other than the default. The listener verifies the signature for its installation and uses the mode for the next request. Check the reported mode there. Existing turns keep their permissions, and the CLI settings you use outside Live stay unchanged.

- **Codex** offers **Live default**, **Manual approval**, **Auto-review** and **Read-only**. Manual approval routes additional permission requests to you. Auto-review uses Codex’s own `auto_review` to approve or decline eligible requests. Some requests may still need your decision. Read-only prevents local file edits. Research Loop MCP permissions are managed separately.
- **Claude Code** offers **As the CLI is set**, **Accept edits** and **Auto mode**. Accept edits can still ask before running a command. In Auto mode, Claude reviews the action and asks when needed.

The browser can reuse passkey verification for up to eight hours. Each action that needs your approval still appears in the conversation. **Allow once** applies to one request. **Allow for this task**, when offered, applies within the scope the CLI supports for that session. Live declines a request left unanswered for ten minutes.

**Local Codex limits.** To limit Codex just for Live, create an empty file named `~/.research-loop/live/codex-workspace` before the next listener starts. With **Live default** selected, this limits unrestricted access with no prompts to workspace writes with on-request approvals. Remove the file to restore the CLI defaults at the next listener start. Active listeners keep their current settings. Live preserves local read-only restrictions. Codex’s configured writable roots and network rules still apply. If Live cannot confirm the requested Codex policy, it stops before sending the question.

## What it runs

The plugin starts a listener on that computer and learns the project folder when you use Research Loop there. In **Settings → AI connections**, choose the computer and enable background listening to keep answering after the last terminal closes. A remote server must stay awake and online. After the server restarts, open the AI client once to start listening again.

- Each request runs as a turn in the selected CLI. Use the computer’s session setting to run 1, 2, 3, 5, 8 or unlimited turns at once. The default is three. A long turn can continue beyond 30 minutes.
- A turn works in its project’s folder. When Claude Code asks you to choose, your next message in the conversation is the answer.
- Diagnostic logs are named `live-claude.log`, `live-codex.log` or `live-gemini.log` in the plugin’s data folder.
- The plugin keeps its installation ID, settings, locks, session markers and a 12-hour listening ticket in its private data folder. The ticket lets the listener learn that a request is waiting and report whether its turn ended.
- In Codex and Claude Code, a conversation on the website goes on in one open CLI. Your words reach it as you typed them, a message you add while it runs a step joins the answer, and stopping an answer keeps the conversation. The CLI closes after ten minutes without a message, and your next message opens the same session again. Live uses a separate in-memory secret for this and saves the final reply through the existing task checks. Questions with attached records and older connections use the original tool flow, as does the first message after a restart.
- While the CLI works, your own page shows what it writes and the name of each step: a file, a command, a record or a search. Live leaves out text that looks like a credential. The steps are shown to your account only and are not stored. What the AI said between steps is kept with the request, and so is what it had written when you stopped it.
- When work the CLI left running ends after its answer, what it says then is added under that answer. This needs the listener to be running still: an open terminal, or background listening.
- In `~/.research-loop/live`, also readable by you alone, it keeps the passkeys this computer paired, the pairing links it printed (a day each) and each project's folder. Claude Code and Codex share it.
- With conversation memory on, an unlinked Codex or Claude Code chat starts in its own folder. Codex uses the existing `~/Documents/Codex` area when available. Otherwise the listener uses private storage under `~/.research-loop/live/workspaces`. Linked projects and existing session folders stay in place.
- A new session can show the first line of your question as its title after your AI takes the request. The title is limited to 80 characters. Live skips quoted lines and common credential patterns. The title travels inside the running client, outside the process arguments and model conversation. Older clients may keep their default title. Resuming a conversation preserves the title you set.
- Each web chat queues follow-ups in order. Enter adds a message to the queue. When the connected Codex or Claude Code turn accepts live input, Ctrl+Enter or ⌘Enter sends the follow-up into that turn.
- With conversation memory enabled, the listener resumes the matching Codex thread, Claude Code session or supported Gemini CLI session on the same computer. It keeps the native session ID for two weeks. Each connection and project scope has its own history. Changing providers carries recent eligible web turns into the next request. Provider-side prompt caching depends on the model and provider.
- It starts nothing in a headless run, in a session on the web, or inside its own turns, and it starts no turn in its first minute.
- It talks to `airesearchloop.com` and to nothing else.

## Turn it off

In **AI connections**, stop listening on the computer. Disable or uninstall the plugin there to prevent it starting with a new session.

## What it needs

An installed Node.js 18 or later. On Windows, Claude Code needs Git for Windows.

If the AI client uses an older Node, pairing and startup hooks look for a compatible installation on PATH and in nvm, fnm and Volta. On a shared host, a private Node installation at `~/.research-loop/runtime/bin/node` is also recognized as a last resort. The launcher never downloads Node and skips paths writable by other accounts. This applies only to Research Loop Live. For a custom installation, set `RESEARCH_LOOP_LIVE_NODE` to the executable’s absolute path in the AI client’s environment and reopen the client. For an MCP handshake error, check the connection in the client on the same computer. For a step-by-step diagnostic, run the command below with `claude`, `codex` or `gemini`.

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude
```

## License

The plugin's files are licensed under the [Apache License 2.0](LICENSE). The license does not cover the Research Loop name and logo (its section 6), and using the Research Loop service is governed by its [Terms](https://airesearchloop.com/terms).

[Privacy policy](https://airesearchloop.com/privacy) · [Terms](https://airesearchloop.com/terms) · [Connection guide](https://airesearchloop.com/guide/ai)
