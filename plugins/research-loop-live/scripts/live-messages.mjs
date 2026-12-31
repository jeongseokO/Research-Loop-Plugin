const KO = {
  usage: '쓰는 법: live.mjs claude | codex | gemini | check claude | check codex | check gemini | pair\n  --model 이름   답할 모델\n  --allow-api    API 키로 로그인된 CLI도 씁니다 (API 요금이 나옵니다)',
  starting: (name) => `Research Loop 바로 연결 (${name})`,
  opening: '연결을 여는 중입니다. 30초쯤 걸립니다.',
  listening: '듣고 있습니다. 웹사이트에서 보낸 요청에 바로 답합니다. 멈추려면 Ctrl+C.',
  received: '요청이 왔습니다. 답하는 중입니다.',
  finished: (seconds) => `실행이 끝났습니다 (${seconds}초).`,
  skipped: '이미 다른 곳에서 맡은 요청이라 넘어갔습니다.',
  turnFailed: (code) => `답하지 못했습니다 (종료 코드 ${code}).`,
  turnTimeout: '지정한 실행 시간이 지났습니다.',
  takenBack: '취소한 요청이라 멈췄습니다.',
  asking: '웹사이트에서 허용을 묻고 있습니다.',
  allowed: '허용을 받았습니다.',
  choosing: '웹사이트에서 고르기를 기다립니다.',
  chosen: '고른 대로 이어 갑니다.',
  unchosen: '고르지 않아 AI가 정해서 이어 갑니다.',
  modeChosen: (mode, client) => client === 'codex' ? '다음 요청에서 Codex의 권한 설정을 확인합니다.' :
    ({ acceptEdits: '웹사이트에서 고른 대로 파일 편집은 묻지 않고 합니다.', auto: '웹사이트에서 고른 대로 자동 모드로 답합니다.' })[mode] ?? 'Claude Code 설정대로 권한을 묻습니다.',
  modeRefused: (why, client) => client === 'codex' ? '권한 설정을 확인할 수 없습니다. 페어링한 기기에서 Codex 권한을 다시 선택해 주세요.' :
    `웹사이트에서 고른 권한 모드는 ${why === 'unpaired' ? '페어링한 기기가 서명하지 않아' : '서명을 확인할 수 없어'} 쓰지 않습니다. Claude Code 설정대로 묻습니다.`,
  refused: (why) => ({ expired: '10분 동안 답이 없어 거절했습니다.', unverified: '서명을 확인할 수 없어 거절했습니다.', unpaired: '페어링한 기기가 없어서 거절했습니다.', paused: '모든 연결이 잠시 멈춰 거절했습니다.' })[why] ?? '거절했습니다.',
  unpaired: '이 컴퓨터와 페어링한 기기가 없어서 웹사이트에서는 허용할 수 없습니다. Claude Code나 Gemini CLI에서는 /research-loop-live:pair, Codex에서는 $research-loop-live:pair 를 입력하세요.',
  paused: 'Research Loop이 모든 연결을 잠시 멈췄습니다. 하던 일을 멈추고 기다립니다.',
  resumed: '다시 이어서 듣고 있습니다.',
  halted: '웹사이트에서 이 컴퓨터를 멈췄습니다. 다시 켜려면 Claude Code, Codex, Gemini CLI를 다시 여세요.',
  hourFull: (count) => `한 시간에 ${count}번까지 답합니다. 잠시 뒤 이어서 답합니다.`,
  paired: '페어링을 마쳤습니다. 이제 그 기기에서 허용할 수 있습니다.',
  helloFailed: (status) => `이 컴퓨터의 이름과 페어링한 기기를 Research Loop에 알리지 못했습니다 (HTTP ${status}). 다음 확인 때 다시 알립니다.`,
  pairLink: (link) => `허용할 기기(노트북이나 휴대폰)에서 아래 링크를 여세요. 링크는 하루 동안 유효합니다.\n${link}`,
  pairFailed: '페어링 정보를 저장하지 못했습니다. 홈 폴더의 .research-loop 폴더에 쓸 수 있는지 확인하세요.',
  pairUpdating: '새 수신기가 기다리고 있습니다. 진행 중인 답변이 끝나면 같은 연결을 이어받습니다.',
  pairLegacy: '이전 수신기가 실행 중입니다. 새 수신기는 기다렸다가 이전 수신기가 종료되면 연결을 이어받습니다.',
  pairStarted: '이 컴퓨터에서 듣기를 시작했습니다. 링크를 열고 패스키로 확인하면 1분 안에 페어링이 끝납니다.',
  pairMaybeOff: 'Research Loop Live를 설치하고 나서 이 CLI를 아직 다시 열지 않았다면, 링크를 연 뒤 한 번 다시 여세요. 다시 열면 페어링이 이어서 끝납니다.',
  checkPaired: (count) => `페어링한 기기 ${count}대`,
  checkUnpaired: '페어링한 기기가 없습니다. 웹사이트에서 허용하려면 pair 로 기기를 페어링하세요.',
  ended: '이 연결은 끝났습니다. 같은 Agent의 바로 연결을 다른 곳에서 켰거나 Agent 연결이 꺼졌습니다. 다시 켜려면 같은 줄을 한 번 더 실행하세요.',
  renewing: '12시간이 되어 연결을 새로 엽니다.',
  renewFailed: '새로 열지 못했습니다. 5분 뒤 다시 해 봅니다.',
  chatOpening: '하신 말이 그대로 전달되도록 연결을 새로 엽니다.',
  chatFailed: '바로 주고받는 길을 열지 못했습니다. 지금 연결로 계속합니다.',
  stopped: '멈췄습니다.',
  offline: 'Research Loop에 닿지 않습니다. 닿을 때까지 다시 해 봅니다.',
  online: '다시 닿았습니다. 듣고 있습니다.',
  noCli: (bin) => `${bin} 명령이 없습니다. 먼저 설치하고 로그인하세요.`,
  apiKey: (name) => `${name}가 API 키로 로그인되어 있습니다. 구독으로 쓰려면 구독 계정으로 다시 로그인하세요. API 요금을 내고 쓰려면 --allow-api 를 붙이세요.`,
  notSignedIn: (name) => `${name}에 로그인되어 있지 않습니다. 먼저 로그인하세요.`,
  noConnection: (name) => `${name}에 Research Loop 연결이 없습니다. Research Loop의 AI 연결에서 먼저 연결하세요.`,
  needsLogin: (command) => `Research Loop 연결에 로그인이 필요합니다. 이 줄을 실행한 뒤 다시 해 보세요: ${command}`,
  unreachable: (name) => `${name}가 Research Loop에 닿지 못했습니다. 잠시 뒤 다시 해 보세요.`,
  authFailed: name => `${name}의 Research Loop 인증을 갱신하세요. 작업을 실행하는 컴퓨터에서 MCP 연결을 열고 다시 로그인하세요.`,
  codexReconnect: command => `이 컴퓨터에서 Codex의 Research Loop 로그인을 갱신하지 못했습니다. Codex의 MCP 설정에서 Research Loop에 다시 로그인하거나 다음 명령을 실행하세요.\n${command}\n다른 컴퓨터에서 같은 AI를 쓰고 있다면 ‘새 AI’를 선택해 이 컴퓨터의 이름을 따로 지어 주세요. 기존 AI를 선택하면 이전 연결이 끊깁니다.`,
  mcpFailed: name => `${name}가 이 컴퓨터에서 Research Loop MCP와 연결을 시작하지 못했습니다. 해당 CLI의 MCP 연결 화면에서 Research Loop의 주소와 로그인 상태를 확인하세요. 연결이 되어 있다면 서버에서 그 주소에 접속할 수 있는지 확인하세요.`,
  noTicket: 'Agent가 Research Loop 도구를 부르지 못했습니다.',
  oldCli: (name) => `${name} 버전이 낮습니다. 최신으로 올린 뒤 다시 해 보세요.`,
  codexApproval: (block) => `Codex가 Research Loop 도구를 묻지 않고 쓰게 해야 합니다. ~/.codex/config.toml 에 아래 두 줄을 넣고 다시 해 보세요.\n${block}`,
  said: 'CLI가 한 말:',
  checkOk: '됨',
  checkFail: '안 됨',
  checkAuth: '구독으로 로그인되어 있습니다',
  checkServer: 'Research Loop 연결',
  checkOpen: 'Agent가 연결을 엽니다',
  checkPoll: '요청을 기다릴 수 있습니다',
  checkDone: '모두 됩니다. check 를 빼고 실행하면 켜집니다.',
};
const EN = {
  usage: 'Usage: live.mjs claude | codex | gemini | check claude | check codex | check gemini | pair\n  --model name   the model that answers\n  --allow-api    also use a CLI signed in with an API key (billed as API use)',
  starting: (name) => `Research Loop live connection (${name})`,
  opening: 'Opening the session. This takes about 30 seconds.',
  listening: 'Listening. Requests sent from the website are answered at once. Ctrl+C stops it.',
  received: 'A request arrived. Answering.',
  finished: (seconds) => `Turn finished (${seconds}s).`,
  skipped: 'Skipped: the request was already taken elsewhere.',
  turnFailed: (code) => `The request could not be answered (exit code ${code}).`,
  turnTimeout: 'The configured turn timeout elapsed.',
  takenBack: 'Stopped: the request was taken back.',
  asking: 'Asking for 허용 on the website.',
  allowed: 'Allowed.',
  choosing: 'A question with choices waits on the website.',
  chosen: 'Going on as chosen.',
  unchosen: 'Nothing was chosen. The AI decides and goes on.',
  modeChosen: (mode, client) => client === 'codex' ? 'Live will check the Codex permission setting on the next request.' :
    ({ acceptEdits: 'As chosen on the website, file edits go ahead without asking.', auto: 'As chosen on the website, turns run in auto mode.' })[mode] ?? 'Permissions are asked as Claude Code is set.',
  modeRefused: (why, client) => client === 'codex' ? 'Live could not verify the Codex permission setting. Choose it again on a paired device.' :
    `The permission mode chosen on the website is not used: ${why === 'unpaired' ? 'no paired device signed it' : 'its signature could not be verified'}. Permissions are asked as Claude Code is set.`,
  refused: (why) => ({ expired: 'Refused: no answer within ten minutes.', unverified: 'Refused: the signature could not be verified.', unpaired: 'Refused: no device is paired.', paused: 'Refused: every listener is paused.' })[why] ?? 'Refused.',
  unpaired: 'No device is paired with this computer, so nothing can be allowed from the website. Run /research-loop-live:pair in Claude Code or Gemini CLI, or $research-loop-live:pair in Codex.',
  paused: 'Research Loop paused every listener. The turns stopped; it waits.',
  resumed: 'Listening again.',
  halted: 'This computer was stopped from the website. Open Claude Code, Codex or Gemini CLI again to listen.',
  hourFull: (count) => `It answers ${count} requests an hour at most. It goes on in a moment.`,
  paired: 'A device was paired. It can now allow what this computer asks.',
  helloFailed: (status) => `Could not tell Research Loop this computer's name and paired devices (HTTP ${status}). Trying again with the next poll.`,
  pairLink: (link) => `Open this link on the device you will allow from (a laptop or a phone). It works for a day.\n${link}`,
  pairFailed: 'The pairing could not be saved. Check that the .research-loop folder in your home folder can be written.',
  pairUpdating: 'The updated listener will take over this connection after the current answers finish.',
  pairLegacy: 'An older listener is running. The updated listener will take over when the older process exits.',
  pairStarted: 'This computer started listening. Open the link and confirm with your passkey: pairing finishes within a minute.',
  pairMaybeOff: 'If you installed Research Loop Live without reopening this CLI since, reopen it once after opening the link. Pairing finishes when it opens.',
  checkPaired: (count) => `${count} paired device${count === 1 ? '' : 's'}`,
  checkUnpaired: 'No device is paired. To allow from the website, run pair to pair one.',
  ended: 'This session is over: the same Agent started listening elsewhere, or its connection was turned off. Run the same line again to listen.',
  renewing: 'Twelve hours have passed. Opening a new session.',
  renewFailed: 'It could not be opened. Trying again in 5 minutes.',
  chatOpening: 'Opening a new session, so that your words go straight to the CLI.',
  chatFailed: 'The direct way could not be opened. Going on with this session.',
  stopped: 'Stopped.',
  offline: 'Research Loop cannot be reached. Trying until it can.',
  online: 'Reached again. Listening.',
  noCli: (bin) => `The ${bin} command was not found. Install it and sign in first.`,
  apiKey: (name) => `${name} is signed in with an API key. Sign in with your subscription to use it, or add --allow-api to pay for API use.`,
  notSignedIn: (name) => `${name} is not signed in. Sign in first.`,
  noConnection: (name) => `${name} has no Research Loop connection. Connect it first, from AI connections in Research Loop.`,
  needsLogin: (command) => `The Research Loop connection needs a sign-in. Run this line, then try again: ${command}`,
  unreachable: (name) => `${name} could not reach Research Loop. Try again in a moment.`,
  authFailed: name => `Renew the Research Loop login in ${name} on the computer running the work.`,
  codexReconnect: command => `Codex could not renew its Research Loop login on this computer. Sign in to Research Loop again in the Codex MCP settings, or run:\n${command}\nIf the same AI is running on another computer, choose New AI and give this computer its own name. Choosing the existing AI disconnects its previous client.`,
  mcpFailed: name => `${name} could not complete the Research Loop MCP handshake on this computer. Open the CLI's MCP connections, check the Research Loop URL and sign-in, then check that the server can reach that URL.`,
  noTicket: 'The Agent could not call the Research Loop tools.',
  oldCli: (name) => `${name} is too old. Update it, then try again.`,
  codexApproval: (block) => `Codex must run the Research Loop tools without asking. Add these two lines to ~/.codex/config.toml, then try again.\n${block}`,
  said: 'The CLI said:',
  checkOk: 'ok',
  checkFail: 'failed',
  checkAuth: 'Signed in with a subscription',
  checkServer: 'The Research Loop connection',
  checkOpen: 'The Agent opens a session',
  checkPoll: 'It can wait for requests',
  checkDone: 'Everything works. Run it without check to listen.',
};
/** Whether the person's terminal speaks Korean. */
export const korean = (env = process.env) => /^ko/i.test(env.RESEARCH_LOOP_LANG || env.LC_ALL || env.LC_MESSAGES || env.LANG || '');
export const messages = (env = process.env) => korean(env) ? KO : EN;

export const problem = (reason, message, detail = '') => Object.assign(new Error(message), { reason, detail });

export function codexLoginProblem(words, server) {
  const options = '--scopes email --oauth-client-registration dcr';
  const command = server.startsWith('-') ? `codex mcp login ${options} -- ${server}` : `codex mcp login ${server} ${options}`;
  return problem('needs_login', words.codexReconnect(command));
}

/** The reason no Research Loop connection from the CLI can start a turn. */
export function connectionProblem(found, { client, name, bin, words }) {
  if (found.missing) return problem('missing', words.noCli(bin));
  if (!found.ours || found.plans.length) return null;
  const expired = found.ours.find(server => server.state === 'refresh_failed');
  if (expired) return codexLoginProblem(words, expired.name);
  const waiting = found.ours.find(server => server.state === 'needs_auth');
  if (waiting) return problem('needs_login', words.needsLogin(client === 'gemini' ? `gemini (/mcp auth ${waiting.name})` : `${client} mcp login ${waiting.name}`));
  if (found.ours.some(server => server.state === 'failed')) return problem('unreachable', words.unreachable(name));
  return problem('no_connection', words.noConnection(name));
}
