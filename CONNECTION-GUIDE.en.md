# Connecting your AI

In the Claude apps (web, desktop, mobile, Cowork), connect with **the connector and the plugin**; in Codex, Claude Code and Gemini CLI, with **the plugin or extension**. The connector opens the Research Loop panel inside the conversation, and the plugin adds task guidance and commands. Follow only the steps for the tool you use.

| How you connect | What you get | API key |
| --- | --- | --- |
| Plugin | MCP connection + task guidance + figure-making tools | Not needed · you sign in to Research Loop |
| MCP only | Tools to read and edit research, with the server's guidance | Not needed when the tool supports OAuth |
| API key | A compatible connection for tools without OAuth | Needed |

In Claude, the connector and the plugin use the same address, so they make one connection. If you installed the plugin in Codex, don't add the same MCP server separately. One AI connection can reach every project it has been allowed into.

## 1. Before you start

1. Sign in to [Research Loop](https://airesearchloop.com/) with **your own account**.
2. Create the project you will work in, or accept the invitation you received.
3. Sign in to the Claude, Codex, Claude Code, Gemini CLI or Antigravity you will use. Your AI subscription and your Research Loop account are connected separately.

Don't share accounts or API keys with colleagues. When each person connects their own, the record shows who worked with which AI. You never need to touch Supabase or Google Cloud admin settings.

## 2. Claude (web, desktop, mobile, Cowork)

The Research Loop panel opens inside the Claude app. It is the same panel as the Research Loop app in ChatGPT: you can view and edit record lists and pages, table charts, diagrams and equations, to-dos and schedules, saved presentations and AI collaboration without leaving it. Whether the menus are offered depends on your plan and your organization's policy.

### Add the connector

1. In Claude, open **Customize → Connectors** ([open it](https://claude.ai/customize/connectors)) and choose **Add custom connector**.
2. Enter **Research Loop** as the name and the remote MCP server address below exactly as it is. Don't enter the app's address or the GitHub repository address. If Claude asks how to register, choose **Register automatically**.

```text
https://airesearchloop.com/mcp
```

3. Press **Connect**, sign in with your Research Loop account and approve. If you connected before, pick the AI you were using under **Connect as** on the approval screen: its name, permissions and project approvals carry over.
4. In a new conversation, ask "Open the Research Loop panel" or "Show the latest records in my project." If Claude asks to allow the panel, choose **Allow**.

### Install the plugin

1. In **Customize → Plugins** ([open it](https://claude.ai/customize/plugins)), choose **Add → Add marketplace** and enter `jeongseokO/Research-Loop-Plugin`.
2. Install **Research Loop** from that marketplace. It brings the guidance and commands for reading and recording research.
3. The plugin's connector has the same address as the connector above, so you don't sign in again. If you haven't added the connector yet, connect it from the plugin's Connectors tab.

By Claude's security policy, the panel does not embed the website. Attachments, the calendar and team settings are handled on the website through the panel's **Open site ↗**. The same connector opens the panel in Claude desktop and on mobile, and Cowork uses the same connection.

## 3. Claude Code

**Signed in with your Claude account:** the plugin you installed in the Claude app arrives the next time Claude Code starts. If a running session says `Plugins changed`, run `/reload-plugins`. Type `/mcp` in the conversation input, choose `plugin:research-loop:research` and sign in once.

**On an API key, or installing from a terminal:**

1. In the terminal where you use Claude Code, run these commands in order.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop@research-loop
```

2. Restart Claude Code.
3. Type `/mcp` in the conversation input and choose the sign-in item for `plugin:research-loop:research`.
4. In the browser, sign in with **your own Research Loop account** and approve the connection.
5. In a new conversation, type `/research-loop:brief`, or ask: "Check my Research Loop account and the projects I can reach."

Use the `claude ...` commands in an ordinary terminal and `/mcp` in the Claude Code conversation input. When the Claude app has a connector at the same address, Claude Code uses only the plugin's connection. [Claude Code plugin guide](https://code.claude.com/docs/en/discover-plugins)

## 4. Codex · Gemini CLI · VS Code plugin

### Install from the interface

1. In the Codex extension for VS Code, open **Plugins → Add plugin marketplace**. Menu names may differ between versions.
2. Fill in the three fields below.

| Field | Value |
| --- | --- |
| Source | `https://github.com/jeongseokO/Research-Loop-Plugin.git` |
| Git ref | `codex/public-release` |
| Sparse path | **Leave empty** |

3. In the marketplace you added, choose **Research Loop** (the green loop icon) and install it.
4. When the account window opens, sign in to Research Loop, check the AI's name and permissions, and approve.
5. Reopen Codex and, in a **new conversation**, ask: "Check my account connected to Research Loop and the projects I can reach."

**Check the connection:** if your name and the projects you expect appear, you're set. If a team project is missing, see "Project access" below.

### Install from a terminal

Instead of the interface, run these in a terminal where a Codex CLI with plugin support is installed. You don't need both.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop@research-loop
```

If no sign-in window opens, connect with the command below. The plugin's server is named `research-loop-plugin`.

```sh
codex mcp login research-loop-plugin --scopes email --oauth-client-registration dcr
```

**On a remote server (SSH, VS Code Remote):** install and sign in on the server where Codex runs. The server has no browser, so sign in with `--no-browser`.

```sh
codex mcp login research-loop-plugin --no-browser --scopes email --oauth-client-registration dcr
```

Open the printed address in your own computer's browser and approve. The browser then fails to load an address that starts with `127.0.0.1`: copy that whole address and paste it into the server's terminal to finish signing in. No port forwarding is needed.

For the install format and commands, see the [OpenAI plugin docs](https://developers.openai.com/plugins/build/plugins); for remote connections and OAuth, the [Codex MCP docs](https://learn.chatgpt.com/docs/extend/mcp?surface=cli).

### Gemini CLI

1. Install the extension in a terminal where the Gemini CLI is installed.

```sh
gemini extensions install https://github.com/jeongseokO/Research-Loop-Plugin
```

2. Restart Gemini CLI and run `/mcp auth research-loop` in the conversation input to sign in with your own account.
3. In a new conversation, type `/research-loop:brief`, or check your account and projects. [Gemini CLI extensions guide](https://geminicli.com/docs/extensions/)

## 5. MCP only, without the plugin

If you already connected with the plugin, skip this step. With MCP alone you can read and edit research pages, but the plugin's guidance and local figure-making scripts are not installed. The connector in the Claude apps is the one in section 2.

**Server address · Streamable HTTP**

```text
https://airesearchloop.com/mcp
```

### Codex

1. Add the server in a terminal where the Codex CLI is installed.

```sh
codex mcp add research-loop --url https://airesearchloop.com/mcp
codex mcp login research-loop --scopes email --oauth-client-registration dcr
```

2. Approve the Research Loop account connection in the browser.
3. In a new conversation, check your account and projects. The direct connection's server is named `research-loop`, distinct from the plugin's `research-loop-plugin`.

### Claude Code

1. Run this in a terminal.

```sh
claude mcp add --transport http --scope user research-loop https://airesearchloop.com/mcp
```

2. In Claude Code's `/mcp`, choose Research Loop and sign in.
3. Check that your own account and projects appear. [Claude Code MCP guide](https://code.claude.com/docs/en/mcp)

### Gemini CLI

1. Run this in a terminal.

```sh
gemini mcp add -s user --transport http research-loop https://airesearchloop.com/mcp
```

2. Sign in with `/mcp auth research-loop` in the Gemini CLI conversation and check your own account and projects.

### Antigravity

1. Add the server below under `mcpServers` in `~/.gemini/config/mcp_config.json`.

```json
{
  "mcpServers": {
    "research-loop": {
      "url": "https://airesearchloop.com/mcp"
    }
  }
}
```

2. Sign in to Research Loop under MCP Servers in Antigravity and check your own account and projects.

### Other MCP tools

1. Add a new remote connection in the tool's connector or MCP settings. Whether that menu is offered depends on your plan and your organization's policy.
2. Enter **Research Loop** as the name and the address above as the server. If you are asked for a transport, choose **Streamable HTTP**.
3. Press connect or sign in, and sign in with your Research Loop account. Don't put the app's address or the GitHub repository address in the MCP server field.
4. Check your account and the projects you can reach. Only tools without OAuth use the API key steps below. In tools that support MCP Apps, the Research Loop panel opens too.

## 6. Project access

1. Open **AI connections** in the Research Loop web app.
2. Find the AI you just connected and check its access to each project.
3. **Projects where you are the admin:** your AI can work there without asking.
4. **Projects you were invited to as a member or viewer:** press **Request access** on that AI. It can work there once the admin allows it. Accepting a person's invitation does not approve their AI.
5. After approval, ask the AI to check its project list again. You don't need a new key.

What the AI can actually do is bounded by **your permissions × your project role × the AI access that was approved**. An edit sent as a review request isn't applied until the admin or a member approves it. Claude uses the tools that only read right away and asks before running the others.

## 7. Only when you need an API key

If you connected with OAuth, skip this step. The key here is not an OpenAI or Anthropic API key: it is **a key for reaching Research Loop**.

1. In the web app, open **AI connections → API key · compatible connection**.
2. Choose the AI's name, the client, the permissions it needs and an expiry, then issue the key.
3. The key is shown only once: keep it in your own secure secret store. Don't paste it into chats, notes or Git repositories.
4. On the same screen, press **Copy settings** for the tool you use. The default environment variable is `RESEARCH_LOOP_API_KEY`.
5. Put the copied settings in that tool's MCP configuration, and provide the key through that environment variable **where the AI runs**. Don't write the key into a settings file in plain text. VS Code may not pick up environment variables set in another terminal.
6. Restart the tool, check the connection, then request access to the projects you need.

If a key was exposed, or you no longer use an AI, remove it with **AI connections → Delete AI** and recreate only the connections you need. Once deleted, that AI connection stops working.

## 8. Updates and staying signed in

You don't fetch new versions yourself.

- **The Claude apps** check the marketplace a plugin came from for new versions. To get one at once, press **Update** on the marketplace in **Customize → Plugins**. New conversations use the new guidance.
- **Codex** checks the marketplace when it starts and moves the plugin to the new version. A Codex that was already open uses it once you reopen it (in VS Code, reload the window). If it doesn't change, update Codex itself.
- **Claude Code** needs auto-update turned on once: in a conversation, `/plugin` → Marketplaces → research-loop → Enable auto-update. A plugin that came with your Claude account follows the Claude app's version and changes the next time Claude Code starts.
- **Gemini CLI** moves to the new version when you run `gemini extensions update research-loop` in a terminal and reopen it.

Don't uninstall and reinstall the plugin to update it: a reinstall means signing in again. A plugin installed from a local folder (`research-loop@personal`) doesn't update by itself, so move it once to the marketplace install above.

When you sign in again, pick the AI you were using under **Connect as** on the approval screen. Its name, permissions and project approvals carry over. Choosing **New AI** adds one more connection to **AI connections**.

Signing out of the website keeps your AI connections. Changing your password or deleting a connection under **AI connections** ends them; then sign in again in that environment.

## 9. Live connection: answered the moment you send from the website

Research Loop Live delivers requests from the website or a phone to the AI you select. First connect Claude Code, Codex or Gemini CLI to Research Loop on the computer that holds the project folder. For remote work, follow the steps below on that server. **Settings → AI connections** on the website shows the same steps and marks the ones that are done.

### Step 1. Install Research Loop Live

**Claude Code.** Open `/plugin` in a conversation and install Research Loop Live. From a terminal:

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop-live@research-loop
```

**Codex.** Open `/plugins` in a conversation and install Research Loop Live, then allow Research Loop Live in `/hooks`. Codex asks again when the plugin's scripts change. To install from a terminal:

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop-live@research-loop
```

**Gemini CLI.** Install the extension in section 4 first, then install the Research Loop Live extension from a terminal.

```sh
gemini extensions install ~/.gemini/extensions/research-loop/plugins/research-loop-live/gemini
```

### Step 2. Reopen the AI client

The listener starts when a session of the AI client starts, so a window opened before installing does not listen. Quit the AI client fully and open it again. In about a minute, **Listening** appears in **Settings → AI connections** and beside the AI in the chat composer. It takes no request in its first minute after opening.

### Step 3. Pair a device (to allow from the website)

To answer from the website what the AI would have asked at the terminal, pair that device with the computer once.

1. Type `/research-loop-live:pair` in Claude Code or Gemini CLI, or `$research-loop-live:pair` in Codex.
2. Open the link it prints on the laptop or phone you will allow from, within a day.
3. Press **Pair with a passkey** and confirm with Face ID, a fingerprint or a PIN.
4. Pairing finishes when the listener on the computer picks it up, usually within a minute, and the website says **Pairing complete**.

Pairing finishes while that computer is listening. In Claude Code and Gemini CLI the pair command turns listening on first if it is off. In Codex, pair after step 2. If the website says **The computer has not picked it up yet**, reopen the AI client on that computer; within the link's day it picks the pairing up then.

### Step 4. Keep listening with the terminal closed (optional)

In **Settings → AI connections**, turn on **Keep listening on this computer after closing the terminal** for that computer. You can close your laptop while the computer stays awake and online. After the computer or server restarts, reopen the AI client once.

### Good to know

- Claude Code, Codex or Gemini CLI on that computer has to be connected to Research Loop as described above, and Node 18 or later is needed. On Windows, Claude Code needs Git for Windows.
- It answers with your own subscription. It does not turn on in a CLI signed in with an API key.
- It works in the project's folder, with the permissions you set in that CLI. It learns each project's folder as you use Research Loop on that computer.
- For Claude Code, the website's AI menu can choose the permission mode its turns start in (as the CLI is set, accept edits, or auto mode). A mode that acts without asking is signed by a device paired to that computer.
- What the CLI would ask you at the terminal is asked in the website's conversation instead. With no answer in ten minutes, it declines. After you allow, it does not ask again for eight hours.
- In **Settings → AI connections**, set the number of simultaneous sessions for each computer to 1, 2, 3, 5, 8 or unlimited. The default is three. Queued requests begin as slots become available. You stop the listener there too.
- Cancelling a request on the website stops its answer within a few seconds.
- It writes nothing into your conversation. What it did is in `live-claude.log`, `live-codex.log` or `live-gemini.log` in the data folder. For Claude Code that is `~/.claude/plugins/data/research-loop-live-research-loop/`, and for Gemini CLI `~/.research-loop/live/`.
- The conversation shows the latest activity. A percentage appears when the Agent reports progress. With the default settings, work continues past 30 minutes.

**Troubleshooting.** Try the pairing command inside your AI client. An old Node installation reports its version and executable. If MCP authentication fails, sign in to Research Loop in the client on the same server. For more detail, this optional diagnostic checks each stage.

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude
```

**Turning it on by hand, without the plugin.** It listens while the window that runs the line below stays open, and Ctrl+C stops it.

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - claude
```

In both lines, write `codex` or `gemini` in place of `claude` for that tool. To answer by hand with a CLI signed in with an API key, add `--allow-api` at the end of the line (this is billed). In Windows PowerShell, use `curl.exe` in place of `curl`.

## 10. When it doesn't connect

| Symptom | Check first |
| --- | --- |
| The plugin isn't in the marketplace | Repository address and Git ref → leave Sparse empty → refresh the marketplace |
| No plugin menu or command | Whether your Claude, Codex or Claude Code version supports plugins, and your organization's policy. If not supported, connect MCP only |
| Claude shows a lightning-bolt icon for the connector | It is an old connector whose address ends in `supabase.co`. Remove it, add `https://airesearchloop.com/mcp` again, and pick the AI you were using on the approval screen |
| Claude refuses the connection or asks how to register | Check that the address matches the one above to the letter (no `/` at the end) → choose **Register automatically** |
| The panel doesn't open in Claude | Ask again in a new conversation and choose **Allow** when Claude asks about the panel. If your organization's policy blocks MCP Apps, you see the answers in the conversation only |
| No projects after signing in | The account you signed in with → the person's project invitation accepted → that AI's project access approved, in that order |
| An edit didn't take effect | Whether the AI sent a review request rather than "applied" → check the request in Notifications |
| `instructions_required` | Have the AI read the current project's working guidelines again, then retry only what is still needed |
| Service account connection settings missing | A problem with how the service is run. Don't ask users for Supabase settings or repeated keys: contact the administrator |
| Asked to sign in again | Whether you changed your password or deleted the connection under AI connections → sign in again in that environment (`--no-browser` on a remote server) and pick the AI you were using on the approval screen |
| Sign-in ends with `Address in use (os error 98)` | Another program holds the port that receives the sign-in. If your config fixes `mcp_oauth_callback_port`, see who holds that port with `ss -ltnp`, and sign in on another port this once: `codex -c mcp_oauth_callback_port=5556 mcp login research-loop-plugin --no-browser` |
| The same AI appears several times in AI connections | Those connections were approved as **New AI** when signing in again. Delete the ones you don't use under AI connections, and pick the AI you were using next time |
| Old guidance or icon keeps showing | Reopen Claude, Codex or Claude Code and start a new conversation. An existing conversation may keep its old guidance. In Claude Code, check that auto-update is on |
| The live connection doesn't turn on | Check that you opened Claude Code or Codex anew after installing the plugin, and that Codex has it allowed in `/hooks`. The reason is in `live-claude.log` or `live-codex.log` in the plugin's data folder. Find the step that stops with the `check` line of section 9. Check that Node is 18 or later |
| It is on, but a request says “Not connected” | The AI the request went to and the AI that listens are different connections. Press the AI's name in the box, choose the one marked “Listening” and ask again, or press the ⓘ beside “Not connected” and install the plugin where the AI the request went to runs |

When you contact us, say which tool and version you used, the step that failed and the error message. Don't send API keys, OAuth tokens, passwords or unpublished research. [Contact support](mailto:jeongseok0112@gmail.com)
