# Connecting your AI

Start with **one AI client**. Go to section 2 for Claude, 3 for Claude Code, or 4 for Codex and Gemini CLI. You can sign in to the plugin without creating an API key.

| What you want to do | What to set up |
| --- | --- |
| Read and edit pages from your AI client | Connect the client and check project access (sections 2–6) |
| Ask your AI a question from Research Loop | Then enable Live (section 9) |
| Approve commands from your phone | Pair that device after enabling Live (section 9, step 3) |

## 1. Before you start

1. Sign in to [Research Loop](https://airesearchloop.com/) with **your own account**. Create a project or accept an invitation.
2. Sign in to your AI client on the computer where you work. If you work on a remote server, run the installation commands in its terminal.
3. Follow the instructions for your client below. Once a new conversation shows the expected account and projects, the basic connection is ready.

Each teammate signs in separately. One AI connection can access multiple projects you have authorized.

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

## 4. Codex CLI · VS Code · Gemini CLI

### Install with Codex CLI

**No VS Code extension is required.** Run one line at a time in the terminal. If you installed the plugin through VS Code, skip to sign-in.

If your CLI does not recognize `codex plugin`, update Codex CLI or use the direct MCP connection in section 5.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop@research-loop
```

**Sign in** · Check the Research Loop account and permissions in the browser and approve the connection. Run this command only if the sign-in page did not open. The plugin’s server name is `research-loop-plugin`.

```sh
codex mcp login research-loop-plugin --scopes email --oauth-client-registration dcr
```

**Check the connection** · Reopen Codex and ask in a new conversation.

> Check my Research Loop account and list the projects I can access.

If the projects look right, you’re done. See section 6 for missing team projects. You don’t need to add the same MCP server again.

### Sign in on a remote server (SSH)

If Codex runs on a server, run this in the server’s terminal. Keep that terminal open until sign-in finishes.

```sh
codex mcp login research-loop-plugin --no-browser --scopes email --oauth-client-registration dcr
```

1. Open the address from the terminal in a browser on your computer and approve the connection.
2. When the address changes to `127.0.0.1`, the page may not load. Copy the entire new address.
3. Paste it **only into the terminal that started sign-in** and press Enter. The address contains sign-in details. Keep it out of chat and messages. No port forwarding is needed.

For the install format and commands, see the [OpenAI plugin docs](https://developers.openai.com/plugins/build/plugins); for remote connections and OAuth, the [Codex MCP docs](https://learn.chatgpt.com/docs/extend/mcp?surface=cli).

### Install in VS Code

Use this option to install from the interface. Skip it if you installed from the terminal.

1. In the Codex extension for VS Code, open **Plugins → Add plugin marketplace**. Menu names may differ between versions.
2. Fill in the three fields below.

| Field | Value |
| --- | --- |
| Source | `https://github.com/jeongseokO/Research-Loop-Plugin.git` |
| Git ref | `codex/public-release` |
| Sparse path | **Leave empty** |

3. In the marketplace you added, choose **Research Loop** and install it.
4. When the account window opens, sign in to Research Loop, check the AI's name and permissions, and approve.
5. Reopen Codex and, in a **new conversation**, ask: "Check my account connected to Research Loop and the projects I can reach."

**Check the connection:** if your name and the projects you expect appear, you're set. If a team project is missing, see "Project access" below.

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

**You can stop here if you only work in your AI client.** Install Research Loop Live to send requests from Research Loop on the web or your phone to the AI on your computer.

Check that Claude Code, Codex or Gemini CLI can see your project on that computer. If your CLI runs on a remote server, run the listener on that same server.

### Step 1. Install the listener

Run `node -v` **in the terminal**. Live requires Node 18 or later. If the default is older, Live looks for a compatible version on that machine. If it cannot find one, install the current LTS release and reopen your AI client.

**Claude Code** · Install Research Loop Live from `/plugin` in a conversation or run the following commands in the terminal.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop-live@research-loop
```

**Codex** · Install from `/plugins` in a conversation or run these commands in the terminal. Then open `/hooks` in Codex and allow Research Loop Live. Codex will ask again if its scripts change.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop-live@research-loop
```

**Gemini CLI** · Install the base extension from section 4, then run this in a terminal on the same computer.

```sh
gemini extensions install ~/.gemini/extensions/research-loop/plugins/research-loop-live/gemini
```

### Step 2. Reopen your AI client and check the connection

Quit the client and reopen it. The listener starts automatically with a new session. Allow about a minute before it can take requests.

Look for **Listening** in **Settings → AI connections**. Select that same AI in the chat composer and send a short question. A reply confirms Live is working.

### Step 3. Pair a device to approve commands remotely

Pairing lets you approve command requests from your computer on a phone or laptop. Pair only devices you control.

1. **In the AI conversation**, enter `$research-loop-live:pair` for Codex or `/research-loop-live:pair` for Claude Code and Gemini CLI.
2. Open the link **on the device you will use for approvals** within one day. If asked, sign in with the same Research Loop account.
3. Press **Pair with a passkey** and confirm with Face ID, a fingerprint or your PIN.
4. Once the listener confirms registration, look for **Paired** and the computer’s name.

**Still waiting after two minutes?** Check `node -v` and the **Listening** status on the computer where you created the link. Reopen the AI client and press **Check again** on the pairing screen. Keep the passkey you already registered.

### Step 4. Keep listening with the terminal closed (optional)

In **Settings → AI connections**, turn on **Keep listening on this computer when the terminal closes**. The computer must stay awake and online. After a restart, open the AI client once.

### Permissions and usage

- Claude Code on Windows requires Git for Windows.
- It answers with your own subscription. It does not turn on in a CLI signed in with an API key.
- It works in the project's folder, with the permissions you set in that CLI. It learns each project's folder as you use Research Loop on that computer.
- For Claude Code, the website's AI menu can choose the permission mode its turns start in (as the CLI is set, accept edits, or auto mode). A mode that acts without asking is signed by a device paired to that computer.
- What the CLI would ask you at the terminal is asked in the website's conversation instead. With no answer in ten minutes, it declines. After you allow, it does not ask again for eight hours.
- In **Settings → AI connections**, set the number of simultaneous sessions for each computer to 1, 2, 3, 5, 8 or unlimited. The default is three. Queued requests begin as slots become available. You stop the listener there too.
- Cancelling a request on the website stops its answer within a few seconds.

### Check listener activity

- It writes nothing into your conversation. What it did is in `live-claude.log`, `live-codex.log` or `live-gemini.log` in the data folder. For Claude Code that is `~/.claude/plugins/data/research-loop-live-research-loop/`, and for Gemini CLI `~/.research-loop/live/`.
- The conversation shows the latest activity. A percentage appears when the Agent reports progress. With the default settings, work continues past 30 minutes.

### Diagnose the connection in the terminal

This command is for Claude Code. For Codex, change the last word to `codex`. For Gemini CLI, use `gemini`. If MCP authentication fails, sign back in to Research Loop from the AI client on that server.

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude
```

### Run just the listener manually (optional)

To run without the plugin, use the command below. It listens while this terminal stays open. Stop it with Ctrl+C.

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - claude
```

Here, too, change the last word `claude` to match your client. If you authenticated the CLI with an API key, add `--allow-api` at the end. This incurs API charges. In Windows PowerShell use `curl.exe` in place of `curl`.

## 10. When it doesn't connect

| Symptom | Check first |
| --- | --- |
| Browser connection error after approving a remote sign-in | Follow the remote sign-in steps in section 4. Paste the full redirect address into the terminal that started sign-in. |
| Still waiting for the receiver after confirming the passkey | Check the receiver computer’s Node version in section 9. You can retry confirmation without creating another passkey. |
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
