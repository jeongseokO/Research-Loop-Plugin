# AI 연결 안내

처음이라면 **연구에 쓰는 AI 앱 하나**를 고르세요. 예를 들어 Codex에서 논문 노트를 찾으려면 1절에서 프로젝트 이름을 확인하고 4절에서 Codex를 연결하세요. 새 대화에 그 프로젝트가 보이면 바로 질문할 수 있습니다.

| 하고 싶은 일 | 어디서 시작하나요? |
| --- | --- |
| AI 앱에서 연구 페이지 읽고 편집하기 | 1절에서 준비한 뒤 앱에 따라 2~5절 중 하나 |
| 팀 프로젝트가 목록에 안 보일 때 접근 요청하기 | 6절 프로젝트 접근 권한 |
| Research Loop에서 컴퓨터의 AI에 질문하기 | 앱 연결 후 9절 바로 연결 |
| 휴대폰에서 명령 실행 승인하기 | 바로 연결 후 9절 기기 페어링 |

## 1. 시작 전 준비

### 사용할 프로젝트 열기

1. [Research Loop](https://airesearchloop.com/)에 **본인 계정**으로 로그인하세요. 팀원도 각자 자기 계정으로 연결합니다.
2. 프로젝트를 만들거나 팀 초대를 수락하세요. 작업할 프로젝트를 열고 이름을 확인하세요.

> **확인** 웹사이트에서 프로젝트가 열리면 준비됐습니다. 예를 들어 ‘논문 읽기’를 열었다면 연결 후 AI가 보여 주는 목록에서도 같은 이름을 찾으세요.

### 설치할 앱과 컴퓨터 고르기

연구에 쓰는 컴퓨터에서 AI 앱에 로그인하세요. SSH로 서버에 접속해 AI를 실행한다면 설치 명령도 **그 서버의 터미널**에서 실행하세요.

- Claude 웹·데스크톱·모바일·Cowork는 **2절**로 가세요.
- Claude Code는 **3절**로 가세요.
- Codex CLI, VS Code의 Codex 확장, Gemini CLI는 **4절**에서 사용하는 앱만 따라 하세요.
- Antigravity를 쓰거나 플러그인 없이 연결하려면 **5절**로 가세요.

> **확인** 브라우저에서 Research Loop에 로그인해 승인할 수 있으면 API 키 발급은 건너뛰세요. 연결 한 번으로 접근을 허락받은 여러 프로젝트를 쓸 수 있습니다.

## 2. Claude (웹·데스크톱·모바일·Cowork)

Claude에서 연구 페이지를 열려면 **커넥터**를 추가하세요. 연구를 읽고 기록하는 지침과 명령도 쓰려면 **플러그인**까지 설치하세요. 메뉴는 플랜과 조직 정책에 따라 다를 수 있습니다.

### 커넥터 추가

1. Claude에서 [**Customize → Connectors**](https://claude.ai/customize/connectors)를 열고 **Add custom connector**를 누르세요.
2. 이름은 **Research Loop**로 정하세요. 원격 MCP 서버 주소에 아래 한 줄을 그대로 넣고, 등록 방식을 물으면 **Register automatically**를 고르세요.

```text
https://airesearchloop.com/mcp
```

3. **Connect**를 누르고 Research Loop에 로그인하세요. 다시 연결한다면 **연결할 AI**에서 쓰던 AI를 골라 이름과 권한, 프로젝트 승인을 유지하세요.
4. 권한을 확인하고 승인하세요. Claude의 새 대화에서 “Research Loop 패널을 열어 줘”라고 요청하고 패널 표시를 물으면 **허용**을 누르세요.

> **확인** 패널에 기록 목록이 열리면 “논문 읽기 프로젝트의 최근 기록을 보여 줘”처럼 프로젝트 이름을 넣어 요청하세요. 팀 프로젝트가 빠졌다면 6절을 확인하세요.

Claude 데스크톱과 모바일, Cowork에서도 같은 연결을 씁니다. ChatGPT의 Research Loop 앱과 같은 패널에서 페이지, 표와 그래프, 도해, 수식, 할 일, 일정, 저장한 발표와 AI 협업을 보고 고칠 수 있습니다. 첨부 파일, 달력, 팀 설정을 다루려면 **사이트 열기 ↗** 버튼을 누르세요.

### 플러그인 설치

1. Claude에서 [**Customize → Plugins**](https://claude.ai/customize/plugins)를 열고 **Add → Add marketplace**를 누르세요.
2. `jeongseokO/Research-Loop-Plugin`을 입력하고 추가한 마켓플레이스에서 **Research Loop**를 설치하세요.
3. 위에서 커넥터를 연결했다면 그대로 쓰세요. 플러그인부터 설치했다면 플러그인의 **Connectors** 탭에서 로그인하고 승인하세요.

> **확인** 플러그인 목록에 Research Loop가 보이고 새 대화에서 프로젝트 기록을 읽을 수 있으면 끝입니다. 같은 계정으로 Claude Code도 쓴다면 3절에서 인증하세요.

## 3. Claude Code

Claude 앱에서 플러그인을 설치했다면 **같은 Claude 계정**으로 Claude Code를 다시 여세요. 실행 중에 `Plugins changed`가 보이면 대화창에 `/reload-plugins`를 입력하세요. 이어서 아래 **Research Loop 로그인**으로 가세요.

### 터미널에서 플러그인 설치

Claude 앱에서 설치하지 않았거나 Claude Code를 API 키로 쓸 때만 이 단계를 따르세요. **터미널**에서 아래 두 명령을 차례로 실행한 뒤 Claude Code를 다시 여세요.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop@research-loop
```

> **확인** Claude Code 대화창에서 `/mcp`를 입력하세요. `plugin:research-loop:research`가 목록에 없다면 [Claude Code 공식 플러그인 안내](https://code.claude.com/docs/en/discover-plugins)를 확인하세요.

### Research Loop 로그인

1. **Claude Code 대화창**에서 `/mcp`를 열고 `plugin:research-loop:research`의 인증 항목을 고르세요.
2. **브라우저**에서 본인 Research Loop 계정으로 로그인하고 연결을 승인하세요. Claude 앱에 같은 주소의 커넥터가 있어도 Claude Code에서는 플러그인 연결 하나만 씁니다.
3. 새 대화에서 “Research Loop에 연결된 계정과 접근할 수 있는 프로젝트를 알려 줘”라고 요청하세요.

> **확인** 본인 계정과 프로젝트가 보이면 `/research-loop:brief`로 연구 현황을 확인하세요. 프로젝트가 빠졌다면 6절, 웹사이트에서 질문하려면 9절로 가세요.

## 4. Codex CLI · VS Code · Gemini CLI

Codex는 **터미널과 VS Code 중 한 곳에서만** 설치하세요. 원격 서버에서 Codex를 쓰면 설치 후 아래 **원격 서버에서 로그인하기**를 따르세요. Gemini CLI는 이 절 끝의 **Gemini CLI**만 따라 하세요.

### Codex CLI로 설치

**VS Code 확장이 없어도 됩니다.** Codex를 쓰는 터미널에서 아래 명령을 한 줄씩 실행하세요. 이미 설치했다면 로그인으로 넘어가세요.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop@research-loop
```

`codex plugin`을 지원하지 않으면 Codex CLI를 업데이트하거나 5절의 MCP 연결을 사용하세요.

**내 컴퓨터에서 로그인**하려면 브라우저에서 Research Loop 계정과 권한을 확인하고 승인하세요. 로그인 창이 열리지 않을 때만 아래 명령을 실행하세요. **SSH로 접속했다면** 이 명령은 건너뛰고 다음 항목에서 로그인하세요.

```sh
codex mcp login research-loop-plugin --scopes email --oauth-client-registration dcr
```

Codex를 다시 열고 새 대화에서 “Research Loop에 연결된 계정과 접근할 수 있는 프로젝트를 알려 줘”라고 요청하세요.

> **확인** 본인 계정과 프로젝트가 보이면 설치가 끝났습니다. 팀 프로젝트만 빠졌다면 6절에서 접근을 요청하세요. MCP 서버를 다시 추가할 필요는 없습니다.

### 원격 서버에서 로그인하기 (SSH)

Codex 플러그인을 설치한 **서버의 터미널**에서 아래 명령을 실행하세요. 로그인이 끝날 때까지 이 창을 열어 두세요.

```sh
codex mcp login research-loop-plugin --no-browser --scopes email --oauth-client-registration dcr
```

1. 터미널에 나온 주소를 **내 컴퓨터의 브라우저**에서 열고 연결을 승인하세요.
2. 주소가 `127.0.0.1`로 바뀌면 새 주소 전체를 복사하세요. 페이지가 열리지 않아도 됩니다.
3. **로그인을 시작한 서버 터미널에만** 붙여 넣고 Enter를 누르세요. 주소에 인증 정보가 들어 있으니 채팅이나 메신저로 보내지 마세요. 포트 전달은 필요 없습니다.

> **확인** 서버 터미널에서 로그인이 완료되면 같은 서버에서 Codex를 다시 열고 새 대화로 프로젝트 목록을 요청하세요. 연결 오류는 10절에서 확인하세요.

설치 명령은 [OpenAI 플러그인 문서](https://developers.openai.com/plugins/build/plugins)에서, 원격 로그인은 [Codex MCP 문서](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)에서 더 자세히 볼 수 있습니다.

### VS Code에서 설치

1. VS Code의 Codex 확장에서 **플러그인 → 플러그인 마켓플레이스 추가**를 여세요. 버전에 따라 메뉴 이름이 다를 수 있습니다.
2. 아래처럼 입력하고 마켓플레이스를 추가하세요.

| 항목 | 입력값 |
| --- | --- |
| 출처 | `https://github.com/jeongseokO/Research-Loop-Plugin.git` |
| Git ref | `codex/public-release` |
| Sparse 경로 | **비워두기** |

3. 추가한 마켓플레이스에서 **Research Loop**를 설치하세요.
4. 계정 연결 창에서 Research Loop에 로그인하고 AI 이름과 권한을 확인한 뒤 승인하세요.
5. Codex를 다시 열고 새 대화에서 “Research Loop의 계정과 프로젝트 목록을 보여 줘”라고 요청하세요.

> **확인** 웹사이트에서 본 프로젝트가 목록에 있으면 바로 작업하세요. 팀 프로젝트가 없다면 6절에서 접근을 확인하세요.

### Gemini CLI

1. Gemini CLI를 쓰는 **터미널**에서 확장을 설치하세요.

```sh
gemini extensions install https://github.com/jeongseokO/Research-Loop-Plugin
```

2. Gemini CLI를 다시 열고 **대화창**에 `/mcp auth research-loop`을 입력하세요. 브라우저에서 본인 Research Loop 계정으로 로그인하고 승인하세요.
3. 새 대화에서 `/research-loop:brief`를 입력하거나 프로젝트 목록을 요청하세요.

> **확인** 작업할 프로젝트가 보이면 연결됐습니다. 팀 프로젝트가 빠졌다면 6절을, 설치가 막힌다면 [Gemini CLI 확장 안내](https://geminicli.com/docs/extensions/)를 확인하세요.

## 5. 플러그인 없이 MCP만 연결

플러그인 없이 연결하려면 앱의 **MCP 설정**에 Research Loop 서버를 직접 추가하세요. 연구 페이지를 읽고 편집할 수 있습니다. 플러그인의 지침과 로컬 그림 제작 스크립트는 포함되지 않습니다.

이미 플러그인으로 연결했다면 6절로, Claude 앱에서는 2절의 커넥터 추가로 가세요. 아래에서 **사용하는 도구 하나**만 고르세요. 서버 주소를 묻는 곳에는 다음 주소를 넣으세요.

```text
https://airesearchloop.com/mcp
```

### Codex

1. Codex를 쓰는 터미널에서 서버를 추가하고 로그인을 시작하세요. 직접 추가한 서버 이름은 `research-loop`입니다. 4절에서 플러그인을 설치한 경우에는 `research-loop-plugin`을 씁니다.

```sh
codex mcp add research-loop --url https://airesearchloop.com/mcp
codex mcp login research-loop --scopes email --oauth-client-registration dcr
```

2. 브라우저에서 Research Loop 계정과 권한을 확인하고 승인하세요.

> **확인** Codex의 새 대화에 “Research Loop에서 접근할 수 있는 프로젝트를 알려 줘”라고 입력하세요. 팀 프로젝트가 빠졌다면 6절로 가세요.

### Claude Code

1. 터미널에서 다음 명령을 실행하세요.

```sh
claude mcp add --transport http --scope user research-loop https://airesearchloop.com/mcp
```

2. Claude Code 대화창의 `/mcp`에서 Research Loop를 선택하고 인증하세요.

> **확인** 새 대화에서 본인 계정과 프로젝트 목록을 요청하세요. 서버가 보이지 않으면 [Claude Code MCP 안내](https://code.claude.com/docs/en/mcp)를 확인하세요.

### Gemini CLI

1. 터미널에서 다음 명령을 실행하세요.

```sh
gemini mcp add -s user --transport http research-loop https://airesearchloop.com/mcp
```

2. Gemini CLI 대화창에서 `/mcp auth research-loop`을 입력하고 인증하세요.

> **확인** 새 대화에서 프로젝트 목록을 요청하세요. 본인 계정은 맞지만 프로젝트가 보이지 않으면 6절로 가세요.

### Antigravity

1. `~/.gemini/config/mcp_config.json`을 여세요. 파일에 이미 `mcpServers`가 있다면 기존 서버를 그대로 두고 아래의 `research-loop` 항목만 추가하세요.

```json
{
  "mcpServers": {
    "research-loop": {
      "url": "https://airesearchloop.com/mcp"
    }
  }
}
```

2. Antigravity에서 **MCP Servers**를 열고 Research Loop를 인증하세요.

> **확인** 새 대화에서 Research Loop의 계정과 프로젝트를 요청해 웹사이트와 같은 이름이 보이는지 확인하세요.

### 다른 MCP 도구

1. 도구의 **커넥터** 또는 **MCP 설정**에서 새 원격 연결을 추가하세요. 플랜이나 조직 정책에 따라 메뉴가 다를 수 있습니다.
2. 이름은 **Research Loop**, 서버 주소는 이 절 첫머리의 주소를 쓰세요. 전송 방식은 **Streamable HTTP**를 고르세요.
3. **연결** 또는 **인증**을 눌러 Research Loop에 로그인하세요. 브라우저 로그인(OAuth)을 지원하지 않는 도구만 7절로 가세요.

> **확인** 프로젝트 목록을 요청해 작업할 프로젝트가 보이는지 확인하세요. MCP Apps를 지원하면 Research Loop 패널도 열 수 있습니다.

## 6. 프로젝트 접근 권한

웹사이트에서는 보이는 프로젝트가 AI의 답에 빠졌을 때 확인하세요. 팀 초대를 수락한 사람은 연결한 AI의 접근도 따로 요청해야 합니다.

### 프로젝트별 접근 상태 확인

1. Research Loop에서 **해당 프로젝트**를 열고 **설정 → AI 연결**로 가세요.
2. 방금 연결한 AI 이름을 눌러 **이 프로젝트의 접근 권한**을 확인하세요.

| 표시 | 할 일 |
| --- | --- |
| 자동 허용 | 내가 관리자인 프로젝트이므로 바로 사용하세요. |
| 허용됨 | 관리자가 이미 승인했습니다. 새 대화에서 다시 확인하세요. |
| 접근 권한 없음 | 역할이 멤버나 ‘보기만’이라면 **접근 요청**을 누르세요. |
| 승인 대기 | 관리자에게 요청한 AI 이름을 알려 주세요. |

> **확인** 요청 후 **승인 대기**가 보이면 관리자에게 전달됐습니다. 관리자는 같은 화면의 **팀원의 AI 접근**에서 요청한 사람과 AI 이름을 확인하고 **승인**을 누릅니다.

### 실제로 읽을 수 있는지 확인

AI 앱에서 새 대화를 여세요. “논문 읽기 프로젝트의 최근 기록 제목을 알려 줘”처럼 프로젝트 이름을 넣어 요청하세요. 키를 다시 발급할 필요는 없습니다.

> **확인** 해당 프로젝트의 기록이 보이면 기본 연결은 끝입니다. 프로젝트가 비어 있다면 목록에서 프로젝트 이름만 확인하세요. 웹사이트에서 AI에 일을 맡기려면 9절로 가세요.

읽기는 되는데 편집이 안 된다면 **AI 작업 권한**과 본인의 프로젝트 역할을 확인하세요. AI는 접근이 허용된 프로젝트에서 두 권한이 모두 허용한 일만 합니다. 예를 들어 내 역할이 ‘보기만’이면 AI도 읽기만 합니다. **검토 요청**으로 제출한 편집은 관리자나 멤버가 승인한 뒤 반영됩니다. Claude는 읽기 전용 도구를 바로 쓰고 다른 도구는 실행 전에 묻습니다.

## 7. API 키가 필요한 경우만

사용하는 도구가 브라우저 로그인(OAuth)을 지원하지 않을 때만 **Research Loop 접속용 키**를 발급하세요. OpenAI나 Anthropic의 API 키는 여기에 쓰지 않습니다.

### 키 발급과 보관

1. Research Loop에서 **설정 → AI 연결 → 새 AI 연결**을 열고 **API 키 (호환 연결)** 항목을 펼치세요.
2. AI 이름을 입력하고 클라이언트, 기능 권한과 만료일을 고르세요. 예를 들어 기록을 조회하는 데만 쓸 도구에는 **읽기 전용**을 고르세요.
3. **API 키 발급**을 누르고 한 번만 표시되는 키를 안전한 비밀 저장소에 보관하세요. 채팅, 노트, Git 저장소에 붙여 넣지 마세요.

> **확인** 발급 창을 닫기 전에 저장소에서 키를 다시 찾을 수 있는지 확인하세요.

### 도구에 키 전달

1. 같은 화면에서 사용하는 도구의 설정을 펼치고 **복사**를 눌러 도구의 MCP 설정에 붙여 넣으세요.
2. **AI가 실행되는 환경**에서 `RESEARCH_LOOP_API_KEY` 환경 변수로 키를 전달하세요. 설정 파일에 키를 평문으로 적지 마세요. VS Code는 다른 터미널에 설정한 환경 변수를 받지 못할 수 있습니다.
3. 도구를 다시 시작하고 새 대화에서 Research Loop 계정과 프로젝트 목록을 요청하세요.

> **확인** 계정이 맞으면 키가 작동합니다. 필요한 프로젝트가 없다면 6절에서 해당 AI의 접근을 요청하세요.

키가 노출됐거나 연결이 더는 필요 없다면 **AI 연결**에서 해당 AI 이름을 누르고 **연결 삭제**를 선택하세요. 삭제 즉시 연결이 끊깁니다. 필요한 연결만 다시 만드세요.

## 8. 업데이트와 로그인 유지

**웹 요청을 받을 컴퓨터에서, 평소 쓰는 AI 한 곳만 확인하세요.** SSH로 작업하면 같은 서버와 계정에서 진행하세요. Research Loop는 프로젝트를 읽고, Research Loop Live는 웹에서 보낸 요청을 받습니다. 두 설치 버전과 실제로 실행 중인 Live 버전을 따로 확인하세요.

**공개 버전 확인** · [공개 저장소](https://github.com/jeongseokO/Research-Loop-Plugin/tree/codex/public-release)의 `codex/public-release`는 세 앱이 함께 쓰는 브랜치입니다. 최신 커밋에서 사용할 앱의 아래 두 파일을 열고 `version`을 확인하세요. 웹 버전이나 로컬 캐시로 추정하지 마세요.

- **Codex** · `plugins/research-loop/.codex-plugin/plugin.json`, `plugins/research-loop-live/.codex-plugin/plugin.json`
- **Claude Code** · `plugins/research-loop/.claude-plugin/plugin.json`, `plugins/research-loop-live/.claude-plugin/plugin.json`
- **Gemini CLI** · `gemini-extension.json`, `plugins/research-loop-live/gemini/gemini-extension.json`

**설치 버전 확인** · 아래에서 해당 앱의 목록을 먼저 보세요. 공개 버전이 더 높은 설치본만 갱신하세요. 작업 중에는 앱이나 수신기를 종료하지 마세요. 아래 명령의 `env`는 셸 별칭을 건너뜁니다. Windows PowerShell에서는 `env`를 빼고 실제 실행 파일을 쓰세요.

### Codex

```sh
env codex --version
env codex plugin list
```

1. `/plugins`에서 Research Loop와 Research Loop Live의 설치 버전을 확인하세요. Git 마켓플레이스에서 설치했다면 작업을 마친 뒤 Codex를 완전히 닫았다가 다시 여세요. 시작할 때 업데이트를 확인합니다. VS Code에서는 창을 새로고침하세요.
2. `/plugins`에서 바뀐 버전을 확인하고 `/hooks`에서 변경된 Live 훅을 검토하고 허용하세요. 새 대화를 시작하세요.

### Claude Code

```sh
env claude --version
env claude plugin list
env claude plugin marketplace list
```

**Claude 계정으로 설치했다면** 아래 Claude 앱에서 갱신한 뒤 Claude Code를 다시 여세요. 터미널에 같은 플러그인을 중복 설치하지 마세요.

**터미널에서 설치했다면** `/plugin`에서 두 플러그인의 버전과 설치 범위를 확인하세요. 새 공개 버전이 있으면 먼저 해당 마켓플레이스를 갱신하세요.

```sh
env claude plugin marketplace update research-loop
```

설치 목록을 다시 확인하세요. 아직 이전 버전인 항목만 기존 범위에서 한 줄씩 갱신하세요.

**Research Loop**

```sh
env claude plugin update research-loop@research-loop
```

**Research Loop Live**

```sh
env claude plugin update research-loop-live@research-loop
```

> **확인** `/plugin`에서 두 버전을 확인하세요. `/reload-plugins`로 플러그인을 다시 불러와도 수신기는 이미 실행 중일 수 있습니다. 작업을 마치면 같은 서버에서 새 Claude Code 대화형 세션을 열어 Live 시작 훅을 실행하세요.

다음부터 자동으로 받으려면 `/plugin` → Marketplaces → research-loop → Enable auto-update를 켜세요. [Claude Code 업데이트 안내](https://code.claude.com/docs/en/plugins/install#update-plugins-now)

### Claude 앱

**Customize → Plugins**에서 Research Loop를 설치한 마켓플레이스를 열고 **Update**를 누르세요. 웹이나 모바일에서 이 작업을 해도 SSH 서버에 따로 설치한 Claude Code의 수신기는 갱신되지 않습니다.

> **확인** 새 대화에서 Research Loop의 프로젝트를 물어보고 쓰던 프로젝트가 나오는지 확인하세요.

### Gemini CLI

```sh
env gemini --version
env gemini extensions list
```

**기본 확장부터 확인하세요.** 4장에서 설치한 Research Loop에 Live 실행 파일과 확장 원본이 들어 있습니다. 기본 확장이 이전 버전이면 먼저 갱신하세요.

```sh
env gemini extensions update research-loop
```

**Live도 따로 확인하세요.** 9장처럼 기본 확장 안의 폴더에서 설치한 Live는 복사본입니다. 원본이 최신인데 설치본이 이전 버전이면 아래 명령으로 갱신하세요. `extensions link`로 연결한 경우에는 원본 변경을 따라가므로 건너뛰세요.

```sh
env gemini extensions update research-loop-live
```

> **확인** `env gemini extensions list`로 두 설치 버전을 다시 확인하세요. 변경된 훅이나 권한은 직접 검토하세요. 버전이 그대로면 원본 경로와 CLI의 업데이트 지원 여부를 확인하세요. 작업을 마치고 Gemini CLI를 다시 여세요. [Gemini CLI 확장 안내](https://geminicli.com/docs/extensions/reference/)

### 로그인 유지

- 업데이트할 때는 플러그인을 지우지 마세요. 다시 설치하면 로그인이 필요할 수 있습니다. 로컬 폴더에서 설치한 `research-loop@personal`은 자동 갱신되지 않습니다. 원래 설치 경로를 확인하세요.
- 웹사이트에서 로그아웃해도 AI 연결은 유지됩니다. 비밀번호를 바꾸거나 연결을 삭제했다면 해당 컴퓨터에서 다시 로그인하세요.
- 다시 승인할 때 **연결할 AI**에서 쓰던 AI를 고르면 이름과 프로젝트 권한이 이어집니다. **새 AI**를 고르면 별도 연결이 생깁니다.

## 9. 바로 연결: 웹사이트에서 보내면 바로 답하게

**연구 파일이 있는 컴퓨터에서 시작하세요.** SSH로 작업한다면 그 서버에 평소 쓰는 계정으로 접속하세요. Claude Code, Codex 또는 Gemini CLI에서 내 프로젝트가 보이는지 먼저 확인하세요. AI 앱에서만 작업한다면 여기서 멈춰도 됩니다.

**AI에게 점검을 부탁하려면** 웹사이트의 **설정 → AI 연결 → Live 업데이트와 연결 확인**에서 사용할 앱을 고르고 **AI에게 보낼 요청 복사**를 누르세요. 작업할 컴퓨터의 해당 CLI 대화창에 붙여 넣으세요. **현재 대화 중인 AI**를 고르면 요청을 받은 CLI만 점검합니다. 어떤 앱인지 확인할 수 없으면 먼저 물어봅니다.

### 수신기 설치

터미널에서 `node -v`를 확인하세요. Live에는 Node 18 이상, [Gemini CLI](https://geminicli.com/docs/get-started/installation/)에는 Node 20 이상이 필요합니다. 버전이 낮으면 이 장의 **터미널에서 연결 진단**으로 가세요. 이미 Live가 설치되어 있으면 8장에서 버전을 확인한 뒤 **AI 앱 다시 열기**로 넘어가세요.

**Codex**에서는 대화창의 `/plugins`에서 Research Loop Live를 설치하거나 터미널에서 실행하세요.

```sh
codex plugin marketplace add jeongseokO/Research-Loop-Plugin --ref codex/public-release
codex plugin add research-loop-live@research-loop
```

**Claude Code**에서는 대화창의 `/plugin`에서 설치하거나 터미널에서 실행하세요. Windows에서는 Git for Windows가 필요합니다.

```sh
claude plugin marketplace add jeongseokO/Research-Loop-Plugin
claude plugin install research-loop-live@research-loop
```

**Gemini CLI**에서는 4장의 기본 확장을 설치한 뒤 같은 컴퓨터에서 실행하세요.

```sh
gemini extensions install ~/.gemini/extensions/research-loop/plugins/research-loop-live/gemini
```

> **확인** 사용하는 앱의 플러그인이나 확장 목록에 Research Loop Live가 보입니다. 다른 앱의 설치 명령은 건너뛰세요.

### AI 앱 다시 열기

1. 진행 중인 작업을 마치고 AI 앱을 완전히 종료한 뒤 다시 여세요.
2. Codex에서는 `/hooks`에서 Research Loop Live의 실행을 허용하세요. 스크립트가 바뀌면 다시 물을 수 있습니다.
3. 새 대화를 시작하고 약 1분 뒤 웹사이트의 **설정 → AI 연결**에서 작업할 컴퓨터를 찾으세요.

> **확인** 해당 컴퓨터에 **듣는 중**이 보입니다. 표시가 없으면 아래의 **터미널에서 연결 진단**으로 가세요.

### 기기 페어링

휴대폰이나 노트북에서 명령을 승인하려면 본인이 쓰는 기기를 연결하세요. 이미 페어링한 기기는 다음 단계로 넘어가세요.

1. 작업할 컴퓨터의 **AI 대화창**에 Codex는 `$research-loop-live:pair`, Claude Code와 Gemini CLI는 `/research-loop-live:pair`를 입력하세요.
2. 발급받은 링크를 하루 안에 **승인에 쓸 기기**에서 여세요. 로그인을 요청하면 같은 Research Loop 계정을 쓰세요.
3. **패스키로 페어링**을 누르고 Face ID, 지문 또는 PIN으로 확인하세요.

> **확인** **페어링 완료**와 컴퓨터 이름이 함께 보입니다. 2분 뒤에도 기다리는 중이면 10장의 **페어링이 멈췄나요?**를 보세요.

### 듣는 AI 선택

웹사이트에서 프로젝트의 새 대화를 여세요. 입력창의 AI 이름을 누르고 방금 **듣는 중**을 확인한 AI를 고르세요. “이 프로젝트 이름이 뭐야?”처럼 짧게 물어보세요. 패스키 확인이 뜨면 요청 내용을 확인하고 승인하세요.

> **확인** 같은 대화에 프로젝트 이름을 담은 답이 오면 연결이 끝났습니다. 터미널의 `check` 성공은 연결 진단이 끝났다는 뜻입니다.

### 백그라운드 수신

터미널을 닫은 뒤에도 요청을 받으려면 **설정 → AI 연결**에서 해당 컴퓨터의 **터미널을 닫아도 이 컴퓨터에서 계속 듣기**를 켜세요. 컴퓨터는 깨어 있고 인터넷에 연결되어 있어야 합니다. 재부팅한 뒤에는 AI 앱을 한 번 열어 주세요.

> **확인** 터미널을 닫은 뒤에도 같은 컴퓨터가 **듣는 중**인지 확인하세요. 직접 실행한 수신기는 해당 터미널을 열어 두어야 합니다.

### 권한과 사용량

Live는 기본적으로 내 구독을 씁니다. 프로젝트 폴더는 이 컴퓨터에서 Research Loop를 쓰는 동안 익히고, 별도로 선택하지 않으면 이 컴퓨터의 Live와 CLI에 정해 둔 권한대로 일합니다.

1. **설정 → AI 연결**에서 연결한 AI를 펼치고 **내 컴퓨터**에서 작업할 컴퓨터를 찾으세요. 대화 입력창에서 모델 이름을 눌러도 같은 설정이 열립니다.
2. **실행 권한**을 고르고 **적용**을 누르세요. 기본값 이외의 모드는 이 컴퓨터와 페어링한 기기에서 서명합니다.
3. 다음 요청에서 적용 여부를 확인하세요. 진행 중인 작업과 일반 CLI 설정은 그대로입니다. 선택할 수 없으면 8장에 따라 해당 컴퓨터의 Live를 업데이트하세요.

**Codex**에서 반복 승인을 줄이려면 **자동 검토**를 고르세요. Codex의 `auto_review`가 지원하는 요청을 검토해 허용하거나 거절합니다. 일부 요청은 직접 확인해야 합니다.

- **직접 승인**을 고르면 추가 권한이 필요할 때 나에게 묻습니다.
- **읽기 전용**은 로컬 파일 수정을 막습니다. Research Loop의 MCP 접근 권한은 별도로 관리합니다.
- **Live 기본값**으로 돌아가면 이 컴퓨터의 Live 설정을 따릅니다.

**Claude Code**에서는 **CLI 설정대로**, **편집 자동 허용**, **자동 모드** 중 하나를 고르세요. 편집을 자동 허용해도 명령 실행은 따로 물을 수 있습니다. **자동 모드**에서는 Claude가 작업을 검토하고 필요한 경우에만 묻습니다.

> **패스키와 명령 승인** 패스키로 본인 확인을 하면 이 브라우저에서 인증이 최대 8시간 유지됩니다. 명령 실행은 별도로 승인합니다. **한 번 허용**은 지금 요청에만 적용됩니다. **이 작업 동안 허용**은 CLI가 지원하는 범위에서만 유지됩니다. 10분 안에 답하지 않으면 요청을 거절합니다.

**설정 → AI 연결**에서 컴퓨터별 동시 세션 수를 1, 2, 3, 5, 8 또는 무제한으로 정합니다. 기본은 3개입니다. 자리가 나면 다음 요청이 시작됩니다. 여기서 수신을 중지할 수도 있습니다.

### 터미널에서 연결 진단

**Linux 서버의 Bash에서** `node -v`로 버전을 확인하세요. 사용할 앱에 맞춰 `type -P codex`, `type -P claude`, `type -P gemini` 중 하나로 셸 별칭을 건너뛰고 `PATH`에서 실행 파일을 찾으세요. 경로가 비거나 다르면 해당 앱을 실행할 수 있는 터미널에서 다시 확인하세요.

**Node가 오래됐다면** `command -v nvm`과 `command -v npx`로 도구를 확인하세요. nvm이 있으면 아래 명령으로 바꾼 뒤 같은 터미널에서 AI 앱을 다시 여세요. npx만 있으면 다음 소제목의 **npx로 임시 수신**으로 가세요.

```sh
nvm install 22 && nvm use 22
node -v
```

**Node 버전이 맞으면** 진단 명령 하나를 고르세요. `check`는 CLI 로그인, Research Loop 연결, 세션 열기와 요청 대기를 확인한 뒤 종료합니다. Windows PowerShell에서는 `curl` 대신 `curl.exe`를 쓰세요.

**Codex**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check codex
```

**Claude Code**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude
```

**Gemini CLI**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check gemini
```

> **확인** `Everything works. Run it without check to listen.`이 보이면 진단에 성공했습니다. 실패했다면 처음 실패한 단계부터 10장에서 확인하세요.

**직접 수신**하려면 진단이 성공한 뒤, 같은 컴퓨터의 같은 AI가 이미 듣고 있지 않을 때만 아래에서 한 줄을 고르세요. 터미널을 열어 두고 **듣는 AI 선택**으로 돌아가세요. Ctrl+C로 멈춥니다.

**Codex**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - codex
```

**Claude Code**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - claude
```

**Gemini CLI**

```sh
curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - gemini
```

API 키로 로그인한 CLI는 기본적으로 수신이 꺼져 있습니다. API 비용을 부담하고 직접 실행하려면 진단과 수신 명령의 AI 이름 뒤에 `--allow-api`를 붙이세요.

### npx로 임시 수신

**Node가 오래됐고 nvm 없이 npx만 있는 서버**에서 사용할 AI를 진단하세요. 각 명령을 실행하는 동안만 Node 22를 씁니다. 첫 실행 시 패키지를 내려받을 수 있습니다.

**먼저 임시 Node 버전을 확인하세요.**

```sh
npx -p node@22 -c 'node -v'
```

버전이 `v22`로 시작하면 **해당 앱의 진단 명령 하나만 실행하세요.**

**Codex**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check codex'
```

**Claude Code**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check claude'
```

**Gemini CLI**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - check gemini'
```

> **확인** `Everything works. Run it without check to listen.`이 보이고 프롬프트로 돌아오면 진단이 끝났습니다. 이 명령은 요청을 계속 기다리지 않습니다.

**임시 수신은 필요한 경우만 시작하세요.** 같은 컴퓨터의 같은 AI가 이미 듣고 있다면 건너뛰세요.

**Codex**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - codex'
```

**Claude Code**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - claude'
```

**Gemini CLI**

```sh
npx -p node@22 -c 'curl -fsSL https://airesearchloop.com/live.mjs | node --input-type=module - gemini'
```

> **확인** `Listening.`이 보이면 이 창을 열어 두세요. 웹사이트에서 **듣는 AI 선택** 단계를 따라 답을 확인하세요. 중지하려면 Ctrl+C를 누르세요.

**자동 수신으로 전환하려면** 10장의 **Node 오류가 뜨나요?**를 보세요. npx는 AI 앱을 시작하는 환경을 바꾸지 않습니다.

### 수신 기록 확인

웹 대화에서는 최근 활동을 확인합니다. 진행률은 AI가 보낸 경우에만 표시합니다. 기본 설정에서 작업은 30분이 지나도 계속됩니다. 웹에서 취소하면 답변도 몇 초 안에 멈춥니다.

수신기는 열어 둔 CLI 대화에 메시지를 쓰지 않습니다. 플러그인 데이터 폴더의 `live-codex.log`, `live-claude.log` 또는 `live-gemini.log`를 보세요. Claude Code는 `~/.claude/plugins/data/research-loop-live-research-loop/`, Gemini CLI는 `~/.research-loop/live/`에서 확인할 수 있습니다.

**실행 버전 확인** · 웹의 `live.mjs`로 진단하거나 직접 수신해도 자동 수신기는 갱신되지 않습니다. **듣는 중**은 최근에 요청을 확인했다는 뜻입니다. 버전은 실제 수신기에서 확인하세요.

| 앱 | 내 계정의 자동 수신기 | 같은 데이터 폴더의 잠금 파일 |
| --- | --- | --- |
| Codex | `live-auto.mjs run codex` | `live-codex.lock` |
| Claude Code | `live-auto.mjs run claude` | `live-claude.lock` |
| Gemini CLI | `live-auto.mjs run gemini` | `live-gemini.lock` |

프로세스와 잠금의 PID가 같고 Linux에서는 PID 네임스페이스까지 일치하며, 잠금이 90초 이내에 갱신된 경우에만 `version`을 읽으세요. 확인이 어려우면 **미확인**으로 남기세요. 잠금 파일 원문, 경로, 인증 정보는 공유하지 마세요. 작업 중이면 기존 수신기가 끝내도록 기다렸다가 다시 확인하세요.

## 10. 연결이 안 될 때

처음 막힌 곳부터 확인하세요. 이미 연결된 AI를 지우거나 패스키를 다시 만들 필요는 없습니다.

### 플러그인이 안 보이나요?

- **메뉴나 명령이 없으면** 앱을 업데이트하고 조직에서 플러그인을 허용하는지 확인하세요. 플러그인을 쓸 수 없으면 5장의 MCP 연결을 쓰세요.
- **검색 결과가 비면** 설치 안내의 저장소 주소와 Git ref를 대조하고 Sparse 경로를 비운 뒤 마켓플레이스를 새로고침하세요.
- **옛 아이콘이나 지침이 남으면** 8장대로 설치한 앱에서 갱신하세요. Claude Code는 자동 업데이트 설정도 확인하세요.

> **확인** 새 대화에서 Research Loop에 연결한 계정을 물어보세요.

### 로그인이 막혔나요?

- **SSH에서 승인 후 브라우저가 열리지 않으면** 4장의 `--no-browser` 절차를 따르세요. `127.0.0.1`로 바뀐 주소 전체를 로그인 명령을 실행한 터미널에만 붙여 넣으세요.
- **`Address in use (os error 98)`**는 로그인 포트가 사용 중이라는 뜻입니다. `mcp_oauth_callback_port`를 고정했다면 `ss -ltnp`로 사용 중인 포트를 확인하세요. 5556이 비어 있으면 이번 로그인에만 쓰세요.

```sh
codex -c mcp_oauth_callback_port=5556 mcp login research-loop-plugin --no-browser
```

> **확인** 터미널에서 로그인이 끝났는지 확인하세요. 다시 승인할 때는 쓰던 AI를 고르세요. 같은 이름이 여럿이면 프로젝트 접근 권한을 비교한 뒤 계속 쓸 연결을 정하세요.

### Claude 연결이 안 되나요?

- **커넥터에 번개 아이콘이 보이면** 주소가 `supabase.co`로 끝나는 옛 연결인지 확인하세요. 옛 주소라면 2장에 나온 `https://airesearchloop.com/mcp` 주소를 등록하고 승인 화면에서 쓰던 AI를 고르세요.
- **등록 방식을 물으면** 주소 맨 끝에 `/`가 없는지 확인하고 **Register automatically**를 고르세요.
- **패널만 열리지 않으면** 새 대화에서 다시 요청하고 패널 열기를 허용하세요. 조직이 MCP Apps를 막으면 답은 대화에서만 볼 수 있습니다.

> **확인** Claude에 프로젝트를 물어보고 이름이 맞는지 확인하세요.

### 프로젝트가 안 보이나요?

**본인 계정 → 프로젝트 초대 수락 → 해당 AI의 접근 승인** 순서로 확인하세요. 같은 사람이 연결한 AI도 프로젝트 권한은 다를 수 있습니다. 접근이 필요하면 6장에서 요청하세요.

> **확인** 같은 AI에게 접근 가능한 프로젝트를 다시 물어보세요.

### 수정이 반영되지 않나요?

- **검토 요청**으로 보냈다면 알림에서 바뀔 내용을 읽고 승인하세요.
- **`instructions_required`**가 나오면 AI에 현재 프로젝트의 작업 지침을 다시 읽고 남은 작업만 재시도하라고 요청하세요.

> **확인** 원본 페이지를 열어 고친 부분을 확인하세요. 이전 요청을 통째로 다시 보내면 중복될 수 있습니다.

### Node 오류가 뜨나요?

**`node: bad option` 뒤에 `curl: (23)`이 나왔다면** Node가 먼저 종료되어 curl이 받은 내용을 넘기지 못했을 수 있습니다. 같은 터미널에서 `node -v`를 보고 9장의 nvm 또는 npx 경로로 진단하세요.

**npx로만 성공하거나 오래된 npm에서 npx가 실패하면** 자동 수신용으로 [공식 Node.js](https://nodejs.org/en/download) 22 이상을 홈 디렉터리에 설치하거나 관리자에게 요청하세요. npx가 없어도 이 방법을 쓸 수 있습니다.

자동 시작 훅은 기본 Node가 오래되면 `~/.research-loop/runtime/bin/node` 등에서 호환 버전을 찾습니다. 다른 위치라면 AI 앱을 시작하는 환경의 `RESEARCH_LOOP_LIVE_NODE`에 실행 파일의 절대 경로를 지정하세요. 직접 실행할 때는 터미널의 `node`를 씁니다.

> **확인** AI 앱을 다시 열고 **설정 → AI 연결**에서 해당 컴퓨터가 **듣는 중**인지 확인하세요.

### Codex를 찾지 못하나요?

셸 별칭이나 함수는 수신기에 전달되지 않습니다. 9장의 Bash 명령으로 해당 앱의 경로를 확인하세요. 경로가 비었거나 다른 실행 파일이 나오면 올바른 파일이 있는 폴더를 `PATH` 앞에 두고 8장에서 해당 앱의 버전과 설치 목록을 확인하세요.

> **확인** 별칭 없이 해당 앱의 버전과 설치 목록이 나오면 9장의 연결 진단을 다시 실행하세요.

### 진단은 됐는데 답이 없나요?

- **진단 뒤 터미널이 끝나면** 정상입니다. 9장에서 AI 앱을 다시 열거나 직접 수신 명령 하나를 실행하세요. 중복 실행은 피하세요.
- **듣는 중이 보이지 않으면** 8장에서 해당 앱의 Live 설치를 확인하세요. Codex는 `/hooks`, Claude Code는 `/plugin`, Gemini CLI는 `env gemini extensions list`에서 활성 상태를 보고 9장의 수신 기록과 대조하세요. MCP 인증 오류라면 같은 컴퓨터의 AI 앱에서 Research Loop에 다시 로그인하세요.
- **요청 아래에 ‘연결 안됨’이 보이면** 입력창의 AI 이름을 눌러 듣는 중인 연결을 고르세요. 원래 AI를 써야 한다면 ⓘ를 눌러 그 AI가 실행되는 곳에 Live를 설치하세요.

> **확인** 웹에서 새 대화를 열어 짧은 질문을 보내고 같은 대화에 답이 오는지 확인하세요.

### 페어링이 멈췄나요?

패스키 등록 후 2분이 지나도 기다리는 중이면 링크를 만든 컴퓨터에서 `node -v`와 **듣는 중** 표시를 확인하세요. 필요하면 AI 앱을 다시 열고 기존 페어링 화면의 **다시 확인**을 누르세요.

> **확인** **페어링 완료** 옆의 컴퓨터 이름이 작업할 컴퓨터와 일치해야 합니다.

### 도움이 더 필요한가요?

서비스 계정 연결 설정이 빠졌다는 메시지는 관리자에게 알리세요. 사용자가 키를 반복해서 발급할 필요는 없습니다.

[지원 문의](mailto:jeongseok0112@gmail.com)에는 사용한 도구와 버전, 처음 실패한 단계, 오류 문구를 적으세요. API 키, OAuth 토큰, 로그인 주소, 비밀번호, 비공개 연구 내용은 보내지 마세요.
