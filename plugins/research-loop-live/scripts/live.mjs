#!/usr/bin/env node
// Research Loop 바로 연결: what you ask on the website reaches your own Claude Code or Codex at once.
//
//   node live.mjs claude          listen, and have Claude Code answer
//   node live.mjs codex           listen, and have Codex answer
//   node live.mjs check claude    run each step once and say which one fails
//   node live.mjs pair            print a link that pairs a passkey of yours with this computer
//
// It waits on a long poll at Research Loop. For each request it starts one turn of the CLI you already use (Claude
// Code hosted as the Agent SDK hosts it, or Codex's app-server), signed in as you are, with a fixed prompt that names
// the request by its ids, in the project's folder on this computer when one is known. The Agent takes the request and
// answers it through its own Research Loop connection. Up to three turns run at once, thirty an hour at most.
//
// What it does and does not do:
// - A turn runs with your own CLI's settings, plugins and permissions: what you always allow runs, what you deny stays
//   denied, and what the CLI would ask you at the terminal is asked on the website instead. It goes ahead only on a
//   허용 signed by a passkey you paired with this computer; no answer within ten minutes is a refusal.
// - It learns from Research Loop that a request waits or was taken back, and the answers to its questions. It tells
//   Research Loop which requests its turns are on, with one word of seven for what each is doing, what its CLI asks
//   (the kind, the tool, and the command or file), and which computer this is. What you asked and what the Agent
//   reads and writes pass between your CLI and Research Loop, as in any session of yours.
// - It talks to no address but Research Loop's, opens no port, and runs nothing it is sent. What it keeps (the
//   passkeys you paired, a pairing secret for a day, which project works in which folder here, and which Claude Code
//   session each conversation goes on in) is in one folder in your home folder, readable by you alone:
//   ~/.research-loop/live.
// - Each agent can resume its own native session for a web conversation on this computer. Research Loop binds the
//   session to its owner, agent and project scope. Gemini advertises whether its sessions can be reopened.
// - A model and a reasoning effort you chose on the website for this computer come with Research Loop's answers, and
//   a request's turn is started with them (--model and --effort, or your CLI's own way). Each is taken only as a
//   name of letters, digits and . _ : / - ; anything else is dropped, and your CLI's settings decide as before.
// - Codex is asked once which models it offers (its app-server's model/list, what /model shows you), and their names
//   and the efforts each takes are told to Research Loop, so the website lists them for you to choose from.
// - It drops API keys from a turn's environment, so a turn runs on your subscription and never on paid API use,
//   unless you start it with --allow-api.
// - Its ticket lives in memory for twelve hours. Ctrl+C stops it and says so to Research Loop.
import { spawn } from 'node:child_process';
import { createHash, createHmac, createPublicKey, randomBytes, randomUUID, timingSafeEqual, verify } from 'node:crypto';
import { accessSync, closeSync, constants, linkSync, lstatSync, mkdirSync, mkdtempSync, openSync, readdirSync, readFileSync, readSync, realpathSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, hostname, tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EFFORT, MODEL_NAME, codexModels, codexNeedsFreshLogin, readCodexModels, readCodexPlugins } from './live-models.mjs';
export { codexModels };

import { GEMINI_PLUGIN_SERVER, SITE_URL, TURN_LINE, discoverConnections, geminiPolicy, geminiPolicyFile, json, requestArgs, turnArgs } from './live-connections.mjs';
export { CODEX_LEAN, CODEX_PLUGIN_SERVER, FUNCTION_URL, GEMINI_PLUGIN_SERVER, SITE_URL, SYSTEM_PROMPT, TURN_LINE, claudeRule, claudeServers, codexFound, geminiServers, plansFor, requestArgs, turnArgs } from './live-connections.mjs';

/** The only address a ticket is ever sent to. */
export const LIVE_URL = `${SITE_URL}/live`;
/** What a ticket looks like, whole. */
export const ONE_TICKET = /^rll_[A-Za-z0-9_-]{43}$/;
/** Set on every CLI this program starts: a listener that the CLI starts by itself (the plugin's) stands down inside a turn. */
export const TURN_MARK = 'RESEARCH_LOOP_LIVE_TURN';
/** What a project's or a request's id looks like, whole. */
export const ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;
const CLIENT_NAME = { claude: 'Claude Code', codex: 'Codex', gemini: 'Gemini CLI' };

/** How many turns one listener runs at once. */
export const SLOTS = 3;
import { TICKETS, cut, upTo, claudeTalk, codexTalk, geminiTalk } from './live-turns.mjs';
export { claudeQuestion, claudeAnswer, codexQuestion, codexAnswer, geminiQuestion, geminiAnswer, refusal } from './live-turns.mjs';
import { ACTS, actOf, legacyAct, usageOf } from './live-activity.mjs';
export { ACTS, actOf, usageOf };
/** How many turns one listener starts in an hour, at most. */
export const TURNS_PER_HOUR = 30;
/** What a CLI asks about, and how much of a question is sent: the database's own limits. */
/** A question waits ten minutes at Research Loop, and this much longer here, so an answer given in time is heard. */
const ASK_FOR_MS = 10 * 60_000, ASK_GRACE_MS = 30_000;
/** A turn that only changed what it does is said so this long after the poll before, at the soonest. */
const ACT_GAP_MS = 2_000;
const SETTLE_MS = 3_000; // How long a CLI that has nothing left to answer is given to go on by itself, or to exit.
const LAST_WORDS_MS = 250; // A CLI that exited is done once its output has been still for this long.
const TURN_TIMEOUT_MS = 0; // A user turn ends on completion or cancellation. Startup and network calls have their own deadlines.
const OPEN_TIMEOUT_MS = 3 * 60_000;
const LIST_TIMEOUT_MS = 60_000;
const POLL_TIMEOUT_MS = 40_000;
const RENEW_BEFORE_MS = 30 * 60_000;
const RENEW_AGAIN_MS = 5 * 60_000;
const MAX_OPEN_TURNS = 4;
const MAX_OUTPUT = 1024 * 1024;

// 페어링과 서명 (spec 2026-11-28-agent-as-its-cli-design). This computer trusts a passkey only through a pairing it made
// itself: a secret shown on its own screen, in the link the person opens, answered with a MAC that Research Loop's
// server cannot make because it never sees the secret. What the CLI asks about runs only on a 허용 signed by such a
// passkey, or by a key the passkey granted for eight hours. The website signs these same words.

/** Where a 허용 is signed: the site's origin, and the relying party of its passkeys. */
export const SIGN_ORIGIN = 'https://airesearchloop.com';
export const SIGN_RP_ID = 'airesearchloop.com';
const PAIR_LINK = `${SIGN_ORIGIN}/pair#`;
const PAIR_FOR_MS = 24 * 3_600_000;
/** How long a passkey may grant a key the browser made, and how far a browser's clock may run from this one's. */
const GRANT_MS = 8 * 3_600_000;
const SKEW_MS = 2 * 60_000;
/** The kinds of passkey the site makes: ES256, EdDSA and RS256, each with the key type and curve it must have. */
const PASSKEY_KINDS = { '-7': ['ec', 'prime256v1'], '-8': ['ed25519', undefined], '-257': ['rsa', undefined] };
const B64URL = /^[A-Za-z0-9_-]+$/;

const sha256 = (data) => createHash('sha256').update(data).digest();
const bytesOf = (text) => typeof text === 'string' && B64URL.test(text) ? Buffer.from(text, 'base64url') : null;
/** A public key from its SPKI, if it is of the kind named; otherwise null. */
function spkiKey(text, [type, curve]) {
  const der = bytesOf(text);
  if (!der) return null;
  try {
    const key = createPublicKey({ key: der, format: 'der', type: 'spki' });
    return key.asymmetricKeyType === type && key.asymmetricKeyDetails?.namedCurve === curve ? key : null;
  } catch {
    return null;
  }
}
const passkeyKey = (device) => PASSKEY_KINDS[device?.alg] ? spkiKey(device.publicKey, PASSKEY_KINDS[device.alg]) : null;

/** What a question showed, as one digest: its kind, title and detail, as this listener sent them. */
export const questionDigest = ({ kind, title, detail }) => sha256(`${kind}\n${title}\n${detail}`).toString('hex');
/** The words a 허용 signs: the question's id, the digest of what it showed, the decision and when it was signed. */
export const decisionText = (question, decision, signedAt) =>
  ['research-loop/live/answer/v1', question.id, questionDigest(question), decision, String(signedAt)].join('\n');
/**
 * The permission modes a person may choose on the website for this computer's Claude Code turns (spec
 * 2026-12-04-ten-of-ten-design §AP): edits allowed without asking, or Claude Code's auto mode. Bypassing every
 * permission, plan and dontAsk are not offered. Nothing chosen is the CLI's own settings.
 */
export const PERMISSION_MODES = ['acceptEdits', 'auto'];
/** The words a choice of permission mode signs: this computer's installation, the mode and when it was signed. */
export const modeText = (installation, mode, signedAt) => ['research-loop/live/mode/v1', installation, mode, String(signedAt)].join('\n');
/** The words a passkey signs to let a key the browser made sign for it until `expiresAt`. */
export const grantText = (key, expiresAt) => ['research-loop/live/grant/v1', key, String(expiresAt)].join('\n');

/** A pairing secret: its id names it in polls; its key leaves this computer only in the link the person opens. */
export function pairingSecret(now = Date.now()) {
  const id = randomBytes(16).toString('base64url'), key = randomBytes(32).toString('base64url');
  return { id, key, link: `${PAIR_LINK}${id}.${key}`, expiresAt: now + PAIR_FOR_MS };
}
/** The MAC a device answers a pairing secret with: its credential and key, under the secret's key. */
export const pairingMac = (secret, credentialId, publicKey) => createHmac('sha256', Buffer.from(secret.key, 'base64url'))
  .update(['research-loop/live/pair/v1', secret.id, credentialId, publicKey].join('\n')).digest('base64url');
/** Whether a pairing a poll told answers this secret: the MAC is the one only the secret makes, over a passkey's key. */
export function pairingHolds(secret, pairing) {
  const mac = bytesOf(pairing?.mac);
  if (!mac || pairing.pairingId !== secret.id || typeof pairing.credentialId !== 'string') return false;
  const want = Buffer.from(pairingMac(secret, pairing.credentialId, pairing.publicKey), 'base64url');
  return mac.length === want.length && timingSafeEqual(mac, want) && Boolean(passkeyKey(pairing));
}

/** Whether a WebAuthn assertion is the passkey's signature over `text`, made at the site, the person present and verified. */
export function assertionHolds(assertion, device, text, { origin = SIGN_ORIGIN, rpId = SIGN_RP_ID } = {}) {
  const key = passkeyKey(device);
  const data = bytesOf(assertion?.authenticatorData), client = bytesOf(assertion?.clientDataJSON), signature = bytesOf(assertion?.signature);
  if (!key || !data || !client || !signature || data.length < 37 || assertion.credentialId !== device.credentialId) return false;
  let said;
  try {
    said = JSON.parse(client.toString('utf8'));
  } catch {
    return false;
  }
  if (said?.type !== 'webauthn.get' || said.challenge !== sha256(text).toString('base64url') || said.origin !== origin || said.crossOrigin === true) return false;
  // The relying party's digest, then the flags: user present (bit 0) and user verified (bit 2).
  if (!data.subarray(0, 32).equals(sha256(rpId)) || (data[32] & 0x05) !== 0x05) return false;
  try {
    return verify(device.alg === -8 ? null : 'sha256', Buffer.concat([data, sha256(client)]), key, signature);
  } catch {
    return false;
  }
}

/**
 * Why a proof does not hold, in a word, or null when it holds: signed by a passkey this computer paired and still
 * kept, or by a key such a passkey granted for at most eight hours as of `at`, over `textAt(signedAt)`, and signed
 * not before `notBefore` nor after now.
 */
function signedTrouble(proof, textAt, { notBefore, at, devices, now, origin, rpId }) {
  if (!proof || proof.v !== 1 || typeof proof.signedAt !== 'number' || !['passkey', 'session'].includes(proof.by)) return 'shape';
  if (proof.signedAt < notBefore || proof.signedAt > now + SKEW_MS) return 'time';
  const text = textAt(proof.signedAt);
  const signer = proof.by === 'passkey' ? proof : proof.grant;
  const device = devices.find((paired) => paired.credentialId === signer?.credentialId);
  if (!device) return 'unpaired';
  if (proof.by === 'passkey') return assertionHolds(proof, device, text, { origin, rpId }) ? null : 'signature';
  const grant = proof.grant, granted = at ?? proof.signedAt;
  if (typeof grant.expiresAt !== 'number' || grant.expiresAt < granted || grant.expiresAt > granted + GRANT_MS + SKEW_MS) return 'time';
  if (!assertionHolds(grant, device, grantText(grant.key, grant.expiresAt), { origin, rpId })) return 'signature';
  const key = spkiKey(grant.key, PASSKEY_KINDS['-7']), signature = bytesOf(proof.signature);
  if (!key || signature?.length !== 64) return 'signature';
  try {
    return verify('sha256', Buffer.from(text), { key, dsaEncoding: 'ieee-p1363' }, signature) ? null : 'signature';
  } catch {
    return 'signature';
  }
}

/**
 * Why a 허용's proof does not hold for the question this listener asked, in a word, or null when it holds: over this
 * question, this decision, not before the question was asked, by a passkey or a key it granted that holds now.
 */
export function proofTrouble(proof, { question, decision, askedAt, devices, now = Date.now(), origin, rpId }) {
  return signedTrouble(proof, (signedAt) => decisionText(question, decision, signedAt), { notBefore: askedAt - SKEW_MS, at: now, devices, now, origin, rpId });
}

/**
 * Why the proof of a permission mode chosen on the website does not hold, in a word, or null when it holds: over this
 * computer's installation and this mode, signed after the last choice this listener took (`after`), so an old choice
 * handed again is not taken, by a passkey or a key it granted that held when it was signed (the listener may hear
 * the choice hours later). Going back to the CLI's own settings needs no proof, and is not checked here.
 */
export function modeTrouble(proof, { installation, mode, after = 0, devices, now = Date.now(), origin, rpId }) {
  if (!PERMISSION_MODES.includes(mode) || typeof installation !== 'string' || !installation) return 'shape';
  return signedTrouble(proof, (signedAt) => modeText(installation, mode, signedAt), { notBefore: after + 1, at: null, devices, now, origin, rpId });
}

/** Added when the turn works in an empty folder because the project's folder is unknown. */
export const EMPTY_FOLDER_LINE = ' This folder is empty: no folder of this project is known on this computer yet. If the request needs its code or files, say so once, and that the folder is learned when the person uses Research Loop from Claude Code, Codex or Gemini CLI in the project\'s folder here.';

export const openPrompt = (client) => [
  'Set up the Research Loop listener on this computer.',
  `Call the Research Loop tool call_tool_write with {"name":"open_live_session","arguments":{"client":"${client}"}}.`,
  'Reply with the ticket value from its result, exactly as returned, and nothing else. It is a short-lived listening ticket for this computer only.',
].join('\n');

/**
 * What this computer keeps of its own for Research Loop, shared by its Claude Code and Codex listeners: the passkeys
 * it paired, the pairing secrets it showed (a day each, three at most), and which project works in which folder here
 * (learned from the person's own use of the CLIs, fifty at most). One folder in the home folder, the person's alone
 * (0700, its files 0600), each update written whole and then moved into place. Nothing read back is believed without a
 * check, and no method throws: a folder that cannot be used keeps nothing.
 */
export class Shelf {
  constructor(dir, codexChats = dir ? null : join(homedir(), 'Documents', 'Codex')) {
    this.dir = dir ?? join(homedir(), '.research-loop', 'live');
    this.codexChats = codexChats;
  }

  read(name, fallback) {
    try {
      return JSON.parse(readFileSync(join(this.dir, name), 'utf8'));
    } catch {
      return fallback;
    }
  }

  write(name, value, { createOnly = false } = {}) {
    try {
      mkdirSync(this.dir, { recursive: true, mode: 0o700 });
      const file = join(this.dir, name), fresh = `${file}.${randomBytes(6).toString('hex')}`;
      writeFileSync(fresh, JSON.stringify(value), { mode: 0o600, flag: 'wx' });
      if (createOnly) {
        // Publish the complete file only if another listener hasn't got there first.
        try { linkSync(fresh, file); } finally { rmSync(fresh, { force: true }); }
      } else renameSync(fresh, file);
      return true;
    } catch {
      return false;
    }
  }

  /** Manual Codex can run without a plugin data folder. An installed plugin can seed this id on its first run. */
  codexInstallation(prior) {
    const name = 'codex-installation.json';
    let id = this.read(name);
    if (!id) {
      this.write(name, prior ?? randomUUID(), { createOnly: true });
      id = this.read(name);
    }
    return typeof id === 'string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id) ? id : undefined;
  }

  /** The passkeys this computer paired: { credentialId, publicKey, alg }, each of a kind it can check. */
  devices() {
    const kept = this.read('paired.json', []);
    return (Array.isArray(kept) ? kept : []).filter((device) => typeof device?.credentialId === 'string' && passkeyKey(device))
      .map(({ credentialId, publicKey, alg }) => ({ credentialId, publicKey, alg })).slice(-20);
  }

  pin(device) {
    const { credentialId, publicKey, alg } = device;
    return this.write('paired.json', [...this.devices().filter((kept) => kept.credentialId !== credentialId), { credentialId, publicKey, alg }].slice(-20));
  }

  /** Keeps only the passkeys named: one Research Loop no longer lists is forgotten. */
  keep(credentialIds) {
    return this.write('paired.json', this.devices().filter((device) => credentialIds.includes(device.credentialId)));
  }

  /** The pairing secrets still within their day. */
  secrets() {
    const kept = this.read('pairing.json', []);
    return (Array.isArray(kept) ? kept : []).filter((secret) => /^[A-Za-z0-9_-]{22}$/.test(secret?.id) && /^[A-Za-z0-9_-]{43}$/.test(secret.key)
      && Number.isFinite(secret.expiresAt) && secret.expiresAt > Date.now()).slice(-3);
  }

  addSecret(secret, client) {
    const requested = Object.hasOwn(CLIENT_NAME, client) ? { client } : {};
    return this.write('pairing.json', [...this.secrets(), { id: secret.id, key: secret.key, expiresAt: secret.expiresAt, ...requested }].slice(-3));
  }

  /**
   * The permission mode last taken for this installation's Claude Code turns, and when the person signed the choice:
   * { mode, signedAt }, mode empty for the CLI's own settings. A choice is taken only when signed after this one.
   */
  permission(installation) {
    const kept = this.read('permission.json', null);
    return kept?.installation === installation && Number.isSafeInteger(kept.signedAt) && kept.signedAt >= 0 && (kept.mode === '' || PERMISSION_MODES.includes(kept.mode))
      ? { mode: kept.mode, signedAt: kept.signedAt } : { mode: '', signedAt: 0 };
  }

  keepPermission(installation, { mode, signedAt }) {
    return this.write('permission.json', { installation, mode, signedAt });
  }

  /** Which project works in which folder here, as [project id, folder], the latest last: where the person last used Research Loop. */
  folders() {
    const kept = this.read('folders.json', []);
    return (Array.isArray(kept) ? kept : []).filter((place) => Array.isArray(place) && place.length === 2 && placeHolds(place[0], place[1])).slice(-50);
  }

  learn(projectId, path) {
    if (!placeHolds(projectId, path)) return false;
    const folders = this.folders();
    if (folders.some(([id, at]) => id === projectId && at === path)) return true;
    return this.write('folders.json', [...folders.filter(([id]) => id !== projectId), [projectId, path]].slice(-50));
  }

  /**
   * The CLI session each conversation goes on in, as [conversation, session id, folder, when], the latest last. A
   * session is the CLI's own, kept by the CLI where it keeps the person's other sessions: this is only its name.
   * Two weeks without a turn, or two hundred newer conversations, and the name is forgotten.
   */
  sessions(now = Date.now()) {
    const kept = this.read('sessions.json', []);
    return (Array.isArray(kept) ? kept : []).filter((entry) => Array.isArray(entry) && entry.length === 4 && sessionHolds(entry)
      && now - entry[3] < SESSION_KEPT_MS).slice(-200);
  }

  boundSession(conversation) {
    if (!BOUND_CHAT.test(conversation)) return null;
    const saved = this.read(`sessions/${conversation.replace('/', '-')}.json`, null);
    return Array.isArray(saved) && saved.length === 4 && sessionHolds(saved) && saved[0] === conversation
      && saved[3] > Date.now() - SESSION_KEPT_MS ? saved : null;
  }

  /** The session a conversation goes on in, when its last turn ran in this folder; else null. */
  session(conversation, folder) {
    const found = BOUND_CHAT.test(conversation) ? this.boundSession(conversation) : this.sessions().find(([name]) => name === conversation);
    return found && found[2] === folder ? found[1] : null;
  }

  keepSession(conversation, sessionId, folder, now = Date.now()) {
    const entry = [conversation, sessionId, folder, now];
    if (!sessionHolds(entry)) return false;
    if (BOUND_CHAT.test(conversation)) {
      const records = new Shelf(join(this.dir, 'sessions'));
      if (!records.write(`${conversation.replace('/', '-')}.json`, entry)) return false;
      // Independent records let different CLI processes save at the same time.
      try {
        const files = readdirSync(records.dir).filter(name => /^(codex|claude|gemini)-[0-9a-f]{64}\.json$/.test(name));
        const newest = files.map(name => ({ name, at: statSync(join(records.dir, name)).mtimeMs })).sort((a, b) => b.at - a.at);
        for (const [index, file] of newest.entries()) if (index >= 200 || file.at < now - SESSION_KEPT_MS) rmSync(join(records.dir, file.name), { force: true });
      } catch { /* Another process may already have pruned an old record. */ }
      return true;
    }
    return this.write('sessions.json', [...this.sessions(now).filter(([name]) => name !== conversation), entry].slice(-200));
  }

  dropSession(conversation) {
    if (BOUND_CHAT.test(conversation)) return this.write(`sessions/${conversation.replace('/', '-')}.json`, null);
    return this.write('sessions.json', this.sessions().filter(([name]) => name !== conversation));
  }

  // Some clients group unassigned chats by directory. Keep the opaque key in the binding.
  workingFolder(conversation, fallback, now = Date.now()) {
    if (!BOUND_CHAT.test(conversation)) return fallback;
    const [client] = conversation.split('/');
    if (client === 'gemini') {
      try {
        const directory = join(this.dir, 'workspaces', conversation);
        mkdirSync(directory, { recursive: true, mode: 0o700 });
        return realpathSync(directory);
      } catch { return fallback; }
    }
    const saved = this.boundSession(conversation)?.[2];
    const privateRoot = join(this.dir, 'workspaces', client);
    const roots = client === 'codex' && this.codexChats ? [this.codexChats, privateRoot] : [privateRoot];
    // Keep an existing workspace even when Codex Desktop was installed later.
    if (saved) {
      for (const root of roots) {
        try {
          if (!lstatSync(root).isDirectory()) continue;
          const parent = realpathSync(root);
          const old = root === privateRoot && saved === join(parent, basename(conversation));
          const named = dirname(dirname(saved)) === parent && /^\d{4}-\d\d-\d\d$/.test(basename(dirname(saved)))
            && /^research-loop-\d\d-\d\d-\d\d(?:-\d+)?$/.test(basename(saved));
          if ((old || named) && realpathSync(saved) === saved && statSync(saved).isDirectory()) return saved;
        } catch { /* That workspace no longer exists. */ }
      }
    }
    const time = new Date(now);
    const local = new Date(now - time.getTimezoneOffset() * 60_000).toISOString();
    for (const root of roots) {
      try {
        // Only use Codex's desktop root if it already exists. Servers and other clients stay private.
        if (root === privateRoot) mkdirSync(root, { recursive: true, mode: 0o700 });
        if (!lstatSync(root).isDirectory()) continue;
        const parent = realpathSync(root);
        const day = join(parent, local.slice(0, 10));
        mkdirSync(day, { recursive: true, mode: 0o700 });
        if (realpathSync(day) !== day) continue;
        const prefix = join(day, 'research-loop-' + local.slice(11, 19).replaceAll(':', '-'));
        for (let n = 1; n <= 100; n++) {
          const path = n === 1 ? prefix : prefix + '-' + n;
          try { mkdirSync(path, { mode: 0o700 }); return path; }
          catch (error) { if (error.code !== 'EEXIST') throw error; }
        }
      } catch { /* A desktop root may be unavailable to a background process. */ }
    }
    return fallback;
  }
}

const SESSION_KEPT_MS = 14 * 24 * 3_600_000;
const BOUND_CHAT = /^(codex|claude|gemini)\/[0-9a-f]{64}$/;
/** A kept session's name as it can be believed: a conversation's key, the CLI's own session id, an absolute folder and a time. */
const sessionHolds = ([conversation, sessionId, folder, at]) => typeof conversation === 'string' && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}\/[A-Za-z0-9][A-Za-z0-9_:-]{0,63}$/.test(conversation)
  && typeof sessionId === 'string' && /^[A-Za-z0-9][A-Za-z0-9_-]{7,63}$/.test(sessionId)
  && typeof folder === 'string' && isAbsolute(folder) && folder.length <= 1_024 && !/[\u0000-\u001f\u007f-\u009f]/.test(folder)
  && Number.isFinite(at);

/** The conversation a request belongs to, read from its id as Research Loop reads it (`<conversation>.<turn>`; without a dot, the window's first). */
export function conversationOf(requestId) {
  const dot = requestId.indexOf('.');
  return dot > 0 ? requestId.slice(0, dot) : 'first';
}

/** A project's folder as it can be kept and told: a whole id, and an absolute path on one line, 1,024 characters at most. */
const placeHolds = (projectId, path) => typeof projectId === 'string' && ID.test(projectId) && typeof path === 'string' && isAbsolute(path)
  && path.length <= 1_024 && !/[\u0000-\u001f\u007f-\u009f]/.test(path);

/** The fixed prompt of one request. It holds the request's ids and none of its words. */
export function requestPrompt(projectId, taskId, followUp = false, freshChat = false, lastAnswered) {
  if (typeof projectId !== 'string' || typeof taskId !== 'string' || !ID.test(projectId) || !ID.test(taskId)) throw new Error('A request is named by its ids.');
  const previous = lastAnswered ? `,"last_answered":"${sha256(lastAnswered).toString('hex').slice(0, 16)}"` : '';
  return [
    followUp ? 'The person sent a follow-up in your current conversation. Incorporate it into the ongoing work.' : 'Research Loop\n\nNobody is here to answer questions, so do not ask any.',
    `1. Call the Research Loop tool call_tool_write with {"name":"take_request","arguments":{"project_id":"${projectId}","task_id":"${taskId}"${previous}}}.`,
    followUp ? '2. If taken:false, continue your original request. For already_steered after a lost receipt, recover the input with get_ai_task before continuing. Never repeat work.' : '2. If the result says taken:false, reply "skipped" and stop.',
    '3. Only start work after taken:true. On a database error retry that exact take once. If it still fails, stop and report the error. Do not reconstruct the conversation from other project tasks.',
    ...(freshChat ? ['This is a fresh native session. If the packet offers historyStart, read get_ai_task with history_cursor:historyStart.'] : []),
    'Use the chat history and file instructions returned by the take before doing the requested work.',
    followUp
      ? '4. When take_request returns steeredInto, direct all progress and one combined answer_request to that task id only. Otherwise answer the new task separately because the earlier turn could not accept it.'
      : `4. Finish with call_tool_write {"name":"answer_request","arguments":{"project_id":"${projectId}","task_id":"${taskId}","answer":"<your answer>"}}, then reply "done".`,
  ].join('\n');
}

import { codexLoginProblem, connectionProblem, korean, messages, problem } from './live-messages.mjs';
export { korean, messages };

export function parseArgs(argv) {
  const options = { command: 'listen', client: '', allowApi: false, model: '' };
  const rest = [];
  let help = false, listener = '';
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === '--allow-api') options.allowApi = true;
    // Whether a listener here takes the pairing: told by live-node.cjs, which woke it (live-auto.mjs wake).
    else if (arg === '--listener') { listener = String(argv[++index] ?? ''); if (!['started', 'running', 'off', 'updating', 'legacy'].includes(listener)) help = true; }
    else if (arg === '--model') { options.model = String(argv[++index] ?? ''); if (!/^[A-Za-z0-9][A-Za-z0-9._:[\]-]{0,80}$/.test(options.model)) help = true; }
    else if (String(arg).startsWith('-')) help = true;
    else rest.push(arg);
  }
  if (rest[0] === 'pair') return { ...options, command: rest.length === 1 && !help && !options.model && !options.allowApi ? 'pair' : 'help', ...(listener ? { listener } : {}) };
  if (listener) help = true;
  if (rest[0] === 'check') { options.command = 'check'; rest.shift(); }
  options.client = rest[0] ?? '';
  if (help || rest.length !== 1 || !(options.client in CLIENT_NAME)) return { ...options, command: 'help' };
  return options;
}

const API_KEYS = ['ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'CODEX_API_KEY', 'OPENAI_API_KEY', 'GEMINI_API_KEY', 'GOOGLE_API_KEY'];
/** What a CLI sets for the commands and plugin hooks of one session of its. A listener that a CLI started by itself holds them. */
const SESSION_MARKS = [
  'RESEARCH_LOOP_LIVE_NODE_FALLBACK', 'RESEARCH_LOOP_LIVE_PAIR_CLIENT',
  'CLAUDECODE', 'CLAUDE_CODE_ENTRYPOINT', 'CLAUDE_CODE_SESSION_ID', 'CLAUDE_CODE_CHILD_SESSION', 'CLAUDE_CODE_SESSION_ATTENDED', 'CLAUDE_CODE_BRIDGE_SESSION_ID',
  'CLAUDE_PID', 'CLAUDE_EFFORT', 'CLAUDE_PROJECT_DIR', 'AI_AGENT', 'CLAUDE_PLUGIN_ROOT', 'CLAUDE_PLUGIN_DATA', 'PLUGIN_ROOT', 'PLUGIN_DATA', 'CODEX_THREAD_ID', 'CODEX_TOOL_CALL_ID',
  'GEMINI_CLI_EXTENSION_PATH', 'GEMINI_EXTENSION_DATA', 'ANTIGRAVITY_CLI_ALIAS', 'ANTIGRAVITY_AGENT',
];
/**
 * The environment a turn runs in: yours, without the keys that would bill a turn as API use, and without the marks
 * of the session the listener was started from. A turn is a session of its own.
 */
export function childEnv(env, allowApi = false) {
  const next = { ...env };
  for (const key of [...SESSION_MARKS, ...(allowApi ? [] : API_KEYS)]) delete next[key];
  return next;
}

// An npm CLI's shebang can pick up the old Node again after the launcher found a newer one.
// Only adapt a plain Node script at the first executable on PATH. Leave native binaries, shell
// wrappers, relative paths and user-supplied commands to the platform.
function nodeScript(client, env) {
  if (process.platform === 'win32' || env.RESEARCH_LOOP_LIVE_NODE_FALLBACK !== '1') return '';
  for (const dir of (env.PATH || '').split(':')) {
    if (!isAbsolute(dir)) return '';
    const file = join(dir, client);
    try {
      if (!statSync(file).isFile()) continue;
      accessSync(file, constants.X_OK);
    } catch { continue; }
    let fd;
    try {
      fd = openSync(file, 'r');
      const head = Buffer.alloc(96);
      const size = readSync(fd, head, 0, head.length, 0);
      return /^#![ \t]*\/usr\/bin\/(?:env[ \t]+)?node[ \t]*\r?\n/.test(head.toString('utf8', 0, size)) ? file : '';
    } catch { return ''; }
    finally { if (fd !== undefined) closeSync(fd); }
  }
  return '';
}

/** Top-level keys of a config.toml, or those of one [table]: only quoted strings are read. */
function tomlKeys(text, table = '') {
  const keys = {};
  let current = '';
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.replace(/\s+#.*$/, '').trim();
    const header = /^\[([^\]]+)\]$/.exec(line);
    if (header) { current = header[1].trim(); continue; }
    const pair = /^([A-Za-z0-9_.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')$/.exec(line);
    if (pair && current === table) keys[pair[1]] = pair[2] ?? pair[3];
  }
  return keys;
}

/**
 * The model a CLI answers with when it is not told one, read where the CLI itself reads it and before any turn
 * (owner 2026-12-03 19:39: "각 회사마다 model보는 방법 있지 않아? '/model'로 정한다던지"). Claude Code: ANTHROPIC_MODEL,
 * then the project's settings.local.json and settings.json, then the person's settings.json (where /model keeps it).
 * Codex: the project's then the person's config.toml, the chosen profile first, with model_reasoning_effort. Gemini
 * CLI: GEMINI_MODEL, then settings.json's model.name. Only a name and an effort are taken; nothing found is
 * "default", the CLI's own choice.
 */
export function configuredModel(client, { env = process.env, home = env.HOME || homedir(), cwd = '', read = (file) => readFileSync(file, 'utf8') } = {}) {
  const text = (file) => { try { return read(file); } catch { return null; } };
  const named = (model, effort) => MODEL_NAME.test(String(model ?? '')) ? { model, ...(EFFORT.test(String(effort ?? '')) ? { effort } : {}) } : null;
  const inProject = (...parts) => cwd ? [join(cwd, ...parts)] : [];
  if (client === 'claude') {
    const found = named(env.ANTHROPIC_MODEL) ?? [...inProject('.claude', 'settings.local.json'), ...inProject('.claude', 'settings.json'), join(env.CLAUDE_CONFIG_DIR || join(home, '.claude'), 'settings.json')]
      .map((file) => named(json(text(file) ?? '')?.model)).find(Boolean);
    if (found) return found;
  } else if (client === 'codex') {
    for (const file of [...inProject('.codex', 'config.toml'), join(env.CODEX_HOME || join(home, '.codex'), 'config.toml')]) {
      const body = text(file);
      if (body === null) continue;
      const top = tomlKeys(body), profile = top.profile ? tomlKeys(body, `profiles.${top.profile}`) : {};
      const found = named(profile.model ?? top.model, profile.model_reasoning_effort ?? top.model_reasoning_effort);
      if (found) return found;
    }
  } else if (client === 'gemini') {
    const settings = (file) => { const value = json(text(file) ?? '')?.model; return named(typeof value === 'string' ? value : value?.name); };
    const found = named(env.GEMINI_MODEL) ?? [...inProject('.gemini', 'settings.json'), join(home, '.gemini', 'settings.json')].map(settings).find(Boolean);
    if (found) return found;
  }
  return { model: 'default' };
}
const lastLine = (text) => String(text ?? '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean).at(-1) ?? '';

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

/** Why a turn failed, in the CLI's own short words. Never a line of what the turn read or wrote. */
export function explain(client, turn) {
  if (client === 'claude') {
    const result = claudeResult(turn.stdout);
    if (result) {
      if (typeof result.subtype === 'string' && result.subtype !== 'success') return cut([result.subtype, ...(Array.isArray(result.errors) && result.errors.length ? [result.errors.join('; ')] : [])].join(': '));
      if (result.is_error && typeof result.result === 'string') return cut(result.result);
      const denied = [...new Set((Array.isArray(result.permission_denials) ? result.permission_denials : []).map((denial) => denial?.tool_name).filter((name) => typeof name === 'string'))];
      if (denied.length) return cut(`denied: ${denied.slice(0, 3).join(', ')}`);
    }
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
function finalReply(client, stdout) {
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
const said = (turn) => `${turn.stdout}\n${turn.stderr}`;
const isOldCli = (turn) => turn.code !== 0 && /unknown option|unexpected argument|unrecognized (option|argument)|Unknown arguments?:|Unknown feature flag/i.test(turn.stderr);
const needsApproval = (turn) => /cancelled MCP tool call|approval is unavailable in exec mode/i.test(said(turn));

/** For cmd.exe, which starts the .cmd shims npm installs: an argument with a space or a quote goes in quotes. */
export const quoteForCmd = (arg) => /^[A-Za-z0-9_\-./:=*,@+]+$/.test(arg) ? arg : `"${arg.replace(/(\\*)"/g, '$1$1\\"').replace(/(\\+)$/, '$1$1')}"`;

export class Listener {
  constructor(options = {}) {
    if (!(options.client in CLIENT_NAME)) throw new Error('The client is claude, codex or gemini.');
    this.client = options.client;
    this.name = CLIENT_NAME[this.client];
    this.model = options.model ?? '';
    this.env = { ...childEnv(options.env ?? process.env, options.allowApi === true), [TURN_MARK]: '1' };
    this.bin = options.bin ?? this.client;
    const script = !options.bin && nodeScript(this.client, options.env ?? process.env);
    this.executable = script ? process.execPath : this.bin;
    this.binArgs = script ? [script] : options.binArgs ?? [];
    this.fetch = options.fetch ?? globalThis.fetch;
    this.log = options.log ?? ((line) => console.log(line));
    this.words = options.words ?? messages(options.env ?? process.env);
    this.turnTimeoutMs = options.turnTimeoutMs ?? TURN_TIMEOUT_MS;
    this.openTimeoutMs = options.openTimeoutMs ?? OPEN_TIMEOUT_MS;
    this.listTimeoutMs = options.listTimeoutMs ?? LIST_TIMEOUT_MS;
    this.pollTimeoutMs = options.pollTimeoutMs ?? POLL_TIMEOUT_MS;
    this.killGraceMs = options.killGraceMs ?? 5_000;
    this.settleMs = options.settleMs ?? SETTLE_MS;
    this.actGapMs = options.actGapMs ?? ACT_GAP_MS;
    this.sleep = options.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms)));
    this.now = options.now ?? Date.now;
    // Told each time a session is this listener's (opened, opened again, or a kept one taken up): what to keep of it.
    this.onSession = options.onSession ?? null;
    this.onBackground = options.onBackground;
    this.installation = options.installation;
    this.slots = SLOTS;
    // A conversation goes on in one CLI session; `memory: false` starts every request anew, as before.
    this.memory = options.memory !== false;
    this.modelInfo = {};
    this.choice = { model: '', effort: '' };
    // The permission mode chosen on the website for Claude Code turns (read from the shelf when first needed), the last
    // choice a poll handed over, as `<mode>:<signed at>` (said back, so the same one is not handed again at once), and
    // the mode the last turn said it ran in since that choice (until one does, the mode it holds is told).
    this.permission = null;
    this.permissionHeard = null; // No reply about this computer's preference since startup.
    this.permissionRan = '';
    this.liveUrl = options.liveUrl ?? LIVE_URL;
    let url = null;
    try { url = new URL(this.liveUrl); } catch { /* Said below. */ }
    const local = options.allowLocal === true && url !== null && ['127.0.0.1', 'localhost'].includes(url.hostname);
    if (!local && this.liveUrl !== LIVE_URL) throw new Error('A ticket is only ever sent to Research Loop.');
    this.ticket = '';
    this.expiresAt = 0;
    this.renewAt = Infinity;
    this.renewFailed = false;
    this.plan = null;
    this.first = null;
    // The requests this listener started a turn for, each with the word on how it ended that Research Loop has not
    // heard ('' while the turn runs, and once it heard).
    this.attempted = new Map();
    this.stopped = false;
    this.winding = false;
    this.upgrading = false;
    this.over = false;
    this.offline = false;
    // Every CLI this listener started that still runs, and the one that opens a session.
    this.children = new Set();
    // The CLIs that answered and still work on what they left in the background, each with its conversation.
    this.left = new Map();
    this.opener = null;
    // The requests being answered, by project and id: each with what its turn is on and the way to interrupt it.
    this.turns = new Map();
    this.lastDelivered = new Map();
    // How much of the plan is used, as the CLI last told, and what was last sent of it.
    this.usage = {};
    this.usageSaid = '';
    // The models the CLI lists (Codex), asked once while this listener runs: the question in flight, or its answer.
    this.models = null;
    this.modelsRetryAt = Infinity;
    // The poll in flight (hung up to say what the turns are on now), when the last one went out, and a hang-up that waits.
    this.idle = null;
    this.polledAt = 0;
    this.nudging = null;
    this.renewing = null;
    this.aborts = new Set();
    this.cwd = '';
    this.halted = new Promise((resolve) => { this.halt = resolve; });
    // What this computer keeps of its own: the passkeys it paired, its pairing secrets, which project works in which folder.
    this.shelf = options.shelf ?? new Shelf();
    // What it last said of itself to Research Loop (hello), and this computer's name.
    this.said = null;
    this.machine = upTo(options.machine ?? hostname(), 64).replace(/\s+/g, ' ').trim() || 'computer';
    // Where a 허용 is signed: Research Loop's site, unless a test names its own.
    this.signOrigin = options.signOrigin ?? SIGN_ORIGIN;
    this.signRpId = options.signRpId ?? SIGN_RP_ID;
    // The questions that wait for the person, by id; the answers heard, to be said in the next poll; when turns started.
    this.questions = new Map();
    this.heard = new Set();
    this.started = [];
    this.paused = false;
    this.hourSaid = false;
    this.askGraceMs = options.askGraceMs ?? ASK_GRACE_MS;
  }

  /** The empty folder a session opens in, and where a turn works when no folder of its project is known here. */
  folder() {
    this.cwd ||= realpathSync(mkdtempSync(join(tmpdir(), 'research-loop-live-')));
    return this.cwd;
  }

  /** The passkeys paired with this computer, as kept now: the other CLI's listener may have paired one since. */
  get devices() {
    return this.shelf.devices();
  }

  /** Where a project's turn works: its folder on this computer when one is known and is still there; else the empty one. */
  folderFor(projectId) {
    const path = this.shelf.folders().find(([id]) => id === projectId)?.[1];
    try {
      if (typeof path === 'string' && statSync(path).isDirectory()) return path;
    } catch {
      // Moved or removed since it was learned: the empty folder.
    }
    return this.folder();
  }

  /** Waits, unless the listener is stopped first. */
  rest(ms, signal) {
    const aborted = signal ? new Promise((resolve) => { if (signal.aborted) resolve(); else signal.addEventListener('abort', resolve, { once: true }); }) : this.halted;
    return Promise.race([this.sleep(ms), this.halted, aborted]);
  }

  /**
   * Runs the CLI once with `input` on its standard input. Resolves with how it ended; never rejects. `onStart` is
   * handed the way to interrupt this run alone, and `onLine` each whole line it prints, as it prints it. `onDone` is
   * told when a run that talks was given the end of its input, with the way to go on without waiting for its exit.
   */
  cli(args, input, timeoutMs, { onStart, onLine, onDone, talk, cwd } = {}) {
    return new Promise((resolve) => {
      const all = [...this.binArgs, ...args];
      const launch = (viaShell) => {
        let stdout = '', stderr = '', line = '', timedOut = false, settled = false, heard = 0, hard, harder, last;
        let child;
        const options = { cwd: cwd ?? this.folder(), env: this.env, windowsHide: true };
        try {
          child = viaShell ? spawn([this.bin, ...all].map(quoteForCmd).join(' '), { ...options, shell: true }) : spawn(this.executable, all, options);
        } catch (error) {
          resolve({ code: 127, stdout, stderr: String(error?.message ?? error), timedOut, missing: error?.code === 'ENOENT' });
          return;
        }
        this.children.add(child);
        const finish = (result) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer); clearTimeout(hard); clearTimeout(harder); clearTimeout(last);
          this.children.delete(child);
          resolve(result);
        };
        // An interrupt ends a turn; a turn that ignores it is stopped.
        const interrupt = () => {
          if (settled || hard) return;
          child.kill('SIGINT');
          hard = setTimeout(() => child.kill('SIGTERM'), this.killGraceMs);
          harder = setTimeout(() => child.kill('SIGKILL'), this.killGraceMs * 3);
        };
        const timer = timeoutMs > 0 ? setTimeout(() => { timedOut = true; interrupt(); }, timeoutMs) : undefined;
        onStart?.(interrupt);
        const keep = (text, chunk) => { const next = text + chunk; return next.length > 2 * MAX_OUTPUT ? next.slice(-MAX_OUTPUT) : next; };
        child.stdout?.setEncoding('utf8');
        child.stderr?.setEncoding('utf8');
        child.stdout?.on('data', (chunk) => {
          heard++;
          stdout = keep(stdout, chunk);
          if (!onLine && !talk) return;
          const lines = (line + chunk).split('\n');
          // A line too long to be a step is let go: what is left of it reads as nothing.
          line = lines.pop().slice(0, MAX_OUTPUT);
          for (const whole of lines) { onLine?.(whole); void talk?.line(whole); }
        });
        child.stderr?.on('data', (chunk) => { heard++; stderr = keep(stderr, chunk); });
        child.on('error', (error) => {
          // On Windows a CLI installed by npm is a .cmd shim, which only a shell starts.
          if (error?.code === 'ENOENT' && process.platform === 'win32' && !viaShell && !settled) { settled = true; clearTimeout(timer); this.children.delete(child); launch(true); return; }
          finish({ code: 127, stdout, stderr: String(error?.message ?? error), timedOut, missing: error?.code === 'ENOENT' });
        });
        // What is left goes on: its output is still taken, and thrown away, so it never blocks.
        const letGo = () => { for (const stream of [child.stdout, child.stderr]) { stream?.removeAllListeners('data'); stream?.resume(); stream?.unref?.(); } };
        const leave = () => {
          if (settled) return null;
          letGo();
          child.unref();
          finish({ code: 0, stdout, stderr, timedOut, missing: false });
          return child;
        };
        const over = (code, signal) => finish({ code: code ?? (signal ? 143 : 1), stdout, stderr, timedOut, missing: viaShell && /is not recognized/.test(stderr) });
        child.on('close', over);
        // `close` also waits for every program the CLI left running with its output (a dev server started in a turn), so
        // the turn would hold its place for as long as that runs. Once the CLI itself exited, its last words are read
        // and the turn is over.
        child.on('exit', (code, signal) => {
          const until = Date.now() + this.killGraceMs;
          const listen = () => {
            const before = heard;
            // The look comes after the pending reads (setImmediate), so a busy moment never cuts the output short.
            last = setTimeout(() => setImmediate(() => {
              if (settled) return;
              if (heard !== before && Date.now() < until) { listen(); return; }
              letGo();
              over(code, signal);
            }), LAST_WORDS_MS);
          };
          if (!settled) listen();
        });
        child.stdin?.on('error', () => undefined);
        // A turn that talks keeps its input open until it is done; anything else is handed its input and the end of it.
        if (talk) void talk.start({ write: (text) => { if (!settled && child.stdin?.writable) child.stdin.write(text); }, end: () => { child.stdin?.end(); onDone?.(leave); } });
        else child.stdin?.end(input ?? '');
      };
      launch(false);
    });
  }

  discover({ verifyOAuth = false } = {}) {
    return discoverConnections({
      client: this.client,
      list: args => this.cli(args, '', this.listTimeoutMs),
      installedPlugins: () => readCodexPlugins(talk => this.cli(['app-server'], null, Math.min(this.listTimeoutMs, 6_000), { talk })),
      needsLogin: verifyOAuth ? name => this.codexRefreshFailed(name) : null,
    });
  }

  codexRefreshFailed(server) {
    return codexNeedsFreshLogin(talk => this.cli(['app-server'], null, Math.min(this.listTimeoutMs, 6_000), { talk }), server);
  }

  /** What keeps a turn from being started, when the CLI's lists were read and hold no connection that can be used. */
  unusable(found) {
    return connectionProblem(found, this);
  }

  /**
   * Opens a session: one headless turn asks the Agent's own connection for a ticket, and a look tries the ticket.
   * The ways are tried from the tightest; the one that works is kept for every later turn. With `pinned`, only the
   * way that worked before is tried. Throws with a reason when no way does.
   */
  async open({ pinned = false, found = null } = {}) {
    let plans;
    if (pinned && this.plan) {
      if (this.client === 'codex' && this.plan.name && await this.codexRefreshFailed(this.plan.name)) throw codexLoginProblem(this.words, this.plan.name);
      plans = [this.plan];
    } else {
      const read = found ?? await this.discover({ verifyOAuth: true });
      const trouble = this.unusable(read);
      if (trouble) throw trouble;
      plans = [...read.plans];
    }
    const tried = new Set(plans.map((plan) => plan.rule));
    let last = null, lastPlan = plans[0];
    for (let turns = 0; plans.length && turns < MAX_OPEN_TURNS && !this.stopped && !this.winding; turns++) {
      const plan = lastPlan = plans.shift();
      if (this.client === 'gemini') writeFileSync(geminiPolicyFile(this.folder()), geminiPolicy(plan.name ?? GEMINI_PLUGIN_SERVER), { mode: 0o600 });
      const turn = last = await this.cli(turnArgs(this.client, plan, { cwd: this.folder(), model: this.model }), openPrompt(this.client), this.openTimeoutMs, { onStart: (interrupt) => { this.opener = interrupt; } });
      this.opener = null;
      if (turn.missing) throw problem('missing', this.words.noCli(this.bin));
      // A turn that asked twice holds two tickets, and the last one is the one that lives.
      for (const ticket of [...new Set(said(turn).match(TICKETS) ?? [])].reverse().slice(0, 3)) {
        const looked = await this.poll(ticket, { look: true });
        if (looked.kind === 'offline' || looked.kind === 'slow') throw problem('offline', this.words.offline);
        if (looked.kind !== 'ok') continue;
        this.hold(ticket, plan, looked);
        return;
      }
      if (isOldCli(turn)) throw problem('old_cli', this.words.oldCli(this.name), explain(this.client, turn));
      const rule = this.client === 'claude' && !pinned ? learnedRule(turn.stdout) : null;
      if (rule && !tried.has(rule)) { tried.add(rule); plans.unshift({ mode: 'lean', name: null, url: null, rule }); }
    }
    const detail = last ? explain(this.client, last) || cut(finalReply(this.client, last.stdout), 200) : '';
    if (last && needsApproval(last)) {
      const table = lastPlan?.plugin ? `[plugins."${lastPlan.plugin}".mcp_servers.${lastPlan.name}]` : `[mcp_servers.${lastPlan?.name}]`;
      throw problem('approval', this.words.codexApproval(`${table}\ndefault_tools_approval_mode = "approve"`), detail);
    }
    if (last) {
      const diagnostic = said(last);
      const hint = /invalid_grant|unauthorized|refresh[ _]token|OAuth token refresh failed:\s*Failed to parse server response|HTTP.?401/i.test(diagnostic) ? this.words.authFailed(this.name)
        : /handshak|MCP startup failed|resources\/list failed|failed to get client/i.test(diagnostic) ? this.words.mcpFailed(this.name) : '';
      if (hint) throw problem('no_ticket', hint);
    }
    throw problem('no_ticket', this.words.noTicket, detail);
  }

  /** A ticket that a look just proved is this listener's session from now on. */
  hold(ticket, plan, looked) {
    this.ticket = ticket;
    this.plan = plan;
    this.expiresAt = looked.expiresAt || this.now() + 12 * 3_600_000;
    this.renewAt = this.expiresAt - RENEW_BEFORE_MS;
    this.renewFailed = false;
    this.over = false;
    this.first = looked;
    this.onSession?.({ ticket, expiresAt: this.expiresAt, way: { mode: plan.mode, name: plan.name ?? null } });
    // A new ticket is a new row on Research Loop's side: it has heard nothing of this computer yet.
    this.said = null;
    void this.hello();
    this.modelsRetryDelay = 60_000;
    this.modelsRetryAt = 0;
    void this.tellModels();
  }

  /**
   * What this computer says of itself, for the person's eyes only: its name, which project works in which folder here
   * (the latest twenty), and the credential ids of the passkeys it paired.
   */
  about() {
    return { name: this.machine, folders: this.shelf.folders().slice(-20).map(([project_id, path]) => ({ project_id, path })), devices: this.devices.map((device) => device.credentialId) };
  }

  /**
   * Says it to Research Loop, until Research Loop takes it (owner 2026-12-04: "이름 없는 컴퓨터? 페어링된 컴퓨터 없음?"):
   * a hello that was refused or lost is said again with the next poll, one at a time, and a refusal is logged once.
   * Until it is taken the website knows neither this computer's name nor the passkeys it paired.
   */
  async hello() {
    if (this.telling) return;
    this.telling = true;
    const ticket = this.ticket, said = JSON.stringify(this.about());
    try {
      const response = await this.request('/hello', { method: 'POST', headers: { authorization: `Bearer ${ticket}`, 'content-type': 'application/json' }, body: said }, 10_000);
      if (response.ok) {
        if (ticket === this.ticket) this.said = said;
        this.helloRefused = null;
      } else if (this.helloRefused !== response.status) {
        this.helloRefused = response.status;
        this.log(this.words.helloFailed(response.status));
      }
    } catch {
      // Offline or cut short: said again with the next poll.
    } finally {
      this.telling = false;
    }
  }

  /**
   * Codex lists its models (its app-server's model/list): asked once while this listener runs and told to Research
   * Loop for each ticket, so the box on the website lists them in place of a name to type. A CLI that lists nothing
   * is retried on the current ticket with increasing intervals, up to one hour.
   */
  async tellModels() {
    if (this.client !== 'codex') return;
    const ticket = this.ticket;
    this.modelsRetryAt = Infinity;
    this.models ??= readCodexModels(talk => this.cli(['app-server'], null, this.listTimeoutMs, { talk }));
    const models = await this.models;
    if (ticket !== this.ticket) return;
    if (!models.length) {
      this.models = null;
      this.modelsRetryAt = this.now() + this.modelsRetryDelay;
      this.modelsRetryDelay = Math.min(this.modelsRetryDelay * 2, 3_600_000);
      return;
    }
    // The catalog's recommendation can differ from the CLI profile or --model. A web override is temporary:
    // the slider must still know which efforts will work when the person goes back to the CLI's own model.
    const local = this.model || this.cliDefaults().model;
    const listed = models.some(entry => entry.name === local)
      ? models.map(entry => ({ ...entry, default: entry.name === local })) : models;
    const sent = await this.post('/models', { models: listed });
    if (!sent && ticket === this.ticket) this.modelsRetryAt = this.now() + 60_000;
  }

  /**
   * Takes up a session that was kept from an earlier run (the plugin's runner keeps its ticket for its twelve
   * hours), without a turn: a look tries the ticket, and the CLI's own lists say how a turn is started, the way
   * that worked before when they still offer it. Nothing kept is believed: 'ok', or why not ('invalid',
   * 'unauthorized', 'offline', 'old' when it is in the half hour in which a session opens its next one, so that
   * taking it up would start that turn at once, or 'unusable' when the ticket is good and the CLI has nothing to
   * answer with).
   */
  async adopt(kept) {
    const ticket = kept?.ticket;
    if (typeof ticket !== 'string' || !ONE_TICKET.test(ticket)) return 'invalid';
    const looked = await this.poll(ticket, { look: true });
    if (looked.kind === 'unauthorized') return 'unauthorized';
    if (looked.kind !== 'ok') return 'offline';
    if ((looked.expiresAt || Number(kept.expiresAt) || 0) - this.now() <= RENEW_BEFORE_MS) return 'old';
    const found = await this.discover();
    if (this.unusable(found) || !found.plans.length) return 'unusable';
    const plan = found.plans.find((candidate) => candidate.mode === kept.way?.mode && (candidate.name ?? null) === (kept.way?.name ?? null)) ?? found.plans[0];
    this.hold(ticket, plan, looked);
    return 'ok';
  }

  async request(path, init, timeoutMs) {
    const controller = new AbortController();
    this.aborts.add(controller);
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const outer = init?.signal;
    const relay = () => controller.abort();
    if (outer?.aborted) controller.abort();
    else outer?.addEventListener('abort', relay, { once: true });
    try {
      return await this.fetch(`${this.liveUrl}${path}`, { ...init, signal: controller.signal });
    } finally {
      clearTimeout(timer);
      outer?.removeEventListener('abort', relay);
      this.aborts.delete(controller);
    }
  }

  /**
   * One poll. It says how many turns this listener runs at once and, for each turn it is on, the request and one
   * word for what the turn is doing; Research Loop counts it as a sign of life, and answers as soon as there is a
   * request this listener has room for or a turn to stop. A `look` only tries the ticket, and is answered at once.
   * A poll that this listener hung up itself (`signal`) is to be asked `again`: nothing is wrong.
   */
  noteModel(model, effort) {
    if (typeof model === 'string' && MODEL_NAME.test(model)) {
      this.modelInfo = { model, ...(typeof effort === 'string' && EFFORT.test(effort) ? { effort } : {}) };
    }
  }

  /**
   * What the person chose on the website for this computer: a model and an effort as the CLI writes them, each empty
   * for "as the CLI is set". It comes with a poll's answer and is used from the next request's turn on; what the last
   * turn reported is forgotten, since it ran with the choice before. Anything that is not a name is no choice.
   */
  choose(model, effort) {
    const next = { model: typeof model === 'string' && MODEL_NAME.test(model) ? model : '', effort: typeof effort === 'string' && EFFORT.test(effort) ? effort : '' };
    if (next.model === this.choice.model && next.effort === this.choice.effort) return;
    this.choice = next;
    this.modelInfo = {};
  }

  /** The permission mode a request's turn of Claude Code starts in: empty for the CLI's own settings. */
  permissionMode() {
    if (this.client !== 'claude' || !this.installation || !this.permissionHeard) return '';
    this.permission ??= this.shelf.permission(this.installation);
    return this.permission.mode;
  }

  /**
   * The permission mode the person chose on the website for this computer, with the proof their browser signed. A
   * mode that lets a turn act without asking stands in for their 허용, so it is taken only when the proof holds
   * (modeTrouble) and is newer than the choice taken before; one that does not hold leaves the CLI's own settings,
   * as does nothing chosen. What was taken is kept on the shelf, so a listener started again keeps it.
   */
  permit(choice, proof) {
    if (this.client !== 'claude' || !this.installation) return;
    const mode = PERMISSION_MODES.includes(choice) ? choice : '';
    const heard = mode && Number.isSafeInteger(proof?.signedAt) ? `${mode}:${proof.signedAt}` : '';
    if (heard === this.permissionHeard) return;
    this.permissionHeard = heard;
    const kept = (this.permission ??= this.shelf.permission(this.installation));
    if (mode && kept.mode === mode && kept.signedAt === proof?.signedAt) return;
    const trouble = mode ? modeTrouble(proof, { installation: this.installation, mode, after: kept.signedAt, devices: this.devices, now: this.now(), origin: this.signOrigin, rpId: this.signRpId }) : null;
    const next = trouble || !mode ? { mode: '', signedAt: kept.signedAt } : { mode, signedAt: proof.signedAt };
    if (trouble) this.log(this.words.modeRefused(trouble));
    if (next.mode === kept.mode && next.signedAt === kept.signedAt) return;
    this.permission = next;
    this.permissionRan = '';
    this.shelf.keepPermission(this.installation, next);
    if (!trouble) this.log(this.words.modeChosen(next.mode));
  }

  /** The permission mode a Claude Code turn said it runs in, told to the person beside what they chose. */
  noteMode(mode) {
    if (typeof mode === 'string' && /^[A-Za-z]{1,24}$/.test(mode)) this.permissionRan = mode;
  }

  /** The model and effort a request's turn is started with: the person's choice, else the model the listener was started with. */
  turnModel() {
    return { model: this.choice.model || this.model, effort: this.choice.effort };
  }

  /**
   * The model to tell. Started with a model and none chosen on the website: that name, as it was typed. Otherwise what
   * the last turn reported (the model that really ran), else the chosen name, else what the CLI's settings say (read
   * again each minute). The chosen effort is told wherever the source says none.
   */
  modelNow() {
    const { model, effort } = this.turnModel();
    const said = (info) => (info.effort || !effort ? info : { ...info, effort });
    if (this.model && !this.choice.model) return said({ model: this.model });
    if (this.modelInfo.model) return said(this.modelInfo);
    if (model) return said({ model });
    return said(this.cliDefaults());
  }

  cliDefaults() {
    if (!this.configured || this.now() - this.configured.at > 60_000) {
      this.configured = { at: this.now(), info: configuredModel(this.client, { env: this.env, cwd: this.folder() }) };
    }
    return this.configured.info;
  }

  async poll(ticket, { busy = [], look = false, signal } = {}) {
    try {
      const slots = this.upgrading ? Math.max(1, busy.length) : this.slots === 0 ? 0 : Math.max(this.slots, busy.length);
      const query = new URLSearchParams(look ? { wait: '0' } : { slots: String(slots) });
      if (!look && this.client !== 'gemini') query.set('steer', '1');
      if (this.installation) query.set('installation', this.installation);
      if (!look) for (const [name, value] of Object.entries(this.modelNow())) query.set(name, value);
      // The choice of model and effort this listener holds: Research Loop tells another one at once.
      if (!look && this.installation) query.set('choice', `${this.choice.model},${this.choice.effort}`);
      // The permission mode chosen last heard, and the one its turns run in (Claude Code): another is handed at once.
      if (!look && this.installation && this.client === 'claude') {
        query.set('permission', this.permissionHeard ?? '');
        query.set('ran', this.permissionRan || this.permissionMode() || 'default');
      }
      for (const turn of busy) query.append('busy', `${turn.request.projectId},${turn.request.id},${this.activityDetail ? turn.act : legacyAct(turn.act)}`);
      for (const turn of busy) if (turn.steer && turn.request.sessionKey) query.append('steerable', turn.request.id);
      // Apart from the act, so that a server that does not know them yet passes over them.
      for (const turn of busy) for (const said of ['compacting', 'compacted']) if (turn[said]) query.append(said, turn.request.id);
      // The answers heard since the poll before: Research Loop forgets them once it is told.
      const heard = look ? [] : [...this.heard].slice(0, 9);
      for (const id of heard) query.append('heard', id);
      // The pairing secrets this computer showed: the devices that answered them are told.
      const secrets = look ? [] : this.shelf.secrets();
      for (const secret of secrets) query.append('pairing', secret.id);
      const response = await this.request(`?${query}`, { headers: { authorization: `Bearer ${ticket}` }, signal }, this.pollTimeoutMs);
      if (response.status === 401) return { kind: 'unauthorized' };
      if (response.status === 429) return { kind: 'slow', waitMs: Math.min(120, Math.max(5, Number(response.headers.get('retry-after')) || 30)) * 1_000 };
      if (response.status !== 200) return { kind: 'offline' };
      const body = await response.json();
      this.activityDetail = body?.activityDetail === true;
      if (Number.isInteger(body?.slotLimit) && body.slotLimit >= 0 && body.slotLimit <= 32767) this.slots = body.slotLimit;
      if (typeof body?.background === 'boolean') this.onBackground?.(body.background && body.end !== true);
      if (body && ('modelChoice' in body || 'effortChoice' in body)) this.choose(body.modelChoice, body.effortChoice);
      if (!look) this.permit(body?.permissionChoice, body?.permissionProof);
      for (const id of heard) this.heard.delete(id);
      const named = (list) => (Array.isArray(list) ? list : []).filter((request) => typeof request?.id === 'string' && typeof request.projectId === 'string' && ID.test(request.id) && ID.test(request.projectId));
      const answers = (Array.isArray(body?.answers) ? body.answers : []).filter((answer) => typeof answer?.id === 'string');
      const devices = Array.isArray(body?.devices) ? body.devices.filter((id) => typeof id === 'string') : null;
      const pairings = (Array.isArray(body?.pairings) ? body.pairings : []).map((pairing) => ({ pairing, secret: secrets.find((secret) => secret.id === pairing?.pairingId) }));
      return {
        kind: 'ok', requests: named(body?.requests), steers: named(body?.steers), stop: named(body?.stop),
        waiting: Boolean(body?.requests?.length || body?.steers?.length),
        expiresAt: Date.parse(String(body?.expiresAt ?? '')) || 0, answers, devices, pairings, paused: body?.paused === true, end: body?.end === true,
      };
    } catch {
      return { kind: signal?.aborted ? 'again' : 'offline' };
    }
  }

  /**
   * Asks the person on the website what the CLI would ask at the terminal, and waits for the answer: { decision, why }.
   * A 허용 counts only when it is signed by a passkey this computer paired and still keeps (checked in `heed`); no
   * answer by Research Loop's ten minutes, a paused or ending listener, or a computer with no passkey is a refusal.
   * `onCancel` is handed the way to give the question up (the CLI withdrew it).
   */
  async ask(turn, asked, onCancel) {
    if (this.paused || this.stopped || this.winding || this.over) return { decision: 'decline', why: this.paused ? 'paused' : 'ended' };
    if (!this.devices.length) { this.log(this.words.unpaired); return { decision: 'decline', why: 'unpaired' }; }
    const sent = { id: randomUUID(), ...asked };
    let reply;
    try {
      reply = await this.request('/ask', {
        method: 'POST', headers: { authorization: `Bearer ${this.ticket}`, 'content-type': 'application/json' },
        body: JSON.stringify({ id: sent.id, project_id: turn.request.projectId, task_id: turn.request.id, kind: sent.kind, title: sent.title, detail: sent.detail, offers_turn: sent.offersTurn }),
      }, 10_000);
    } catch {
      return { decision: 'decline', why: 'offline' };
    }
    if (reply.status === 429) return { decision: 'decline', why: 'busy' };
    const body = reply.status === 200 ? await reply.json().catch(() => null) : null;
    if (!body) return { decision: 'decline', why: 'offline' };
    if (body.paused === true) return { decision: 'decline', why: 'paused' };
    const askedAt = this.now(), until = (Date.parse(String(body.expiresAt ?? '')) || askedAt + ASK_FOR_MS) + this.askGraceMs;
    turn.act = 'asking';
    this.log(this.words.asking);
    this.nudge(true);
    return new Promise((resolve) => {
      const done = (answer) => {
        if (!this.questions.delete(sent.id)) return;
        clearTimeout(timer);
        turn.act = 'thinking';
        this.log(answer.decision === 'decline' ? this.words.refused(answer.why) : this.words.allowed);
        this.nudge(false);
        resolve(answer);
      };
      const timer = setTimeout(() => done({ decision: 'decline', why: 'expired' }), Math.max(0, until - this.now()));
      this.questions.set(sent.id, { question: sent, askedAt, done, turn });
      onCancel?.(() => done({ decision: 'decline', why: 'ended' }));
    });
  }

  /** What a poll told of the questions: each answer is checked and handed to its turn, and is said to be heard. */
  heed(answers) {
    for (const answer of answers) {
      this.heard.add(answer.id);
      const waiting = this.questions.get(answer.id);
      if (!waiting) continue;
      if (answer.decision === 'decline') { waiting.done({ decision: 'decline', why: 'refused' }); continue; }
      const known = answer.decision === 'accept' || (answer.decision === 'accept_turn' && waiting.question.offersTurn);
      const trouble = known ? proofTrouble(answer.proof, { question: waiting.question, decision: answer.decision, askedAt: waiting.askedAt, devices: this.devices, now: this.now(), origin: this.signOrigin, rpId: this.signRpId }) : 'shape';
      waiting.done(trouble ? { decision: 'decline', why: trouble === 'unpaired' ? 'unpaired' : 'unverified' } : { decision: answer.decision });
    }
  }

  /** Every question that waits is refused at once: the listener is paused, told to end, or stopped. */
  refuseAll(why) {
    for (const waiting of [...this.questions.values()]) waiting.done({ decision: 'decline', why });
  }

  async post(path, body) {
    try {
      const response = await this.request(path, { method: 'POST', headers: { authorization: `Bearer ${this.ticket}`, 'content-type': 'application/json' }, body: JSON.stringify(body) }, 10_000);
      return response.ok;
    } catch {
      return false;
    }
  }

  /**
   * How much of the plan is used, sent to the website when a whole percent or a time it fills again changed: the
   * numbers alone, so the person sees it beside the box they ask in.
   */
  tellUsage(told) {
    const usage = { ...this.usage, ...told };
    const body = Object.fromEntries(Object.entries(usage).map(([key, window]) => [key, { used: window.used, resets_at: window.resetsAt }]));
    const said = JSON.stringify(body);
    this.usage = usage;
    if (said === this.usageSaid) return;
    this.usageSaid = said;
    void this.post('/usage', body);
  }

  /**
   * Wake the long poll immediately for the first activity, readiness for input, permission requests and completion.
   * Subsequent activity changes share a poll at most once every two seconds.
   */
  nudge(atOnce) {
    if (this.stopped || (this.nudging && !atOnce)) return;
    clearTimeout(this.nudging);
    this.nudging = null;
    const wait = atOnce ? 0 : this.polledAt + this.actGapMs - this.now();
    if (wait <= 0) this.idle?.abort();
    else this.nudging = setTimeout(() => { this.nudging = null; this.idle?.abort(); }, wait);
  }

  /**
   * The server binds native history to the authorized conversation. Older servers supplied only the Claude conversation name.
   */
  conversationOf(request) {
    if (typeof request.sessionKey === 'string') return /^[0-9a-f]{64}$/.test(request.sessionKey) ? `${this.client}/${request.sessionKey}` : null;
    const name = conversationOf(request.id);
    return this.client === 'claude' && this.memory && name !== 'first' && name !== 'focus' ? `${request.projectId}/${name}` : null;
  }

  /**
   * Answers one request, beside the poll and the other turns: a turn of the person's own CLI takes it and answers it,
   * in the project's folder here when one is known, asking on the website what the CLI would ask at the terminal.
   * What the turn is on is read from the lines it prints. A turn the person took back (`interrupt`, told by a poll)
   * ends without a report: nothing went wrong. One stopped because every listener was paused is reported as stopped.
   */
  async answer(request) {
    const key = `${request.projectId}/${request.id}`;
    const conversation = this.conversationOf(request);
    const turn = { request, conversation: this.memory ? conversation : null, act: 'starting', interrupt: null, takenBack: false, paused: false, steered: new Map() };
    this.turns.set(key, turn);
    this.attempted.set(key, '');
    this.started.push(this.now());
    this.log(this.words.received);
    const started = this.now();
    let cwd = this.folderFor(request.projectId);
    const unmapped = cwd === this.folder();
    const line = unmapped ? TURN_LINE + EMPTY_FOLDER_LINE : TURN_LINE;
    if (unmapped && turn.conversation) cwd = this.shelf.workingFolder(turn.conversation, cwd, started);
    let resume = turn.conversation ? this.shelf.session(turn.conversation, cwd) : null;
    // The CLI that answered before may still work in that session: Claude Code goes on in a copy of it, Codex says
    // itself when a thread is taken, and Gemini CLI starts anew (the request's packet holds the talk so far).
    const fork = Boolean(resume) && [...this.left.values()].includes(turn.conversation);
    if (fork && this.client === 'gemini') resume = null;
    let talk, ended;
    for (;;) {
      const prior = resume && this.lastDelivered.get(turn.conversation);
      const promptFor = resumed => requestPrompt(request.projectId, request.id, false, Boolean(request.sessionKey) && !resumed,
        resumed && prior && prior.session === resume && prior.project === request.projectId ? prior.task : undefined);
      talk = this.client === 'claude'
        ? claudeTalk(this, turn, promptFor(resume), resume)
        : this.client === 'gemini'
          ? geminiTalk(this, turn, promptFor, { cwd, line, serverName: this.plan?.name, resume })
          : codexTalk(this, turn, promptFor, { cwd, model: this.turnModel().model, line, resume });
      ended = await this.cli(requestArgs(this.client, this.plan, { ...this.turnModel(), mode: this.permissionMode(), line, ...(turn.conversation ? { session: { resume, fork } } : {}) }), null, this.turnTimeoutMs, {
        cwd, talk,
        // Claude Code stays until the commands it left in the background end, for hours if they run for hours. Once the
        // answer is on Research Loop the turn is over: the CLI goes on by itself, and the conversation goes on too.
        onDone: (leave) => {
          setTimeout(() => {
            if (!turn.answered || turn.takenBack || turn.paused || this.stopped) return;
            const child = leave();
            if (!child) return;
            this.left.set(child, turn.conversation);
            child.once('exit', () => this.left.delete(child));
          }, this.settleMs);
        },
        onStart: (interrupt) => { turn.interrupt = () => { talk.cancel?.(); interrupt(); }; },
        onLine: (text) => {
          if (talk.replaying) return;
          const act = actOf(this.client, text);
          if (act && act !== turn.act && turn.act !== 'asking') {
            const first = !turn.acted;
            turn.act = act;
            turn.acted = true;
            this.nudge(first);
          }
          const usage = usageOf(this.client, text);
          if (usage) this.tellUsage(usage);
        },
      });
      if (this.client !== 'claude' || !resume || ended.code === 0 || ended.timedOut || turn.sessionId || turn.acted || turn.takenBack || turn.paused || this.stopped) break;
      this.shelf.dropSession(turn.conversation);
      resume = null;
      turn.sessionId = undefined;
    }
    turn.steer = null;
    if (turn.conversation && turn.sessionId && ended.code === 0 && !ended.timedOut && !talk.failed && !turn.takenBack && !turn.paused && !this.stopped) {
      const kept = this.shelf.keepSession(turn.conversation, turn.sessionId, cwd, this.now());
      // No prompt, history or delivery hints on disk. A restart, ambiguous delivery or a new session uses the ordinary packet.
      this.lastDelivered.delete(turn.conversation);
      // Nor after the CLI shortened its session: the next turn is handed the recent talk again, in its own words.
      // The first follow-up has only one preceding exchange. It would pay for a hint without saving any context.
      if (kept && request.sessionKey && turn.sessionId === resume && turn.answered && !turn.steered.size && !turn.compacted) {
        this.lastDelivered.set(turn.conversation, { session: turn.sessionId, project: request.projectId, task: request.id });
        if (this.lastDelivered.size > 200) this.lastDelivered.delete(this.lastDelivered.keys().next().value);
      }
    }
    for (const waiting of [...this.questions.values()]) if (waiting.turn === turn) waiting.done({ decision: 'decline', why: 'ended' });
    // A follow-up the agent never claimed remains queued. A claimed one left without an answer gets a receipt.
    for (const child of turn.steered.values()) await this.post('/report', { project_id: child.projectId, task_id: child.id, reason: 'stopped' });
    this.turns.delete(key);
    // Stopped in the middle of the turn: `stop` already said which requests were left.
    if (this.stopped) return;
    if (turn.takenBack) this.log(this.words.takenBack);
    else {
      const failed = ended.code !== 0 || ((this.client === 'codex' || this.client === 'gemini') && talk.failed);
      const reason = turn.paused ? 'stopped' : ended.timedOut ? 'timeout' : failed ? 'error' : 'ended';
      const reply = this.client === 'claude' ? finalReply('claude', ended.stdout) : talk.reply;
      if (reason === 'stopped') this.log(this.words.stopped);
      else if (reason === 'timeout') this.log(this.words.turnTimeout);
      else if (reason === 'error') this.log(`${this.words.turnFailed(ended.code)} ${this.client === 'claude' ? explain('claude', ended) : talk.trouble || explain(this.client, ended)}`.trim());
      else if (/^\W*skipped\W*$/i.test(reply)) this.log(this.words.skipped);
      else this.log(this.words.finished(Math.max(1, Math.round((this.now() - started) / 1_000))));
      // One cut short by a pause and never taken is started again when the pause ends. Any other is not tried twice.
      if (turn.paused) this.attempted.delete(key);
      await this.report(request, reason);
    }
    this.nudge(true);
  }

  /** Says how the turn of a request ended. A word that was lost is kept, and said again while the request is offered. */
  async report(request, reason) {
    const key = `${request.projectId}/${request.id}`, tried = this.attempted.has(key);
    if (tried) this.attempted.set(key, '');
    const heard = await this.post('/report', { project_id: request.projectId, task_id: request.id, reason });
    if (tried && heard === false) this.attempted.set(key, reason);
  }

  /** Whether another turn may start within the hour: thirty at most. */
  mayStart() {
    this.started = this.started.filter((at) => this.now() - at < 3_600_000);
    if (this.started.length < TURNS_PER_HOUR) { this.hourSaid = false; return true; }
    if (!this.hourSaid) { this.hourSaid = true; this.log(this.words.hourFull(TURNS_PER_HOUR)); }
    return false;
  }

  /** The passkeys Research Loop still lists: one the person removed is forgotten here too, and is never trusted again. */
  keepDevices(listed) {
    if (this.devices.some((device) => !listed.includes(device.credentialId))) this.shelf.keep(listed);
  }

  /**
   * The devices that answered this computer's pairing secrets: a passkey is kept only when its MAC is the one only the
   * secret makes, and while Research Loop still lists it. One already kept is not kept again; a secret stays for its
   * day, so a phone can pair with it too.
   */
  pair(pairings, listed) {
    for (const { pairing, secret } of pairings) {
      if (!secret || (listed && !listed.includes(pairing?.credentialId)) || this.devices.some((device) => device.credentialId === pairing?.credentialId) || !pairingHolds(secret, pairing)) continue;
      if (this.shelf.pin({ credentialId: pairing.credentialId, publicKey: pairing.publicKey, alg: pairing.alg })) this.log(this.words.paired);
    }
  }

  /**
   * Opens a new session the way that worked, one at a time: asked again while it does, it answers with the one
   * under way. False when it could not, and then it is tried again in five minutes.
   */
  renew() {
    return this.renewing ??= (async () => {
      this.log(this.words.renewing);
      try {
        await this.open({ pinned: true });
        return true;
      } catch {
        if (this.stopped || this.winding) return false;
        this.renewFailed = true;
        this.renewAt = this.now() + RENEW_AGAIN_MS;
        this.log(this.words.renewFailed);
        return false;
      } finally {
        this.renewing = null;
      }
    })();
  }

  /**
   * Winds down: no further request is taken, and `run` resolves once the turns in flight have ended (an answer is
   * left to end; a turn that only opens a session is cut short). Nothing is said to Research Loop: `stop` says
   * how it ends. For a listener whose CLI was closed by nobody's order to stop.
   */
  wind({ upgrade = false } = {}) {
    if (upgrade && this.turns.size > 0) {
      // Keep polling for an active answer's approvals, stop requests and heartbeat.
      this.upgrading = true;
      this.idle?.abort();
      return;
    }
    this.winding = true;
    this.idle?.abort();
    this.opener?.();
  }

  /**
   * Listens until stopped or until the session is over. One loop polls; each request it is told starts a turn
   * beside it while there is room, and a turn it is told to stop is interrupted. Resolves, once the turns in flight
   * have ended, with why it ended: 'stopped' or 'ended'.
   */
  async run() {
    let backoff = 1_000;
    const answers = new Set();
    while (!this.stopped && !this.winding && !this.over) {
      // The next session is opened beside the poll: the turns in flight keep being said to be alive meanwhile.
      if (this.now() >= this.renewAt) void this.renew();
      // A wait that winding down, or a turn with something new to say, cuts short.
      const idle = this.idle = new AbortController();
      this.polledAt = this.now();
      // A turn that is being stopped is no longer said to be on its request: what is left of it is only its ending.
      const ticket = this.ticket;
      const polled = this.first ?? await this.poll(ticket, { busy: [...this.turns.values()].filter((turn) => !turn.takenBack), signal: idle.signal });
      this.first = null;
      if (this.stopped || this.winding) break;
      if (polled.kind === 'again') continue;
      if (polled.kind === 'unauthorized') {
        // The ticket ran out (the computer slept), or a renewal of ours went wrong half-way: open again. Otherwise
        // another listener took this Agent's place, and opening again would only take it back, turn after turn.
        if ((this.now() >= this.expiresAt - 60_000 || this.renewFailed) && await this.renew()) continue;
        // The session ended under the turns: they go on, since the Agent answers with its own connection.
        this.over = true;
        break;
      }
      if (polled.kind === 'slow') { await this.rest(polled.waitMs, idle.signal); continue; }
      if (polled.kind === 'offline') {
        if (!this.offline) { this.offline = true; this.log(this.words.offline); }
        await this.rest(backoff, idle.signal);
        backoff = Math.min(backoff * 2, 30_000);
        continue;
      }
      if (this.offline) { this.offline = false; this.log(this.words.online); }
      backoff = 1_000;
      // A poll held with the ticket a renewal replaced meanwhile tells that ticket's end, not this one's.
      if (polled.expiresAt && ticket === this.ticket && polled.expiresAt !== this.expiresAt) { this.expiresAt = polled.expiresAt; if (!this.renewFailed) this.renewAt = this.expiresAt - RENEW_BEFORE_MS; }
      this.pair(polled.pairings, polled.devices);
      if (polled.devices) this.keepDevices(polled.devices);
      this.heed(polled.answers);
      // A folder was learned, or a passkey paired or forgotten, since this computer last said what it is: it says it again.
      if (JSON.stringify(this.about()) !== this.said) void this.hello();
      if (this.client === 'codex' && this.now() >= this.modelsRetryAt) void this.tellModels();
      // The person stopped this computer: its turns stop, what they wait on is refused, and the session ends.
      if (polled.end) { this.log(this.words.halted); await this.stop(); break; }
      // Every listener was paused: what waits is refused, the turns stop, and nothing is started until it goes on.
      if (polled.paused !== this.paused) {
        this.paused = polled.paused;
        this.log(this.paused ? this.words.paused : this.words.resumed);
        if (this.paused) {
          this.refuseAll('paused');
          for (const turn of this.turns.values()) if (!turn.takenBack && !turn.paused) { turn.paused = true; turn.interrupt?.(); }
        }
      }
      for (const request of polled.stop) {
        const turn = this.turns.get(`${request.projectId}/${request.id}`);
        if (turn && !turn.takenBack) { turn.takenBack = true; turn.interrupt?.(); }
      }
      const before = this.turns.size;
      for (const request of polled.steers ?? []) {
        const active = this.turns.get(`${request.intoProjectId}/${request.into}`);
        if (this.paused || !active?.steer || active.takenBack || active.paused || !request.sessionKey
            || request.sessionKey !== active.request.sessionKey || active.steered.has(request.id)) continue;
        active.steered.set(request.id, request);
        const instruction = requestPrompt(request.projectId, request.id, true);
        // The regular queue still owns this request until take_request succeeds.
        void Promise.resolve(active.steer(instruction)).catch(() => undefined);
      }
      let full = false;
      for (const request of polled.requests) {
        if (this.upgrading || this.paused || (this.slots > 0 && this.turns.size >= this.slots)) break;
        const tried = this.attempted.get(`${request.projectId}/${request.id}`);
        if (tried !== undefined) {
          // Its turn ended without taking it, and Research Loop was not reached then: it is told now, or the person
          // would wait for a request nobody is going to answer.
          if (tried) void this.report(request, tried);
          continue;
        }
        // A conversation is one line of talk: its next request waits for the turn it follows.
        const conversation = this.conversationOf(request);
        if (conversation && [...this.turns.values()].some((turn) => this.conversationOf(turn.request) === conversation)) continue;
        if (!this.mayStart()) { full = true; break; }
        const answer = this.answer(request).catch(() => undefined).finally(() => {
          answers.delete(answer);
          if (this.upgrading && answers.size === 0) this.wind();
        });
        answers.add(answer);
      }
      // What waits could not be started: this session tried it already or it cannot be started at all (Research Loop
      // leaves it out once it knows), a turn that was taken back has not ended yet and still holds its place, or this
      // hour's turns are spent (then it waits a minute).
      if (this.turns.size === before && polled.waiting) await this.rest(full ? 60_000 : 2_000, idle.signal);
    }
    await Promise.all([...answers, this.renewing]);
    if (this.stopped || this.winding) return 'stopped';
    this.log(this.words.ended);
    return 'ended';
  }

  /**
   * Stops: the turns in flight are interrupted, Research Loop is told, and the folder goes. The requests whose turn
   * was cut short are named first, so the person is told at once that their answers stopped. Told to `rest`, it
   * says that this computer stops listening and keeps its ticket (the CLI it runs with was closed, and opening it
   * again should cost no turn). In a `handover` another listener on this computer takes the ticket up at once, so
   * no goodbye is said and the Agent is never shown as gone.
   */
  async stop({ rest = false, handover = false } = {}) {
    if (this.stopped) return;
    this.stopped = true;
    const left = [...this.turns.values()].map((turn) => turn.request);
    this.halt();
    this.refuseAll('ended');
    clearTimeout(this.nudging);
    for (const controller of this.aborts) controller.abort();
    for (const child of this.children) child.kill('SIGINT');
    // What an answered turn left at work ends only when the person stops this computer, not when its CLI is closed.
    if (!rest && !handover) for (const child of this.left.keys()) child.kill('SIGINT');
    const say = async (path, body) => {
      try {
        await this.fetch(`${this.liveUrl}${path}`, { method: 'POST', headers: { authorization: `Bearer ${this.ticket}`, 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(2_000) });
      } catch {
        // Research Loop notices a silent listener within the minute.
      }
    };
    if (this.ticket) await Promise.all(left.map((request) => say('/report', { project_id: request.projectId, task_id: request.id, reason: 'stopped' })));
    if (this.ticket && !handover) await say(rest ? '/rest' : '/close', {});
    if (!this.cwd) return;
    try { rmSync(this.cwd, { recursive: true, force: true }); } catch { /* An empty folder is left for the system to clear. */ }
    this.cwd = '';
  }
}

/** How the CLI is signed in: 'subscription', 'api' (billed as API use), 'none', 'missing', or 'unknown'. */
export async function signedIn(listener) {
  if (listener.client === 'claude') {
    const status = await listener.cli(['auth', 'status'], '', 30_000);
    if (status.missing) return 'missing';
    const record = json(status.stdout);
    if (record && typeof record === 'object') {
      if (record.loggedIn === false || record.authMethod === 'none') return 'none';
      if (['claude.ai', 'oauth_token'].includes(record.authMethod) && (record.apiProvider ?? 'firstParty') === 'firstParty') return 'subscription';
      if (typeof record.authMethod === 'string') return 'api';
    }
    return status.code === 0 ? 'unknown' : 'none';
  }
  if (listener.client === 'gemini') {
    const version = await listener.cli(['--version'], '', 30_000);
    if (version.missing) return 'missing';
    const root = join(listener.env.GEMINI_CLI_HOME || listener.env.HOME || listener.env.USERPROFILE || homedir(), '.gemini');
    const readJson = (file) => { try { return JSON.parse(readFileSync(join(root, file), 'utf8')); } catch { return null; } };
    const settings = readJson('settings.json');
    const selected = settings?.security?.auth?.selectedType ?? settings?.selectedAuthType;
    if (selected === 'gemini-api-key' || selected === 'vertex-ai') return 'api';
    if (selected === 'none') return 'none';
    const creds = readJson('oauth_creds.json'), accounts = readJson('google_accounts.json');
    const hasOauth = Boolean(creds?.refresh_token || creds?.access_token || accounts?.active);
    if (selected === 'oauth-personal' || selected === 'compute-default-credentials') return hasOauth ? 'subscription' : 'none';
    if (hasOauth) return 'subscription';
    return selected ? 'unknown' : 'none';
  }
  const status = await listener.cli(['login', 'status'], '', 30_000);
  if (status.missing) return 'missing';
  const words = said(status).toLowerCase();
  if (words.includes('not logged in')) return 'none';
  if (words.includes('chatgpt')) return 'subscription';
  if (/api key|access keys/.test(words)) return 'api';
  return 'unknown';
}

/** Says a sign-in that cannot be used, or nothing. */
function signInTrouble(listener, how, allowApi) {
  if (how === 'missing') return listener.words.noCli(listener.bin);
  if (how === 'none') return listener.words.notSignedIn(listener.name);
  if (how === 'api' && !allowApi) return listener.words.apiKey(listener.name);
  return '';
}

/** Runs each step once and says which one fails. Resolves true when everything works. Leaves no session open. */
export async function check(options) {
  const listener = new Listener(options);
  const { words } = listener;
  const say = (ok, label) => listener.log(`${ok ? words.checkOk : words.checkFail}  ${label}`);
  try {
    const node = Number(process.versions.node.split('.')[0]);
    say(node >= 18, `Node ${process.versions.node}`);
    if (node < 18) return false;
    const version = await listener.cli(['--version'], '', 30_000);
    say(version.code === 0, `${basename(listener.bin)} ${lastLine(version.stdout)}`.trim());
    if (version.code !== 0) { listener.log(words.noCli(listener.bin)); return false; }
    const trouble = signInTrouble(listener, await signedIn(listener), options.allowApi === true);
    say(!trouble, words.checkAuth);
    if (trouble) { listener.log(trouble); return false; }
    const found = await listener.discover({ verifyOAuth: true });
    const blocked = listener.unusable(found);
    say(!blocked, found.plans[0]?.name ? `${words.checkServer}: ${found.plans[0].name}` : words.checkServer);
    if (blocked) { listener.log(blocked.message); return false; }
    try {
      await listener.open({ found });
    } catch (error) {
      say(false, words.checkOpen);
      listener.log(error.message);
      if (error.detail) listener.log(`${words.said} ${error.detail}`);
      return false;
    }
    say(true, words.checkOpen);
    say(true, words.checkPoll);
    listener.log(listener.devices.length ? words.checkPaired(listener.devices.length) : words.checkUnpaired);
    listener.log(words.checkDone);
    return true;
  } finally {
    await listener.stop();
  }
}

export async function main(argv = process.argv.slice(2), env = process.env, deps = {}) {
  const options = parseArgs(argv);
  const words = messages(env);
  const log = deps.log ?? ((line) => console.log(line));
  if (options.command === 'help') { log(words.usage); return argv.includes('--help') || argv.includes('-h') ? 0 : 2; }
  const shelf = deps.shelf ?? new Shelf();
  if (options.command === 'pair') {
    const secret = pairingSecret();
    if (!shelf.addSecret(secret, env.RESEARCH_LOOP_LIVE_PAIR_CLIENT)) { log(words.pairFailed); return 1; }
    log(words.pairLink(secret.link));
    // The pairing is taken by a listener: said whether one listens here, or what to do when that is not known.
    if (options.listener === 'started') log(words.pairStarted);
    else if (options.listener === 'updating') log(words.pairUpdating);
    else if (options.listener === 'legacy') log(words.pairLegacy);
    else if (options.listener !== 'running') log(words.pairMaybeOff);
    return 0;
  }
  const settings = {
    client: options.client, model: options.model, allowApi: options.allowApi, env, words, log, shelf,
    ...(deps.bin ? { bin: deps.bin, binArgs: deps.binArgs ?? [] } : {}),
    ...(env.RESEARCH_LOOP_LIVE_URL ? { liveUrl: env.RESEARCH_LOOP_LIVE_URL, allowLocal: true } : {}),
  };
  if (options.command === 'check') return await check(settings) ? 0 : 1;

  if (options.client === 'codex') settings.installation = shelf.codexInstallation() ?? randomUUID();
  const listener = new Listener(settings);
  let stopping = false;
  const stop = async () => { if (stopping) return; stopping = true; await listener.stop(); log(words.stopped); process.exit(0); };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  try {
    log(words.starting(listener.name));
    const trouble = signInTrouble(listener, await signedIn(listener), options.allowApi);
    if (trouble) { log(trouble); return 1; }
    log(words.opening);
    try {
      await listener.open();
    } catch (error) {
      log(error.message);
      if (error.detail) log(`${words.said} ${error.detail}`);
      return 1;
    }
    log(words.listening);
    await listener.run();
    return 0;
  } finally {
    process.off('SIGINT', stop);
    process.off('SIGTERM', stop);
    if (!stopping) await listener.stop();
  }
}

// Run from a file, or piped into `node --input-type=module -` straight from the site.
const script = process.argv[1];
const fromFile = (() => { try { return Boolean(script) && realpathSync(script) === realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } })();
if (fromFile || script === undefined || script === '-') {
  main(process.argv.slice(script === undefined ? 1 : 2)).then((code) => { process.exitCode = code; }, (error) => { console.error(error?.message ?? error); process.exitCode = 1; });
}
