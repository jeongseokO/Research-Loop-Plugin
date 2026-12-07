// Parseable by legacy Node so even an old shell can explain the problem.
var path = require('path');
var child = require('child_process');
var major = Number(process.versions.node.split('.')[0]);
var args = process.argv.slice(2);
var hook = /^(enter|leave|saw)$/.test(args[0]);
if (major < 18) {
  var ko = /^ko/i.test(process.env.RESEARCH_LOOP_LANG || process.env.LC_ALL || process.env.LANG || '');
  process.stderr.write((ko ? 'Research Loop Live에는 Node.js 18 이상이 필요합니다. 현재 ' : 'Research Loop Live requires Node.js 18 or newer. This CLI is using ') + process.version + ' (' + process.execPath + '). ' + (ko ? 'Node.js를 업데이트한 뒤 AI 앱을 다시 여세요.' : 'Update Node.js in this host and reopen the AI client.') + '\n');
  process.exitCode = hook ? 0 : 1;
} else if (args[0] === 'pair' && args[1] === '--start') {
  // pair --start <client> --data <folder>: the person asked to pair here, so the runner that takes the pairing is
  // started first when none runs (live-auto.mjs wake), and the link says what it found.
  var woke = child.spawnSync(process.execPath, [path.join(__dirname, 'live-auto.mjs'), 'wake'].concat(args.slice(2)), { stdio: 'ignore', timeout: 10000 });
  var found = { 10: 'started', 11: 'running', 13: 'updating', 14: 'legacy' }[woke.status] || 'off';
  var paired = child.spawnSync(process.execPath, [path.join(__dirname, 'live.mjs'), 'pair', '--listener', found], { stdio: 'inherit' });
  process.exitCode = typeof paired.status === 'number' ? paired.status : 1;
} else {
  var script = hook ? 'live-auto.mjs' : 'live.mjs';
  var run = child.spawnSync(process.execPath, [path.join(__dirname, script)].concat(args), { stdio: 'inherit' });
  process.exitCode = typeof run.status === 'number' ? run.status : 1;
}
