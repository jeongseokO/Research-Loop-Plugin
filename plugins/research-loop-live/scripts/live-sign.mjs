import { createHash, createHmac, createPublicKey, randomBytes, timingSafeEqual, verify } from 'node:crypto';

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

export const sha256 = (data) => createHash('sha256').update(data).digest();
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
export const passkeyKey = (device) => PASSKEY_KINDS[device?.alg] ? spkiKey(device.publicKey, PASSKEY_KINDS[device.alg]) : null;

/** What a question showed, as one digest: its kind, title and detail, as this listener sent them. */
export const questionDigest = ({ kind, title, detail }) => sha256(`${kind}\n${title}\n${detail}`).toString('hex');
/** The words a 허용 signs: the question's id, the digest of what it showed, the decision and when it was signed. */
export const decisionText = (question, decision, signedAt) =>
  ['research-loop/live/answer/v1', question.id, questionDigest(question), decision, String(signedAt)].join('\n');
// Distinct names bind a signed choice to one CLI even if two listeners share their device keys.
const CLAUDE_MODES = ['acceptEdits', 'auto'];
const CODEX_MODES = ['codexReview', 'codexAsk', 'codexRead'];
export const PERMISSION_MODES = [...CLAUDE_MODES, ...CODEX_MODES];
export const permissionFor = (client, mode) =>
  (client === 'claude' && CLAUDE_MODES.includes(mode)) || (client === 'codex' && CODEX_MODES.includes(mode));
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
