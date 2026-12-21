#!/usr/bin/env node
// Research Loop 바로 연결, started by the CLI itself.
//
//   node live-auto.mjs enter claude    a session started (the plugin's SessionStart hook; `codex` for Codex)
//   node live-auto.mjs saw claude      a Research Loop tool was used in a session (its PostToolUse hook)
//   node live-auto.mjs leave claude    a session ended (its SessionEnd hook)
//   node live-auto.mjs wake claude --data <folder>    the person asked to pair here: the runner is started if none runs
//   node live-auto.mjs run claude --data <folder>    the runner, which `enter` starts and nobody starts by hand
//
// The plugin "Research Loop Live" runs this file when a session of Claude Code or Codex starts and when it
// ends. The first session starts one runner on this computer. The runner listens as live.mjs does, and goes once
// the last session is gone. Nothing is pasted anywhere, and closing the CLI ends it.
//
// When you use Research Loop in a session yourself, a tool called with a project's id notes that the project works in
// the session's folder on this computer (the latest folder wins; never your home folder or the root). A request's turn
// for that project then works there. The note stays on this computer, in ~/.research-loop/live, with what live.mjs keeps.
//
// What it does and does not do, beyond what live.mjs says of itself:
// - It prints nothing, ever: what a hook prints reaches the model. What it would have said is in a small log in
//   the plugin's own data folder (live-claude.log, live-codex.log).
// - It keeps three things in that folder, readable by you alone: a lock (one runner on a computer), a note for
//   each open session, and its listening ticket for the twelve hours the ticket lives, so that opening the CLI
//   again costs no turn. The ticket can learn that a request waits and say that a turn ended. It cannot read or
//   write research.
// - It starts no turn in its first minute and none for a session that came and went. It runs on a subscription
//   only, never on an API key. It starts nothing in a headless run, in a session on the web, or inside a turn of
//   its own.
// - An answer it is on when you close the CLI is finished first. Then it tells Research Loop that it rests.
// - To turn it off, turn the plugin off.
import { execFileSync, spawn } from 'node:child_process';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, readlinkSync, realpathSync, renameSync, statSync, unlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { homedir, uptime } from 'node:os';
import { basename, isAbsolute, join, parse, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ID, Listener, ONE_TICKET, Shelf, TURN_MARK, korean, messages, signedIn } from './live.mjs';

const SELF = fileURLToPath(import.meta.url);
const RELEASE = /^\d{1,9}\.\d{1,9}\.\d{1,9}$/;
function installedVersion() {
  for (const file of ['../.claude-plugin/plugin.json', '../.codex-plugin/plugin.json', '../gemini/gemini-extension.json']) {
    try {
      const { version } = JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
      if (RELEASE.test(version)) return version;
    } catch { /* The host may ship only its own manifest. */ }
  }
  return '';
}
const VERSION = installedVersion();
function newer(version, previous) {
  if (!RELEASE.test(version) || !RELEASE.test(previous)) return false;
  const before = previous.split('.').map(Number);
  for (const [i, part] of version.split('.').entries()) {
    if (Number(part) !== before[i]) return Number(part) > before[i];
  }
  return false;
}
const CLIENT_NAME = { claude: 'Claude Code', codex: 'Codex', gemini: 'Gemini CLI' };
const MINUTE = 60_000, DAY = 24 * 60 * MINUTE;
/** A lock that was not touched for this long is taken for abandoned; a runner touches its own every twenty seconds. */
const STALE_MS = 90_000;
/** How long after a session starts its hook's own processes are surely gone, so that what still lives is the CLI. */
const SETTLE_MS = 15_000;
const LOG_MAX = 64_000, LOG_KEEP = 32_000;
const PLAIN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
/** The empty folder a turn of the listener runs in (live.mjs makes it): a session there is a turn of its own. */
const OWN_FOLDER = /^research-loop-live-[A-Za-z0-9]{6}$/;
const TICKETS = /rll_[A-Za-z0-9_-]{43}/g;

const KO = {
  started: (name) => `바로 연결을 준비합니다 (${name}).`,
  adopted: '지난 연결을 이어 씁니다.',
  listening: '듣고 있습니다. 웹사이트에서 보낸 요청에 바로 답합니다.',
  apiKey: (name) => `${name}가 API 키로 로그인되어 있어 켜지 않습니다. 구독 계정으로 로그인하면 켜집니다.`,
  unknownSignIn: (name) => `${name}가 어떻게 로그인되어 있는지 알 수 없어 켜지 않습니다.`,
  unusable: (name) => `${name}에 답할 Research Loop 연결이 없습니다.`,
  again: (minutes) => `${minutes}분 뒤 다시 해 봅니다.`,
  gaveUp: (name) => `세 번 해도 켜지 못했습니다. ${name}를 다시 켜면 다시 해 봅니다.`,
  ended: '이 연결이 끝났습니다.',
  resting: '열린 세션이 없어 쉽니다.',
  stopped: '멈췄습니다.',
  handed: '다른 실행이 이어 받아 물러납니다.',
};
const EN = {
  started: (name) => `Getting the live connection ready (${name}).`,
  adopted: 'Took up the session kept from before.',
  listening: 'Listening. Requests sent from the website are answered at once.',
  apiKey: (name) => `${name} is signed in with an API key, so it stays off. Sign in with your subscription to turn it on.`,
  unknownSignIn: (name) => `It cannot tell how ${name} is signed in, so it stays off.`,
  unusable: (name) => `${name} has no Research Loop connection to answer with.`,
  again: (minutes) => `Trying again in ${minutes} min.`,
  gaveUp: (name) => `It could not be turned on in three tries and gave up. Open ${name} again to try again.`,
  ended: 'This session is over.',
  resting: 'No session is open. Resting.',
  stopped: 'Stopped.',
  handed: 'Another runner took over. Standing down.',
};

/** What a hook or the runner was started with. A hook is given the plugin's data folder in its environment. */
export function parseAuto(argv, env = process.env) {
  const [command, client, ...rest] = argv;
  let data = env.PLUGIN_DATA || env.CLAUDE_PLUGIN_DATA || env.GEMINI_EXTENSION_DATA || '';
  let bad = !['run', 'enter', 'saw', 'leave', 'wake'].includes(command) || !Object.hasOwn(CLIENT_NAME, String(client));
  for (let index = 0; index < rest.length; index++) {
    if (rest[index] === '--data' && index + 1 < rest.length) data = String(rest[++index]);
    else bad = true;
  }
  // Waking may be told no folder: Claude Code's own is then found where it keeps it (wake).
  return bad || !(isAbsolute(data) || (command === 'wake' && !data)) ? { command: 'help', client: '', data: '' } : { command, client, data };
}

const pidAlive = (pid) => { try { process.kill(pid, 0); return true; } catch (error) { return error?.code === 'EPERM'; } };
/** The process namespace this program runs in (Linux): a number from another one names nothing here. */
const pidSpace = () => { try { return readlinkSync('/proc/self/ns/pid'); } catch { return ''; } };
const bootedAt = () => Date.now() - uptime() * 1_000;

function parentOf(pid) {
  try {
    if (process.platform === 'win32') return 0;
    if (process.platform === 'linux') {
      const stat = readFileSync(`/proc/${pid}/stat`, 'utf8');
      return Number(stat.slice(stat.lastIndexOf(')') + 2).split(' ')[1]);
    }
    return Number(execFileSync('ps', ['-o', 'ppid=', '-p', String(pid)], { encoding: 'utf8', timeout: 2_000, stdio: ['ignore', 'pipe', 'ignore'] }).trim());
  } catch {
    return 0;
  }
}

/**
 * A process and the ones above it, the nearest first, four at most. For a hook's parent these are whatever ran
 * the hook (a shell, gone at once) and then the CLI itself: the runner watches the first that still lives.
 * Where the system does not tell (Windows), only the process itself is named.
 */
export function ancestors(pid) {
  const chain = [];
  for (let next = pid; chain.length < 4 && Number.isInteger(next) && next > 1 && !chain.includes(next); next = parentOf(next)) chain.push(next);
  return chain;
}

const nameOf = (id) => PLAIN.test(id) ? id : `x${createHash('sha256').update(String(id)).digest('hex').slice(0, 32)}`;

/**
 * What is kept in the plugin's data folder for one client: the lock of the one runner, the listening ticket, a
 * note for each open session, and the log. Everything is the person's alone (0600 in a 0700 folder), and nothing
 * read back from it is believed without a check. No method throws: a folder that cannot be used keeps nothing.
 */
export class Keep {
  constructor(dir, client, options = {}) {
    this.dir = dir;
    this.version = options.version ?? VERSION;
    this.upgradePrefix = `live-${client}.next-`;
    this.pid = options.pid ?? process.pid;
    this.alive = options.alive ?? pidAlive;
    this.space = options.space ?? pidSpace();
    this.now = options.now ?? Date.now;
    this.booted = options.booted ?? bootedAt;
    this.settleMs = options.settleMs ?? SETTLE_MS;
    this.token = randomBytes(12).toString('hex');
    this.lockFile = join(dir, `live-${client}.lock`);
    this.installationFile = join(dir, `live-${client}.installation`);
    this.backgroundFile = join(dir, `live-${client}.background`);
    this.ticketFile = join(dir, `live-${client}.ticket`);
    this.logFile = join(dir, `live-${client}.log`);
    this.sessionDir = join(dir, `sessions-${client}`);
    // For each session, the process that was found to be its CLI.
    this.hosts = new Map();
  }

  installation(codexShelf) {
    this.ensure();
    // A saved ticket belongs to its original id. On a new install use the id of manual Codex, if any.
    const first = codexShelf && !existsSync(this.installationFile) ? codexShelf.codexInstallation() : undefined;
    try { writeFileSync(this.installationFile, first ?? randomUUID(), { flag: 'wx', mode: 0o600 }); }
    catch (error) { if (error.code !== 'EEXIST') return undefined; }
    const id = readFileSync(this.installationFile, 'utf8');
    if (!/^[a-f0-9-]{36}$/.test(id)) return undefined;
    if (codexShelf && id !== first) codexShelf.codexInstallation(id);
    return id;
  }
  background() {
    try { return readFileSync(this.backgroundFile, 'utf8') === 'on'; } catch { return false; }
  }
  setBackground(enabled) {
    if (this.background() === enabled) return;
    if (enabled) writeFileSync(this.backgroundFile, 'on', { mode: 0o600 });
    else { try { unlinkSync(this.backgroundFile); } catch (error) { if (error.code !== 'ENOENT') throw error; } }
  }

  ensure() {
    try { mkdirSync(this.dir, { recursive: true, mode: 0o700 }); return true; } catch { return false; }
  }

  // ── The lock: one runner on a computer ──

  readLock(file = this.lockFile) {
    try {
      const text = readFileSync(file, 'utf8'), { mtimeMs } = statSync(file);
      let held = null;
      try { held = JSON.parse(text); } catch { /* It is judged by its age. */ }
      return { text, mtimeMs, version: RELEASE.test(held?.version) ? held.version : '', pid: Number.isInteger(held?.pid) ? held.pid : 0, token: typeof held?.token === 'string' ? held.token : '', space: typeof held?.space === 'string' ? held.space : null };
    } catch {
      return null;
    }
  }

  /** Abandoned: not touched for a minute and a half, or its holder is gone (asked only where its number means something). */
  stale(lock) {
    return Date.now() - lock.mtimeMs > STALE_MS || (lock.pid > 0 && lock.space === this.space && !this.alive(lock.pid));
  }

  /** Whether a runner holds the lock now. */
  locked(file = this.lockFile) {
    const lock = this.readLock(file);
    return lock !== null && !this.stale(lock);
  }

  /** Takes the lock when nobody holds it, or when whoever did abandoned it. */
  tryLock(file = this.lockFile) {
    if (!this.ensure()) return false;
    for (let round = 0; round < 2; round++) {
      try {
        writeFileSync(file, JSON.stringify({ version: this.version, pid: this.pid, token: this.token, space: this.space }), { flag: 'wx', mode: 0o600 });
        return true;
      } catch (error) {
        if (error?.code !== 'EEXIST') return false;
      }
      const lock = this.readLock(file);
      if (lock === null) continue;
      if (lock.token === this.token) return true;
      if (!this.stale(lock)) return false;
      // Only what was judged is removed: if it changed since, another runner got here first.
      try { if (readFileSync(file, 'utf8') === lock.text) unlinkSync(file); } catch { /* It is gone already. */ }
    }
    return false;
  }

  /** Touches the lock. False when it is no longer this runner's: another took it for abandoned. */
  beat(file = this.lockFile) {
    if (this.readLock(file)?.token !== this.token) return false;
    try { const now = new Date(); utimesSync(file, now, now); return true; } catch { return false; }
  }

  unlock(file = this.lockFile) {
    try { if (this.readLock(file)?.token === this.token) unlinkSync(file); } catch { /* It is gone already. */ }
  }

  waitingFile() { return join(this.dir, this.upgradePrefix + this.version); }

  newerWaiting() {
    try {
      return readdirSync(this.dir).some((entry) => entry.startsWith(this.upgradePrefix)
        && newer(entry.slice(this.upgradePrefix.length), this.version) && this.locked(join(this.dir, entry)));
    } catch { return false; }
  }

  // ── The ticket, for its twelve hours ──

  readTicket() {
    try {
      const kept = JSON.parse(readFileSync(this.ticketFile, 'utf8'));
      if (typeof kept?.ticket !== 'string' || !ONE_TICKET.test(kept.ticket) || !Number.isFinite(kept.expiresAt) || kept.expiresAt <= Date.now()) return null;
      const way = kept.way;
      const known = way && ['strict', 'lean'].includes(way.mode) && (way.name === null || (typeof way.name === 'string' && way.name.length <= 200));
      return { ticket: kept.ticket, expiresAt: kept.expiresAt, way: known ? { mode: way.mode, name: way.name } : null };
    } catch {
      return null;
    }
  }

  writeTicket(session) {
    try {
      if (!this.ensure()) return;
      // Written whole, then moved into place.
      const fresh = `${this.ticketFile}.${this.token}`;
      writeFileSync(fresh, JSON.stringify({ ticket: session.ticket, expiresAt: session.expiresAt, way: session.way ?? null }), { mode: 0o600 });
      renameSync(fresh, this.ticketFile);
    } catch {
      // Not kept: the next start opens a session with a turn.
    }
  }

  dropTicket() {
    try { unlinkSync(this.ticketFile); } catch { /* There was none. */ }
  }

  // ── The sessions that are open ──

  /** Notes a session, with the processes above the hook that told of it. Told again, it is looked at afresh. */
  enter(id, { chain = [] } = {}) {
    try {
      if (!this.ensure()) return;
      mkdirSync(this.sessionDir, { recursive: true, mode: 0o700 });
      const above = chain.filter((pid) => Number.isInteger(pid) && pid > 1).slice(0, 4);
      writeFileSync(join(this.sessionDir, nameOf(id)), JSON.stringify({ at: this.now(), chain: above, space: this.space }), { mode: 0o600 });
    } catch {
      // Not noted: the runner goes when the sessions it knows of are gone.
    }
  }

  leave(id) {
    this.hosts.delete(nameOf(id));
    try { unlinkSync(join(this.sessionDir, nameOf(id))); } catch { /* It was not noted. */ }
  }

  /**
   * The sessions that are still open. One is over when its end was told (its note is gone), when the computer
   * restarted since, when its CLI is gone, or, where no CLI can be watched, after a day. The CLI is the first of
   * the processes named with the session that still lives once the hook's own are surely gone; when none of them
   * does, or they were named in another process namespace, nothing is watched.
   */
  sessions() {
    let names;
    try { names = readdirSync(this.sessionDir); } catch { return []; }
    const now = this.now(), open = [];
    for (const name of names) {
      const file = join(this.sessionDir, name);
      let note = null, at = 0;
      try { note = JSON.parse(readFileSync(file, 'utf8')); } catch { /* It is judged by its age. */ }
      if (Number.isFinite(note?.at)) at = note.at;
      else try { at = statSync(file).mtimeMs; } catch { continue; }
      if (this.over(name, note, at, now)) {
        this.hosts.delete(name);
        try { unlinkSync(file); } catch { /* It is gone already. */ }
      } else {
        open.push(name);
      }
    }
    return open;
  }

  over(name, note, at, now) {
    if (at < this.booted() - MINUTE) return true;
    const chain = note?.space === this.space && Array.isArray(note.chain) ? note.chain.filter((pid) => Number.isInteger(pid) && pid > 1) : [];
    if (chain.length && now - at >= this.settleMs) {
      let seen = this.hosts.get(name);
      if (seen?.at !== at) {
        seen = { at, host: chain.find((pid) => this.alive(pid)) ?? 0 };
        this.hosts.set(name, seen);
      }
      if (seen.host) return !this.alive(seen.host);
    }
    return now - at > DAY;
  }

  // ── The log ──

  /** One line of the runner's own words, with the time. A ticket is never written, and the file stays small. */
  log(line) {
    try {
      if (!this.ensure()) return;
      const text = String(line).replace(TICKETS, 'rll_…').replace(/\s*[\r\n]+\s*/g, ' ').trim();
      appendFileSync(this.logFile, `${new Date().toISOString()} ${text}\n`, { mode: 0o600 });
      if (statSync(this.logFile).size <= LOG_MAX) return;
      const all = readFileSync(this.logFile, 'utf8');
      writeFileSync(this.logFile, all.slice(all.indexOf('\n', all.length - LOG_KEEP) + 1));
    } catch {
      // A log that cannot be written is not worth a failure.
    }
  }
}

/** What a hook was told on its standard input: one JSON object, of which the session's id and folder are read. */
function hookInput(text) {
  try {
    const told = JSON.parse(text);
    return told && typeof told === 'object' ? told : {};
  } catch {
    return {};
  }
}
const sessionOf = (told) => typeof told.session_id === 'string' ? told.session_id : '';

/** A session nobody sits at: a turn of the listener's own, a headless run of Claude Code, or one on the web. */
function unattended(env, told) {
  if (env[TURN_MARK]) return true;
  if (typeof told.cwd === 'string' && OWN_FOLDER.test(basename(told.cwd))) return true;
  if (env.CLAUDE_CODE_REMOTE === 'true') return true;
  return /^sdk-/.test(env.CLAUDE_CODE_ENTRYPOINT ?? '');
}

/** Starts the runner: by itself, with no way to print, in the environment the CLI's own commands run in. */
function startRunner(client, data, env, start) {
  start(process.execPath, [SELF, 'run', client, '--data', data], { detached: true, stdio: 'ignore', windowsHide: true, env }).unref();
}

// Each candidate runs its own installed code. A file names only a version, never a program to execute.
function scheduleRunner(keep, client, data, env, start) {
  const holder = keep.readLock();
  if (!holder || keep.stale(holder)) {
    startRunner(client, data, env, start);
    return 'started';
  }
  if (!keep.version || (holder.version && !newer(keep.version, holder.version))) return 'running';
  if (!keep.locked(keep.waitingFile()) && !keep.newerWaiting()) startRunner(client, data, env, start);
  return holder.version ? 'updating' : 'legacy';
}

/** A session started: it is noted, and the runner is started when none runs. Returns at once, and never fails. */
export async function enter({ client, data, env = process.env, input = '', spawn: start = spawn, chain = ancestors }) {
  try {
    const told = hookInput(input);
    if (unattended(env, told)) return 0;
    const keep = new Keep(data, client);
    keep.enter(sessionOf(told), { chain: chain(process.ppid) });
    if (keep.sessions().length) scheduleRunner(keep, client, data, env, start);
  } catch {
    // A hook never fails the CLI it runs in.
  }
  return 0;
}

/**
 * The person asked to pair a device here (the plugin's pair command): they sit at that CLI, so its session is noted and
 * the runner is started when none runs, as when the session began. A plugin installed in a session already open never
 * heard that session begin, and a pairing is only taken by a runner. Says what it found: 'started', 'running', or
 * 'off' when it could not (nobody sits there, no folder of its own, nothing could be started). Never fails.
 *
 * Claude Code names the plugin's data folder in the command; when it did not, the folder Claude Code keeps for this
 * plugin is used if it is there. Codex is not woken: a command its model runs may be sandboxed away from the network.
 */
/** What waking found, as the exit code live-node.cjs reads. */
export const WOKE = { started: 10, running: 11, off: 12, updating: 13, legacy: 14 };
export async function wake({ client, data, env = process.env, spawn: start = spawn, chain = ancestors, home = homedir() }) {
  try {
    if (client === 'codex' || unattended(env, {})) return 'off';
    const claudeKeeps = join(env.CLAUDE_CONFIG_DIR || join(home, '.claude'), 'plugins', 'data', 'research-loop-live-research-loop');
    const folder = data || (client === 'claude' && existsSync(claudeKeeps) ? claudeKeeps : '');
    if (!isAbsolute(folder)) return 'off';
    const keep = new Keep(folder, client);
    keep.enter(`pair-${process.pid}-${randomBytes(4).toString('hex')}`, { chain: chain(process.ppid) });
    if (!keep.sessions().length) return 'off';
    return scheduleRunner(keep, client, folder, env, start);
  } catch {
    return 'off';
  }
}

/**
 * The project a Research Loop tool was called for, from what a PostToolUse hook is told: the tool of a server whose name
 * says research (mcp__<server>__<tool>), with a project id among its arguments, or among those it passes on
 * (call_tool_read and call_tool_write). Null for anything else.
 */
function projectOf(told) {
  const tool = typeof told.tool_name === 'string' ? told.tool_name : '';
  const mcpServer = typeof told.mcp_context?.server_name === 'string' ? told.mcp_context.server_name : '';
  const server = mcpServer || (tool.startsWith('mcp__') ? tool.slice(5, tool.lastIndexOf('__')) : tool.includes('__') ? tool.slice(0, tool.indexOf('__')) : '');
  if (!/research/i.test(server)) return null;
  const input = told.tool_input && typeof told.tool_input === 'object' ? told.tool_input : {};
  const projectId = [input.project_id, input.arguments?.project_id].find((value) => typeof value === 'string');
  return projectId && ID.test(projectId) ? projectId : null;
}

/**
 * A Research Loop tool was used in a session the person sits at: its folder is noted as where that project works on
 * this computer. Not the home folder or the root, which are no project's. Returns at once, and never fails.
 */
export async function saw({ input = '', env = process.env, shelf = new Shelf(), home = homedir() }) {
  try {
    const told = hookInput(input);
    const projectId = projectOf(told), folder = typeof told.cwd === 'string' ? told.cwd : '';
    if (!projectId || unattended(env, told) || !isAbsolute(folder)) return 0;
    const at = resolve(folder);
    if (at !== resolve(home) && at !== parse(at).root) shelf.learn(projectId, at);
  } catch {
    // A hook never fails the CLI it runs in.
  }
  return 0;
}

/** A session ended: its note goes. The runner sees that by itself. */
export async function leave({ client, data, input = '' }) {
  try { new Keep(data, client).leave(sessionOf(hookInput(input))); } catch { /* There is nothing to forget. */ }
  return 0;
}

/**
 * The runner: listens while a session of its CLI is open, for as long as it holds the lock, until told to stop.
 * Resolves with 0 whatever happens, having printed nothing.
 */
export async function auto(options) {
  const { client, data } = options;
  const env = options.env ?? process.env;
  if (env[TURN_MARK]) return 0;
  const keep = new Keep(data, client, { version: options.version });
  const shelf = options.shelf ?? new Shelf();
  const watchMs = options.watchMs ?? 3_000;
  if (!keep.tryLock()) {
    const previous = keep.readLock();
    if (!keep.version || (previous?.version && !newer(keep.version, previous.version))) return 0;
    const waiting = keep.waitingFile();
    if (!keep.tryLock(waiting)) return 0;
    let cancelled = false;
    options.until?.then(() => { cancelled = true; });
    try {
      while (true) {
        const owner = keep.readLock();
        if (cancelled || keep.newerWaiting() || (owner?.version && !newer(keep.version, owner.version))) return 0;
        if (keep.tryLock()) break;
        if (!keep.beat(waiting)) return 0;
        await new Promise(resolve => setTimeout(resolve, watchMs));
      }
    } finally { keep.unlock(waiting); }
  }

  const name = CLIENT_NAME[client];
  const words = korean(env) ? KO : EN, said = messages(env);
  const say = (line) => keep.log(line);
  const graceMs = options.graceMs ?? MINUTE, beatMs = options.beatMs ?? 20_000, lingerMs = options.lingerMs ?? 5_000;
  const openRetryMs = options.openRetryMs ?? [5 * MINUTE, 30 * MINUTE], endedRetryMs = options.endedRetryMs ?? 10 * MINUTE;
  const started = Date.now();

  // Why it leaves: told to stop, no session left ('empty'), or the lock was taken from it ('lost').
  let why = '', listener = null, stopping = null;
  const leaving = new AbortController();
  const gone = () => leaving.signal.aborted;
  /** Says to Research Loop how this ends, once: resting with the ticket kept, or nothing when another runner took over. */
  const quit = () => {
    stopping ??= listener ? listener.stop(why === 'lost' || why === 'upgrade' ? { handover: true } : { rest: true }) : Promise.resolve();
    return stopping;
  };
  const go = (reason) => {
    if (why) return;
    why = reason;
    leaving.abort();
    // The CLI was closed: an answer in flight ends first. Told to stop, or pushed out, it stops now.
    if (reason === 'empty' || reason === 'upgrade') listener?.wind({ upgrade: reason === 'upgrade' });
    else void quit();
  };
  // A fresh local pairing request can wake this client's failed listener once, including after its
  // last retry. Never shorten the first session's grace period or resume a deliberately ended ticket.
  const lastPair = () => shelf.secrets().filter(secret => secret.client === client).at(-1)?.id;
  let retryPair = null;
  const pause = (ms, pairing) => new Promise((resolve) => {
    if (gone() || !(ms > 0)) { resolve(); return; }
    const done = () => { retryPair = null; clearTimeout(timer); leaving.signal.removeEventListener('abort', done); resolve(); };
    if (pairing) retryPair = () => {
      const requested = lastPair();
      if (requested && requested !== pairing.before) done();
    };
    const timer = Number.isFinite(ms) ? setTimeout(done, ms) : undefined;
    leaving.signal.addEventListener('abort', done, { once: true });
  });

  options.until?.then(() => go('told'));
  const beat = setInterval(() => { if (!keep.beat()) go('lost'); }, beatMs);
  // A session that ends and starts again at once (cleared, resumed) leaves a moment with none: it lingers.
  let emptySince = keep.sessions().length ? 0 : Date.now();
  const watch = setInterval(() => {
    if (keep.newerWaiting()) { go('upgrade'); return; }
    if (keep.background() || keep.sessions().length) { emptySince = 0; retryPair?.(); return; }
    emptySince ||= Date.now();
    if (Date.now() - emptySince >= lingerMs) go('empty');
  }, watchMs);

  /** One try at listening: 'left' when the runner leaves, else why it does not listen ('offline', 'failed', 'ended'). */
  const attempt = async (kept) => {
    const how = await signedIn(listener);
    if (gone()) return 'left';
    if (how !== 'subscription') {
      say(how === 'api' ? words.apiKey(name) : how === 'missing' ? said.noCli(listener.bin) : how === 'none' ? said.notSignedIn(name) : words.unknownSignIn(name));
      return 'failed';
    }
    let ready = false;
    if (kept) {
      const taken = await listener.adopt(kept);
      if (gone()) return 'left';
      if (taken === 'offline') return 'offline';
      if (taken === 'unusable') { say(words.unusable(name)); return 'failed'; }
      if (taken === 'ok') { ready = true; say(words.adopted); }
      // Research Loop no longer knows it (it ended, or was ended), or it is about to end: it is thrown away, and a session is opened.
      else keep.dropTicket();
    }
    if (!ready) {
      await pause(started + graceMs - Date.now());
      if (gone()) return 'left';
      say(said.opening);
      try {
        await listener.open();
      } catch (error) {
        if (gone()) return 'left';
        say(error?.detail ? `${error.message} ${said.said} ${error.detail}` : String(error?.message ?? error));
        return 'failed';
      }
      if (gone()) return 'left';
    }
    say(words.listening);
    return await listener.run() === 'ended' ? 'ended' : 'left';
  };

  try {
    say(words.started(name));
    let failures = 0, offlineWait = options.offlineRetryMs ?? 30_000;
    while (!gone()) {
      const kept = keep.readTicket();
      // Without a ticket a turn is needed: not in the first minute, and not for a session that came and went.
      if (!kept) await pause(started + graceMs - Date.now());
      if (gone()) break;
      listener = new Listener({
        client, env, log: say, words: { ...said, ended: words.ended }, onSession: (session) => keep.writeTicket(session), onBackground: enabled => keep.setBackground(enabled),
        installation: keep.installation(client === 'codex' ? shelf : undefined), shelf,
        ...(options.bin ? { bin: options.bin, binArgs: options.binArgs ?? [] } : {}),
        ...(options.liveUrl ? { liveUrl: options.liveUrl, allowLocal: options.allowLocal === true } : {}),
      });
      const before = lastPair();
      const outcome = await attempt(kept);
      if (outcome === 'left' || gone()) break;
      // This try is over: its listener holds no session that lives, so nothing is said for it.
      await listener.stop({ handover: true });
      listener = null;
      const retry = outcome === 'ended' ? undefined : { before };
      if (outcome === 'offline') {
        // Research Loop cannot be reached: the kept ticket is tried again, and no turn is spent on it.
        await pause(offlineWait, retry);
        offlineWait = Math.min(offlineWait * 2, 5 * MINUTE);
        continue;
      }
      failures += 1;
      if (failures > openRetryMs.length) {
        if (keep.background() && outcome !== 'ended') { await pause(30 * MINUTE, retry); continue; }
        say(words.gaveUp(name));
        await pause(Infinity, retry);
        continue;
      }
      const wait = outcome === 'ended' ? endedRetryMs : openRetryMs[failures - 1];
      say(words.again(Math.max(1, Math.round(wait / MINUTE))));
      await pause(wait, retry);
    }
  } catch (error) {
    say(String(error?.message ?? error));
  } finally {
    clearInterval(beat);
    clearInterval(watch);
    await quit();
    say(why === 'lost' || why === 'upgrade' ? words.handed : why === 'empty' ? words.resting : words.stopped);
    // Only its own lock goes: one that another runner took stays that runner's.
    keep.unlock();
    // A session that started while this runner was leaving saw the lock still held, and started nothing.
    if (why === 'empty' && keep.sessions().length && !keep.locked()) {
      try { startRunner(client, data, env, options.spawn ?? spawn); } catch { /* The next session starts one. */ }
    }
  }
  return 0;
}

/** What a hook is told arrives on standard input; a hook that is told nothing is not kept waiting. */
function readInput(stream) {
  return new Promise((resolve) => {
    if (stream.isTTY) { resolve(''); return; }
    let text = '';
    const done = () => { clearTimeout(timer); resolve(text); };
    const timer = setTimeout(done, 1_000);
    stream.setEncoding('utf8');
    stream.on('data', (chunk) => { if (text.length < 1_000_000) text += chunk; });
    stream.on('end', done);
    stream.on('error', done);
  });
}

export async function main(argv = process.argv.slice(2), env = process.env) {
  const options = parseAuto(argv, env);
  if (options.command === 'enter') return enter({ ...options, env, input: await readInput(process.stdin) });
  if (options.command === 'saw') return saw({ env, input: await readInput(process.stdin) });
  if (options.command === 'leave') return leave({ ...options, input: await readInput(process.stdin) });
  // Not a hook, and still silent: what it found is its exit code, which live-node.cjs reads and pair tells the person.
  if (options.command === 'wake') return WOKE[await wake({ ...options, env })];
  if (options.command !== 'run') return 0;
  let stop;
  const until = new Promise((resolve) => { stop = resolve; });
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, stop);
  return auto({ ...options, env, until, ...(env.RESEARCH_LOOP_LIVE_URL ? { liveUrl: env.RESEARCH_LOOP_LIVE_URL, allowLocal: true } : {}) });
}

const invoked = (() => { try { return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(SELF); } catch { return false; } })();
if (invoked) {
  // Whatever goes wrong, a hook ends well and silent; Gemini's hooks.json prints its own empty JSON object after.
  const done = (code = 0) => process.exit(code);
  const quietly = () => done(0);
  process.on('uncaughtException', quietly);
  process.on('unhandledRejection', quietly);
  main().then(done, quietly);
}
