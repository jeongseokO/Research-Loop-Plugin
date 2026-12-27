const activityJson = (value) => { try { return JSON.parse(value); } catch { return undefined; } };

export const ACTS = ['starting', 'thinking', 'reading', 'writing', 'answering', 'running', 'asking', 'reading-research', 'creating-page', 'editing-page', 'making-slides', 'checking-schedule'];
const earlier = { 'reading-research': 'reading', 'creating-page': 'writing', 'editing-page': 'writing', 'making-slides': 'writing', 'checking-schedule': 'reading' };
export const legacyAct = act => earlier[act] ?? act;

/** Research Loop's tools that only read, by their own names. Anything else called through its connection writes. */
const READS = /^(?:get|list|query|describe|search|find|read|open|who)_|^take_request$/;
/** What a called tool makes of the turn: `wrapped` is the tool named inside call_tool_read or call_tool_write. */
function toolAct(tool, wrapped) {
  const name = /^call_tool_(?:read|write)$/.test(tool) && typeof wrapped === 'string' ? wrapped : tool;
  if (name === 'answer_request') return 'answering';
  if (name === 'report_request_progress') return null;
  if (['get_research_page', 'get_research_brief', 'query_research_objects', 'list_page_versions'].includes(name)) return 'reading-research';
  if (name === 'create_research_object') return 'creating-page';
  if (['save_research_page', 'patch_research_page', 'save_literature_review'].includes(name)) return 'editing-page';
  if (['create_presentation', 'revise_slide'].includes(name)) return 'making-slides';
  if (name === 'get_my_planning_context') return 'checking-schedule';
  return tool === 'call_tool_read' || READS.test(name) ? 'reading' : 'writing';
}

/** What the CLIs' own tools make of a turn: a command runs, an edit writes, a search or a fetch reads. */
const CLAUDE_ACTS = { Bash: 'running', BashOutput: 'running', Edit: 'writing', MultiEdit: 'writing', Write: 'writing', NotebookEdit: 'writing', Read: 'reading', Glob: 'reading', Grep: 'reading', LS: 'reading', WebFetch: 'reading', WebSearch: 'reading' };
const CODEX_ACTS = { commandExecution: 'running', fileChange: 'writing', webSearch: 'reading' };

/**
 * What one line of a turn's output says the turn is on, or null when it says nothing of that. Claude Code prints
 * each step as a message, Codex's app-server as an item it starts and completes. Only the kind of step is read: a
 * Research Loop tool's name tells reading from writing from answering, the CLI's own tools say running, writing or
 * reading, and a result means the Agent is thinking again. What a step is on is stepNamed's. A line this does not
 * know changes nothing, so a CLI that prints something new costs the word on screen and no more.
 */
export function actOf(client, line) {
  const event = activityJson(line);
  if (!event || typeof event !== 'object') return null;
  if (client === 'claude') {
    if (event.type === 'system') return event.subtype === 'init' ? 'thinking' : null;
    const content = event.message?.content;
    if (event.parent_tool_use_id || !Array.isArray(content)) return null;
    if (event.type === 'user') return content.some((block) => block?.type === 'tool_result') ? 'thinking' : null;
    if (event.type !== 'assistant') return null;
    const call = content.findLast((block) => block?.type === 'tool_use' && typeof block.name === 'string');
    const tool = call && /^mcp__.+__([A-Za-z0-9_]+)$/.exec(call.name)?.[1];
    return tool ? toolAct(tool, call.input?.name) : CLAUDE_ACTS[call?.name] ?? null;
  }
  if (client === 'gemini') {
    const update = event.method === 'session/update' ? event.params?.update : null;
    if (!update || typeof update !== 'object') return null;
    if (update.sessionUpdate === 'agent_thought_chunk') return 'thinking';
    if (update.sessionUpdate === 'tool_call_update') return update.status === 'completed' ? 'thinking' : null;
    if (update.sessionUpdate !== 'tool_call') return null;
    const rawName = typeof update.name === 'string' ? update.name : typeof update.title === 'string' ? update.title : '';
    const mcpTool = /^(?:mcp__)?[A-Za-z0-9_-]*research[A-Za-z0-9_-]*__([A-Za-z0-9_]+)$/i.exec(rawName)?.[1];
    if (mcpTool) return toolAct(mcpTool, update.rawInput?.name);
    if (update.kind === 'execute' || rawName === 'run_shell_command') return 'running';
    if (update.kind === 'edit' || rawName === 'write_file' || rawName === 'replace') return 'writing';
    if (['read', 'search', 'fetch'].includes(update.kind)) return 'reading';
    return null;
  }
  const item = event.params?.item;
  if (event.method === 'turn/started' || (event.method === 'item/started' && item?.type === 'reasoning')) return 'thinking';
  if (event.method === 'item/started') return item?.type === 'mcpToolCall' && typeof item.tool === 'string' ? toolAct(item.tool, item.arguments?.name) : CODEX_ACTS[item?.type] ?? null;
  return event.method === 'item/completed' && (item?.type === 'mcpToolCall' || item?.type in CODEX_ACTS) ? 'thinking' : null;
}

// ── What the person watches while a turn of their own talk runs ───────────────────────────────────────────────────
// The CLI's app shows its words and its steps as they come, and so does the website, to the person alone: these go out
// as passing drafts and are kept nowhere. What a file or a page holds, and what a command printed, never leaves here.

/** The words of a step on one line, or nothing when they would show a credential. */
const stepWords = (text, length) => {
  const line = String(text ?? '').replace(/\s+/g, ' ').trim();
  return !line || sensitiveActivity(line) ? '' : line.length > length ? line.slice(0, length - 1).trimEnd() + '…' : line;
};
const stepNamed = (act, label, detail) => {
  const words = stepWords(label, 120);
  const more = typeof detail === 'string' && detail.trim() && !sensitiveActivity(detail) ? detail.trim().slice(0, 500) : '';
  return { act, ...(words ? { label: words } : {}), ...(more && more !== words ? { detail: more } : {}) };
};
const fileName = (path) => String(path ?? '').split(/[\\/]/).filter(Boolean).at(-1) ?? '';
const siteName = (url) => { try { return new URL(url).host; } catch { return ''; } };

/** One of Research Loop's own tools: the record or the folder it is on is told by its id, which the website knows by its name. */
function loopStep(tool, input) {
  const wrapped = /^call_tool_(?:read|write)$/.test(tool);
  const name = wrapped ? input?.name : tool, args = (wrapped ? input?.arguments : input) ?? {};
  if (['take_request', 'answer_request', 'report_request_progress'].includes(name)) return null;
  if (['who_am_i', 'get_guide', 'describe_tools', 'get_project_instructions'].includes(name)) return { act: 'preparing' };
  const act = toolAct(tool, name);
  const ref = [args.object_id, args.page_id, name === 'get_project_library' && String(args.key ?? '').replace(/^p:/, '')].find((id) => typeof id === 'string' && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(id));
  return { ...stepNamed(act === 'reading' ? 'reading-research' : act === 'writing' ? 'recording' : act, args.title ?? args.query), ...(ref ? { ref } : {}) };
}

const CLAUDE_STEPS = {
  Bash: (input) => stepNamed('running', input.description || input.command, input.command),
  Read: (input) => stepNamed('reading', fileName(input.file_path)),
  Edit: (input) => stepNamed('writing', fileName(input.file_path)),
  MultiEdit: (input) => stepNamed('writing', fileName(input.file_path)),
  Write: (input) => stepNamed('writing', fileName(input.file_path)),
  NotebookEdit: (input) => stepNamed('writing', fileName(input.notebook_path)),
  Glob: (input) => stepNamed('reading', input.pattern),
  Grep: (input) => stepNamed('reading', input.pattern),
  LS: (input) => stepNamed('reading', fileName(input.path)),
  WebSearch: (input) => stepNamed('searching', input.query),
  WebFetch: (input) => stepNamed('searching', siteName(input.url)),
  Task: (input) => stepNamed('helping', input.description),
  Agent: (input) => stepNamed('helping', input.description),
  Skill: (input) => stepNamed('using', input.skill),
};
const CODEX_STEPS = {
  commandExecution({ command, commandActions }) {
    const [first, ...more] = Array.isArray(commandActions) ? commandActions : [];
    if (first?.type === 'read' && !more.length) return stepNamed('reading', first.name || fileName(first.path), command);
    if (first?.type === 'search' && !more.length) return stepNamed('reading', first.query || fileName(first.path) || command, command);
    return stepNamed('running', command);
  },
  fileChange: ({ changes }) => stepNamed('writing', (Array.isArray(changes) ? changes : []).map((change) => fileName(change?.path)).filter(Boolean).join(', ')),
  webSearch: ({ query, action }) => stepNamed('searching', query || action?.query || siteName(action?.url)),
};

/**
 * One call of a CLI as the person reads it: the kind of step, and a few words that name what it is on (a file by its
 * name, a command by what it is for). Null for the CLI's own bookkeeping and for handing over the answer. `ours` is how
 * Research Loop's own connection is named: the prefix of its tools in Claude Code, its server in Codex.
 */
export function stepOf(client, call, ours) {
  if (client === 'claude') {
    const name = String(call?.name ?? ''), input = call?.input && typeof call.input === 'object' ? call.input : {};
    if (ours && name.startsWith(ours)) return loopStep(name.slice(ours.length), input);
    const [, server, tool] = /^mcp__(.+?)__(.+)$/.exec(name) ?? [];
    if (server) return stepNamed('using', `${server} · ${tool}`);
    return Object.hasOwn(CLAUDE_STEPS, name) ? CLAUDE_STEPS[name](input) : null;
  }
  if (call?.type === 'mcpToolCall') return call.server === ours ? loopStep(call.tool, call.arguments) : stepNamed('using', `${call.server} · ${call.tool}`);
  return Object.hasOwn(CODEX_STEPS, call?.type) ? CODEX_STEPS[call.type](call) : null;
}

const WATCHED_WORDS = 24_000, WATCHED_PARTS = 60;
/** What one turn has said and done so far, in the order it came: words, steps, and the words being said now. */
export function watched(now = Date.now) {
  const parts = [], steps = new Map();
  let words = '';
  return {
    say(piece) { if (words.length < WATCHED_WORDS) words = (words + piece).slice(0, WATCHED_WORDS); },
    /** What was being said is over: it stays, above what comes next. Returns it, unless it would show a credential. */
    rest() {
      const said = sensitiveActivity(words) ? '' : words.trim();
      words = '';
      if (said) parts.push({ said });
      return said;
    },
    step(id, step) {
      const part = { ...step, state: 'running', at: now() };
      steps.set(id, part);
      parts.push(part);
    },
    /** Another message was taken up here: what follows answers it too. */
    joined(id) {
      this.rest();
      parts.push({ asked: id });
    },
    /** What was said before the words being said now, and all of it as one text. */
    said: () => parts.flatMap(({ said }) => said ?? []),
    all: () => [...parts.flatMap(({ said }) => said ?? []), sensitiveActivity(words) ? '' : words.trim()].filter(Boolean).join('\n\n'),
    done(id, ok = true) {
      const part = steps.get(id);
      if (part?.state !== 'running') return;
      part.state = ok ? 'done' : 'failed';
      part.ms = now() - part.at;
    },
    /** As it is sent: the newest that fits, and how many parts before it were left out. */
    view() {
      const text = sensitiveActivity(words) ? '' : words;
      let room = WATCHED_WORDS - text.length, from = parts.length;
      while (from > 0 && parts.length - from < WATCHED_PARTS && (room -= (parts[from - 1].said ?? '').length + 60) >= 0) from--;
      return {
        text, ...(from ? { earlier: from } : {}),
        parts: parts.slice(from).map(({ at, ...part }) => (at === undefined ? part : { ...part, ms: part.ms ?? now() - at })),
      };
    },
  };
}

/** One window as both CLIs tell it: a whole percent, the whole at most, and when it fills again in milliseconds. */
function usageWindow(used, resetsAt) {
  if (typeof used !== 'number' || !Number.isFinite(used) || used < 0) return null;
  return { used: Math.min(100, Math.round(used)), resetsAt: Number.isSafeInteger(resetsAt) && resetsAt > 0 ? resetsAt * 1_000 : null };
}

/**
 * How much of the person's plan is used, when a line of a turn is its CLI's own word on the limit, or null. Claude
 * Code tells each window as a fraction of it (rate_limit_event); Codex's app-server tells its two windows in percent
 * (account/rateLimits/updated). Only these numbers are read: five is the five-hour window, week the week's. Gemini CLI
 * tells nothing of a limit.
 */
export function usageOf(client, line) {
  const event = activityJson(line);
  if (!event || typeof event !== 'object') return null;
  const usage = {};
  if (client === 'claude' && event.type === 'rate_limit_event') {
    const info = event.rate_limit_info;
    if (!info || typeof info !== 'object') return null;
    const windows = info.unifiedWindows && typeof info.unifiedWindows === 'object' ? info.unifiedWindows : {};
    for (const [name, key] of [['five_hour', 'five'], ['seven_day', 'week']]) {
      const told = windows[name] && usageWindow(windows[name].utilization * 100, windows[name].resetsAt);
      if (told) usage[key] = told;
    }
    // The window that limits, by the top-level fields, when the windows were not told one by one.
    const key = info.rateLimitType === 'five_hour' ? 'five' : /^seven_day/.test(info.rateLimitType ?? '') ? 'week' : null;
    const used = typeof info.utilization === 'number' ? info.utilization * 100 : info.status === 'rejected' ? 100 : null;
    if (key && !usage[key]) { const told = usageWindow(used, info.resetsAt); if (told) usage[key] = told; }
  } else if (client === 'codex' && event.method === 'account/rateLimits/updated') {
    const limits = event.params?.rateLimits;
    for (const [name, placed] of [['primary', 'five'], ['secondary', 'week']]) {
      const window = limits?.[name];
      if (!window || typeof window !== 'object') continue;
      const minutes = window.windowDurationMins;
      const key = typeof minutes === 'number' ? (minutes <= 360 ? 'five' : minutes >= 1_440 ? 'week' : null) : placed;
      const told = key && usageWindow(window.usedPercent, window.resetsAt);
      if (told) usage[key] = told;
    }
  }
  return Object.keys(usage).length ? usage : null;
}

// An automatic progress copy and a native thread name have a different audience
// from the CLI. Drop the complete text before splitting it if it contains a
// recognizable credential, authentication header, private key or signed URL.
export function sensitiveActivity(text) {
  const clean = text.normalize('NFKC').replace(/\p{Cf}/gu, '');
  return /(?:\b(?:rll_|rlk_|sk-|gh[pousr]_|github_pat_|xox[baprs]-|AKIA[A-Z0-9]{16}|eyJ[\w-]{8,}\.[\w-]{8,}\.)|-----BEGIN [\w ]*PRIVATE KEY-----|\b(?:bearer|basic)\s+[a-z0-9._~+/=-]{8,}|(?:authorization|cookie|api[_ -]?key|(?:access|refresh|id)[_ -]?token|password|passphrase|client[_ -]?secret|비밀번호|인증번호)["']?\s*[:=]|[?&](?:x-amz-signature|signature|sig|key|code|token)=|https?:\/\/[^\s/]+:[^\s/]+@)/iu.test(clean);
}

/** The progress tool takes 5,000 UTF-16 units per report. Prefer a paragraph or word boundary. */
export function remarkParts(text) {
  const parts = [];
  let rest = text.trim();
  while (rest.length > 5_000) {
    let end = rest.lastIndexOf('\n', 5_000);
    if (end < 2_500) end = rest.lastIndexOf(' ', 5_000);
    if (end < 2_500) {
      const last = rest.charCodeAt(4_999);
      end = last >= 0xd800 && last <= 0xdbff ? 4_999 : 5_000;
    }
    parts.push(rest.slice(0, end));
    rest = rest.slice(end).trimStart();
  }
  if (rest) parts.push(rest);
  return parts;
}

// Like the site's conversation picker, take only the first line. Never name a session
// from a poll, a tool argument, a quotation, an attachment or another chat's history.
export function nativeChatName(data, request) {
  if (data?.taken !== true || data.projectId !== request.projectId || data.taskId !== request.id) return '';
  const words = data.request?.words;
  if (typeof words !== 'string') return '';
  // The site prefixes each LF-delimited quoted line. Skip it whole, even if it contains a Unicode line break.
  const first = words.split('\n').find(line => line.trim() && !line.trimStart().startsWith('>'))?.trim();
  if (!first || sensitiveActivity(first)) return '';
  const clean = first.slice(0, 512).split(/[\r\u2028\u2029]/, 1)[0].replace(/[\p{C}\p{Z}]+/gu, ' ').replace(/^[\s#>*~-]+/, '').trim();
  if (/(?:https?:\/\/|@|\b(?:rll_|rlk_|sk-|bearer\s)|password|passphrase|secret|api[ _-]?key|access[ _-]?token|비밀번호|인증번호|[a-z0-9_-]{32})/i.test(clean)) return '';
  if (!/[\p{L}\p{N}]/u.test(clean)) return '';
  const chars = [...clean];
  return chars.length > 80 ? chars.slice(0, 79).join('').trimEnd() + '…' : clean;
}

/** A tool starting is activity. Only its matching server receipt confirms delivery or supplies a new chat's title. */
export function answerDelivery(turn) {
  const pending = new Map();
  return {
    start(id, input) {
      const args = input?.arguments;
      if (!id || args?.project_id !== turn.request.projectId || args?.task_id !== turn.request.id) return;
      if (input.name === 'answer_request') {
        pending.set(id, input.name);
        turn.answerAttempted = true;
      } else if (input.name === 'take_request' && turn.nameChat) pending.set(id, input.name);
    },
    finish(id, output, failed) {
      const tool = pending.get(id);
      if (!pending.delete(id) || failed || output?.isError) return;
      const content = output?.content ?? output;
      const text = Array.isArray(content) ? content.map(part => part?.content ?? part).find(part => part?.type === 'text')?.text : content;
      const receipt = output?.structuredContent ?? (typeof text === 'string' ? activityJson(text) : output);
      if (tool === 'answer_request') {
        if (receipt?.data?.answered === true) turn.answered = true;
      } else if (turn.nameChat && !turn.takenBack && !turn.paused && !turn.answered) {
        const name = nativeChatName(receipt?.data, turn.request);
        if (name) {
          turn.nameChat(name);
          turn.nameChat = null;
        }
      }
      return receipt;
    },
  };
}

/** Only completed, public remarks from the thread that took this exact request may enter its chat. */
export function codexProgress(turn, serverName, call) {
  let connection = null, sending = false, unsupported = false;
  const delivery = answerDelivery(turn);
  const pending = [], seen = new Set();
  const active = () => !turn.takenBack && !turn.paused && !turn.answered && !unsupported;
  async function drain() {
    if (!connection || sending || !active()) return;
    sending = true;
    try {
      while (pending.length && active()) {
        const message = pending[0];
        const response = await call('mcpServer/tool/call', { ...connection, tool: 'call_tool_write', arguments: {
          name: 'report_request_progress', arguments: { project_id: turn.request.projectId, task_id: turn.request.id, message },
        } }).catch(() => null);
        if (response?.error?.code === -32601) unsupported = true;
        if (!response || response.error) return; // A later event retries an unacknowledged write.
        if (response.result?.isError) {
          const error = response.result.structuredContent?.error ?? activityJson(response.result.content?.find(part => part.type === 'text')?.text)?.error;
          if (['operation_failed', 'revision_conflict', 'rate_limited'].includes(error?.code)) return;
          unsupported = true;
        }
        pending.shift();
      }
    } finally { sending = false; }
  }
  return (method, params, threadId) => {
    if (turn.takenBack || turn.paused || turn.answered || !threadId || params?.threadId !== threadId) return;
    if (method !== 'item/started' && method !== 'item/completed') return;
    const item = params.item;
    if (item?.type === 'mcpToolCall' && item.server === serverName && item.tool === 'call_tool_write') {
      delivery.start(item.id, item.arguments);
      if (method !== 'item/completed') return;
      const delivered = delivery.finish(item.id, item.result, item.status !== 'completed' || item.error);
      const args = item.arguments?.arguments, result = item.result;
      if (args?.project_id !== turn.request.projectId || args?.task_id !== turn.request.id) return;
      if (item.status !== 'completed' || item.error || result?.isError) return;
      if (item.arguments.name === 'take_request') {
        const receipt = delivered ?? result?.structuredContent ?? activityJson(result?.content?.find(part => part.type === 'text')?.text);
        if (receipt?.data?.taken === true
            && (receipt.data.taskId === undefined || receipt.data.taskId === turn.request.id)
            && (receipt.data.projectId === undefined || receipt.data.projectId === turn.request.projectId))
          connection = { threadId, server: item.server, ...(item.environmentId ? { environmentId: item.environmentId } : {}) };
      }
    } else if (method === 'item/completed' && connection && !unsupported && item?.type === 'agentMessage' && item.phase === 'commentary' && typeof item.id === 'string' && !seen.has(item.id)
        && typeof item.text === 'string' && item.text.trim()) {
      seen.add(item.id);
      if (!sensitiveActivity(item.text)) pending.push(...remarkParts(item.text));
    }
    return drain();
  };
}
