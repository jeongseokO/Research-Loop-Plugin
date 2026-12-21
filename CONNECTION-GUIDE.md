# AI 연결 안내

처음 연결한다면 **사용 중인 AI 하나**를 고르세요. Claude는 2절, Claude Code는 3절, Codex와 Gemini CLI는 4절에 설치 방법이 있습니다. 플러그인으로 시작하면 API 키를 발급할 필요가 없습니다.

| 하고 싶은 일 | 필요한 설정 |
| --- | --- |
| AI 앱에서 페이지를 읽고 편집하기 | AI 연결 후 프로젝트 확인 (2~6절) |
| Research Loop에서 연결한 AI에 질문하기 | 위 설정을 마친 뒤 바로 연결 켜기 (9절) |
| 휴대폰에서 명령 실행 승인하기 | 바로 연결 후 기기 페어링 (9절 3단계) |

## 1. 시작 전 준비

1. [Research Loop](https://airesearchloop.com/)에 **본인 계정**으로 로그인하고, 사용할 프로젝트를 만들거나 초대를 수락하세요.
2. 연구에 쓰는 컴퓨터에서 AI 앱에도 로그인하세요. 원격 서버에서 작업한다면 설치 명령은 해당 서버의 터미널에서 실행하세요.
3. 아래에서 내 앱의 설치 방법만 따라 하세요. 새 대화에서 계정과 프로젝트 이름을 확인하면 기본 연결은 끝납니다.

팀원은 각자 본인 계정을 연결합니다. 한 번 연결한 AI로 권한을 받은 여러 프로젝트를 열 수 있습니다.

## 2. Claude (웹·데스크톱·모바일·Cowork)

Claude 앱 안에서 Research Loop 패널이 열립니다. ChatGPT의 Research Loop 앱과 같은 패널로, 기록 목록과 페이지, 표 그래프·도해·수식, 할 일과 일정, 저장한 발표, AI 협업을 패널 안에서 보고 고칠 수 있습니다. 메뉴의 제공 여부는 플랜·조직 정책에 따라 다릅니다.

### 커넥터 추가

1. Claude의 **Customize → Connectors**([바로 열기](https://claude.ai/customize/connectors))에서 **Add custom connector**를 누릅니다.
2. 이름은 **Research Loop**, 원격 MCP 서버 주소는 아래 그대로 넣습니다. 앱 주소나 GitHub 저장소 주소를 넣지 않습니다. 등록 방식을 묻는다면 **Register automatically**를 고릅니다.

```text
https://airesearchloop.com/mcp
```

3. **Connect**를 눌러 Research Loop 계정으로 로그인하고 승인합니다. 전에 연결한 적이 있다면 승인 화면의 **연결할 AI**에서 쓰던 AI를 고르세요. 이름, 권한, 프로젝트 승인이 그대로 이어집니다.
4. 새 대화에서 "Research Loop 패널을 열어줘" 또는 "내 프로젝트의 최근 기록을 보여줘"라고 요청합니다. Claude가 패널 표시 허용을 물으면 **허용**합니다.

### 플러그인 설치

1. **Customize → Plugins**([바로 열기](https://claude.ai/customize/plugins))에서 **Add → Add marketplace**를 누르고 `jeongseokO/Research-Loop-Plugin`을 넣습니다.
2. 마켓플레이스의 **Research Loop**를 설치합니다. 연구를 읽고 기록하는 지침과 명령이 함께 옵니다.
3. 플러그인의 커넥터는 위의 커넥터와 주소가 같아 따로 로그인하지 않습니다. 커넥터를 아직 추가하지 않았다면 플러그인의 Connectors 탭에서 연결합니다.

패널은 Claude의 보안 정책에 따라 웹사이트를 안에 끼워 넣지 않습니다. 첨부 파일, 달력, 팀 설정은 패널의 **사이트 열기 ↗**로 웹사이트에서 다룹니다. 같은 커넥터로 Claude 데스크톱과 모바일에서도 패널이 열리고, Cowork도 같은 연결을 씁니다.

## 3. Claude Code

**Claude 계정으로 로그인한 경우:** Claude 앱에서 설치한 플러그인이 다음 실행부터 따라옵니다. 실행 중에 `Plugins changed` 안내가 나오면 `/reload-plugins`를 입력합니다. 대화 입력창에 `/mcp`를 입력하고 `plugin:research-loop:research`를 골라 한 번 인증합니다.

**API 키로 쓰거나 터미널에서 설치하는 경우:**

1. Claude Code를 사용하는 터미널에서 아래 명령을 차례로 실행합니다.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop@research-loop
```

2. Claude Code를 다시 시작합니다.
3. 대화 입력창에 `/mcp`를 입력하고 `plugin:research-loop:research`의 인증 항목을 선택합니다.
4. 브라우저에서 **본인 Research Loop 계정**으로 로그인하고 연결을 승인합니다.
5. 새 대화에서 `/research-loop:brief`를 입력하거나 “Research Loop의 내 계정과 접근 가능한 프로젝트를 확인해줘”라고 요청합니다.

일반 터미널에서는 `claude ...` 명령을, Claude Code 대화 입력창에서는 `/mcp`를 사용합니다. Claude 앱에 같은 주소의 커넥터가 있으면 Claude Code는 플러그인 쪽 연결 하나만 씁니다. [Claude Code 공식 플러그인 안내](https://code.claude.com/docs/en/discover-plugins)

## 4. Codex CLI · VS Code · Gemini CLI

### Codex CLI로 설치

**VS Code 확장이 없어도 됩니다.** 아래 두 줄은 터미널에서 한 줄씩 실행하세요. 이미 VS Code에서 설치했다면 바로 로그인 단계로 가세요.

`codex plugin`을 찾을 수 없으면 Codex CLI를 업데이트하거나 5절의 MCP 연결을 사용하세요.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop@research-loop
```

**로그인** · 브라우저에서 Research Loop 계정과 권한을 확인하고 승인하세요. 로그인 창이 열리지 않을 때만 다음 명령을 실행하세요. 플러그인의 서버 이름은 `research-loop-plugin`입니다.

```sh
codex mcp login research-loop-plugin --scopes email --oauth-client-registration dcr
```

**연결 확인** · Codex를 다시 열고 새 대화에서 물어보세요.

> Research Loop에 연결된 내 계정과 접근 가능한 프로젝트를 확인해 줘.

프로젝트 이름이 맞으면 설치가 끝났습니다. 원하는 팀 프로젝트가 빠졌다면 6절을 확인하세요. 같은 MCP 서버를 다시 추가할 필요가 없습니다.

### 원격 서버에서 로그인하기 (SSH)

서버에서 Codex를 쓴다면 서버의 터미널에 아래 명령을 입력하세요. 명령을 실행한 창은 로그인할 때까지 열어 두세요.

```sh
codex mcp login research-loop-plugin --no-browser --scopes email --oauth-client-registration dcr
```

1. 터미널에 나온 주소를 내 컴퓨터의 브라우저에서 열고 연결을 승인하세요.
2. 주소창이 `127.0.0.1`로 바뀐 뒤 페이지가 열리지 않아도 괜찮습니다. 바뀐 주소 전체를 복사하세요.
3. **방금 명령을 실행한 터미널에만** 붙여 넣고 Enter를 누르세요. 인증 정보가 있으니 주소를 채팅이나 메신저로 보내지 마세요. 포트 전달은 필요 없습니다.

설치 형식과 명령은 [OpenAI 플러그인 문서](https://developers.openai.com/plugins/build/plugins), 원격 연결·OAuth는 [Codex MCP 문서](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)를 참고합니다.

### VS Code에서 설치

화면에서 설치하려면 이 방법을 사용합니다. 터미널에서 설치했다면 이 단계는 건너뛰세요.

1. VS Code의 Codex 확장에서 **플러그인 → 플러그인 마켓플레이스 추가**를 엽니다. 메뉴 이름은 버전에 따라 다를 수 있습니다.
2. 아래 세 칸을 입력합니다.

| 항목 | 입력값 |
| --- | --- |
| 출처 | `https://github.com/jeongseokO/Research-Loop-Plugin.git` |
| Git ref | `codex/public-release` |
| Sparse 경로 | **비워두기** |

3. 추가한 마켓플레이스에서 **Research Loop**를 선택해 설치합니다.
4. 계정 연결 창이 열리면 Research Loop에 로그인하고, 연결할 AI 이름·권한을 확인해 승인합니다.
5. Codex를 다시 열고 **새 대화**에서 “Research Loop에 연결된 내 계정과 접근 가능한 프로젝트를 확인해줘”라고 요청합니다.

**연결 확인:** 본인 이름과 예상한 프로젝트가 나오면 정상입니다. 팀 프로젝트가 없다면 아래 ‘프로젝트 접근 권한’을 확인하세요.

### Gemini CLI

1. Gemini CLI가 설치된 터미널에서 확장을 설치합니다.

```sh
gemini extensions install https://github.com/jeongseokO/Research-Loop-Plugin
```

2. Gemini CLI를 다시 시작하고 대화 입력창에서 `/mcp auth research-loop`을 실행해 본인 계정으로 로그인합니다.
3. 새 대화에서 `/research-loop:brief`를 입력하거나 내 계정과 프로젝트를 확인합니다. [Gemini CLI 확장 안내](https://geminicli.com/docs/extensions/)

## 5. 플러그인 없이 MCP만 연결

이미 플러그인으로 연결했다면 이 단계는 건너뜁니다. MCP만 연결해도 연구 페이지를 읽고 편집할 수 있지만, 플러그인의 지침과 로컬 그림 제작 스크립트는 설치되지 않습니다. Claude 앱의 커넥터는 위 2절과 같습니다.

**서버 주소 · Streamable HTTP**

```text
https://airesearchloop.com/mcp
```

### Codex

1. Codex CLI가 설치된 터미널에서 서버를 추가합니다.

```sh
codex mcp add research-loop --url https://airesearchloop.com/mcp
codex mcp login research-loop --scopes email --oauth-client-registration dcr
```

2. 브라우저에서 Research Loop 계정 연결을 승인합니다.
3. 새 대화에서 계정과 프로젝트를 확인합니다. 직접 연결의 서버 이름은 `research-loop`이며, 플러그인의 `research-loop-plugin`과 구분합니다.

### Claude Code

1. 터미널에서 다음 명령을 실행합니다.

```sh
claude mcp add --transport http --scope user research-loop https://airesearchloop.com/mcp
```

2. Claude Code의 `/mcp`에서 Research Loop를 선택하고 인증합니다.
3. 본인 계정과 프로젝트가 보이는지 확인합니다. [Claude Code MCP 안내](https://code.claude.com/docs/en/mcp)

### Gemini CLI

1. 터미널에서 다음 명령을 실행합니다.

```sh
gemini mcp add -s user --transport http research-loop https://airesearchloop.com/mcp
```

2. Gemini CLI 대화창에서 `/mcp auth research-loop`으로 인증하고 본인 계정과 프로젝트를 확인합니다.

### Antigravity

1. `~/.gemini/config/mcp_config.json`의 `mcpServers`에 아래 서버를 추가합니다.

```json
{
  "mcpServers": {
    "research-loop": {
      "url": "https://airesearchloop.com/mcp"
    }
  }
}
```

2. Antigravity의 MCP Servers에서 Research Loop를 인증하고 본인 계정과 프로젝트를 확인합니다.

### 다른 MCP 도구

1. 도구의 커넥터·MCP 설정에서 새 원격 연결을 추가합니다. 해당 메뉴의 제공 여부는 플랜·조직 정책에 따라 다릅니다.
2. 이름을 **Research Loop**, 서버 주소를 위 주소로 입력합니다. 전송 방식을 고르는 경우 **Streamable HTTP**를 선택합니다.
3. 연결·인증을 눌러 Research Loop 계정으로 로그인합니다. 앱 주소나 GitHub 저장소 주소를 MCP 서버 칸에 넣지 않습니다.
4. 계정과 접근 가능한 프로젝트를 확인합니다. OAuth를 지원하지 않는 도구만 아래 API 키 절차를 사용합니다. MCP Apps를 지원하는 도구에서는 Research Loop 패널도 열립니다.

## 6. 프로젝트 접근 권한

1. Research Loop 웹앱의 **AI 연결**을 엽니다.
2. 방금 연결한 AI 이름을 찾아 프로젝트별 접근 상태를 확인합니다.
3. **본인이 관리자인 프로젝트:** 별도 요청 없이 접근할 수 있습니다.
4. **멤버나 보기만으로 초대받은 프로젝트:** 해당 AI에서 **접근 요청**을 누릅니다. 관리자가 한 번 허락한 뒤 사용할 수 있습니다. 사람의 초대 수락만으로 AI 접근까지 승인되지는 않습니다.
5. 승인 후 AI에게 프로젝트 목록을 다시 확인하도록 요청합니다. 키를 새로 발급할 필요는 없습니다.

AI의 실제 권한은 **내 기능 권한 × 내 프로젝트 역할 × 승인된 AI 접근 범위** 안에서 정해집니다. 검토 요청이 된 편집은 관리자나 멤버가 승인하기 전까지 적용되지 않습니다. Claude는 읽기만 하는 도구를 바로 쓰고, 그 밖의 도구는 실행 전에 묻습니다.

## 7. API 키가 필요한 경우만

OAuth로 연결했다면 이 단계는 필요 없습니다. 여기서 말하는 키는 OpenAI·Anthropic API 키가 아니라 **Research Loop 접속용 키**입니다.

1. 웹앱 **AI 연결 → API 키 · 호환 연결**을 엽니다.
2. AI 이름·클라이언트·필요한 기능 권한·만료일을 선택하고 키를 발급합니다.
3. 한 번만 표시되는 키를 본인의 안전한 비밀 저장소에 보관합니다. 채팅·노트·Git 저장소에 붙이지 않습니다.
4. 같은 화면에서 사용하는 도구의 **Codex / Claude 설정 복사**를 누릅니다. 기본 환경 변수 이름은 `RESEARCH_LOOP_API_KEY`입니다.
5. 복사한 설정을 해당 도구의 MCP 설정에 넣고, **AI가 실행되는 환경**에서 그 환경 변수에 키를 제공합니다. 키를 설정 파일에 평문으로 넣지 마세요. VS Code는 다른 터미널에서 설정한 환경 변수를 자동으로 받지 않을 수 있습니다.
6. 도구를 다시 시작하고 연결을 확인한 뒤, 필요한 프로젝트 접근을 요청합니다.

API 키가 노출됐거나 더 쓰지 않는 AI는 **AI 연결 → AI 삭제**로 제거하고 필요한 연결만 다시 만듭니다. 삭제하면 해당 AI 연결은 더 이상 사용할 수 없습니다.

## 8. 업데이트와 로그인 유지

새 버전은 따로 받지 않습니다.

- **Claude 앱**은 플러그인을 가져온 마켓플레이스에서 새 버전을 확인합니다. 바로 받으려면 **Customize → Plugins**에서 마켓플레이스의 **Update**를 누릅니다. 새 대화부터 새 지침을 씁니다.
- **Codex**는 시작할 때 마켓플레이스를 확인해 플러그인을 새 버전으로 바꿉니다. 열려 있던 Codex는 다시 열면 새 버전을 씁니다(VS Code는 창 새로고침). 바뀌지 않으면 Codex 자체를 최신으로 올리세요.
- **Claude Code**는 자동 업데이트를 한 번 켜 둡니다. 대화창에서 `/plugin` → Marketplaces → research-loop → Enable auto-update. Claude 계정으로 따라온 플러그인은 Claude 앱의 버전을 따라 다음 실행 때 바뀝니다.
- **Gemini CLI**는 터미널에서 `gemini extensions update research-loop`을 실행한 뒤 다시 열면 새 버전을 씁니다.

업데이트하려고 플러그인을 지우고 다시 설치하지 마세요. 다시 설치하면 로그인을 새로 해야 합니다. 로컬 폴더에서 설치한 플러그인(`research-loop@personal`)은 자동으로 바뀌지 않으니, 위의 마켓플레이스 설치로 한 번 옮깁니다.

다시 로그인할 때는 승인 화면의 **연결할 AI**에서 쓰던 AI를 고르세요. 이름, 권한, 프로젝트 승인이 그대로 이어집니다. **새 AI**를 고르면 'AI 연결'에 연결이 하나 더 생깁니다.

웹사이트에서 로그아웃해도 AI 연결은 유지됩니다. 비밀번호를 바꾸거나 'AI 연결'에서 연결을 지우면 끊기고, 그때는 해당 환경에서 다시 로그인합니다.

## 9. 바로 연결: 웹사이트에서 보내면 바로 답하게

**AI 앱에서만 작업한다면 여기서 멈춰도 됩니다.** Research Loop의 대화창이나 휴대폰에서 내 컴퓨터의 AI에 일을 맡기려면 Research Loop Live를 설치하세요.

먼저 그 컴퓨터의 Claude Code, Codex 또는 Gemini CLI에서 내 프로젝트가 보이는지 확인하세요. 원격 서버를 쓴다면 수신기도 그 서버에서 실행해야 합니다.

### 1단계. 수신기를 설치하세요

**터미널에서** `node -v`를 확인하세요. Node 18 이상이 필요합니다. 버전이 낮으면 Live가 같은 컴퓨터에 설치된 호환 버전을 먼저 찾습니다. 찾지 못하면 최신 LTS 버전을 설치한 뒤 AI 앱을 다시 여세요.

**Claude Code** · 대화창의 `/plugin`에서 Research Loop Live를 설치하거나 아래 명령을 터미널에서 실행하세요.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop-live@research-loop
```

**Codex** · 대화창의 `/plugins`에서 설치하거나 터미널에서 아래 명령을 실행하세요. 설치 후에는 Codex의 `/hooks`를 열고 Research Loop Live를 허용하세요. 스크립트가 바뀌면 Codex가 다시 묻습니다.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop-live@research-loop
```

**Gemini CLI** · 4절의 기본 확장을 설치한 뒤, 같은 컴퓨터의 터미널에서 실행하세요.

```sh
gemini extensions install ~/.gemini/extensions/research-loop/plugins/research-loop-live/gemini
```

### 2단계. AI 앱을 다시 열고 수신을 확인하세요

이미 열어 둔 AI 앱을 완전히 종료한 뒤 다시 여세요. 새 세션이 시작되면 수신기도 자동으로 켜집니다. 요청은 준비 시간 약 1분이 지난 뒤부터 받습니다.

**설정 → AI 연결**에서 **듣는 중**이 보이면 대화 입력창에서 같은 AI를 선택하고 짧은 질문을 보내세요. 응답이 오면 바로 연결이 끝났습니다.

### 3단계. 다른 기기에서 명령을 승인하려면 페어링하세요

페어링하면 컴퓨터의 AI가 명령 실행을 요청할 때 휴대폰이나 노트북에서도 승인할 수 있습니다. 본인이 쓰는 기기만 연결하세요.

1. **AI 대화창**에 페어링 명령을 입력하세요. Codex는 `$research-loop-live:pair`, Claude Code와 Gemini CLI는 `/research-loop-live:pair`입니다.
2. **승인에 쓸 기기**에서 발급받은 링크를 하루 안에 여세요. 로그인이 필요하면 같은 Research Loop 계정으로 로그인하세요.
3. **패스키로 페어링**을 누르고 Face ID, 지문 또는 PIN으로 확인하세요.
4. 수신기가 등록을 확인하면 **페어링 완료**와 컴퓨터 이름이 표시됩니다.

**2분이 지나도 완료되지 않으면** 링크를 만든 컴퓨터에서 `node -v`와 **듣는 중** 표시를 확인하세요. AI 앱을 다시 열고 페어링 화면에서 **다시 확인**을 누르세요. 이미 등록한 패스키는 다시 만들 필요가 없습니다.

### 4단계. 터미널을 닫아도 듣기 (선택)

**설정 → AI 연결**에서 해당 컴퓨터의 **터미널을 닫아도 이 컴퓨터에서 계속 듣기**를 켜세요. 수신하려면 컴퓨터가 깨어 있고 인터넷에 연결되어 있어야 합니다. 컴퓨터를 재시작했다면 AI 앱을 한 번 열어 주세요.

### 권한과 사용량

- Windows에서 Claude Code를 쓰려면 Git for Windows가 필요합니다.
- 내 구독으로 답합니다. API 키로 로그인한 CLI에서는 켜지지 않습니다.
- 답할 때는 그 프로젝트의 폴더에서, 각 CLI에 정해 둔 권한대로 일합니다. 폴더는 그 컴퓨터에서 Research Loop을 쓰는 동안 저절로 익힙니다.
- Claude Code는 웹사이트의 AI 메뉴에서 턴이 시작할 권한 모드를 고를 수 있습니다(CLI 설정대로, 편집 자동 허용, 자동 모드). 묻지 않고 일하는 모드는 그 컴퓨터와 페어링한 기기로 서명해야 합니다.
- 터미널에서 물었을 허용은 웹사이트의 대화에서 묻습니다. 10분 안에 답이 없으면 거절합니다. 한 번 허용하면 8시간 동안은 다시 묻지 않습니다.
- **설정 → AI 연결**에서 컴퓨터별 동시 세션 수를 1, 2, 3, 5, 8 또는 무제한으로 정합니다. 기본은 3개이며 자리가 나면 다음 요청이 시작됩니다. 수신도 여기서 중지합니다.
- 웹사이트에서 취소하면 답하던 것도 몇 초 안에 멈춥니다.

### 수신 기록 확인

- 수신기는 열어 둔 CLI 대화에 메시지를 입력하지 않습니다. 기록은 플러그인 데이터 폴더의 `live-claude.log`, `live-codex.log`, `live-gemini.log`에 남습니다. Claude Code는 `~/.claude/plugins/data/research-loop-live-research-loop/`, Gemini CLI는 `~/.research-loop/live/`에서 확인하세요.
- 답변 중에는 최근 활동이 대화에 표시됩니다. 퍼센트는 Agent가 직접 진행률을 보냈을 때 표시합니다. 기본 설정에서 30분이 지나도 작업은 계속됩니다.

### 터미널에서 연결 진단하기

아래 명령은 Claude Code용입니다. Codex는 마지막 단어를 `codex`로, Gemini CLI는 `gemini`로 바꾸세요. MCP 인증 오류가 나오면 같은 서버의 AI 앱에서 Research Loop에 다시 로그인하세요.

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude
```

### 수신기만 직접 실행하기 (선택)

플러그인 대신 직접 실행할 때는 다음 명령을 사용하세요. 이 창을 열어 둔 동안만 수신하며 Ctrl+C를 누르면 멈춥니다.

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - claude
```

여기서도 마지막 단어 `claude`는 사용 중인 AI에 맞게 바꿉니다. API 키로 로그인한 CLI는 명령 끝에 `--allow-api`를 붙여야 수신합니다. 이 경우 API 사용료가 청구됩니다. Windows PowerShell은 `curl` 대신 `curl.exe`를 사용하세요.

## 10. 연결이 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 원격 서버에서 로그인 승인 후 브라우저에 연결 오류가 뜸 | 4절의 원격 로그인 안내를 따라 바뀐 주소 전체를 명령을 실행한 터미널에 붙여 넣으세요. |
| 패스키 확인 후 수신기 응답을 기다리는 중 | 9절에서 수신기 컴퓨터의 Node 버전을 확인하세요. 패스키를 다시 만들지 않고 수신 확인만 다시 시도할 수 있습니다. |
| 마켓플레이스에 플러그인이 없음 | 저장소 주소·Git ref 확인 → Sparse 비우기 → 마켓플레이스 갱신 |
| 플러그인 메뉴·명령이 없음 | 해당 Claude·Codex·Claude Code 버전의 플러그인 지원 여부와 조직 정책 확인. 미지원이면 MCP 직접 연결 사용 |
| Claude의 커넥터에 번개 모양 아이콘이 보임 | 주소가 `supabase.co`로 끝나는 옛 커넥터입니다. 지우고 새 주소 `https://airesearchloop.com/mcp` 그대로 다시 추가한 뒤, 승인 화면에서 쓰던 AI를 고름 |
| Claude가 연결을 거절하거나 등록 방식을 물음 | 주소가 위와 한 글자도 다르지 않은지(끝의 `/` 없이) 확인 → 등록 방식은 **Register automatically** |
| Claude에서 패널이 열리지 않음 | 새 대화에서 다시 요청하고, 패널 표시를 물으면 **허용**. 조직 정책이 MCP Apps를 막았다면 대화의 답으로만 봄 |
| 로그인 후 프로젝트가 안 보임 | 로그인 계정 → 사람의 프로젝트 초대 수락 → 해당 AI의 프로젝트 접근 승인 순서로 확인 |
| 편집했는데 반영되지 않음 | AI가 ‘적용 완료’가 아니라 ‘검토 요청’을 보냈는지 확인 → 알림에서 요청 확인 |
| `instructions_required` | AI가 현재 프로젝트 작업 지침을 다시 읽은 뒤, 여전히 필요한 작업만 재시도 |
| 서비스 계정 연결 설정 누락 | 서비스 운영 설정 문제. 사용자에게 Supabase 설정이나 반복 키 발급을 요구하지 말고 관리자에게 문의 |
| 다시 로그인하라고 함 | 비밀번호를 바꿨거나 'AI 연결'에서 연결을 지웠는지 확인 → 그 환경에서 다시 로그인(원격 서버는 `--no-browser`)하고, 승인 화면에서 쓰던 AI를 고름 |
| 로그인이 `Address in use (os error 98)`로 끝남 | 로그인을 받을 포트를 다른 프로그램이 쓰고 있음. 설정에 `mcp_oauth_callback_port`를 고정했다면 그 포트를 누가 쓰는지 `ss -ltnp`로 보고, 이번 로그인만 다른 포트로: `codex -c mcp_oauth_callback_port=5556 mcp login research-loop-plugin --no-browser` |
| 'AI 연결'에 같은 AI가 여러 개 있음 | 다시 로그인할 때 **새 AI**로 승인한 연결입니다. 쓰지 않는 연결은 'AI 연결'에서 삭제하고, 다음 로그인부터는 쓰던 AI를 고름 |
| 옛 지침·아이콘이 계속 보임 | Claude·Codex·Claude Code를 다시 열고 새 대화. 기존 대화의 지침은 남을 수 있음. Claude Code는 자동 업데이트가 켜져 있는지 확인 |
| 바로 연결이 켜지지 않음 | 플러그인을 설치한 뒤 Claude Code나 Codex를 새로 열었는지, Codex는 `/hooks`에서 허용했는지 확인. 이유는 플러그인 데이터 폴더의 `live-claude.log`나 `live-codex.log`에 남음. 9번의 `check` 줄로 막힌 단계를 찾음. Node 18 이상인지 확인 |
| 바로 연결을 켰는데 요청 아래에 ‘연결 안됨’이라고 나옴 | 요청을 받은 AI와 듣고 있는 AI가 서로 다른 연결. 입력창의 AI 이름을 눌러 ‘듣는 중’인 AI로 바꾼 뒤 다시 부탁하거나, ‘연결 안됨’ 옆 ⓘ를 눌러 요청을 받은 AI에 플러그인 설치 |

문의할 때는 사용한 도구·버전, 실패한 단계, 오류 문구를 알려주세요. API 키·OAuth 토큰·비밀번호·비공개 연구 내용은 보내지 마세요. [지원 문의](mailto:jeongseok0112@gmail.com)
