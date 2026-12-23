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
 * reading, a result means the Agent is thinking again, and nothing a step holds is kept or sent. A line this does not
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
function remarkParts(text) {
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
    if (turn.native && !connection) connection = { threadId, server: serverName };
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
