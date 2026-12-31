# Connecting your AI

Choose **one AI client** to start. For example, to find your reading notes in Codex, check the project name in section 1 and connect Codex in section 4. Once you see that project in a new conversation, you can start asking questions.

| What you want to do | Where to start |
| --- | --- |
| Read and edit research pages in your AI client | Section 1, then the section for your client (2–5) |
| Request access to a missing team project | Section 6, Project access |
| Ask the AI on your computer a question from Research Loop | Connect your client, then enable Live in section 9 |
| Approve commands from your phone | Enable Live, then pair a device in section 9 |

## 1. Before you start

### Open the project you want to use

1. Sign in to [Research Loop](https://airesearchloop.com/) with **your own account**. Each teammate connects separately.
2. Create a project or accept a team invitation. Open the project you plan to use and check its name.

> **Check** Make sure the project opens on the website. If you opened “Paper reading,” for example, look for that name in the project list your AI shows you after setup.

### Choose your client and computer

Sign in to your AI client on the computer where you work. If you run the client over SSH, run the installation commands in **the server’s terminal**.

- For Claude on the web, desktop, mobile or Cowork, go to **section 2**.
- For Claude Code, go to **section 3**.
- For Codex CLI, the Codex extension in VS Code or Gemini CLI, follow just your client’s instructions in **section 4**.
- For Antigravity or a connection without a plugin, go to **section 5**.

> **Check** If you can sign in to Research Loop in a browser and approve the connection, skip API key setup. One connection can reach multiple projects you’ve authorized.

## 2. Claude (web, desktop, mobile, Cowork)

Add the **connector** to open research pages in Claude. Install the **plugin** as well if you want guidance and commands for reading and recording research. The menus you see depend on your plan and organization’s policies.

### Add the connector

1. In Claude, open [**Customize → Connectors**](https://claude.ai/customize/connectors) and select **Add custom connector**.
2. Name it **Research Loop**. Paste the line below into the remote MCP server address field. If Claude asks how to register, choose **Register automatically**.

```text
https://airesearchloop.com/mcp
```

3. Select **Connect** and sign in to Research Loop. If you’re reconnecting, select the existing AI under **Connect as** to keep its name, permissions and project approvals.
4. Review the permissions and approve the connection. In a new Claude conversation, ask “Open the Research Loop panel.” If prompted, select **Allow** to display it.

> **Check** Once you see the list of records in the panel, try asking for a project by name. For example, “Show the latest records in Paper reading.” If a team project is missing, see section 6.

You can reuse this connection in Claude on desktop and mobile, and in Cowork. The panel is the same one you’ll find in the Research Loop app in ChatGPT. Use it to view and edit pages, tables and charts, diagrams, equations, tasks, schedules, saved presentations and AI collaborations. Choose **Open site ↗** for attachments, the calendar and team settings.

### Install the plugin

1. In Claude, open [**Customize → Plugins**](https://claude.ai/customize/plugins) and select **Add → Add marketplace**.
2. Enter `jeongseokO/Research-Loop-Plugin` and install **Research Loop** from that marketplace.
3. If you already connected above, keep that connection. If you installed the plugin first, sign in and approve the connection from its **Connectors** tab.

> **Check** You’re ready when Research Loop appears in your plugins and you can read project records in a new conversation. If you also use Claude Code with this account, sign in there using section 3.

## 3. Claude Code

If you installed the plugin in the Claude app, reopen Claude Code with **the same Claude account**. If a running session shows `Plugins changed`, type `/reload-plugins` in the conversation. Continue with **Sign in to Research Loop** below.

### Install the plugin from a terminal

Follow this step only if you haven’t installed the plugin in the Claude app or you use Claude Code with an API key. Run these two commands in order in **the terminal where you use Claude Code**, then restart Claude Code.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop@research-loop
```

> **Check** Type `/mcp` in the Claude Code conversation. If `plugin:research-loop:research` is missing from the list, see the [Claude Code plugin guide](https://code.claude.com/docs/en/discover-plugins).

### Sign in to Research Loop

1. In the **Claude Code conversation**, open `/mcp` and choose the sign-in option for `plugin:research-loop:research`.
2. In the **browser**, sign in with your Research Loop account and approve the connection. If the Claude app has a connector at the same address, Claude Code uses only the plugin connection.
3. In a new conversation, ask “Which Research Loop account am I using, and which projects can I access?”

> **Check** Once you see your account and projects, try `/research-loop:brief` for a research update. For missing projects, go to section 6. To ask questions from the website, go to section 9.

## 4. Codex CLI · VS Code · Gemini CLI

Install the Codex plugin **once, from either the terminal or VS Code**. If Codex runs on a server, follow **Sign in on a remote server** after installation. For Gemini CLI, skip to **Gemini CLI** at the end of this section.

### Install with Codex CLI

**No VS Code extension is required.** Run these commands one at a time in the terminal where you use Codex. If the plugin is already installed, skip to sign-in.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop@research-loop
```

If your CLI doesn’t recognize `codex plugin`, update Codex CLI or use the direct MCP connection in section 5.

**To sign in on your computer**, check your Research Loop account and permissions in the browser and approve the connection. Run the following command only if the sign-in window didn’t open. **If you’re connected over SSH**, skip this command and sign in using the next instructions.

```sh
codex mcp login research-loop-plugin --scopes email --oauth-client-registration dcr
```

Reopen Codex and ask in a new conversation, “Which Research Loop account am I using, and which projects can I access?”

> **Check** If you see your account and projects, you’re ready. If only a team project is missing, request access in section 6. You don’t need to add the MCP server again.

### Sign in on a remote server (SSH)

Run this in **the terminal on the server** where you installed the Codex plugin. Keep the terminal open until sign-in finishes.

```sh
codex mcp login research-loop-plugin --no-browser --scopes email --oauth-client-registration dcr
```

1. Open the address from the terminal in **a browser on your computer** and approve the connection.
2. When the address changes to `127.0.0.1`, copy the entire new address, even if the page fails to load.
3. Paste it **only into the server terminal where you started sign-in** and press Enter. The address contains sign-in information. Keep it out of chats and messages. You don’t need port forwarding.

> **Check** Once the server terminal confirms sign-in, reopen Codex on that server and ask for your projects in a new conversation. For connection errors, see section 10.

For details, see the [OpenAI plugin guide](https://developers.openai.com/plugins/build/plugins) and [Codex MCP sign-in guide](https://learn.chatgpt.com/docs/extend/mcp?surface=cli).

### Install in VS Code

1. In the Codex extension for VS Code, open **Plugins → Add plugin marketplace**. Menu names may vary by version.
2. Fill in these fields and add the marketplace.

| Field | Value |
| --- | --- |
| Source | `https://github.com/jeongseokO/Research-Loop-Plugin.git` |
| Git ref | `codex/public-release` |
| Sparse path | **Leave empty** |

3. Install **Research Loop** from the new marketplace.
4. In the account window, sign in to Research Loop, check the AI’s name and permissions, then approve.
5. Reopen Codex and ask in a new conversation, “Show my Research Loop account and projects.”

> **Check** You can start work when the list includes the project you opened on the website. If a team project is missing, check access in section 6.

### Gemini CLI

1. Install the extension in **the terminal** where you use Gemini CLI.

```sh
gemini extensions install https://github.com/jeongseokO/Research-Loop-Plugin
```

2. Restart Gemini CLI and enter `/mcp auth research-loop` in **the conversation**. Sign in to Research Loop in your browser and approve the connection.
3. In a new conversation, enter `/research-loop:brief` or ask for your project list.

> **Check** Once you see your project, you’re connected. See section 6 for a missing team project or the [Gemini CLI extensions guide](https://geminicli.com/docs/extensions/) for installation help.

## 5. MCP only, without the plugin

To connect without a plugin, add the Research Loop server in your client’s **MCP settings**. You can read and edit research pages. This setup omits the plugin’s guidance and local figure-making scripts.

If you’ve already connected through a plugin, go to section 6. For the Claude app, add the connector in section 2. Otherwise, choose **one tool** below. When asked for the server address, enter this line.

```text
https://airesearchloop.com/mcp
```

### Codex

1. In the terminal where you use Codex, add the server and start sign-in. This direct connection uses the server name `research-loop`. The plugin in section 4 uses `research-loop-plugin`.

```sh
codex mcp add research-loop --url https://airesearchloop.com/mcp
codex mcp login research-loop --scopes email --oauth-client-registration dcr
```

2. In the browser, check your Research Loop account and permissions and approve the connection.

> **Check** In a new Codex conversation, ask “Which Research Loop projects can I access?” If a team project is missing, go to section 6.

### Claude Code

1. Run this command in a terminal.

```sh
claude mcp add --transport http --scope user research-loop https://airesearchloop.com/mcp
```

2. In the Claude Code conversation, open `/mcp`, select Research Loop and sign in.

> **Check** In a new conversation, ask for your account and projects. If the server is missing, see the [Claude Code MCP guide](https://code.claude.com/docs/en/mcp).

### Gemini CLI

1. Run this command in a terminal.

```sh
gemini mcp add -s user --transport http research-loop https://airesearchloop.com/mcp
```

2. In the Gemini CLI conversation, enter `/mcp auth research-loop` and sign in.

> **Check** Ask for your projects in a new conversation. If the account is right but your project is missing, go to section 6.

### Antigravity

1. Open `~/.gemini/config/mcp_config.json`. If `mcpServers` already exists, keep the other servers and add only the `research-loop` entry shown below.

```json
{
  "mcpServers": {
    "research-loop": {
      "url": "https://airesearchloop.com/mcp"
    }
  }
}
```

2. In Antigravity, open **MCP Servers** and sign in to Research Loop.

> **Check** Ask for your Research Loop account and projects in a new conversation. Look for the same names you saw on the website.

### Other MCP tools

1. Add a remote connection in the tool’s **connector** or **MCP settings**. Menus may vary by plan and organization policy.
2. Name it **Research Loop** and enter the server address at the start of this section. Choose **Streamable HTTP** as the transport.
3. Select **Connect** or **Sign in** and sign in to Research Loop. Go to section 7 only if the tool doesn’t support browser sign-in (OAuth).

> **Check** Ask for a list of projects and look for yours. If the tool supports MCP Apps, you can also open the Research Loop panel.

## 6. Project access

Use this section when a project opens on the website but your AI can’t find it. If you joined by invitation, you also need to request access for your AI.

### Check access for this project

1. In Research Loop, open **the project you want to use** and go to **Settings → AI connections**.
2. Select the AI you just connected and check **Access to this project**.

| Status | What to do |
| --- | --- |
| Approved automatically | You’re the project admin. You can start work. |
| Allowed | An admin has approved access. Try a new conversation. |
| No access | If you’re a member or viewer, select **Request access**. |
| Awaiting approval | Tell the admin which AI you requested access for. |

> **Check** When the status changes to **Awaiting approval**, the admin has your request. On the same screen, the admin can open **Team AI access**, verify the teammate and AI names, and select **Approve**.

### Try reading a record

Start a new conversation in your AI client. Try “Show the latest record titles in Paper reading,” using your own project’s name. You don’t need a new key.

> **Check** If you see the records, the basic connection is ready. For an empty project, check that the project name appears in the list. To send work from the website, go to section 9.

If you can read but can’t edit, check **AI permissions** and your project role. Within an approved project, both must allow the action. For example, if you’re a viewer, your AI can only read. Edits sent for review take effect after an admin or member approves them. Claude uses read-only tools immediately and asks before running other tools.

## 7. Only when you need an API key

Create a **Research Loop access key** only if your tool doesn’t support browser sign-in (OAuth). Keep OpenAI and Anthropic API keys out of this setup.

### Create and store a key

1. In Research Loop, open **Settings → AI connections → Connect an AI → API key (compatible connection)**.
2. Give the AI a recognizable name, choose the client and set the permissions and expiry. For a tool that only looks up records, choose **Read-only**.
3. Select **Create API key** and save the key in a secure secret store. You’ll see it only once. Keep it out of chats, notes and Git repositories.

> **Check** Before closing the window, make sure you can retrieve the key from your secret store.

### Provide the key to your tool

1. On the same screen, expand the settings for your tool, select **Copy** and paste them into the tool’s MCP configuration.
2. Provide the key through the `RESEARCH_LOOP_API_KEY` environment variable **where the AI runs**. Keep the key out of plain-text settings files. VS Code may not see environment variables set in another terminal.
3. Restart the tool and ask for your Research Loop account and projects in a new conversation.

> **Check** If the account matches, the key works. For a missing project, request access for that AI in section 6.

If a key was exposed or you no longer use a connection, select the AI’s name in **AI connections** and choose **Remove connection**. The connection stops working immediately. Recreate only the connections you still need.

## 8. Updates and staying signed in

**Check just the client that receives website requests on your work computer.** Over SSH, use the same server and account. Research Loop reads your projects. Research Loop Live receives requests from the website. Check both installed versions and the version of Live actually running.

**Find the public versions.** All three clients use the `codex/public-release` branch of the [public repository](https://github.com/jeongseokO/Research-Loop-Plugin/tree/codex/public-release). Read `version` in both files for your client at the latest commit. The website version and local cache can differ.

- **Codex** · `plugins/research-loop/.codex-plugin/plugin.json`, `plugins/research-loop-live/.codex-plugin/plugin.json`
- **Claude Code** · `plugins/research-loop/.claude-plugin/plugin.json`, `plugins/research-loop-live/.claude-plugin/plugin.json`
- **Gemini CLI** · `gemini-extension.json`, `plugins/research-loop-live/gemini/gemini-extension.json`

**Check the installed versions.** Start with the list for your client below. Update an installed item only when its public version is newer. Keep the client and listener running during active work. The `env` prefix skips shell aliases. In Windows PowerShell, omit `env` and use the actual executable.

### Codex

```sh
env codex --version
env codex plugin list
```

1. In `/plugins`, check the installed versions of Research Loop and Research Loop Live. For a Git marketplace installation, finish your work, quit Codex completely and reopen it. Codex checks for updates on startup. In VS Code, reload the window.
2. Verify the versions in `/plugins`, review and approve changed Live hooks in `/hooks` and start a new conversation.

### Claude Code

```sh
env claude --version
env claude plugin list
env claude plugin marketplace list
```

**If you installed through your Claude account**, update in the Claude app below and reopen Claude Code. Avoid installing another copy from the terminal.

**If you installed from the terminal**, check both plugin versions and installation scopes in `/plugin`. When a newer release is available, refresh this marketplace first.

```sh
env claude plugin marketplace update research-loop
```

Check the installed list again. Run only the command for each outdated plugin in its existing scope.

**Research Loop**

```sh
env claude plugin update research-loop@research-loop
```

**Research Loop Live**

```sh
env claude plugin update research-loop-live@research-loop
```

> **Check** Verify both versions in `/plugin`. The existing listener may still be running after `/reload-plugins`. Once work finishes, start a new interactive Claude Code session on the same server to trigger the Live startup hook.

For future automatic updates, turn on `/plugin` → Marketplaces → research-loop → Enable auto-update. [Claude Code update instructions](https://code.claude.com/docs/en/plugins/install#update-plugins-now)

### Claude apps

Under **Customize → Plugins**, open the marketplace where you installed Research Loop and press **Update**. Updates in a web or mobile app leave a separately installed Claude Code listener on an SSH server unchanged.

> **Check** Ask about your Research Loop projects in a new conversation and look for the project you were using.

### Gemini CLI

```sh
env gemini --version
env gemini extensions list
```

**Check the base extension first.** Research Loop from section 4 contains the Live scripts and the source for the Live extension. If the base extension is outdated, update it first.

```sh
env gemini extensions update research-loop
```

**Check Live separately.** Section 9 installs a copy from a folder inside the base extension. If the source is current but the installed copy is older, update the copy below. Skip this step for an `extensions link` installation, which follows its source directly.

```sh
env gemini extensions update research-loop-live
```

> **Check** Run `env gemini extensions list` again to verify both installed versions. Review any hook or permission changes yourself. If a version stays behind, check the source path and whether your CLI supports updating it. Reopen Gemini CLI when work finishes. [Gemini CLI extension instructions](https://geminicli.com/docs/extensions/reference/)

### Stay signed in

- Keep the plugin installed during updates. Reinstalling may require signing in again. A local installation of `research-loop@personal` does not update automatically. Check its original source.
- Signing out of the website keeps AI connections active. If you changed your password or deleted a connection, sign in again on the affected computer.
- When approving access again, choose the existing AI under **Connect as** to keep its name and project permissions. **New AI** creates another connection.

## 9. Live connection: answered the moment you send from the website

**Start on the computer with your research files.** If you work over SSH, sign in to that server under your usual account. First check that Claude Code, Codex or Gemini CLI can see your project. If you work only in the AI client, you can stop here.

**To ask an AI to check your setup**, open **Settings → AI connections → Update Live and check the connection**, choose your client and press **Copy request for AI**. Paste it into that CLI on your work computer. With automatic detection, the request asks the AI to check only the current CLI and to ask first if the host is unclear.

### Install the listener

Run `node -v` in your terminal. Live requires Node 18 or later. [Gemini CLI](https://geminicli.com/docs/get-started/installation/) requires Node 20 or later. For an older version, skip to **Diagnose in the terminal** below. If Live is already installed, check versions in section 8 and go to **Reopen your AI client**.

**Codex** users can install Research Loop Live from `/plugins` in a conversation or run these commands in the terminal.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop-live@research-loop
```

**Claude Code** users can install it from `/plugin` in a conversation or run these commands in the terminal. On Windows, install Git for Windows first.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop-live@research-loop
```

**Gemini CLI** users should install the base extension from section 4 first, then run this on the same computer.

```sh
gemini extensions install ~/.gemini/extensions/research-loop/plugins/research-loop-live/gemini
```

> **Check** Look for Research Loop Live in your client’s plugins or extensions. Skip installation commands for other clients.

### Reopen your AI client

1. Finish any work in progress, quit the client completely and reopen it.
2. In Codex, allow Research Loop Live in `/hooks`. Codex may ask again when the scripts change.
3. Start a new conversation. After about a minute, look for your computer in **Settings → AI connections** on the website.

> **Check** The computer shows **Listening**. If it doesn’t, go to **Diagnose in the terminal** below.

### Pair a device

To approve commands from a phone or laptop, pair a device you control. Skip ahead if you already paired it.

1. In the **AI conversation on your work computer**, enter `$research-loop-live:pair` for Codex or `/research-loop-live:pair` for Claude Code and Gemini CLI.
2. Within one day, open the link **on the device you’ll use for approvals**. Sign in with the same Research Loop account if prompted.
3. Press **Pair with a passkey** and confirm with Face ID, a fingerprint or your PIN.

> **Check** Look for **Paired** and the computer’s name. If you’re still waiting after two minutes, see **Is pairing stuck?** in section 10.

### Select the listening AI

Open a new project conversation on the website. Press the AI’s name in the composer and choose the AI you just saw marked **Listening**. Ask a short question such as “What’s the name of this project?” If prompted for a passkey, review and approve the request.

> **Check** A reply in that conversation naming your project confirms that Live works. A successful `check` in the terminal confirms the diagnostic finished.

### Listen in the background

To keep receiving requests after closing your terminal, open **Settings → AI connections** and turn on **Keep listening on this computer when the terminal closes** for that computer. Keep it awake and online. Open your AI client once after a restart.

> **Check** The computer still shows **Listening** after you close the terminal. A manually started listener needs its terminal to stay open.

### Permissions and usage

Live uses your subscription by default. It learns the project folder as you use Research Loop on this computer. It follows your local Live and CLI settings until you choose a mode.

1. Open **Settings → AI connections**, expand your AI and find the computer under **My computer**. You can also open the same controls by selecting the model name in the conversation composer.
2. Choose **Run permissions** and press **Apply**. A device paired with this computer signs any choice other than the default.
3. Check the selected mode on the next request. Work in progress and your regular CLI settings stay unchanged. If the controls are missing, update Live on that computer using section 8.

**Codex** can handle repeated approval requests with **Auto-review**. Its built-in `auto_review` approves or declines eligible requests. Some actions still need your confirmation.

- Choose **Manual approval** to review requests for additional permissions yourself.
- **Read-only** blocks local file edits. Research Loop manages MCP access separately.
- Choose **Live default** to return to the Live settings on that computer.

**Claude Code** offers **As the CLI is set**, **Accept edits** and **Auto mode**. Even with **Accept edits**, Claude may ask before running a command. In **Auto mode**, Claude reviews the action and asks when needed.

> **Passkeys and command approvals** This browser can reuse your passkey verification for up to eight hours. You approve actions separately. **Allow once** covers one request. **Allow for this task** covers only the scope your CLI offers. Live declines requests left unanswered for ten minutes.

In **Settings → AI connections**, choose 1, 2, 3, 5, 8 or unlimited simultaneous sessions per computer. The default is three. Queued requests start when a slot opens. You can stop listening here too.

### Diagnose in the terminal

**In Bash on your Linux server**, check `node -v`. Run one of `type -P codex`, `type -P claude` or `type -P gemini` for your client to bypass aliases and find its executable on `PATH`. If it prints nothing or shows the wrong file, check again in a terminal where you can run that client.

**For an older Node version**, run `command -v nvm` and `command -v npx` to see which tools you have. If nvm is available, switch versions below and reopen your AI client from the same terminal. If you have only npx, go to **Listen temporarily with npx**.

```sh
nvm install 22 && nvm use 22
node -v
```

**Once your Node version meets the requirements**, choose one diagnostic command. `check` verifies CLI sign-in, the Research Loop connection, opening a session and waiting for a request, then exits. In Windows PowerShell, use `curl.exe` in place of `curl`.

**Codex**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check codex
```

**Claude Code**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude
```

**Gemini CLI**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check gemini
```

> **Check** Look for `Everything works. Run it without check to listen.` If a step failed, start with the first failure in section 10.

**To listen manually**, choose one command below after the diagnostic succeeds. Skip it if the same AI on this computer is already listening. Keep the terminal open and return to **Select the listening AI**. Press Ctrl+C to stop.

**Codex**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - codex
```

**Claude Code**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - claude
```

**Gemini CLI**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - gemini
```

If your CLI uses an API key, listening is disabled by default. To run it manually and accept API charges, add `--allow-api` after the AI name in both the diagnostic and listener commands.

### Listen temporarily with npx

On a server with **an older Node, npx and no nvm**, test the client you use. Each command uses Node 22 for its own duration. The first run may download a package.

**First, check the temporary Node version.**

```sh
npx -p node@22 -c 'node -v'
```

If the version begins with `v22`, **run only your client’s diagnostic**.

**Codex**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check codex'
```

**Claude Code**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude'
```

**Gemini CLI**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check gemini'
```

> **Check** When you see `Everything works. Run it without check to listen.` and the prompt returns, the diagnostic has finished. This command does not keep listening.

**Start a temporary listener only if needed.** Skip this command if the same AI on this computer is already listening.

**Codex**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - codex'
```

**Claude Code**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - claude'
```

**Gemini CLI**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - gemini'
```

> **Check** When you see `Listening.` leave this terminal open. Follow **Select the listening AI** on the website to verify a reply. Press Ctrl+C to stop.

**To switch to automatic listening**, see **Getting a Node error?** in section 10. npx leaves the environment that starts your AI client unchanged.

### Check listener activity

The website conversation shows recent activity. A percentage appears only when the AI reports progress. With default settings, work continues past 30 minutes. Cancelling a request on the website stops its answer within a few seconds.

The listener keeps messages out of open CLI conversations. Check `live-codex.log`, `live-claude.log` or `live-gemini.log` in the plugin data folder. For Claude Code, look in `~/.claude/plugins/data/research-loop-live-research-loop/`. For Gemini CLI, look in `~/.research-loop/live/`.

**Check the running version.** Diagnosing or manually listening with the website’s `live.mjs` leaves the automatic listener unchanged. **Listening** means a listener recently checked for requests. Verify the version on the computer running it.

| Client | Automatic listener under your account | Lock in its data folder |
| --- | --- | --- |
| Codex | `live-auto.mjs run codex` | `live-codex.lock` |
| Claude Code | `live-auto.mjs run claude` | `live-claude.lock` |
| Gemini CLI | `live-auto.mjs run gemini` | `live-gemini.lock` |

Read `version` only if the process and lock agree on the PID and, on Linux, the PID namespace, and the lock was refreshed within 90 seconds. Otherwise report **unverified**. Keep raw lock contents, paths and credentials private. Let the current listener finish any work in progress before checking again.

## 10. When it doesn't connect

Start with the first step that failed. You can keep the AI connection and passkey you already have.

### Can’t see the plugin?

- **Missing menu or command** · Update the client and check whether your organization allows plugins. If plugins are unavailable, use the MCP connection in section 5.
- **Empty search results** · Compare the repository address and Git ref against the installation steps, leave the Sparse path empty and refresh the marketplace.
- **Old icon or guidance** · Follow section 8 in the app where you installed the plugin. Check automatic updates in Claude Code too.

> **Check** In a new conversation, ask which account is connected to Research Loop.

### Is sign-in stuck?

- **Browser error after approving over SSH** · Follow the `--no-browser` instructions in section 4. Paste the complete redirect address beginning with the local host `127.0.0.1` only into the terminal where you started sign-in.
- **`Address in use (os error 98)`** means the sign-in port is busy. If you fixed `mcp_oauth_callback_port` in your settings, use `ss -ltnp` to see which ports are in use. If 5556 is free, use it for this sign-in.

```sh
codex -c mcp_oauth_callback_port=5556 mcp login research-loop-plugin --no-browser
```

> **Check** Confirm sign-in finished in the terminal. When approving access again, pick the existing AI. If several connections have the same name, compare their project permissions before choosing one.

### Can’t connect Claude?

- **Lightning icon on the connector** · Check whether the old address ends in `supabase.co`. If it does, register `https://airesearchloop.com/mcp` as in section 2 and choose the existing AI on the approval screen.
- **Prompt for a registration method** · Check that the address has no trailing `/` and choose **Register automatically**.
- **Only the panel is missing** · Ask again in a new conversation and allow Claude to open the panel. If your organization blocks MCP Apps, you’ll see replies only in the conversation.

> **Check** Ask Claude about your project and confirm the name.

### Can’t see your project?

Check **your account → accepted project invitation → access approved for this AI** in order. A person’s AI connections can have different project permissions. To request access, see section 6.

> **Check** Ask that same AI to list your available projects again.

### Missing an edit?

- **Review request** · Read the proposed changes in Notifications and approve them if they look right.
- **`instructions_required`** · Ask the AI to read the current project’s working guidelines again, then retry only what remains.

> **Check** Open the original page and look for the change. Repeating the whole request may create duplicates.

### Getting a Node error?

**If `node: bad option` appears before `curl: (23)`**, Node may have exited before curl could pass along the download. Check `node -v` in the same terminal and try the nvm or npx path in section 9.

**If only npx works, or an older npm fails to run npx**, install [official Node.js](https://nodejs.org/en/download) 22 or later in your home directory for automatic listening, or ask your administrator. This also works if npx is missing.

When the default Node is too old, the startup hook checks for compatible versions in locations including `~/.research-loop/runtime/bin/node`. For a custom location, set `RESEARCH_LOOP_LIVE_NODE` to the absolute executable path in the environment that launches your AI client. Manual commands use the terminal’s `node`.

> **Check** Reopen the AI client and look for **Listening** on that computer in **Settings → AI connections**.

### Can’t find Codex?

The listener does not inherit shell aliases or functions. Check your client’s path with the Bash command in section 9. If it shows nothing or picks another file, put the directory containing the intended executable first on `PATH` and check that client’s version and installed list in section 8.

> **Check** Once you can see the client version and installed list without an alias, repeat the diagnostic in section 9.

### Did the check pass but no reply arrive?

- **The command exited after the diagnostic** · That’s expected. Reopen the AI client or run one manual listener command in section 9. Avoid starting duplicate listeners.
- **No Listening status** · Check your client’s Live installation in section 8. Check `/hooks` in Codex, `/plugin` in Claude Code or `env gemini extensions list` in Gemini CLI to verify it’s enabled. Compare against the listener log in section 9. For an MCP authentication error, sign back in to Research Loop in the AI client on the same computer.
- **Not connected under a request** · Press the name in the composer and choose a listening AI. To keep the original AI, press ⓘ and install Live where that AI runs.

> **Check** Send a short question in a new conversation on the website and look for the reply there.

### Is pairing stuck?

If you’re still waiting two minutes after registering a passkey, check `node -v` and the **Listening** status on the computer that created the link. Reopen the AI client if needed and press **Check again** on the existing pairing screen.

> **Check** The computer name next to **Paired** matches the computer you want to work on.

### Need more help?

Report missing service account connection settings to your administrator. There’s no need to issue replacement keys repeatedly.

When you [contact support](mailto:jeongseok0112@gmail.com), include the tool, version, first step that failed and error text. Keep API keys, OAuth tokens, sign-in links, passwords and unpublished research private.
