// This entry point must also be parseable by Node 10, before the listener's ESM can load.
const path = require('path');
const fs = require('fs');
const os = require('os');
const child = require('child_process');

function installedVersions(root, suffix, valid = name => /^v?\d+\.\d+\.\d+$/.test(name) && Number(name.replace(/^v/, '').split('.')[0]) >= 18) {
  if (!path.isAbsolute(root)) return [];
  try {
    return fs.readdirSync(root)
      .filter(valid)
      .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
      .map(name => path.join(root, name, suffix));
  } catch { return []; }
}

// A hook may run inside a checkout with project tools on PATH. Never execute a fallback from that checkout,
// node_modules, or a location another account can replace. Invoke the resolved executable directly.
function safeBinary(file, project) {
  if (!file || !path.isAbsolute(file)) return '';
  try {
    const real = fs.realpathSync(file);
    const uid = typeof process.getuid === 'function' ? process.getuid() : null;
    for (const location of [path.resolve(file), real]) {
      if ((project && (location === project || location.startsWith(project + path.sep))) ||
          location.split(path.sep).includes('node_modules')) return '';
      for (let entry = location; ; entry = path.dirname(entry)) {
        const st = fs.statSync(entry);
        if (entry === location && !st.isFile()) return '';
        if (uid !== null && (st.uid !== 0 && st.uid !== uid ||
            (st.mode & 0o022) && !(st.isDirectory() && st.uid === 0 && (st.mode & 0o1000)))) return '';
        if (path.dirname(entry) === entry) break;
      }
    }
    return real;
  } catch { return ''; }
}

function compatibleNode() {
  if (Number(process.versions.node.split('.')[0]) >= 18 && typeof global.fetch === 'function') return process.execPath;
  const env = process.env, home = os.homedir(), cwd = process.cwd();
  const exe = process.platform === 'win32' ? 'node.exe' : 'node';
  let project = cwd === home || cwd === path.parse(cwd).root ? '' : cwd;
  for (let dir = project; dir && dir !== home && dir !== path.dirname(dir); dir = path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, '.git'))) { project = dir; break; }
  }
  const onPath = (env.PATH || '').split(path.delimiter).filter(dir => path.isAbsolute(dir)).map(dir => path.join(dir, exe));
  const bin = path.join('bin', exe);
  const remote = path.join(home, '.vscode-server');
  const candidates = [
    env.RESEARCH_LOOP_LIVE_NODE,
    path.join(home, '.research-loop', 'runtime', bin),
    ...onPath,
    ...installedVersions(path.join(env.NVM_DIR || path.join(home, '.nvm'), 'versions', 'node'), bin),
    ...installedVersions(path.join(env.FNM_DIR || path.join(env.XDG_DATA_HOME || path.join(home, '.local', 'share'), 'fnm'), 'node-versions'), path.join('installation', bin)),
    ...installedVersions(path.join(env.VOLTA_HOME || path.join(home, '.volta'), 'tools', 'image', 'node'), bin),
    ...installedVersions(path.join(env.ASDF_DATA_DIR || path.join(home, '.asdf'), 'installs', 'nodejs'), bin),
    ...installedVersions(path.join(env.MISE_DATA_DIR || path.join(env.XDG_DATA_HOME || path.join(home, '.local', 'share'), 'mise'), 'installs', 'node'), bin),
    ...installedVersions(path.join(remote, 'cli', 'servers'), path.join('server', exe), name => /^Stable-[a-f0-9]{40}$/.test(name)),
    ...installedVersions(path.join(remote, 'bin'), exe, name => /^[a-f0-9]{40}$/.test(name)),
  ];
  if (process.platform === 'win32' && env.NVM_HOME) candidates.push(...installedVersions(env.NVM_HOME, exe));
  const seen = new Set([process.execPath]);
  const deadline = Date.now() + 2000;
  for (const candidate of candidates) {
    const file = safeBinary(candidate, project);
    if (!file || seen.has(file)) continue;
    seen.add(file);
    // A version-manager shim can choose differently in a project. Ask for the binary it actually ran.
    const remaining = deadline - Date.now();
    if (remaining <= 0) break;
    const probe = child.spawnSync(file, ['-p', 'JSON.stringify([process.versions.node,process.execPath,typeof global.fetch])'], {
      cwd: home, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: Math.min(550, remaining), killSignal: 'SIGKILL', maxBuffer: 4096, windowsHide: true,
    });
    if (probe.status !== 0) continue;
    try {
      const [version, executable, fetchType] = JSON.parse(probe.stdout);
      if (fetchType !== 'function') continue;
      if (/^\d+\.\d+\.\d+/.test(version) && Number(version.split('.')[0]) >= 18) {
        const actual = safeBinary(executable, project);
        if (actual) return actual;
      }
    } catch { /* Not a usable Node installation. */ }
  }
  return '';
}

const args = process.argv.slice(2);
const hook = /^(enter|leave|saw)$/.test(args[0]);
const node = compatibleNode();
// Keep the original PATH, including for commands the agent runs in a research project.
const env = Object.assign({}, process.env);
if (node !== process.execPath) env.RESEARCH_LOOP_LIVE_NODE_FALLBACK = '1';
if (args[0] === 'pair') env.RESEARCH_LOOP_LIVE_PAIR_CLIENT = args[1] === '--start' ? args[2] : 'codex';
if (!node) {
  const ko = /^ko/i.test(process.env.RESEARCH_LOOP_LANG || process.env.LC_ALL || process.env.LANG || '');
  const current = process.version + ' (' + process.execPath + '). ';
  process.stderr.write((ko ? 'Research Loop Live를 실행할 Node.js 18 이상을 찾지 못했어요. 현재 ' + current +
    '호환 버전을 설치하거나 RESEARCH_LOOP_LIVE_NODE에 실행 파일의 절대 경로를 설정한 뒤 AI 앱을 다시 열어 주세요.' :
    'Research Loop Live could not find Node.js 18 or newer. Current Node: ' + current +
    'Install a compatible version or set RESEARCH_LOOP_LIVE_NODE to its absolute executable path, then reopen the AI client.') + '\n');
  process.exitCode = hook ? 0 : 1;
} else if (args[0] === 'pair' && args[1] === '--start') {
  const woke = child.spawnSync(node, [path.join(__dirname, 'live-auto.mjs'), 'wake'].concat(args.slice(2)), { env, stdio: 'ignore', timeout: 10000 });
  const found = { 10: 'started', 11: 'running', 13: 'updating', 14: 'legacy' }[woke.status] || 'off';
  const paired = child.spawnSync(node, [path.join(__dirname, 'live.mjs'), 'pair', '--listener', found], { env, stdio: 'inherit' });
  process.exitCode = typeof paired.status === 'number' ? paired.status : 1;
} else {
  const script = hook ? 'live-auto.mjs' : 'live.mjs';
  const run = child.spawnSync(node, [path.join(__dirname, script)].concat(args), { env, stdio: 'inherit' });
  process.exitCode = typeof run.status === 'number' ? run.status : 1;
}
