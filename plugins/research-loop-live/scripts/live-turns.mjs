import { isDeepStrictEqual } from 'node:util';
import { answerDelivery, codexProgress } from './live-activity.mjs';

import { CODEX_PLUGIN_SERVER, GEMINI_PLUGIN_SERVER, json } from './live-connections.mjs';
export { CODEX_PLUGIN_SERVER, GEMINI_PLUGIN_SERVER, json };
export const TICKETS = /rll_[A-Za-z0-9_-]{43}/g;
const KINDS = ['command', 'edit', 'tool', 'network', 'other'];
const TITLE_MAX = 200, DETAIL_MAX = 2_000;
export const cut = (text, length = 300) => String(text ?? '').replace(TICKETS, 'rll_…').replace(/\s+/g, ' ').trim().slice(0, length);

/** Escape sequences and control characters, but for tab and new line: a question shows words, never a terminal's codes. */
const UNSHOWN = /\x1b\[[0-9;?]*[ -/]*[@-~]|\x1b\][^\x07]*(?:\x07|\x1b\\)|[\x00-\x08\x0b-\x1f\x7f-\x9f]/g;
export const upTo = (text, length) => [...String(text ?? '').replace(UNSHOWN, '')].slice(0, length).join('');
/** A question as it is sent and signed: its kind, a title (the tool), the detail, and whether it may be allowed for the rest of the turn. */
const question = (kind, title, detail, offersTurn) => ({
  kind: KINDS.includes(kind) ? kind : 'other', title: upTo(title, TITLE_MAX).trim() || 'tool', detail: upTo(detail, DETAIL_MAX), offersTurn: offersTurn === true,
});

const CLAUDE_KINDS = { Bash: 'command', BashOutput: 'command', KillShell: 'command', Edit: 'edit', MultiEdit: 'edit', Write: 'edit', NotebookEdit: 'edit', WebFetch: 'network', WebSearch: 'network' };
/** What Claude Code asks (a can_use_tool request), as a question: what kind, the tool, and what it would run, change or open. */
export function claudeQuestion(asked) {
  const tool = typeof asked?.tool_name === 'string' ? asked.tool_name : '';
  const input = asked?.input && typeof asked.input === 'object' ? asked.input : {};
  const main = ['command', 'file_path', 'notebook_path', 'url', 'query'].map((key) => input[key]).find((value) => typeof value === 'string') ?? JSON.stringify(input);
  const detail = [main, asked?.blocked_path ? `(${asked.blocked_path})` : '', typeof asked?.decision_reason === 'string' ? asked.decision_reason : ''].filter(Boolean).join('\n');
  const offersTurn = Array.isArray(asked?.permission_suggestions) && asked.permission_suggestions.length > 0 && asked.suppress_always_allow_rule !== true;
  return question(CLAUDE_KINDS[tool] ?? (tool.startsWith('mcp__') ? 'tool' : 'other'), asked?.display_name || tool, detail, offersTurn);
}

/** Why a question was refused, as the Agent is told it: the person's answer, and what to do next. */
const REFUSED = {
  refused: 'The person refused this on the Research Loop website.',
  expired: 'Nobody answered on the Research Loop website within ten minutes, so it is refused.',
  unverified: 'The answer could not be verified as the person\'s own, so it is refused.',
  unpaired: 'No passkey of the person is paired with this computer, so nothing can be allowed from the website. They can pair one here: /research-loop-live:pair in Claude Code or Gemini CLI, or $research-loop-live:pair in Codex.',
  paused: 'Research Loop has paused every listener, so it is refused.',
  busy: 'Three questions already wait on the website, so it is refused.',
  offline: 'Research Loop could not be reached to ask the person, so it is refused.',
  ended: 'The turn is ending, so it is refused.',
  answered: 'The person\'s request was answered already, so nothing can be asked on the Research Loop website and it is refused.',
};
export const refusal = (why) => `${REFUSED[why] ?? REFUSED.refused} Go on without it and say what you could not do.`;

/** The answer Claude Code is given: what the person decided, in its own terms. 이 작업 동안 허용 adds the CLI's own suggestions, for this turn only. */
export function claudeAnswer(asked, answer) {
  const input = asked?.input && typeof asked.input === 'object' ? asked.input : {};
  if (answer.decision === 'accept') return { behavior: 'allow', updatedInput: input };
  if (answer.decision === 'accept_turn') {
    const suggestions = Array.isArray(asked?.permission_suggestions) ? asked.permission_suggestions : [];
    return { behavior: 'allow', updatedInput: input, updatedPermissions: suggestions.map((update) => ({ ...update, destination: 'session' })) };
  }
  return { behavior: 'deny', message: refusal(answer.why) };
}

/** What Codex asks (a request of its app-server), as a question; null for what is never asked of the person. */
export function codexQuestion(method, params, files = []) {
  if (method === 'item/commandExecution/requestApproval') {
    const network = params?.networkApprovalContext;
    const what = typeof params?.command === 'string' ? params.command : network ? `${network.protocol ?? ''} ${network.host ?? ''}`.trim() : '';
    return question(network ? 'network' : 'command', network ? 'network' : 'command', [what, params?.reason].filter(Boolean).join('\n'), true);
  }
  if (method === 'item/fileChange/requestApproval') return question('edit', 'apply_patch', [...files, params?.reason].filter(Boolean).join('\n'), true);
  if (method === 'item/permissions/requestApproval') return question('other', 'permissions', [params?.reason, JSON.stringify(params?.permissions ?? {})].filter(Boolean).join('\n'), true);
  return null;
}

/** The answer Codex is given: what the person decided, in its own terms. 이 작업 동안 허용 is its own acceptForSession. */
export function codexAnswer(method, params, answer) {
  const yes = answer.decision === 'accept' || answer.decision === 'accept_turn', wide = answer.decision === 'accept_turn';
  if (method === 'item/permissions/requestApproval') {
    const granted = {};
    for (const part of ['network', 'fileSystem']) if (yes && params?.permissions?.[part]) granted[part] = params.permissions[part];
    return { permissions: granted, scope: wide ? 'session' : 'turn' };
  }
  return { decision: !yes ? 'decline' : wide ? 'acceptForSession' : 'accept' };
}

const GEMINI_KINDS = { execute: 'command', edit: 'edit', fetch: 'network', run_shell_command: 'command', write_file: 'edit', replace: 'edit', web_fetch: 'network' };
function isOwnGeminiTool(toolCall, serverName) {
  const name = typeof toolCall?.name === 'string' ? toolCall.name : typeof toolCall?.title === 'string' ? toolCall.title : '';
  const server = serverName || GEMINI_PLUGIN_SERVER;
  return name.startsWith(`${server}__`) || name.startsWith(`mcp__${server}__`) || name.startsWith(`mcp_${server}_`);
}
/** What Gemini CLI's ACP server asks (session/request_permission), as a question on the website. */
export function geminiQuestion(params) {
  const call = params?.toolCall && typeof params.toolCall === 'object' ? params.toolCall : {};
  const tool = typeof call.name === 'string' ? call.name : '';
  const input = call.rawInput && typeof call.rawInput === 'object' ? call.rawInput : {};
  const locations = Array.isArray(call.locations) ? call.locations.map((loc) => loc?.path).filter((p) => typeof p === 'string') : [];
  const main = ['command', 'file_path', 'path', 'url', 'query'].map((key) => input[key]).find((value) => typeof value === 'string')
    ?? (locations.length ? locations.join('\n') : Object.keys(input).length ? JSON.stringify(input) : '');
  const kind = GEMINI_KINDS[call.kind] ?? GEMINI_KINDS[tool] ?? (tool.includes('__') ? 'tool' : 'other');
  const options = Array.isArray(params?.options) ? params.options : [];
  const offersTurn = options.some((option) => option?.kind === 'allow_always');
  return question(kind, call.title || tool || 'tool', main, offersTurn);
}
/** The answer Gemini CLI's ACP server is given, using the optionId its own request offered. */
export function geminiAnswer(params, answer) {
  const options = Array.isArray(params?.options) ? params.options : [];
  const pick = (...kinds) => {
    for (const kind of kinds) {
      const found = options.find((option) => option?.kind === kind && typeof option.optionId === 'string');
      if (found) return found.optionId;
    }
    return undefined;
  };
  if (answer.decision === 'accept_turn') {
    const id = pick('allow_always', 'allow_once');
    if (id) return { outcome: { outcome: 'selected', optionId: id } };
  }
  if (answer.decision === 'accept') {
    const id = pick('allow_once', 'allow_always');
    if (id) return { outcome: { outcome: 'selected', optionId: id } };
  }
  const reject = pick('reject_once');
  return reject ? { outcome: { outcome: 'selected', optionId: reject } } : { outcome: { outcome: 'cancelled' } };
}

// Some clients finish with the answer in chat before saving it. Ask the same session once to deliver
// its own final words. This sends no transcript over the listening ticket and never reruns the task.
export function deliveryReminder(turn, reply) {
  if (turn.answered || turn.reminded || turn.paused || turn.takenBack || typeof reply !== 'string'
      || /^[\s.!"']*skipped[\s.!"']*$/i.test(reply)
      || (!turn.answerAttempted && (!reply.trim() || /^[\s.!"']*done[\s.!"']*$/i.test(reply)))) return null;
  turn.reminded = true;
  const ids = JSON.stringify({ project_id: turn.request.projectId, task_id: turn.request.id });
  return `Delivery only for ${ids}. Read get_ai_task. If it is still running and claimed by you, deliver the answer from your preceding answer_request or final message with answer_request. Otherwise do nothing. Use only these Research Loop tools. Do not repeat the work. Reply "done".`;
}

/**
 * The CLI shortens its own session when it grows too long, and says so. `state` is its word only: 'started', 'done',
 * or 'ended' when it gave up. A session that was shortened keeps the sense of the talk but not every wording of it.
 */
export function noteCompaction(listener, turn, state) {
  const compacting = state === 'started', compacted = turn.compacted || state === 'done';
  if (compacting === Boolean(turn.compacting) && compacted === Boolean(turn.compacted)) return;
  turn.compacting = compacting;
  turn.compacted = compacted;
  listener.nudge(true);
}

/**
 * How the listener talks with Claude Code in a request's turn, as the Agent SDK does over stdio: it starts the session
 * and sends the request, answers each can_use_tool with what the person answered on the website, refuses what nobody
 * here can answer, and ends the CLI's input once the turn's result is printed.
 */
export function claudeTalk(listener, turn, prompt, resume) {
  const delivery = answerDelivery(turn);
  const writeTool = listener.plan?.rule?.replace(/\*$/, 'call_tool_write');
  let write = () => undefined, end = () => undefined;
  let pending = 0, settle;
  const waiting = new Map();
  const send = (message) => write(`${JSON.stringify(message)}\n`);
  const done = () => {
    clearTimeout(settle);
    turn.steer = null;
    end();
  };
  const user = (text) => {
    clearTimeout(settle);
    pending++;
    send({ type: 'user', message: { role: 'user', content: text }, parent_tool_use_id: null });
  };
  return {
    reply: '', trouble: '',
    start(io) {
      ({ write, end } = io);
      // Older clients may decline this control. It is never a user message or a turn to wait for.
      if (turn.conversation && !resume) {
        turn.nameChat = title => send({ type: 'control_request', request_id: 'research-loop-title', request: { subtype: 'rename_session', title } });
      }
      send({ type: 'control_request', request_id: 'research-loop-initialize', request: { subtype: 'initialize' } });
      user(prompt);
    },
    async line(text) {
      const event = json(text);
      if (!event?.parent_tool_use_id && Array.isArray(event?.message?.content)) {
        for (const block of event.message.content) {
          if (event.type === 'assistant' && block?.type === 'tool_use' && block.name === writeTool) delivery.start(block.id, block.input);
          if (event.type === 'user' && block?.type === 'tool_result') delivery.finish(block.tool_use_id, block.content, block.is_error);
        }
      }
      if (event?.type === 'system' && !event.parent_tool_use_id) {
        if (event.subtype === 'status') noteCompaction(listener, turn, event.status === 'compacting' ? 'started' : event.compact_result === 'success' ? 'done' : 'ended');
        if (event.subtype === 'compact_boundary') noteCompaction(listener, turn, 'done');
      }
      if (event?.type === 'system' && event.subtype === 'init') {
        clearTimeout(settle);
        listener.noteModel(event.model, event.effort);
        listener.noteMode?.(event.permissionMode);
        if (!turn.steer) {
          turn.steer = (text) => { user(text); return true; };
          if (turn.request.sessionKey) listener.nudge(true);
        }
      }
      // The session this turn runs in, as Claude Code names it: the conversation's next turn resumes it.
      if (typeof event?.session_id === 'string' && (event.type === 'result' || (event.type === 'system' && event.subtype === 'init'))) turn.sessionId = event.session_id;
      if (event?.type === 'result') {
        // Claude Code may answer a message sent into its turn with that turn's one result (seen in 2.1.356), and does
        // not say so: a count of one result a send would wait for ever, and the conversation with it. A message it
        // has yet to answer starts a turn (init) at once, so when none starts in a moment, nothing is left to answer.
        pending = Math.max(0, pending - 1);
        const reminder = !event.is_error && event.subtype === 'success' && deliveryReminder(turn, event.result);
        if (reminder) user(reminder);
        else if (pending === 0 || event.is_error) done();
        else { clearTimeout(settle); settle = setTimeout(done, listener.settleMs); }
        return;
      }
      if (event?.type === 'control_cancel_request') { waiting.get(event.request_id)?.(); return; }
      if (event?.type !== 'control_request' || typeof event.request_id !== 'string') return;
      const asked = event.request ?? {};
      if (asked.subtype !== 'can_use_tool') {
        send({ type: 'control_response', response: { subtype: 'error', request_id: event.request_id, error: 'Nobody is at the terminal to answer this.' } });
        return;
      }
      const answer = await listener.ask(turn, claudeQuestion(asked), (cancel) => waiting.set(event.request_id, cancel));
      waiting.delete(event.request_id);
      send({ type: 'control_response', response: { subtype: 'success', request_id: event.request_id, response: claudeAnswer(asked, answer) } });
    },
  };
}

// An app-server can rejoin a thread that is still answering an earlier message.
// Its output belongs to that turn. Start the new question separately with a history hint.
export function unusableResume(reply) {
  const thread = reply?.result?.thread;
  return !thread?.id || thread.status?.type === 'active' || thread.status?.type === 'systemError';
}

// Only the listener's local restriction and a verified per-computer choice can affect a thread.
export async function codexThreadOptions(listener, call, cwd, line, model, permission) {
  const options = { cwd, developerInstructions: line, ...(model ? { model } : {}) };
  if (permission?.blocked) return null;
  const mode = permission?.mode;
  const reset = !mode && permission?.signedAt > 0;
  if (!listener.codexWorkspace && !mode && !reset) return options;
  const { result } = await call('config/read', { cwd, includeLayers: false, excludeOrigins: true });
  const config = result?.config;
  // A resumed thread may remember an earlier review override. Restore the local reviewer explicitly.
  if (reset) {
    if (!config) return null;
    options.approvalsReviewer = config.approvals_reviewer ?? 'user';
    if (!listener.codexWorkspace) return options;
  }
  // Never replace a custom permission profile or an unknown policy with a broader one.
  if (!config?.approval_policy || config.default_permissions || !['read-only', 'workspace-write', 'danger-full-access'].includes(config.sandbox_mode)) return null;
  options.sandbox = config.sandbox_mode === 'read-only' ? 'read-only' : 'workspace-write';
  options.approvalPolicy = config.sandbox_mode === 'danger-full-access' && config.approval_policy === 'never'
    ? 'on-request' : config.approval_policy;
  if (mode === 'codexRead') {
    options.sandbox = 'read-only';
    options.approvalPolicy = 'never';
  } else if (mode === 'codexAsk' || mode === 'codexReview') {
    // A local ban on escalation or a more restrictive policy must survive a choice on the website.
    if (options.approvalPolicy === 'never' || (mode === 'codexReview' &&
        (options.approvalPolicy !== 'on-request' || options.sandbox === 'read-only'))) return null;
    options.approvalsReviewer = mode === 'codexReview' ? 'auto_review' : 'user';
  }
  return options;
}

export function codexPolicyMatches(options, result) {
  if (options.approvalsReviewer && options.approvalsReviewer !== result?.approvalsReviewer) return false;
  if (!options.sandbox) return true;
  const expected = options.sandbox === 'read-only' ? 'readOnly' : 'workspaceWrite';
  return result?.sandbox?.type === expected && isDeepStrictEqual(result.approvalPolicy, options.approvalPolicy);
}

/**
 * How the listener talks with Codex's app-server in a request's turn (JSON-RPC, one message a line): it starts a
 * new or resumed thread in the turn's folder, with Research Loop's line as its instructions, and the turn with the
 * request; it answers each approval with what the person answered on the website and refuses what nobody here can
 * answer; it keeps the Agent's last words and how the turn ended, and ends the server's input once it has.
 */
export function codexTalk(listener, turn, promptFor, { cwd, model, line, resume }) {
  const { permission } = listener;
  let write = () => undefined, end = () => undefined, next = 0, threadId = '';
  const calls = new Map(), files = new Map(), waiting = new Map();
  const send = (message) => write(`${JSON.stringify(message)}\n`);
  const call = (method, params) => new Promise((resolve) => { const id = ++next; calls.set(id, resolve); send({ id, method, params }); });
  const progress = codexProgress(turn, listener.plan?.name ?? CODEX_PLUGIN_SERVER, call);
  const talk = {
    reply: '', trouble: '', failed: false,
    async start(io) {
      ({ write, end } = io);
      const readyToSend = io.waitForThread?.();
      const ready = await call('initialize', { clientInfo: { name: 'research-loop-live', title: 'Research Loop Live', version: '1.1.0' }, capabilities: null });
      if (ready.error) return talk.fail(ready.error);
      send({ method: 'initialized' });
      const options = await codexThreadOptions(listener, call, cwd, line, model, permission);
      if (!options) {
        listener.noteCodexMode(permission, false);
        return talk.fail({ message: 'Live could not confirm the Codex workspace policy.' });
      }
      const stopped = () => turn.takenBack || turn.paused || listener.stopped;
      const reopen = () => call('thread/resume', { ...options, threadId: resume, excludeTurns: true });
      const locked = error => resume && error?.message === `thread ${resume} already has an active writer`;
      let thread = resume ? await reopen() : null;
      // A departing writer may still hold this thread. Only retry a rejected resume, never a turn.
      if (locked(thread?.error)) {
        await new Promise(resolve => setTimeout(resolve, 350));
        if (stopped()) return end();
        thread = await reopen();
      }
      if (thread?.error && !locked(thread.error) && !missingNativeSession(thread.error)) {
        listener.noteCodexMode(permission, false);
        return talk.fail(thread.error);
      }
      if (stopped()) return end();
      if (unusableResume(thread)) thread = await call('thread/start', { ...options, ephemeral: !turn.conversation });
      listener.noteModel(thread.result?.model, thread.result?.reasoningEffort);
      threadId = thread.result?.thread?.id;
      const confirmed = !thread.error && typeof threadId === 'string' && Boolean(threadId) && codexPolicyMatches(options, thread.result);
      listener.noteCodexMode(permission, confirmed);
      if (!confirmed) return talk.fail(thread.error ?? { message: 'Codex did not apply the Live workspace policy.' });
      if (readyToSend && !readyToSend()) return;
      if (stopped()) return end();
      // Only a fresh, durable thread. Naming is advisory and must never hold up a turn on older hosts.
      if (turn.conversation && threadId !== resume && !thread.result.thread.name) {
        turn.nameChat = name => send({ id: ++next, method: 'thread/name/set', params: { threadId, name } });
      }
      const prompt = promptFor(threadId === resume);
      const started = await call('turn/start', { threadId, input: [{ type: 'text', text: prompt, text_elements: [] }] });
      if (started.error) return talk.fail(started.error);
      const expectedTurnId = started.result?.turn?.id;
      if (typeof expectedTurnId === 'string') {
        turn.steer = async (text) => {
          const reply = await call('turn/steer', { threadId, expectedTurnId, input: [{ type: 'text', text, text_elements: [] }] });
          return !reply.error;
        };
        if (turn.request.sessionKey) listener.nudge(true);
      }
      return undefined;
    },
    fail(error) {
      talk.failed = true;
      talk.trouble = cut(error?.message ?? 'Codex could not start the turn.');
      end();
    },
    async line(text) {
      const message = json(text);
      if (!message || typeof message !== 'object') return;
      if ('id' in message && !('method' in message)) { calls.get(message.id)?.(message); calls.delete(message.id); return; }
      const { method, params } = message;
      if ('id' in message) {
        const asked = codexQuestion(method, params, files.get(params?.itemId) ?? []);
        if (asked) {
          const answer = await listener.ask(turn, asked, (cancel) => waiting.set(message.id, cancel));
          waiting.delete(message.id);
          send({ id: message.id, result: codexAnswer(method, params, answer) });
        } else if (method === 'item/tool/requestUserInput') send({ id: message.id, result: { answers: {} } });
        else if (method === 'mcpServer/elicitation/request') send({ id: message.id, result: { action: 'decline', content: null, _meta: null } });
        else send({ id: message.id, error: { code: -32601, message: 'Nobody is at the terminal to answer this.' } });
        return;
      }
      if (method === 'serverRequest/resolved') { waiting.get(params?.requestId)?.(); return; }
      const item = params?.item;
      void progress(method, params, threadId);
      if (params?.threadId && params.threadId !== threadId) return;
      if (item?.type === 'contextCompaction') noteCompaction(listener, turn, method === 'item/started' ? 'started' : 'done');
      if (method === 'thread/compacted') noteCompaction(listener, turn, 'done'); // What an older Codex says instead.
      if (method === 'item/started' && item?.type === 'fileChange' && Array.isArray(item.changes)) files.set(item.id, item.changes.map((change) => String(change?.path ?? '')).filter(Boolean));
      if (method === 'item/completed' && item?.type === 'agentMessage' && item.phase !== 'commentary' && typeof item.text === 'string') talk.reply = item.text;
      if (method === 'error' && params?.willRetry !== true) talk.trouble = cut(params?.error?.message ?? '');
      if (method === 'turn/completed') {
        turn.steer = null;
        noteCompaction(listener, turn, 'ended');
        const status = params?.turn?.status;
        talk.failed = status === 'failed';
        if (status === 'failed') talk.trouble = cut(params.turn.error?.message ?? talk.trouble);
        const reminder = status === 'completed' && deliveryReminder(turn, talk.reply);
        if (reminder) {
          const next = await call('turn/start', { threadId, input: [{ type: 'text', text: reminder, text_elements: [] }] });
          if (next.error) talk.fail(next.error);
        } else {
          if (status === 'completed' && !/^\W*skipped\W*$/i.test(talk.reply)) turn.sessionId = threadId;
          end();
        }
      }
    },
  };
  return talk;
}

/**
 * How the listener talks with Gemini CLI's ACP server (--experimental-acp) in a request's turn over stdio JSON-RPC 2.0.
 */
export function missingNativeSession(error) {
  return /(?:session|thread|rollout).*(?:not found|no longer exists|does not exist|unknown)|(?:no|unknown|could not find|cannot find) (?:saved )?(?:session|thread|rollout)/i.test(error?.message ?? '');
}

export function geminiTalk(listener, turn, promptFor, { cwd, line, serverName, resume }) {
  const delivery = answerDelivery(turn);
  let write = () => undefined, end = () => undefined, next = 0, sessionId = '';
  const calls = new Map(), waiting = new Map();
  const send = (message) => write(`${JSON.stringify({ jsonrpc: '2.0', ...message })}\n`);
  const call = (method, params) => new Promise((resolve) => { const id = ++next; calls.set(id, resolve); send({ id, method, params }); });
  const talk = {
    reply: '', trouble: '', failed: false, replaying: false,
    async start(io) {
      ({ write, end } = io);
      const ready = await call('initialize', { protocolVersion: 1, clientCapabilities: {} });
      if (!ready || ready.error) return talk.fail(ready?.error);
      const capabilities = ready.result?.agentCapabilities;
      const method = capabilities?.sessionCapabilities?.resume ? 'session/resume' : capabilities?.loadSession ? 'session/load' : null;
      const options = { cwd, mcpServers: [] };
      if (resume && method) {
        talk.replaying = method === 'session/load';
        const loaded = await call(method, { ...options, sessionId: resume });
        talk.replaying = false;
        if (loaded.error && !missingNativeSession(loaded.error)) return talk.fail(loaded.error);
        if (!loaded.error) sessionId = resume;
      }
      const prompt = promptFor(Boolean(sessionId));
      if (!sessionId) {
        const session = await call('session/new', options);
        sessionId = typeof session?.result?.sessionId === 'string' ? session.result.sessionId : '';
        if (session?.error || !sessionId) return talk.fail(session?.error);
      }
      if (method) turn.sessionId = sessionId;
      const prompted = await call('session/prompt', { sessionId, prompt: [{ type: 'text', text: `${line}\n\n${prompt}` }] });
      if (!prompted || prompted.error) return talk.fail(prompted?.error);
      const reminder = prompted.result?.stopReason === 'end_turn' && deliveryReminder(turn, talk.reply);
      if (reminder) {
        talk.reply = '';
        const delivery = await call('session/prompt', { sessionId, prompt: [{ type: 'text', text: reminder }] });
        if (!delivery || delivery.error) return talk.fail(delivery?.error);
      }
      end();
      return undefined;
    },
    cancel() {
      if (sessionId) send({ method: 'session/cancel', params: { sessionId } });
    },
    fail(error) {
      talk.failed = true;
      talk.trouble = cut(error?.message ?? 'Gemini CLI could not start the turn.');
      end();
    },
    async line(text) {
      const message = json(text);
      if (!message || typeof message !== 'object') return;
      if ('id' in message && !('method' in message)) { calls.get(message.id)?.(message); calls.delete(message.id); return; }
      const { method, params } = message;
      if ('id' in message) {
        if (method === 'session/request_permission') {
          if (isOwnGeminiTool(params?.toolCall, serverName)) {
            send({ id: message.id, result: geminiAnswer(params, { decision: 'accept' }) });
            return;
          }
          const answer = await listener.ask(turn, geminiQuestion(params), (cancel) => waiting.set(message.id, cancel));
          waiting.delete(message.id);
          send({ id: message.id, result: geminiAnswer(params, answer) });
          return;
        }
        send({ id: message.id, error: { code: -32601, message: 'Nobody is at the terminal to answer this.' } });
        return;
      }
      if (method === 'session/update' && sessionId && (!params?.sessionId || params.sessionId === sessionId)) {
        const update = params?.update;
        if (update?.sessionUpdate === 'tool_call' && isOwnGeminiTool(update, serverName) && /call_tool_write$/.test(update.name ?? update.title ?? ''))
          delivery.start(update.toolCallId, update.rawInput);
        if (update?.sessionUpdate === 'tool_call_update' && ['completed', 'failed'].includes(update.status))
          delivery.finish(update.toolCallId, update.rawOutput ?? update.content, update.status === 'failed');
        if (update?.sessionUpdate === 'agent_message_chunk' && typeof update.content?.text === 'string') talk.reply += update.content.text;
      }
    },
  };
  return talk;
}

export const lastLine = (text) => String(text ?? '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean).at(-1) ?? '';

/** The result record of a Claude Code turn: the last line it printed. */
function claudeResult(stdout) {
  const last = json(lastLine(stdout));
  return last && typeof last === 'object' && last.type === 'result' ? last : null;
}

/** From a Claude Code result: the rule for the connection whose call_tool_write was denied, when it is a Research Loop one. */
export function learnedRule(stdout) {
  const denials = claudeResult(stdout)?.permission_denials;
  for (const denial of Array.isArray(denials) ? denials : []) {
    const server = typeof denial?.tool_name === 'string' ? /^mcp__([A-Za-z0-9_-]+)__call_tool_write$/.exec(denial.tool_name)?.[1] : null;
    if (server && !server.includes('__') && /research/i.test(server)) return `mcp__${server}__*`;
  }
  return null;
}

const codexEvents = (stdout) => String(stdout ?? '').split(/\r?\n/).map(json).filter((event) => event && typeof event === 'object');

/** Why a turn of Claude Code failed, from its result. */
export function claudeTrouble(result) {
  if (!result) return '';
  if (typeof result.subtype === 'string' && result.subtype !== 'success') return cut([result.subtype, ...(Array.isArray(result.errors) && result.errors.length ? [result.errors.join('; ')] : [])].join(': '));
  if (result.is_error && typeof result.result === 'string') return cut(result.result);
  const denied = [...new Set((Array.isArray(result.permission_denials) ? result.permission_denials : []).map((denial) => denial?.tool_name).filter((name) => typeof name === 'string'))];
  return denied.length ? cut(`denied: ${denied.slice(0, 3).join(', ')}`) : '';
}

/** Why a turn failed, in the CLI's own short words. Never a line of what the turn read or wrote. */
export function explain(client, turn) {
  if (client === 'claude') {
    const trouble = claudeTrouble(claudeResult(turn.stdout));
    if (trouble) return trouble;
  } else if (client === 'gemini') {
    const events = codexEvents(turn.stdout);
    const failed = events.findLast((event) => event.type === 'error' || event.error);
    const message = failed?.type === 'error' ? failed.message : failed?.error?.message;
    if (typeof message === 'string') return cut(message);
  } else {
    const events = codexEvents(turn.stdout);
    const failed = events.findLast((event) => event.type === 'error' || event.type === 'turn.failed');
    const message = failed?.type === 'error' ? failed.message : failed?.error?.message;
    if (typeof message === 'string') return cut(message);
    const call = events.findLast((event) => event.item?.type === 'mcp_tool_call' && event.item.status === 'failed');
    if (typeof call?.item?.error?.message === 'string') return cut(call.item.error.message);
  }
  return turn.code === 0 ? '' : cut(lastLine(turn.stderr));
}

/** What the Agent said last in a turn: its reply to the listener's own fixed prompt. */
export function finalReply(client, stdout) {
  if (client === 'claude') { const result = claudeResult(stdout)?.result; return typeof result === 'string' ? result : ''; }
  if (client === 'gemini') {
    const events = codexEvents(stdout);
    const response = events.findLast((event) => event.type === 'result' && typeof event.response === 'string')?.response;
    if (response) return response;
    return events.filter((event) => event.type === 'message' && event.role === 'assistant' && typeof event.content === 'string').map((event) => event.content).join('');
  }
  const said = codexEvents(stdout).findLast((event) => event.item?.type === 'agent_message')?.item?.text;
  return typeof said === 'string' ? said : '';
}
