# 변경 내역

Research Loop는 버전이 하나입니다. 웹사이트, MCP 서버, ChatGPT·Claude 안의 패널, 이 플러그인 패키지가 같은 번호를 씁니다. 새 버전은 맨 위에 `## x.y.z` 항목으로 적습니다. 항목의 첫 문단은 플러그인 디렉터리에 올라가는 release note이므로 영어 한 문단으로 쓰고, 그 아래에 사람이 읽을 내용을 한국어로 적습니다. 릴리스 명령이 제목에 날짜를 붙입니다.

## 2.20.0 — 2027-01-02

Ask up to five questions at once in a conversation. Each question gets its own Live session and can be stopped separately. Search the conversation contents to jump to a question. Put a figure or chart on a Space card and open its source page for details. Decisions now group requests that need your reply.

- 대화 목차에서 질문을 찾아 이동합니다. 병렬 질문은 같은 대화와 자료를 참고하며, 연결한 AI가 처리할 수 있는 만큼 동시에 답합니다.
- 스페이스에서 그림과 그래프를 중심으로 페이지를 만들고 작업대에서 원본을 열 수 있습니다.
- 정할 것에서 내 답이 필요한 요청을 먼저 보고, 보류한 안건과 팀의 결정 기록을 다시 찾을 수 있습니다.
- 휴대폰에서는 탭 맨 위를 아래로 당겨 새로고침합니다. 첫 화면에서는 연구 분야별로 실제 제품 화면을 넘겨 볼 수 있습니다.

## 2.19.2 — 2027-01-01

Steer messages now appear between the AI updates they responded to. After a reload, the conversation uses saved progress and send times to restore the order. Change requests show what would change and why. Research decisions link to the original conversation when available. The website shows five workflows using real Research Loop screens. Existing Live sessions and permissions stay in place.

- 지금 반영으로 보낸 말과 시각을 AI 답변 중간에 표시합니다. 대화를 다시 열면 저장된 진행 메모와 전송 시각으로 순서를 복원합니다.
- 알림에서 변경 대상과 제안, 이유를 함께 읽고 연구 판단의 근거가 된 질문으로 돌아갈 수 있습니다.
- 첫 화면 아래에서 문장 인용, 표와 그래프 전환, 자료 연결, 일정 추가, 메모 답글을 실제 제품 화면으로 보여 줍니다. 동작 줄이기를 켜면 결과 화면이 바로 보입니다.

## 2.19.1 — 2027-01-01

Open a project's latest result from its date on My Home. On phones, see upcoming deadlines first when there are no new updates or pinned projects. The composer keeps Send and Stop beside the other controls, even with large icons. On narrow screens, open the model and permission settings from their icons. This release preserves existing Live connections and permissions.

- 내 홈에서 날짜와 마감을 먼저 읽을 수 있게 정리했습니다. 프로젝트 이름 뒤에는 직접 고른 아이콘만 표시하고, 최근 결과 날짜를 누르면 원본이 열립니다.
- 휴대폰에서 글자와 아이콘을 키워도 전송과 중지 단추가 혼자 아래로 밀리지 않습니다. 답변 중에는 첨부와 지금 반영, 답변 후를 한 줄에 모았습니다.
- 웹과 플러그인의 버전을 맞췄습니다. 기존 Live 연결과 실행 권한은 그대로 유지됩니다.

## 2.19.0 — 2027-01-01

Choose how Codex and Claude Code handle approvals for each computer in Research Loop Live. Codex can ask you directly, use its own automatic review for eligible actions or work with local files in read-only mode. Open AI connections or the conversation composer to choose a mode. Update the listener on the work computer to see the new options. Changes apply to the next request and leave running work and your regular CLI settings alone.

- 설정의 AI 연결과 대화 입력창에서 컴퓨터별 실행 권한을 고를 수 있습니다. Codex에서는 Live 기본값, 직접 승인, 자동 검토, 읽기 전용 중 하나를 선택하세요.
- Claude Code의 CLI 설정대로, 편집 자동 허용, 자동 모드도 같은 곳에서 고릅니다. 기본값 이외의 모드는 해당 컴퓨터와 페어링한 기기에서 서명합니다.
- 패스키 인증이 최대 8시간 유지되는 것과 개별 명령을 허용하는 범위를 연결 안내에서 구분했습니다.

## 2.18.2 — 2027-01-01

Ask your AI which experiment would change a decision. It checks existing evidence before proposing runs, looks for explanations that could survive a positive result, and uses unexpected results to suggest a testable prediction. When more tuning is unlikely to help, it explains when to stop and what evidence would justify trying again.

- 추가 실험 전에 기존 기록에서 답할 수 있는 질문과 목표까지 남은 차이를 살핍니다. 작은 차이라도 실제 선택에 중요하면 검증 방법을 제안합니다.
- 기대한 결과가 나와도 남는 다른 설명을 찾고, 두 설명을 구분할 대조 실험을 설계합니다.
- 예상과 어긋난 결과가 있으면 기존 관찰과 예외를 함께 설명하는 가설을 제안하고 새로운 조건에서 확인할 예측을 정합니다.

## 2.18.1 — 2026-12-31

Ask your AI to design an experiment or review an existing plan. It checks what the experiment can decide, how the groups compare, which observations are independent, what fits the budget and how to interpret the results. When you request a redesign, it revises the plan and checks it again, flagging any assumptions that still need evidence.

- 실험 계획의 가설과 비교 조건, 독립 반복, 표본 수와 예산, 분석 기준을 원문에 비추어 검토합니다.
- 재설계를 요청하면 수정 전후를 같은 기준으로 검토합니다. 근거가 부족하면 필요한 정보를 알려 줍니다.
- 연구 방향과 실험 설계 메뉴에서 검토 예시와 근거 문헌을 볼 수 있습니다. 설계 요청만으로 실험을 실행하거나 기록을 변경하지 않습니다.

## 2.18.0 — 2026-12-31

Bring schedules, finished tasks and selected parts of a page onto one Space board. Zoom out to follow connections and open a card to return to its source. You can also ask your AI to assign a task to a named teammate, preview a local PowerPoint file, and export slides with improved Korean text support on Mac.

- 스페이스에서 일정과 완료한 일, 발표 슬라이드, 페이지의 특정 부분을 연결하고 원본으로 돌아갈 수 있습니다.
- 대화에서 팀원을 지정해 AI에 배정을 요청할 수 있습니다. 배정받은 사람이 직접 수락합니다.
- 페이지의 블록 핸들과 삽입 위치를 다듬고 대화 속 일정 위에서도 스크롤할 수 있게 했습니다.
- PPTX 파일을 기기에서 미리 보고 Mac용 PowerPoint로 내보낼 때 한글과 영문 글꼴을 구분합니다.

## 2.17.3 — 2026-12-30

You can now limit Codex file writes and request approvals for Research Loop Live while keeping your regular Codex settings. The next listener applies your choice to new and resumed conversations. Live keeps read-only access intact and checks the permissions before sending your question. Work already in progress keeps its current settings.

- Live에서만 Codex의 쓰기 범위를 작업 공간으로 제한하고 필요한 작업에 승인을 요청하도록 설정할 수 있습니다. 일반 Codex 설정은 그대로 유지됩니다.
- 새 수신기가 대화를 시작하거나 이어갈 때 권한을 확인합니다. 읽기 전용 설정은 유지하며, 권한을 확인할 수 없으면 질문을 보내기 전에 멈춥니다.
- 실행 중인 수신기는 기존 설정으로 작업을 마칩니다. 설정 방법은 Research Loop Live 안내에 있습니다.

## 2.17.2 — 2026-12-30

Live checks that an idle Codex session can respond before handing it your next question. The web app can nudge a listener that missed a signed request without sending a second question. The activity list now checks completion records so an old listener cannot keep a finished answer on the list.

- 대화를 한동안 쉬었다가 이어갈 때 Codex가 응답하는지 확인합니다. 기존 세션을 쓸 수 없으면 앞 대화를 참고할 수 있는 새 세션에서 질문을 시작합니다.
- 수신기가 아직 가져가지 않은 질문은 웹에서 기존 서명으로 한 번 더 알립니다. 수신한 질문을 다시 보내거나 새로 승인을 요청하지 않습니다.
- 답변이 끝난 뒤 수신기가 계속 작업 중으로 보고해도 완료 기록을 확인해 진행 목록에서 제외합니다. 별도로 실행 중인 작업은 그대로 둡니다.

## 2.17.1 — 2026-12-29

Live reduces repeated checks while an update waits for active tasks to finish. The server also helps existing listeners when their temporary task limit differs from your settings. The updated plugin waits longer between checks if it keeps getting quick replies with nothing to do. You can keep working without signing in again or changing your settings.

- Live 업데이트 중 기존 수신기가 새 작업을 받지 않을 때, 동시 작업 한도가 설정과 다르다는 이유만으로 조회가 빠르게 반복되는 문제를 줄였습니다. 서버의 변경은 기존 수신기에도 적용됩니다.
- 새 플러그인은 처리할 일이 없는 응답이 빠르게 반복되면 다음 조회까지 더 기다립니다.
- 진행 중인 작업을 중단하거나 다시 로그인할 필요가 없습니다. 동시 작업 설정도 그대로 유지합니다.

## 2.17.0 — 2026-12-29

Paste more than 1,000 characters into project chat to attach the full text as a file. Preview it, add a question or send the file on its own. Longer typed questions also become attachments when they exceed the message limit. Agents can now save a slide deck and detailed speaker notes together in one call, with up to 512 KiB of JSON and 12,000 characters of notes per slide. The MCP and plugin guides explain the separate limits for direct saves and drafts submitted for review.

- 프로젝트 홈과 대화에 1,000자를 넘는 글을 붙여넣으면 텍스트 파일로 첨부합니다. 보내기 전에 파일을 열어 확인하거나 뺄 수 있고, 보낸 뒤에도 대화에서 다시 읽을 수 있습니다.
- 직접 입력한 질문이 첨부 정보까지 합쳐 5,000자를 넘으면 보낼 때 원문 전체를 파일로 담습니다. 파일만 보내도 됩니다.
- AI가 발표 자료와 노트를 한 번에 저장할 때 결과 JSON을 512KiB까지 받습니다. 장당 노트는 12,000자까지이며, 모든 장의 노트와 출처, 배치 정보는 합쳐서 100,000자까지입니다.
- MCP와 플러그인의 발표 작성 안내에서 직접 저장과 검토용 초안 제출을 구분합니다. 검토를 거치는 새 발표 요청은 결과를 100,000바이트까지 받습니다.

## 2.16.0 — 2026-12-28

Build a presentation in Space or open a saved deck. Each slide appears on the board in order. Teammates can follow the presenter, leave notes on individual slides, and link or create research pages alongside them. While an agent is answering in the web app, Enter queues a follow-up. Use Ctrl+Enter or Command+Enter to steer the current answer when supported. Live now resumes long Codex conversations without requesting a full transcript and recovers from a stalled reopen before sending the next question. Copy update steps for your own CLI. Gemini Live hooks now have ten seconds to run.

- 스페이스의 ‘발표 자료’에서 새 발표를 만들거나 기존 발표를 불러옵니다. 작업대에 슬라이드가 순서대로 연결됩니다.
- ‘발표자 따라가기’를 켜도 메모를 쓰는 동안은 화면이 넘어가지 않습니다. 메모를 남기면 발표자가 보고 있는 장으로 이동합니다.
- 슬라이드에 기존 페이지를 연결하거나 새 페이지를 만들어 옆에서 작성합니다.
- 웹에서 답변 중 Enter를 누르면 다음 작업으로 대기합니다. 현재 답변에 추가하려면 ‘지금 반영’을 누르거나 Ctrl+Enter 또는 ⌘+Enter를 사용합니다.
- 긴 대화를 다시 열 때 Live가 Codex에 전체 대화 내역을 요청하지 않습니다. 세션을 여는 단계에서 멈추면 새 질문을 전달하기 전에 한 번만 복구합니다. 이미 수신한 요청은 웹에서 준비 상태로 표시합니다.
- 설정과 연결 안내에서 Claude Code, Codex, Gemini CLI에 맞는 업데이트 요청을 복사합니다. Gemini Live 훅은 실행을 마칠 때까지 최대 10초 기다립니다.

## 2.15.0 — 2026-12-28

Choose a previous chat from the same project and attach its saved questions and completed replies as a text file. The copy excludes drafts and original attachments. Follow-up questions now send correctly below research decisions. Open evidence beside a conclusion, restore a source from the trash, and review related page changes together while deciding each one separately. Create tables from existing pages or custom columns, resume reading a paper, and open recent evidence from Reports.

- 대화 입력창의 클립에서 ‘다른 대화 첨부’를 누르고 같은 프로젝트의 내 대화를 고릅니다. 불러온 질문과 완료된 답변을 텍스트 파일로 보냅니다. 초안과 원래 첨부 파일은 제외합니다.
- 연구 판단 아래에서 Enter로 후속 질문을 보내면 질문 입력칸만 비워집니다. 직접 쓰던 변경 요청은 남습니다.
- ‘원본과 대조’에서 근거를 옆에 열거나 연결하고 휴지통에 있는 원본을 복원합니다. 리포트에서는 접힌 연구 질문에서도 최근 근거를 바로 엽니다.
- 같은 페이지에 대한 관련 변경 요청은 알림 한 줄에 모아 보고, 승인과 거절은 요청마다 따로 합니다.
- ‘표 만들기’에서 기존 페이지를 모으거나 직접 열을 정합니다. 기존 페이지의 위치는 그대로입니다.
- 논문을 읽던 자리에서 이어 읽습니다. 원문 메모는 문헌 페이지 메모와 구분하고 알림에서 해당 구절로 돌아갑니다.

## 2.14.0 — 2026-12-28

Review research choices beside the original AI reply or in Notifications. See the reason, pick an alternative or write your own, then send changes to the original agent. Experiments, analyses and tasks now link to code, runs and verification details. Routine test changes no longer ask for a decision on their own. Live shows a continuous four-line animation while it summarizes earlier messages.

- 원래 대화와 알림에서 AI가 선택한 연구 조건과 이유를 보고, 제안된 대안을 고르거나 직접 답합니다. 변경 요청은 보내기를 누르면 담당 AI에 전달됩니다.
- 실험, 분석, 할 일의 ‘AI가 남긴 구현 및 재현 정보’에서 실행 명령, 환경, 로그, 코드와 검증 내역을 확인합니다.
- 단순 테스트 변경과 진행 중인 실행에 연결된 미완료 항목은 판단 목록에서 뺍니다. 플러그인과 MCP 안내도 연구 조건과 구현 근거를 구별합니다.
- 앞 대화를 간추릴 때 네 줄이 한 줄로 모여 다음 묶음으로 이어집니다. 동작 줄이기 설정을 따릅니다.

## 2.13.1 — 2026-12-28

Choose from 128 project icons in eight categories, each available in hand-drawn or clean lines. Reading notifications or project replies updates the app badge when the unread count reaches your device. Live uses polite Korean without guessing your title. The workspace loads editing tools and calendar views on demand, reuses one read of your projects for notifications and checks model, effort and permission changes consistently in both layouts.

- 프로젝트 아이콘을 30개에서 128개로 늘렸습니다. 여덟 가지 주제별로 고르고 설정 → 테마 → 아이콘 스타일에서 손그림과 깔끔한 선을 바꿀 수 있습니다. 색상, 두 글자와 이모지도 그대로 씁니다.
- 알림이나 프로젝트 대화의 답변을 읽으면 읽지 않은 알림 수를 받아 기기 아이콘에 바로 반영합니다.
- Live가 존댓말로 답할 때 사용자의 직함을 짐작하지 않도록 안내합니다.
- 프로젝트 홈에서는 일정과 연구 일지, 문서 편집 도구를 처음 열 때 불러옵니다. 새 노트의 제목은 바로 쓸 수 있습니다.
- 알림의 정할 것과 소식, 토론을 같은 자료 목록에서 만들고 대화별 AI 이름 조회를 줄였습니다.
- 프로젝트 탭과 기존 화면에서 AI 모델과 추론 강도, 작업 권한을 저장할 때 현재 연결에서 지원하는지 다시 확인합니다.

## 2.13.0 — 2026-12-27

Check whether Live is connected, open a step-by-step guide for your computer, and copy a prompt that checks the installed plugin and running listener separately. Drag sidebar items to either side of the workspace. Review pending decisions together without approving changes, select a single listener for model settings, and export editable charts to PowerPoint.

- AI 연결에서 Live 상태와 다음 조치를 확인합니다. 같은 이름의 수신기는 구분하고 같은 수신기는 한 번만 표시합니다.
- 주제별 연결 안내에서 오래된 Node 환경을 점검하고 실제 작업 서버에 보낼 요청을 복사합니다.
- 사이드바 자료를 왼쪽이나 오른쪽에 끌어 엽니다. 알림에서 미확인 항목을 한 번에 읽음으로 표시해도 개별 결정은 남습니다.
- 발표의 차트와 수식을 고치고 편집 가능한 차트를 PPTX로 내보냅니다. 도해의 일부를 선택하고, 제안의 원문이 바뀌면 다시 요청합니다.

## 2.12.0 — 2026-12-27

Find answers across pages and past conversations, follow an AI's progress as it works, and respond to questions from the notifications tab. Research reports open with their findings and link back to evidence. Browse folders in the library, explore figures one step at a time, and pick up unsent text when you reopen a conversation.

- 홈과 일지에서 달라진 답을 확인하고, 알림 탭에서 팀원과 AI의 질문에 답할 수 있습니다.
- 라이브러리의 폴더를 펼쳐 자료를 찾거나 본문과 지난 대화를 함께 검색합니다. AI가 찾은 자료의 폴더도 확인할 수 있습니다.
- 보고서의 근거와 용어 풀이를 열고 본문 옆에서 메모를 주고받습니다. 도해의 세부 구조를 살펴보고 원래 층으로 돌아갈 수 있습니다.
- AI 답변과 작업 과정을 실시간으로 읽고, 보내지 않은 질문은 같은 기기에서 다시 이어 씁니다. 첨부 파일은 초안에 저장하지 않습니다.
- 옆 창에서 문서를 저장해도 설정에 입력한 내용이 남습니다. 발표 자료는 선택한 양식으로 시작합니다.

## 2.11.0 — 2026-12-25

Explore large Spaces by topic, compare two excerpts side by side, and open their sources. Presentation mode centers each item as you advance. Draw arrows, rectangles and ellipses, then attach visible pen strokes to a chat for an AI sketch proposal. Agents now receive guidance to include a preview of the Space they saved.

- AI가 만든 스페이스를 대화에서 바로 열고 영역별로 결론과 근거를 살펴봅니다.
- 두 자료를 나란히 비교하고 원본을 옆에서 엽니다. 발표에서 안건을 넘길 때마다 해당 카드가 화면 중앙에 옵니다.
- 화살표와 도형을 그리고 화면에 보이는 필기만 대화에 첨부합니다. AI의 그림 제안을 미리 보고 직접 적용합니다.

## 2.10.0 — 2026-12-24

Live retries an interrupted handoff or reply save with the same turn ID. Research Loop brings AI replies, approvals, team activity and reminders into one inbox. Enable device notifications on each installation, then choose categories and quiet hours per project.

- 일시적인 연결 오류가 생기면 같은 요청으로 수신과 답변 저장을 다시 시도합니다. 복구를 위해 AI에 질문을 다시 보내지 않습니다.
- 사이드바의 알림에서 여러 프로젝트의 새 답변, 승인 요청, 팀 활동과 일정을 확인합니다.
- 기기 알림을 직접 켜고 프로젝트별 알림 종류와 방해 금지 시간을 설정합니다. 잠금 화면에는 연구 내용이 표시되지 않습니다.

## 2.9.1 — 2026-12-24

Retry a delayed Live message in place, keeping the same question and attachments. A stalled delivery no longer holds up other conversations. Public pages now have canonical URLs and a sitemap, and the home page has localized search titles and descriptions.

- AI가 질문을 받지 못한 채 대기가 길어지면 같은 요청으로 다시 전달할 수 있습니다. 질문을 편집하거나 첨부파일을 다시 올릴 필요가 없습니다.
- 홈페이지와 공개 문서의 대표 주소를 지정하고 사이트맵을 추가했습니다. 홈페이지의 검색 제목과 설명은 네 언어로 제공합니다.

## 2.9.0 — 2026-12-24

Attach images to an AI conversation by selecting files, pasting or dragging them into the composer. Keep your place in a split view as you switch projects, with a read-only preview of the other project's material. Open cited papers from slides and exported PowerPoint files when their sources include a paper URL, DOI or arXiv identifier.

- 프로젝트를 전환하는 동안 현재 화면을 유지합니다. 옆 칸에서 읽던 자료는 그 위치에 남고, 원래 탭을 선택하면 다시 편집할 수 있습니다.
- 프로젝트 홈과 AI 대화에서 그림을 선택하거나 붙여넣고 끌어놓을 수 있습니다. 보내기 전에 미리보기에서 빼거나 전송 후 파일 이름을 눌러 다시 열 수 있습니다.
- 발표 자료의 출처에 논문 인용과 함께 HTTPS 주소, DOI 또는 arXiv 번호를 적으면 슬라이드와 PPTX에서 원문을 열 수 있습니다.

## 2.8.0 — 2026-12-24

Keep your open tabs when switching projects in Research Loop. Select a project to open its home, then return to a document or conversation from the same tab strip. Copy diagrams, charts and equations as PNG images, or save a PNG when the browser blocks clipboard access. The public site now shows an interactive research example and compares the Free and Pro plans.

- 프로젝트를 바꾸면 열어 둔 탭을 유지하고 해당 프로젝트의 홈을 엽니다. 이미 열린 홈은 다시 선택합니다.
- 도해, 차트, 수식에 마우스를 올리거나 터치해 이미지로 복사할 수 있습니다. 브라우저가 복사를 허용하지 않으면 PNG로 저장할 수 있습니다.
- 소개 화면에서 한 연구의 진행 과정을 따라가며 기능을 살펴보고 Free와 Pro 요금제를 비교할 수 있습니다.
- 기존 화면에서 긴 대화의 서식이 늦게 적용돼도 검색한 문장이 화면 밖으로 밀려나지 않도록 수정했습니다.

## 2.7.1 — 2026-12-23

New Research Loop Live connections send ordinary project questions directly to Codex and Claude Code. Live saves the final answer and shows drafts only to the requester. The project workspace now loads the draft display separately when it connects.

- 일반 프로젝트 질문을 Codex와 Claude Code에 원문으로 전달하고 답변 초안을 요청자에게만 표시합니다. 첨부, 인용, 검토 요청과 이전 연결의 처리 방식은 유지합니다.
- 프로젝트 탭을 여는 코드에서 초안 표시를 분리해 첫 화면의 전송량을 줄였습니다.

## 2.7.0 — 2026-12-23

On a new Research Loop Live connection, Codex and Claude Code receive ordinary project questions as user messages. Watch the reply appear in your chat while Live saves the final answer. Attachments, quotations and review requests keep their existing context and approval steps.

- Codex와 Claude Code에 일반 프로젝트 질문을 원문으로 전달합니다. 기존 대화 세션을 이어 쓰고, 필요한 기록은 따로 읽을 수 있습니다.
- 답변이 작성되는 동안 해당 대화에만 초안을 표시합니다. 최종 답변은 Live가 저장하며, 저장을 재시도할 때 AI에게 같은 일을 다시 시키지 않습니다.
- 파일 첨부, 인용, 검토 요청과 이전 연결은 기존 방식으로 처리합니다. 저장된 연결 표를 다시 쓰는 경우 새 표가 발급되면 새 방식이 적용됩니다.

## 2.6.0 — 2026-12-23

Typing stays quick in long chats. Stop a reply from the empty composer. Long answers open at the first line. The next request can start when the previous turn ends. Edit pages and tables from the keyboard. Choose pencil or ink for diagram paths. My Home and Reports show compact previews, and Tasks opens with unfinished work. Speaker notes grow with the text and sources open separately. New slides and revisions use the same research figure guides.

- 긴 대화에서 글자를 칠 때의 랙을 고쳤습니다. 대화 두 개를 나란히 놓거나 답을 기다리는 동안에도 바로 써집니다. 발표 자료 미리보기가 많은 대화도 더 부드럽게 내려갑니다.
- 페이지를 키보드로 이어서 씁니다. 화살표와 Shift 선택이 블록을 넘어가고, 여러 줄, Markdown, 표를 붙이면 알맞은 블록으로 나뉩니다. 글자를 고르면 서식 도구가 뜨고, Esc로 블록을 골라 옮기거나 복제할 수 있습니다.
- 줄 앞에 `>`를 쓰면 이제 토글이 되고, 인용은 `"`입니다.
- 표의 손잡이는 마우스를 올린 행과 열에만 보입니다. 블록 사이 여백을 고르게 맞췄고, 옮긴 블록은 제자리로 미끄러져 들어갑니다.
- 새 답변은 옅은 연필 글씨에 음영이 채워지듯 나타납니다. 긴 답변은 끝이 아니라 첫 줄에서 열립니다.
- 앞선 답이 끝났는데도 다음 요청이 "요청 전달 대기 중"에 머물던 문제를 고쳤습니다. AI가 가져가지 못한 요청은 답변을 받지 못했다고 알려 줍니다.
- 패스키를 이미 확인했는데 "패스키 확인 필요" 안내가 잠깐 떴다 사라지던 문제를 고쳤습니다.
- 도해의 경로를 연필과 먹선 가운데 골라 표시합니다. 선택은 도해마다 저장되어 공유 페이지와 발표 화면에서도 같습니다.
- 선택 상자, 입력칸의 포커스, 선택 표시를 한 가지 모양으로 맞추고, 대화창의 모델 패널을 정리했습니다.
- 서비스 연결에 실패했을 때 로고가 두 번 보이던 문제를 고쳤습니다.
- 대화에서 코드 블록의 복사 버튼을 고쳤습니다. 복사에 성공하면 누른 버튼에 2초 동안 ‘복사됨’이 표시됩니다.
- 페이지를 열자마자 여러 줄을 붙여넣거나 서식을 바꿔도 반영됩니다. 모바일 보드에서 화면 갱신 중에 카드를 두 번 탭해도 열립니다.
- 대화 입력창에서 보고 있는 슬라이드 표시를 ×로 지우면 질문에 슬라이드 번호와 제목이 붙지 않습니다.
- 발표 자료 탭에서 긴 발표자 메모를 한 번에 스크롤해 읽을 수 있습니다. 메모 옆에서 출처를 따로 엽니다.
- 새 발표를 만들거나 예전 자료를 고칠 때 같은 연구 도해와 그래프 지침을 읽도록 했습니다. 기준 방법과 달라진 연산, 측정값과 불확실성을 그림에서 비교할 수 있게 안내합니다.
- AI가 답변 중이고 입력창이 비어 있으면 보내기 자리에 중지 버튼이 나타납니다. 글을 입력하면 다시 전송 선택지가 나타납니다.
- 내 홈에서 프로젝트별 새 답과 새 결과를 하나씩 먼저 봅니다. 권한 요청은 모두 표시하고, 오늘 일정과 기한 지난 일은 각각 세 개씩 먼저 보여 줍니다.
- 할 일은 미완료로 열립니다. 준비, 진행 중, 검토, 완료, 전체를 직접 선택할 수 있습니다.
- 리포트에서 질문별 결론과 근거 수를 먼저 보고, 펼쳐서 남은 문제와 근거를 읽습니다. 옆 칸에 원본을 열어도 펼친 목록이 유지됩니다.

## 2.5.0 — 2026-12-23

Requests you send from the web reach the AI on your computer only after a passkey confirms them, and a new AI connection needs a recent sign-in. My Home gathers news by project and Reports opens with conclusions by question. Edit slides beside the chat with your AI. Long chats open and type without freezing, and a quiet mark shows where a CLI shortened a long conversation. New skills cover proofs and explanations, Space layouts, slides and repairing earlier writing; every skill now avoids naming papers from memory.

- 웹에서 내 컴퓨터의 AI에게 보내는 요청은 패스키로 확인한 뒤에만 전달됩니다. 다른 프로젝트의 채팅에서도 확인할 수 있습니다. 패스키를 페어링하지 않은 컴퓨터는 웹 요청을 받지 않습니다.
- AI 연결을 허용하려면 최근에 로그인했어야 합니다. AI는 자기 소유자가 맡긴 요청만 처리합니다.
- 설정의 AI 연결에서 연결한 AI, 팀원의 AI 접근, 페어링한 기기를 한 화면에 차례로 봅니다. 고칠 것이 있는 AI가 맨 위로 올라옵니다.
- 내 홈은 답할 권한 요청, 새 답, 새 결과를 프로젝트별로 모읍니다. 리포트는 연구 질문별 결론으로 열립니다. 데스크톱 사이드바 맨 위에는 프로젝트 이름이 있습니다.
- 발표 자료를 탭 안에서 편집하면서 옆 칸에서 AI와 대화합니다. 보고 있는 슬라이드를 질문과 함께 보낼 수 있고, AI가 고친 내용은 열어 둔 편집창에 바로 나타납니다.
- AI가 일을 마치지 못했을 때 답변이 이름 옆에 원문 그대로 보이던 문제와, 동기화할 때 발표 자료 미리보기가 첫 장으로 돌아가던 문제를 고쳤습니다. 질문을 보낸 시각과 답이 끝난 시각도 볼 수 있습니다.
- 앱을 처음 열 때 걸리는 시간과 긴 대화에서 화면이 멈추던 시간을 줄였습니다. 대화 속 발표 자료 미리보기는 화면에 들어올 때 그리고, 가만히 있는 탭은 서버에 덜 묻습니다.
- Claude Code나 Codex가 긴 대화를 간추리면 그 자리에 선을 하나 남깁니다. 이전 대화는 지워지지 않습니다.
- AI가 작업 중에 띄운 프로그램이 계속 돌아도, 답이 끝나면 다음 요청을 바로 시작합니다.
- 증명과 개념 설명, 스페이스 배치, 발표 자료, 예전 글 고치기 스킬을 더했습니다. 짧은 글 다듬기 요청에도 글쓰기 스킬이 열리고, AI가 기억만으로 논문 이름을 적지 않도록 했습니다. AI가 쓴 한국어 슬라이드 제목은 명사구로 저장합니다.

## 2.4.1 — 2026-12-22

Keep your place in a conversation when the project syncs or an image loads above the paragraph you are reading. Long chats reuse unchanged text and pictures during refreshes. Closing the last chat tab from another project stops its background conversation updates.

- 프로젝트가 동기화되거나 표와 이미지가 표시될 때 대화가 위로 튀는 문제를 고쳤습니다. 맨 아래에서 답변을 보던 경우에는 뒤늦게 뜨는 이미지까지 따라갑니다.
- 긴 대화에서 바뀌지 않은 본문과 이미지를 재사용합니다. 다른 프로젝트의 대화 탭을 모두 닫으면 해당 프로젝트의 대화 갱신도 멈춥니다.

## 2.4.0 — 2026-12-22

Choose today's projects in My Home and open conversations from different projects side by side. Each chat uses its own project's AI connections, permissions and sources. Project Home brings the library and chat together, with nested folders for larger collections. Chat tabs show progress, permission requests and unread replies. Return to the line you were reading or jump to the latest reply above the composer. On touch devices, Enter starts a new line and you can edit part of a question above the keyboard.

- 내 홈에서 오늘 할 프로젝트와 순서를 정하고, 프로젝트별 할 일과 대화를 확인합니다. 선택과 순서는 현재 브라우저에 계정별로 당일 동안 저장됩니다.
- 서로 다른 프로젝트의 대화를 탭이나 옆 칸에 엽니다. 대화마다 소속 프로젝트의 AI 연결과 권한을 적용하고 첨부 자료를 구분합니다.
- 프로젝트 홈에서 라이브러리를 탐색하고 질문을 시작합니다. 폴더 안에 하위 폴더를 만들거나 기존 폴더를 옮길 수 있습니다.
- 탭에서 대기, 답변 중, 권한 요청, 새 답을 확인합니다. 탭을 다시 열면 읽던 위치로 돌아가며, 입력창 위의 화살표로 최신 답변에 이동합니다.
- 터치 기기에서는 Enter로 줄을 바꾸고 버튼으로 보냅니다. 편집할 때 질문 끝에 커서를 두고 키보드 위에 입력창을 표시합니다. 모델 선택창의 글자 여백도 조정했습니다.

## 2.3.2 — 2026-12-22

Return to the last page you read, open a search match in context and track overdue work without changing its due date. Edit a suggested question before sending it. Choose a permission mode for each supported Claude Code connection. Chat follows new replies only at the bottom. Unread markers sync across devices on your account. Jump to the latest reply or cancel a running request beside the AI name. On phones, focus on a paper, zoom in on a Space card or edit slide text below the canvas. Optional activity counts stay in this browser for each account after sign-out.

- 첫 화면에서 논문 읽기를 체험하고 프로젝트 홈에서 마지막으로 읽던 페이지를 다시 엽니다. 화면을 돌려도 선택한 탭을 찾을 수 있습니다.
- 추천 질문을 보내기 전에 고칩니다. 연결을 설정하고 돌아와도 작성 중인 질문이 남습니다. 연결 목록에 수신 상태를, 추론 강도 막대에 현재 단계를 표시합니다. 지원하는 Claude Code 연결에서는 컴퓨터별로 권한 모드를 선택할 수 있습니다. 대화마다 읽던 위치를 유지하며, 맨 아래로 이동하거나 AI 이름 옆에서 요청을 취소할 수 있습니다. 새 답을 확인하면 같은 계정의 다른 기기에서도 읽음으로 바뀝니다. 화면 밖의 애니메이션은 멈춥니다. 새 진행 메모와 답변은 문단별로 나타나며 연필로 그린 무한대와 꽃이 작업 중임을 알립니다.
- 라이브러리에서 긴 제목을 구별하고 검색 결과에서 일치하는 문단을 엽니다. 블록이 길어져도 이동 손잡이는 첫 줄 옆에 있습니다.
- 홈과 일지, 할 일 목록에서 기한을 넘긴 일수를 D+3처럼 표시합니다. 보고서와 발표를 따로 찾고 기존 페이지에 보고서 태그를 붙일 수 있습니다.
- 휴대폰에서 논문을 읽을 때 탭을 접고, 스페이스 카드를 확대했다가 이전 위치로 돌아갑니다. 슬라이드의 글은 화면 아래에서 고칩니다.
- 켜 둔 사용 기록은 로그아웃해도 이 브라우저에 계정별로 최대 180일간 남습니다. 프로필에서 직접 지울 수 있습니다.

## 2.3.1 — 2026-12-22

Keep the loading animation and selected workspace while opening a project. Restore tabs when returning to a project. Edit a question while the assistant works, follow its progress in readable text and choose a model from the composer. See which chats are waiting for permission or writing a reply. Organize one area of a Space, resize its frame and adjust connection labels together. Open evidence from a journal preview. Shared pages show their read-only status even on small screens.

- 로그인 확인과 동기화를 기다리는 동안 로딩 애니메이션을 유지합니다. 지연되면 첫 화면으로 가거나 같은 주소에서 다시 시도할 수 있습니다.
- 프로젝트를 오갈 때 열어 둔 탭과 핀, 양쪽에서 읽던 위치를 이 브라우저 탭에서 기억합니다. 스페이스 목록을 읽는 동안 중복 요청을 줄였습니다.
- AI Live에서 새 작업이 생기면 수신기에 알립니다. 연결이 끊기면 대기열을 주기적으로 확인합니다.
- 진행 중인 작업에 바로 보낸 추가 지시는 원래 대화와 합쳐 답변을 하나만 남깁니다. 예약한 작업은 순서대로 따로 답합니다.
- AI에게 스페이스 그림을 요청하면 대화에서 원본과 비교한 뒤 직접 적용할 수 있습니다. 보드가 바뀌면 미리보기를 다시 확인합니다.
- 대화 목록에서 시계는 대기, 손으로 그리는 원은 답변 중, 자물쇠는 권한 요청을 뜻합니다. 답변이 끝나면 AI 이름 옆에 체크가 표시됩니다.
- 설정의 읽기와 글꼴에서 글자와 아이콘 크기를 따로 정할 수 있습니다. 큰 아이콘은 누르는 영역도 넓어집니다. 두 크기는 현재 브라우저에만 저장됩니다.
- 질문을 보내면 전송 상태를 곧바로 표시합니다. 대기 중인 질문, 진행 상황, 수정할 질문과 작성하던 초안을 구분합니다.
- 모델과 추론 강도는 입력창에서 고릅니다. 남은 한도와 권한은 연결 정보에서 볼 수 있습니다.
- 스페이스 영역을 카드에 맞추거나 영역만 지울 수 있습니다. 같은 스페이스의 연결선 글자 크기도 한 번에 바꿉니다. AI와 정리할 때는 영역 하나만 지정할 수 있습니다.
- 연구 일지에서 본문 제목과 링크를 읽고 인용한 근거로 이동할 수 있습니다.
- 공유 페이지의 표제와 목차, 휴대폰에서 보이는 읽기 권한 표시를 다듬었습니다.

## 2.3.0 — 2026-12-21

Find reports and presentations from the left rail, keep one page in several folders, and ask your assistant to read just the folder tree before organizing it. Queue a follow-up or steer a supported live session and follow the assistant’s progress updates. See storage and external share activity in Settings. The updated workspace opens by default and you can return to Legacy under Theme.

- 왼쪽 끝 리포트에서 보고서와 발표를 찾고, 연구 일지에서 발표 주제와 슬라이드 수를 확인합니다.
- 한 페이지를 여러 폴더에서 열 수 있습니다. AI도 폴더 구조만 읽고 바로가기를 추가할 수 있습니다.
- AI 대화에서 대기 중인 요청을 고치거나 취소하고, 지원되는 연결에서는 진행 중인 작업에 지시를 보낼 수 있습니다.
- 답변의 문장이나 표를 인용해 이어 묻고, 근거 링크에서 해당 문단이나 표의 행을 바로 확인합니다. AI 선택 목록에 연결별 아이콘을 표시합니다.
- 긴 목록과 스페이스의 탭 전환, 발표 편집과 목차를 다듬었습니다. 휴대폰 리모트를 닫으면 쓰던 화면으로 돌아갑니다.
- 설정에서 프로필 사진과 설치 아이콘을 바꿀 수 있습니다. 플랜에 본문과 파일의 저장 기준, 외부 공유 응답량을 표시합니다.
- 기존 화면은 설정 → 테마 → Legacy에서 선택합니다. 저장 기준을 넘어도 계속 편집할 수 있습니다.

## 2.2.1 — 2026-12-21

Open a link to the AI agent examples on the Research Loop homepage and keep your place while the interactive diagram loads. The mobile menu fits the narrowest supported screens. Your existing AI connections and project permissions stay the same.

- AI 에이전트 소개로 바로 들어갈 때 도해가 완성돼도 읽던 위치가 바뀌지 않게 했습니다.
- 폭이 320px인 화면에서도 상단 메뉴를 화면 안에 맞췄습니다.

## 2.2.0 — 2026-12-21

Keep a paper open beside your notes, calendar or conversation in the new project workspace. Ask your connected assistant to explain a method with a diagram or schedule a review within the permissions you grant. Connect notes to evidence on a shared board, reply to a specific memo and turn a presentation page into an editable slide deck. You can switch back to Legacy in Settings.

- 프로젝트 안에서 탭을 나눠 원본을 보면서 노트를 쓰거나 AI와 대화할 수 있습니다.
- 스페이스에 자료와 메모를 연결하고 팀원과 AI의 답글을 작성자별로 확인할 수 있습니다.
- 페이지에서 여러 블록을 함께 옮기거나 되돌리고, 발표 페이지에서는 템플릿을 골라 슬라이드를 직접 편집할 수 있습니다.
- 새 화면에서 페이지별 공유, AI 연결과 기기 권한을 관리합니다. 이전 화면은 설정의 테마에서 선택할 수 있습니다.

## 2.1.2 — 2026-12-18

Start a conversation at the top of Home and keep separate drafts for each project. Compare layers and token positions in interactive figures, preview a style before editing, and export slides with editable tables and chart error bars. New public links ask for confirmation and expire after seven days by default.

- 전체 홈과 프로젝트 홈에서 바로 대화를 시작할 수 있습니다. 연구 질문과 오늘 할 일은 필요한 만큼 펼쳐 봅니다.
- 도해에서 같은 위치를 짚어 두 방법을 비교하고, 스타일을 미리 본 뒤 편집에 반영할 수 있습니다.
- 발표에 비교 기준과 차이, 측정 오차를 함께 담고 PPTX에서 표와 차트를 편집할 수 있습니다.
- AI가 모델의 바뀐 부분과 정보의 흐름을 그리고, 배분 비율의 기준이 빠진 설명을 찾아 고치도록 지침을 정리했습니다.
- 링크를 공개할 때 한 번 더 확인합니다. 새 공개 링크는 기본 7일 동안 열립니다.

## 2.1.1 — 2026-12-18

Compare results against a baseline in notes and chat. Turn research records into a talk that shows how the method works, where the measurements came from and what remains uncertain. The writing guide asks assistants to connect claims to evidence and edit only the affected blocks. If a Live connection drops, open setup from the conversation.

- 발표 초안은 연구 질문을 먼저 보여 주고, 같은 예산을 쓴 두 방법을 나란히 검토할 수 있게 합니다.
- 노트와 대화에서 비교 기준을 바꾸고 근거가 달라진 슬라이드를 확인할 수 있습니다.
- 대화 중 연결이 끊기면 해당 AI의 연결 안내를 열 수 있습니다.

## 2.1.0 — 2026-12-18

Compare a metric against any row in a note or chat table. Presentation drafts keep a measured claim with its own evidence and flag changed records. Live shows recent activity in the current tab. Automatic chat titles and Codex updates skip recognizable credentials.

- 표의 값을 고치지 않고 지표와 기준 행을 바꿔 비교할 수 있습니다.
- 연구 발표 초안에 측정 조건과 출처를 함께 넣고, 근거가 바뀐 주장은 표시합니다.
- AI가 노트에 수치를 나열하면 비교할 단락을 짚어 줍니다.
- 진행 중인 대화에서 연결이 알려 준 활동을 펼쳐 볼 수 있습니다. 접힌 공부 노트의 수식 코드는 읽을 때 받습니다.

## 2.0.50 — 2026-12-18

Chat stays at the bottom as an answer or the input box grows, while you can still scroll up to read. Presentation drafts can use the timeline, images and tables from your research. The writing guide gives AI assistants the report format and field limits before they save.

- 대화를 맨 아래에 두면 뒤늦게 그림이 뜨거나 입력란이 커져도 마지막 줄이 보입니다.
- 휴대폰에서 메모와 편집 공간을 넓혔습니다. 발표 초안에는 연구 흐름과 기록에 있는 그림이나 표를 활용합니다.
- 노트에 수치 표가 여러 개 있거나 화살표로 경로를 적으면 AI가 저장 후 어떤 부분을 그림으로 바꿀지 안내받습니다.
- AI에게 보고 형식과 입력 길이를 미리 알려 줍니다. 브라우저에서 패스키를 추가하거나 Google 계정을 연결할 때 세션을 다시 확인합니다.

## 2.0.49 — 2026-12-17

When your AI finishes related work in a project, it checks whether a task you accepted is still open. It can mark your part complete after verifying every criterion against saved results. If evidence is missing, it tells you what needs checking and leaves progress unchanged. The shared task and your teammates’ progress stay as they are.

- AI가 작업을 마치면 같은 프로젝트에서 내가 수락한 할 일 중 완료 표시를 놓친 것이 있는지 확인합니다.
- 저장한 결과로 완료 기준을 모두 확인하면 내 몫만 완료로 바꾸고 근거를 알려 줍니다. 확인이 더 필요하면 상태를 그대로 둡니다.
- 팀 전체 할 일과 다른 사람의 진행 상태는 바꾸지 않습니다.

## 2.0.48 — 2026-12-17

New Research Loop chats in Codex and supported versions of Claude Code use the first line of your question as the title. Chats without a linked project folder now use dated working folders instead of long identifiers. Follow-ups keep the same title and workspace. Existing conversations and files stay where they are.

- Codex와 지원되는 Claude Code에서 새 대화의 제목에 첫 질문이 표시됩니다. 인용한 문장은 건너뜁니다.
- 연결한 작업 폴더가 없으면 날짜와 시간으로 폴더를 구분합니다. 기존 대화의 제목과 작업 폴더는 그대로 유지합니다.
- 제목 변경을 지원하지 않는 버전에서도 이어서 질문할 수 있습니다.

## 2.0.47 — 2026-12-17

Quote selected text in chat and see one progress indicator for immediate follow-ups. The browser remembers which conversations you read. Leave memos on figures and tables, trace a branch in an architecture diagram, and preview it while editing. Chat and notes now separate topics more clearly. AI guidance favors a sentence for simple outcomes. The new task-brief skill helps teammates agree on sources, deliverables and a way to check completion.

- 대화에서 문장을 선택하고 ‘질문하기’를 누르면 쓰던 질문에 인용문이 붙습니다. 보내기 전에 인용만 뺄 수 있습니다.
- 답변 도중 ‘바로 보내기’로 덧붙인 질문은 처음 질문 아래에 놓입니다. 진행 표시와 경과 시간은 하나로 유지됩니다.
- ‘팀원 업무 지침’ 스킬로 회의에서 정한 일을 담당자별로 정리할 수 있습니다. 참고 자료, 넘겨줄 결과물과 완료 기준을 적고, 합의가 필요한 내용은 따로 묻습니다.
- 같은 브라우저에서 다시 로그인해도 읽은 대화에 새 표시가 붙지 않습니다.
- 대화와 연구 페이지에서 제목과 본문 사이의 간격을 다듬었습니다. 그림과 표에 바로 메모를 달 수 있습니다.
- 구조도는 편집 중에도 그림으로 보입니다. 경로 탐색에서 앞뒤 연산을 눌러 이동할 수 있습니다. AI가 간단한 결과는 한 문장으로 설명하도록 지침도 바꿨습니다.

## 2.0.46 — 2026-12-16

Task notifications now say whose AI finished the work or asked for help. The names you give your connections stay private. Shared records show the person and, where useful, the AI product. This also applies to earlier notifications.

- 일정과 알림에서 “이서연님의 AI가 끝냈습니다”처럼 누구의 AI가 일했는지 알려 줍니다. 예전 알림도 같은 방식으로 표시합니다.
- AI 연결에 붙인 이름은 본인만 봅니다. 팀의 진행 기록과 공유 페이지에는 담당자 이름과 AI 종류가 표시됩니다.

## 2.0.45 — 2026-12-16

Use a simple table for figures that belong in one note, or link one editable database across notes in the same project. Your AI can read selected rows and columns, update individual cells and propose changes for review. A single clip on the right adjusts the reading width in notes and papers.

- `/표`로 만든 간단한 표는 노트 안에 저장합니다. AI도 열 이름을 한 번만 보내고 각 행에 값만 적습니다.
- `/데이터베이스`에서 표를 새로 만들거나 같은 프로젝트의 표를 연결합니다. 셀을 고치면 함께 쓰는 표에 자동으로 저장됩니다. 노트에서 연결을 지워도 원본은 남습니다.
- `/연구 기록 보기`에서 프로젝트에 이미 있는 기록을 유형별로 살펴볼 수 있습니다.
- 논문과 노트에서 오른쪽 클립을 끌어 본문 폭을 맞춥니다. 블록 손잡이를 가운데로 옮기고 AI 대화 제목 위로 메뉴가 비치던 문제를 고쳤습니다.

## 2.0.44 — 2026-12-16

Choose a notebook font, drag a point on a plot to explore an equation, and follow a highlighted passage to its margin note. You can update progress directly in the schedule and edit text in place on slides. The writing guide now shows how to pair an equation with a plot that readers can explore.

- 설정에서 단정체, 손글씨, 고딕을 고를 수 있습니다. 일정의 요일과 개수는 고딕으로 두고 직접 쓴 내용에는 선택한 글꼴을 씁니다.
- 논문 원문의 글꼴과 크기, 본문 폭을 따로 조절할 수 있습니다. 강조한 구절과 여백의 설명을 함께 표시합니다.
- 일정 표에서 진행 상태와 기록을 고치고, 노트 목록에서 바로 정리할 수 있습니다. 관계도에서 진행 중인 카드만 볼 수 있습니다.
- 슬라이드에서 글을 쓸 때 줄바꿈을 바로 확인할 수 있습니다. 예전에 만든 발표를 고칠 때는 원래 색을 유지합니다.

## 2.0.43 — 2026-12-15

Research Writing helps draft, critique and revise research prose while keeping the author’s voice, evidence and uncertainty intact. Web assistants receive the same guidance when you ask them to write or edit.

- 독립 스킬 **연구 글쓰기**에서 초안 작성, 문장 검토, 퇴고를 구분합니다. 웹에서 새 글을 부탁하거나 기존 글을 다듬을 때도 같은 지침을 씁니다.
- 기존 기록은 자동으로 수정하지 않습니다. 말투를 참고할 글과 사실을 확인할 자료를 구분합니다.

## 2.0.42 — 2026-12-15

Bar charts now show values beyond the error bars. Export a plot at paper width, trace which candidates each group selected, and jump from a finding to the table or figure behind it. Research skills are grouped under planning, analysis and paper writing.

- 표에서 그린 다섯 종류의 그림을 한 단과 두 단에 맞춰 컬러 또는 흑백으로 저장합니다. Matplotlib에서도 일반 막대에 수치를 붙일 수 있습니다.
- 경로 탐색에서 점수와 선택 결과를 함께 봅니다. 단계만 나열한 도해는 AI가 고쳐 쓰도록 안내합니다.
- 일정은 남은 일의 수에 따라 색이 달라집니다. 연구 기록에서는 요점을 읽고 표와 그림을 바로 펼칠 수 있습니다.
- 연구 판단 도구 11개를 `research-plan`, `research-analysis`, `research-paper`로 모았습니다. 예전 개별 명령의 세부 절차는 각 메뉴 안에 있습니다.

## 2.0.41 — 2026-12-15

Research Loop now fits the same architecture figure to a paper column and to a slide. Check label sizes in the deck editor, explore paths while presenting, and keep the diagram as vector artwork in PowerPoint or PDF. The writing guide helps AI assistants reuse the figure from the source page.

- 논문용 그림을 단 폭에 맞추고 흑백으로 확인한 뒤 SVG로 저장하거나 인쇄할 수 있습니다.
- 발표에 아키텍처 그림을 담으면 슬라이드에 맞게 패널을 배치합니다. 점검에서 작은 글자를 찾아 해당 그림으로 이동하고, 발표 중에는 경로를 펼쳐 볼 수 있습니다.
- 단계형 도해는 인쇄와 내보내기에도 마지막 상태의 범례가 남습니다.

## 2.0.40 — 2026-12-15

Research Loop Live can continue a chat when another Codex process still holds its previous thread. It retries the rejected connection once, then requests the same chat history and attachments on a fresh thread if necessary. Research questions show available evidence sooner, and papers can be filtered and sorted by topic, venue, year or record date.

- Codex가 이전 대화를 열지 못했을 때 이미 시작한 답변을 중복 실행하지 않고 복구합니다. 새 요청을 맡았는지 더 빨리 확인합니다.
- 프로젝트 첫 화면에서 현재 연구 단계와 오늘 일정으로 이동합니다. 문헌에 주제와 서지 정보를 적고, 기간을 골라 목록을 좁힙니다.
- 긴 프로젝트 이름이 설정 메뉴를 밀어내지 않도록 하고, 입력칸의 높이와 제목의 초점 표시를 정리했습니다.

## 2.0.39 — 2026-12-14

Slide figures keep step numbers clear of vector brackets and arrows. When a later step focuses on part of a group, its number can now appear on those components. Side captions align with the drawing in the editor, during the talk and in exported PowerPoint slides.

- 발표 도해의 단계 번호를 벡터와 연결선에서 띄우고, 뒤에서 따로 설명하는 부품에 해당 단계의 번호를 붙입니다.
- 편집 화면과 발표 모드, PPTX에서 그림과 옆 설명의 세로 중심을 맞춥니다.

## 2.0.38 — 2026-12-14

Research Loop diagrams keep vector cells together, separate converging arrows and align comparable arrays on a phone. The method figure renderer supports symbolic vectors. In the slide editor, edit table cells on the slide and open Ask AI from the lower right.

- 도해에서 벡터는 대괄호로 묶고, 표시할 칸을 지정한 경우에만 배열을 그립니다. 갈라지는 경로와 합쳐지는 입력을 구분하고 휴대폰에서도 같은 크기의 배열을 같은 눈금으로 보여 줍니다.
- AI가 방법을 그릴 때 전체 경로를 먼저 보여 주도록 안내하고, 연결이 빠진 구성 요소는 저장 후 조언에 표시합니다.
- 발표 편집 화면에서 표 안의 셀을 직접 고칠 수 있습니다. Ask AI는 다른 화면과 같은 오른쪽 아래에 있습니다.

## 2.0.37 — 2026-12-14

The reasoning slider in Research Loop shows the current effort above the track. Each level has a dot, and the fill deepens from mint to green as you move up. Reset the effort to your CLI setting without changing the model.

- 대화 입력창에서 모델 메뉴를 열면 슬라이더 위에 현재 추론 강도가 보입니다. 점마다 한 단계씩 움직이고 강도를 높일수록 녹색이 진해집니다.
- 되돌리기를 누르면 모델은 그대로 두고 추론 강도만 CLI 설정을 따릅니다.

## 2.0.36 — 2026-12-14

Choose a Codex model and reasoning effort in Research Loop whether you start the listener from a terminal or let the plugin start it. Changes apply to the next request, including replies in an existing chat. Your paired devices stay connected.

- 직접 실행한 Codex에서도 입력창의 모델 이름을 누르면 그 컴퓨터에서 쓸 수 있는 모델과 추론 강도가 나옵니다. 다음 요청부터 적용합니다.
- 좁은 메뉴에서는 선택한 추론 강도와 양 끝 단계를 표시합니다. 기존 Node가 오래된 경우 `~/.research-loop/runtime/bin/node`에 설치한 호환 버전도 찾습니다.
- 업데이트한 수신기는 기존 패스키를 그대로 사용합니다. 이미 실행 중인 구버전 수신기는 하던 답변을 마치고 새 버전으로 다시 시작하세요.

## 2.0.35 — 2026-12-14

Compare an AI answer with the research table it cited and carry the source into a presentation draft. Review changes to measurements before updating a slide. Search for a value across records, conversations and slides, then jump to the match. Both home views now put the prediction and result beside the question.

- AI 대화에서 인용한 표와 현재 기록을 비교하고, 근거를 담아 발표 초안을 만들 수 있습니다. 수치가 바뀌면 출처를 확인한 뒤 반영합니다.
- 연구 기록과 대화, 슬라이드에서 수치를 찾아 해당 문단이나 답변, 슬라이드로 이동합니다.
- 홈에서는 질문과 예측, 결과를 함께 보여 줍니다. 제목의 무한대 장식은 없앴습니다.
- 휴대전화에서도 일정이 많은 날을 펼쳐 보고 날짜를 정하지 않은 일을 찾을 수 있습니다.

## 2.0.34 — 2026-12-12

Project owners can record progress on accepted assignments for team members. A check on work held by an AI opens the progress form and keeps the AI assigned until you save. Search the project glossary or add a term and type its definition immediately after Enter. On phones, schedule filters fold away to make room for tasks.

- 관리자는 팀원이 수락한 작업의 진행 상태를 바꿀 수 있습니다. 진행 기록에는 실제 작성자가 표시됩니다.
- AI가 맡고 있는 작업은 완료를 눌러도 계속 AI가 맡습니다. 진행 기록에서 내용을 확인하고 저장할 때 담당이 풀립니다.
- 프로젝트 용어집에서 용어와 뜻을 함께 검색할 수 있습니다. 새 용어를 입력하고 Enter를 누르면 바로 뜻을 적을 수 있습니다.
- 휴대전화에서는 일정 필터를 접어 할 일을 볼 공간을 넓혔습니다.

## 2.0.33 — 2026-12-11

Project glossaries show usage counts and AI suggestions in an editable table. Connected agents use the glossary when writing. The research partner skill offers suggestions grounded in project records. Chat keeps a draft for each conversation on this device, shows elapsed time while an agent works, and labels new answers with the model and reasoning effort when available. Paste Markdown into the page editor to create blocks. The separate Markdown file importer has been removed. Presentation covers can use their own logo position.

- 프로젝트 용어집 표에서 AI 제안과 사용 횟수를 확인하고 표기를 편집하면 연결된 AI가 글을 쓸 때 참고합니다. 연구 파트너 스킬은 기록을 근거로 다음 연구 방향을 제안합니다.
- 대화마다 쓰던 글을 이 기기에 보관합니다. AI가 요청을 맡으면 경과 시간을 표시하고, 수신기가 모델과 추론 강도를 알려 주면 새 답변에 함께 표시합니다.
- 편집 화면에 Markdown을 붙여넣으면 블록으로 바뀝니다. 여러 파일을 가져오던 별도 창은 제거했습니다. 기존 노트는 그대로 남습니다.
- 발표 표지와 본문의 로고 위치를 각각 정할 수 있습니다.

## 2.0.32 — 2026-12-10

Research pages keep the paragraph in place when a chart finishes loading, including when returning from search. In a shared presentation, the people button keeps its keyboard focus and responds to clicks while the participant list refreshes.

- 연구 기록을 읽거나 검색에서 돌아올 때, 차트가 뒤늦게 그려져도 읽던 문단의 위치를 유지합니다.
- 공동 발표 자료에서 참여자 목록을 확인하는 동안 버튼을 다시 누르거나 키보드로 계속 조작할 수 있습니다.

## 2.0.31 — 2026-12-10

Presentation template previews follow the width of the picker. Chart labels are easier to read on light and dark backgrounds. The web app loads interactive figures when a page first needs one, and AI panels load them with their reader.

- 발표 디자인 여섯 개가 선택 창의 너비에 맞춰 6열, 3열, 2열, 1열로 배치됩니다.
- 차트와 수식 그래프에서 계열 이름의 글자색을 조정했습니다. 설정의 Pro 안내에는 달력과 별도의 스타일을 사용합니다.
- 웹에서는 차트, 수식, 도해가 있는 페이지를 처음 열 때 해당 코드를 불러옵니다. AI 패널은 문서 리더와 함께 불러옵니다.

## 2.0.30 — 2026-12-10

Draw on a slide and ask your AI to rebuild it from the sketch. A redraw preserves newer edits to that slide. Prepare lab meeting decks with a short title, bullet points above a figure, and distinct colors for compared series.

- 슬라이드에 세 가지 색 펜으로 그린 뒤 AI에게 그 장의 수정을 요청할 수 있습니다. 스케치는 저장되며 발표 화면에서는 숨겨집니다.
- AI가 스케치를 읽은 뒤 같은 장의 그림이나 표가 바뀌면 최신 장을 다시 읽도록 합니다.
- 랩 미팅용 디자인과 그림 위에 요점을 놓는 레이아웃을 추가했습니다. 페이지·발표·플러그인 그래프에서 비교할 계열을 색으로 구분합니다.
- 발표 목록에는 저장된 발표 자료가, 연구 노트에는 발표 초안이 표시됩니다.
- 계정 메뉴에서 문의 메일을 열 수 있습니다. 설정에는 현재 플랜과 함께 ‘Pro 업데이트 예정’이 표시됩니다.

## 2.0.29 — 2026-12-09

Continue a full-screen conversation in the AI sidebar. Recover an existing passkey after losing browser storage. Ask your AI to format a table from a page memo and report the saved result.

- 접은 사이드바에서 프로필 메뉴를 옆으로 펼쳐 모든 항목을 누를 수 있습니다.
- 다른 페이지의 AI 사이드바에서도 방금 대화의 진행 상황과 답변을 이어 봅니다.
- 표 안에서 요청한 값이나 단어만 굵게 표시하고 발표를 PowerPoint로 내보내도 편집할 수 있습니다.
- 연구 기록 메모에서 표 서식을 요청하면 편집 권한과 저장 결과를 확인해 같은 메모에 답합니다.
- 브라우저의 기기 기록이 사라져도 설정이나 승인 요청에서 기존 패스키로 다시 확인할 수 있습니다.

## 2.0.28 — 2026-12-09

Research Loop Live can run with a compatible Node.js already installed on the computer when the AI client uses an older default. Pairing shows when the passkey is registered and when the receiving computer confirms it. Codex retries an initially unavailable model list for the same connection.

- Codex의 기본 Node가 10이어도 플러그인이 설치된 호환 버전으로 리스너를 실행합니다.
- 페어링 화면에 패스키 등록과 컴퓨터의 수신 확인을 따로 표시합니다.
- Codex 모델 목록을 처음 가져오지 못해도 같은 연결에서 다시 조회합니다.

## 2.0.27 — 2026-12-08

Research Loop confirms repeat pairing with the computer that issued the link. A timed-out pairing can be checked again without registering the passkey twice. Chat returns to the page you opened it from, queued messages can proceed after an interrupted turn, and Claude Code offers a passkey-authorized permission mode for each computer.

- 같은 패스키로 다시 페어링할 때 링크를 만든 컴퓨터가 온라인이고 패스키를 보유하면 완료를 표시합니다. 대기가 끝나면 패스키를 다시 등록하지 않고 수신을 확인할 수 있습니다.
- 채팅에서 원래 페이지로 돌아갈 수 있고, 끝난 요청이 다음 메시지를 계속 붙잡던 문제를 수정했습니다.
- Claude Code의 컴퓨터별 권한 모드를 선택하고 패스키로 승인할 수 있습니다.

## 2.0.26 — 2026-12-08

Research Loop finds matches inside research pages and opens the matching block. Review individual changes in an AI proposal, preview Markdown files before importing them as notes, and link to a block or a table row. The presentation editor offers four typefaces, and chat puts model selection and reasoning effort in one menu.

- 연구 기록의 본문을 검색하고 일치하는 문단으로 이동할 수 있습니다. 블록과 표의 특정 행에도 링크를 걸 수 있습니다.
- AI가 제안한 수정 중 반영할 변경을 고를 수 있습니다. Markdown 파일은 메모로 가져오기 전에 내용을 확인할 수 있습니다.
- 발표의 다른 서식을 유지하면서 글꼴만 바꿀 수 있습니다. 채팅에서는 대기 중인 메시지를 바로 보내거나 AI 메뉴에서 모델과 추론 강도를 고를 수 있습니다.
- 생각 정리에 붙여넣는 목록은 들여쓰기를 유지합니다. 기존 AI 연결의 키도 다시 발급할 수 있습니다.

## 2.0.25 — 2026-12-07

Research Loop gives long project names more room on the home page and brings the first scheduled task higher on a phone. Architecture previews sit above their titles on narrow screens, the plugin gives Ask AI a 44-pixel touch target, and research skills now lead with a one-sentence verdict before the evidence.

- 모바일 주간 일정에서 이번 주 공유 버튼을 진행 건수 옆에 배치했습니다.
- 연구 스킬은 한 문장 결론을 먼저 쓰고, 실험 설계에 필요한 가정과 근거를 구분하도록 안내합니다.
- 문서에 넣은 프로젝트 목록에서 중복 글머리표와 불필요한 들여쓰기를 없앴습니다.
- 채팅 메시지를 저장하는 동안 이전 대화를 읽으면 입력창이 포커스나 스크롤 위치를 다시 가져가지 않습니다.

## 2.0.24 — 2026-12-07

Research Loop offers a retry when sign-in or workspace loading takes longer than expected. A pairing link opens directly and survives a refresh. Updated listeners can finish an active answer and hand the connection to the next version. Open chat from the sidebar and move saved decks to the trash from their list.

- 서버 응답이 늦으면 홈에서 다시 시도할 수 있고, 페어링은 프로젝트 목록을 기다리지 않고 열립니다.
- 새 수신기는 이전 수신기가 쓰던 연결을 이어받습니다. 인계를 지원하는 버전부터 진행 중인 답변을 마치고 자동으로 교대합니다.
- 왼쪽 채팅에서 대화창을 바로 열고, 발표 목록에서 덱을 휴지통으로 옮길 수 있습니다. Ask AI 버튼의 모양도 통일했습니다.

## 2.0.23 — 2026-12-07

Explore publication-style architecture figures in research pages and AI chat. Select a component to trace its incoming and outgoing connections, or step through the diagram with the keyboard. Printing and SVG downloads show the complete figure.

- 잔차 합산점이나 전문가를 선택하면 연결된 입력과 출력을 따라갈 수 있습니다. 휴대폰에서는 선택한 패널을 크게 봅니다.

## 2.0.22 — 2026-12-07

Ask about the current slide from the presentation editor header. Research Loop now uses IBM Plex Sans KR for presentations, requests concise slide headings and guides AI writers to use forms of address appropriate to the presenter and audience. Ten research skills are available in the workspace and plugin. Paste images into chat for AI inspection and create paper-style architecture figures with an SVG download.

- 편집기 상단에서 Ask AI로 현재 슬라이드에 관해 묻고, 새 자료나 수정본도 같은 곳에서 이어서 작업할 수 있습니다.
- 발표용 한글·영문 서체와 PowerPoint용 제목·본문 서체를 통일했습니다.
- 연구 스킬 10종, 모바일 연구 기록·달력과 문서 내 용어 설명을 추가했습니다.

## 2.0.21 — 2026-12-06

Switch agents in a Research Loop chat and continue from the original messages. The next agent can read earlier questions, replies and attachments in that chat, including long passages and formatted answers.

- 같은 채팅에서 Codex, Claude Code 등 다른 AI로 바꾸면 이전 질문과 답변을 원문으로 읽고, 이전 메시지에 첨부한 파일도 열 수 있습니다.
- 요청을 받는 중 일시적인 데이터베이스 오류가 나면 같은 요청을 다시 시도합니다.

## 2.0.20 — 2026-12-06

Research Loop now checks the plugins installed in Codex before loading its marketplace. An existing Research Loop connection can receive chat requests even when the marketplace takes too long to respond.

- 이 Mac에 설치된 Codex 플러그인을 먼저 확인합니다. 마켓플레이스 응답이 늦을 때 플러그인 연결을 수동 등록 서버로 잘못 판단해 채팅을 시작할 수 없던 문제를 고쳤습니다.

## 2.0.19 — 2026-12-06

Follow live AI activity in the sidebar as soon as you send a message. Queue a follow-up with Enter or send it to a running turn with Ctrl or Command and Enter when the listener supports it. Browse other days in a chat schedule and keep your place while writing a long message.

- 사이드바에서 전송과 AI의 활동 상태를 바로 확인할 수 있습니다. 답변 중 Enter로 보낸 메시지는 같은 대화에서 차례를 기다립니다. 바로 보내기를 지원하는 에이전트에는 Ctrl+Enter 또는 ⌘+Enter로 말을 보탤 수 있습니다.
- 채팅 일정에서 다른 요일로 이동할 수 있습니다. 긴 메시지를 쓰다가 잠시 멈춰도 입력창은 읽던 위치를 유지합니다.

## 2.0.18 — 2026-12-06

Keep your place in a research record when you return from search or the editor, even if Markdown finishes loading in the meantime. If you move to another paragraph to edit it, saving brings you back to that paragraph.

- 연구 기록에서 검색을 닫거나 편집 화면을 다녀오면 읽던 문단이 같은 높이에 보입니다. 편집 중 다른 문단으로 이동해 저장하면 그 문단으로 돌아옵니다.

## 2.0.17 — 2026-12-06

Project home now shows the latest research conclusion, the question waiting for attention, and today’s work. On phones, date filters stay within reach even when a schedule search is empty. Scroll back in a mobile chat to see its title and navigation. Selection indicators, dialogs, and progress lines respect the device’s reduced-motion setting.

- 프로젝트 첫 화면에서 현재까지의 결론과 오늘 할 일을 볼 수 있습니다. 확인이 필요한 연구 질문이 있으면 해당 단계도 함께 표시합니다.
- 일정에서 밀린 일이나 오늘부터 이레 중 하루를 누르면 해당 할 일만 보입니다. 같은 날짜를 다시 누르면 전체 목록이 돌아옵니다. 모바일의 짧은 목록에서도 날짜를 바꿀 수 있습니다.
- 휴대폰 채팅에서 이전 메시지로 스크롤하면 대화 제목과 이동 버튼이 나타납니다. 기록 필터, 사이드바의 선택 표시, 창 전환과 저장·AI 작업 표시의 움직임도 정리했습니다.

## 2.0.16 — 2026-12-06

Archive conversations directly from the sidebar or the list under the chat title. Your open conversation and unsent draft stay in place while you archive more chats. Restore a conversation from the archived list or from search results.

- 사이드바와 채팅 제목 아래 목록에서 대화 오른쪽의 보관 버튼을 누르면 됩니다. 모바일에서는 버튼이 항상 보입니다.
- 보관한 뒤에도 목록과 작성 중인 초안이 유지됩니다. 보관한 대화를 펼치거나 검색하면 같은 자리에서 보관을 해제할 수 있습니다.

## 2.0.15 — 2026-12-05

Long pastes in chat become text attachments. You can preview the full text before sending and reopen it in the conversation. Connected agents can read the file through to its last line.

- 채팅에 1,000자를 넘게 붙여넣거나 입력칸의 남은 길이를 넘기면 원문을 텍스트 파일로 첨부합니다. 보내기 전에 파일을 열어 보거나 뺄 수 있습니다.
- 설명 없이 첨부만 보내도 됩니다. 연결된 AI는 긴 파일을 나누어 끝까지 읽을 수 있습니다.

## 2.0.14 — 2026-12-05

Research record titles now have more room below the desktop toolbar. On phones the title stays close to the toolbar, leaving more of the record visible.

- 데스크톱 연구 기록의 제목 위 여백을 16px에서 40px로 늘렸습니다. 화면 너비가 720px 이하일 때는 16px로 표시합니다.

## 2.0.13 — 2026-12-05

Research Loop Live checks whether Codex can renew its connection before starting a model turn. When sign-in is needed, it names the connection to repair and explains how to keep another computer connected.

- Codex가 저장된 로그인으로 접속하지 못하면 해당 컴퓨터에서 다시 로그인할 연결을 표시합니다. 다른 컴퓨터의 AI를 계속 사용하는 방법도 함께 안내합니다.

## 2.0.12 — 2026-12-05

Read your week one day at a time and expand empty dates to add a task. Research pages open from the current local copy while the server checks for updates. Implementation reviews show the AI’s choices alongside the original request.

- 달력의 빈 날을 펼쳐 날짜를 고를 수 있습니다. 화면이 좁아도 일정 이름을 읽을 자리가 남습니다.
- 구현 확인에서 요청, 처리 내용, 확인 근거를 함께 볼 수 있습니다. Ask AI가 답변을 마치면 전체 내용을 바로 읽을 수 있습니다.
- 발표를 처음 열 때 목록을 확인합니다. 목록이 손상된 경우 원문을 읽고 수정할 수 있습니다.

## 2.0.11 — 2026-12-05

Choose a model and reasoning effort from your connected computer in Ask AI. Codex supplies its own model list, and Claude Code can continue a conversation across requests. Diagrams wrap link labels and preserve figures. Project literature can now import and export BibTeX.

- Codex 모델 목록을 받으면 모델별 추론 강도가 표시됩니다. 서버가 목록을 받지 못하면 연결을 유지한 채 다시 전송합니다.
- 연구 도해에서 연결 문구와 수치가 들어갈 자리를 확보하고, 좁은 화면의 일정과 시작 창의 연구 제안을 다듬었습니다.
- 프로젝트 문헌을 BibTeX로 주고받을 수 있습니다. 공유 페이지 요청 제한, 상태 확인 경로와 운영자 쓰기 중지 기능을 추가했습니다.

## 2.0.10 — 2026-12-04

Use Ask AI beside a deck and control the presentation from your phone. Double-click an empty text box to write on the slide, or select an equation to edit its TeX. Page diagrams keep keyboard focus as the reading area changes width.

- 발표의 빈 글 상자를 두 번 누르면 그 자리에서 입력할 수 있습니다. 수식 상자를 선택하면 TeX를 고칠 수 있는 패널이 열립니다.
- 페이지 너비가 달라지면 도해가 읽기 영역에 맞춰 다시 그려지고, 키보드로 읽던 단계에 포커스가 유지됩니다.

## 2.0.9 — 2026-12-04

Use Ask AI beside the deck you are editing or expand a conversation to full screen. Connect a phone remote to the presentation through its QR code. Resize diagrams by dragging either edge, and see which to-dos changed across your projects.

- 발표 편집기에서 슬라이드를 보면서 AI와 대화를 이어갈 수 있습니다. 휴대폰 리모컨은 QR 코드로 다른 기기의 발표에 연결합니다.
- 페이지의 도해는 양쪽 가장자리를 끌어 너비를 조절할 수 있습니다. 채팅에 들어간 도해는 답변 너비에 맞춰 표시합니다.
- 여러 프로젝트의 일정을 함께 보면 할 일마다 프로젝트가 표시됩니다. 일정의 새 소식에서 어떤 할 일이 어떻게 바뀌었는지 확인할 수 있습니다.

## 2.0.8 — 2026-12-04

Discuss research records with your team, review replies drafted by your AI, and turn agreements into assigned to-dos. Schedule rows keep their actions within reach beside Ask AI, and long translated run counts wrap on small screens.

- 일정 표에서 키보드로 열기 버튼에 접근할 수 있고, 스크롤할 때 Ask AI 버튼이 행의 작업을 가리지 않습니다.
- 휴대폰에서 실험의 실행 건수와 실패 건수가 화면 너비에 맞춰 줄을 바꿉니다.

## 2.0.7 — 2026-12-04

Start a team discussion from a research record. Your connected AI can draft a reply for you to review, or post directly when you enable it for that project. Turn agreed actions into assigned to-dos. Compare open research questions side by side, and swipe up to expand Ask AI on a phone.

- 연구 기록에서 토론을 시작하면 원래 기록이 함께 연결됩니다. 내 AI의 답글을 고치거나 버릴 수 있고, 프로젝트별로 바로 게시하도록 설정할 수 있습니다.
- 토론에서 합의한 항목을 담당자와 함께 정리하고, 내가 맡은 항목을 일정의 할 일로 옮길 수 있습니다.
- 상위 연구 질문이 여러 개면 한 표에서 각각의 상태와 현재 답을 읽을 수 있습니다. 휴대폰에서는 Ask AI 상단을 위로 밀어 대화를 전체 화면으로 펼칠 수 있습니다.

## 2.0.6 — 2026-12-04

Ask AI opens at the latest message and shows the pages an answer created. Live pairing starts the listener on your computer, and connection settings show when it is ready. Pages put memos in the toolbar and the outline in the margin. Slides support double-click editing and improved PowerPoint export.

- Ask AI를 열면 마지막 대화가 보입니다. 이전 답변을 읽을 때는 입력창이 접히고, 답변이 만든 페이지는 제목을 눌러 열 수 있습니다.
- AI 연결에서 컴퓨터의 준비 상태와 모델을 확인할 수 있습니다. Live 페어링을 시작하면 그 컴퓨터에서 요청을 받는 프로그램도 실행됩니다.
- 읽기 화면 상단에서 메모를 열고, 오른쪽 여백에서 목차를 펼칠 수 있습니다. 슬라이드의 텍스트나 빈 자리를 두 번 누르면 바로 입력할 수 있습니다.
- 일정에는 Research Loop 일정만 표시합니다. 기존 Google Calendar 연결은 설정에서 해제할 수 있습니다.
- AI 인증 시 같은 키와 Agent의 최근 사용 시각을 각각 최대 분당 한 번 기록해 반복 쓰기를 줄였습니다.

## 2.0.5 — 2026-12-03

Ask AI about the current page, follow long-running conversations, and find starred research records. You can drag a task into view on the schedule board and read paper annotations beside the passage they explain, even on a slow connection.

- 일정 보드의 가장자리까지 카드를 끌어도 화면에 보이는 열에 놓을 수 있습니다.
- 논문을 열 때 글꼴이 늦게 도착해도 여백의 설명이 첫 화면부터 해당 문장 옆에 표시됩니다.
- 페이지를 열 때 수식 그래프를 같은 크기로 두 번 그리던 작업을 줄였습니다.

## 2.0.4 — 2026-12-03

Ask AI about the page you are reading, follow updates from long-running tasks, and star research records to find them again. The page, memos, and contents controls now keep their positions while memo counts load.

- 연구 기록을 읽는 중에 메모 수가 도착해도 페이지·메모·목차 버튼이 같은 자리에 있습니다.

## 2.0.3 — 2026-12-03

Ask AI about the page you are reading, follow a long-running task from chat, and save research records to your personal favorites. This release includes the 2.0.2 workspace changes and fixes the Google Calendar functions’ dependency on the research document type used in chat replies.

- 페이지에서 AI 대화를 열고, 긴 작업의 중간 소식을 보고, 연구 기록에 별을 표시할 수 있습니다.
- Google Calendar 연동이 구조화된 AI 답변과 함께 빌드되도록 공용 타입 경로를 바로잡았습니다.
- 작은 화면에서 즐겨찾기 버튼과 일정 예시를 읽기 쉽게 다듬었습니다. 도해 너비가 바뀌어도 키보드로 읽던 위치를 유지합니다.

## 2.0.2 — 2026-12-03

Ask AI about the page you are reading in a desktop side panel or mobile sheet. Follow Codex’s updates as it works and open figures from a reply at their source. Chat supports Markdown, code and research blocks. The Live plugin checks Node compatibility, explains connection failures and supports long-running work in background sessions. You can set concurrency per computer and review proposed diagram changes. Project sync and AI cache checks need fewer database reads and writes.

- 보고 있는 페이지에서 도해 수정 제안과 연구 질문을 대화로 주고받습니다.
- AI가 읽거나 작성 중인 작업과 중간 발언을 확인하고, 답변 안에서 코드와 연구 그림을 열어볼 수 있습니다.
- Codex, Claude Code, Gemini CLI 연결 방법과 상태를 확인하고 컴퓨터별 동시 작업 수를 설정할 수 있습니다.
- 편집기의 블록 메뉴, 표, 날짜, 프로젝트 일정과 기록, 발표 템플릿과 휴대폰 리모컨을 개선했습니다.
- 유휴 Live 확인과 프로젝트 동기화에서 반복되던 데이터베이스 작업을 줄였습니다.

## 2.0.1 — 2026-12-01

The fixes 2.0.0 needed to go out. Opening the speaker's window no longer ends a show, and F brings the show back to full screen. ⌘K's search stays open when it is pressed right after a conversation closes. A show on a phone held upright keeps the speaker's notes under the slide again, a long backlink no longer widens a page on a narrow screen, and a moved plan's long name is shortened to three lines in a schedule proposal.

- 발표자 보기: 발표 중에 발표자 창을 열어도 발표가 끝나지 않습니다. 전체 화면에서 빠지면 F로 다시 들어갑니다.
- ⌘K: 대화를 닫자마자 눌러도 검색 창이 닫히지 않습니다.
- 휴대폰을 세워 발표하면 슬라이드 아래에 발표자 메모가 다시 보입니다.
- 좁은 화면에서 긴 백링크 제목이 페이지를 넓히지 않고 말줄임으로 끝납니다.
- 일정 제안에서 옮겨진 계획의 긴 이름이 세 줄까지만 보입니다.
- 내부: 2.0.0의 검사(데이터베이스 테스트, Edge Function 형식 검사, 함수 스냅숏, 화면 테스트, 첫 화면 무게 예산)를 2.0.0에 맞췄습니다.

## 2.0.0 — 2026-12-01

A new Research Loop. The start window greets you with one box that asks your AI, today in order and the open questions. 바로 연결 sends what you ask on the website to your own Claude Code, Codex or Gemini CLI, several requests at once, with a ring for your plan's usage. Memos are threads that call teammates or the AI with @. Sign in with Google or a passkey, with three roles. Decks present like PowerPoint, an explainer can be redrawn as steps, layers, a hub, cards or a timeline, and the schedule board takes the AI's proposals.

- 시작 창: 인사, AI에게 부탁하는 상자 하나, 오늘 할 일 순서, 남은 질문만 둡니다. 상자를 누르면 그 자리가 대화가 됩니다.
- 왼쪽 목록은 일곱 줄입니다. 홈과 일정, 그리고 프로젝트 아래 연구, 노트, 논문 읽기, 발표. 폭을 끌어 바꾸고 프로젝트를 접을 수 있습니다.
- 다섯 가지 화면 모양을 설정에서 고릅니다. 모양마다 밝은 화면과 어두운 화면이 있습니다.
- 바로 연결: 웹사이트에서 부탁한 일을 내 컴퓨터의 Claude Code, Codex, Gemini CLI가 바로 받아 프로젝트 폴더에서 합니다. 한 번에 세 가지까지 하고, 무엇을 하는지 한두 마디로 보여 줍니다. 허락이 필요한 일은 웹사이트에서 페어링한 패스키로 허용합니다.
- AI 사용량 링: 보내기 옆 두 겹 고리가 5시간 한도와 이번 주 한도를 보여 줍니다. 마우스를 올리면 몇 퍼센트인지, 언제 다시 차는지 나옵니다.
- AI 대화: 대화에 이름을 붙이고, 고정하고, 치워 두고, 다시 찾습니다. 파일을 함께 보내고, 한 번에 복사하고, 내 말을 고쳐 다시 보냅니다.
- 메모는 모두 스레드입니다. 누구에게 보내는지 적고, @로 동료와 AI를 부르고, 끝나면 해결로 닫습니다. 읽지 않은 메모에는 점이 붙고, 메모에서 바로 할 일을 만듭니다.
- 로그인: Google과 패스키로 로그인합니다. 역할은 관리자, 멤버, 보기만 셋입니다. 중요한 설정을 바꾸기 전에는 두 시간에 한 번 다시 확인합니다. 누구나 여는 링크는 끝낼 수 있고, 몇 번 열렸는지 보여 줍니다.
- 이름은 성과 이름을 나눠 적습니다. AI는 그 사람이 불리는 이름으로 부릅니다.
- 일정: 할 일을 표로 보고, 주간 보드에서 카드를 끌어 옮깁니다. AI가 낸 일정 제안은 받아들이거나 고쳐서 넣습니다.
- 할 일 진행 기록: AI가 한 일과 나온 결과를 차례로 남깁니다.
- 노트: 본문 전체를 검색하고, 문맥이 보이는 백링크와 버전 미리보기, 복원이 있습니다.
- 논문 읽기: 수식 기호 풀이, 인용 미리보기, 용어집, 한 번 눌러 묻기, AI 읽기 메모가 생겼습니다. 용어 밑줄은 단락마다 처음 한 번만 옅게 긋습니다.
- 발표: 발표를 시작하면 전체 화면, Esc를 누르면 편집으로 돌아옵니다. 편집기 머리는 한 줄이고, 발표자 메모는 막대를 끌어 크기를 바꿉니다. 짧은 목록 장은 강조색 띠로 그립니다.
- 도해: 모양 다섯 가지(선, 카드, 채움, 손그림, 흑백) 가운데 고르고, 같은 내용을 흐름, 관계, 나무, 타임라인, 순환, 단계, 층, 중심, 목록으로 바꿔 그립니다. 다른 표현은 AI를 다시 부르지 않고 바로 그립니다. 부품마다 AI에게 부탁할 수 있고, 발표의 도해에는 단계 번호가 붙습니다.
- AI 지침: 기록을 E1, R2 같은 번호가 아니라 무엇을 하는지로 부릅니다. Gemini CLI와 Antigravity에서도 플러그인을 씁니다.

## 0.136.0 — 2026-11-27

Lists, versions and PDF for decks. In a slide's box, a dash or a number and a space start a list, Enter goes on to the next item, and Tab and Shift+Tab move items in and out, up to three levels; the slide, the PDF and PowerPoint keep it as a real list. Version history shows a deck's saves: look at any earlier one and restore it in one step that undo takes back. Export offers PDF beside PowerPoint, through the browser's print window. A phone held upright shows the slide at the top, with the speaker's notes and the next slide below.

- 목록을 쓰는 대로: 슬라이드 글 상자(캔버스에서 바로 고칠 때와 오른쪽 칸)에서 줄 맨 앞에 `-`나 `*`를 치고 띄어 쓰면 • 목록, `1.`을 치고 띄어 쓰면 번호 목록이 됩니다. Enter를 누르면 다음 항목이 붙고, 빈 항목에서 Enter를 누르면 목록이 끝납니다. Shift+Enter는 줄만 바꾸고, 항목 맨 앞의 Backspace는 기호만 지웁니다.
- Tab과 Shift+Tab: 목록 항목을 한 단계씩 들이고 냅니다. 세 단계까지, 여러 줄을 골라 한꺼번에도 됩니다. 들여 쓴 빈 항목에서 Enter를 누르면 한 단계 밖으로 나옵니다. 번호 목록 안의 하위 항목은 작은 기호로 그리고, 바깥 번호는 그 아래 항목을 건너 이어 셉니다.
- 고쳐도 목록으로 남습니다. 전에는 목록을 한 번 고치면 • 글자가 든 문단이 되어, 긴 항목의 둘째 줄이 들여 써지지 않고 PowerPoint에서도 글머리 기호가 아니었습니다. 이제 슬라이드, PDF, PowerPoint 모두 진짜 목록이고, PowerPoint에서는 단계까지 그대로입니다. 발표자 메모에서도 Enter로 `-`와 번호가 이어집니다.
- 페이지의 들여 쓴 목록도 '발표로 만들기'에서 단계가 그대로 갑니다. 단계는 페이지 목록과 같은 방식(한 단계에 두 칸)으로 저장하고, 한 장에 들어갈 항목 수는 바깥 항목으로 셉니다. 다음 장으로 넘어가는 목록은 항목과 그 아래 항목을 함께 옮깁니다.
- 버전 기록: 저장한 덱의 위쪽 버전 기록을 누르면 오른쪽에 저장한 판이 시간, 고친 사람과 함께 나옵니다. 10분 넘게 쉬었거나 30분이 지나면 판이 나뉩니다. 하나를 고르면 그 판을 읽기 전용으로 보고, 지금과 다른 장에는 '바뀜'이 붙습니다. 이 판으로 되돌리기는 실행 취소 한 번으로 돌아오는 한 단계이고, 지워지는 판은 없습니다. 열어 둔 동안 다른 사람이나 AI가 저장한 판도 곧 붙습니다.
- PDF: PPTX 내보내기가 내보내기 메뉴가 되어 PowerPoint와 PDF를 고릅니다. PDF는 브라우저 인쇄 창에서 'PDF로 저장'을 고르면 한 장에 한 쪽, PowerPoint 와이드 크기로 나옵니다. 글자는 그림이 아니라 글자로 남습니다. ChatGPT와 Claude 패널에서는 PowerPoint만 나옵니다.
- 폰을 세워 들고 발표하면 슬라이드가 위에 붙고, 아래에 이 장의 발표자 메모와 다음 장이 나옵니다. 공유 링크로 보는 사람에게는 다음 장만 나옵니다. 가로 화면, 넓은 화면, 글로 보기는 그대로입니다.
- 캔버스에서 바로 쓰다가 글이 길어져 배치가 바뀌면(빈 그림 칸 옆으로 글이 옮겨 갈 때) 선택 테두리와 클릭 자리가 예전 자리에 남던 문제를 고쳤습니다. 이제 글과 같이 옮겨 갑니다.
- 페이지 도구의 '발표 제작 (PPTX)'는 '발표로 만들기'가 됐습니다.
- 데이터베이스 단계는 없습니다. 사이트와 함께 research-loop-mcp 함수를 다시 올립니다. AI가 덱을 만들 때 슬라이드 글을 재는 코드가 같이 바뀌었기 때문입니다. 올리는 순서는 상관없습니다.

## 0.135.0 — 2026-11-26

Edit a deck together. A saved deck saves itself, and every window on it sees the others' changes as they are typed; what a teammate or an AI writes elsewhere merges into the deck on screen without moving the slide or the caret, and where two people change the same words, yours stay and theirs are one press away. The header shows who is here and the strip where; a box being typed in is held for its typist. A deck's author can open it to every Editor. Slides take comments, for everyone or yourself. An AI's one-slide edit lands while people work.

- 저장한 덱은 스스로 저장합니다. 고치고 3초쯤 지나면, 계속 고치는 중에는 30초에 한 번, 창을 떠나거나 닫을 때는 바로 저장합니다. 제목 옆에 저장됨, 곧 저장, 저장 중…이 보이고, 저장 단추와 닫을 때의 질문은 없어졌습니다. 처음 저장하는 새 덱은 저장 단추가 그대로 있습니다.
- 같은 덱을 연 창들은 서로의 변경을 바로 봅니다. AI나 팀원이 다른 곳에서 고친 것도 5초 안에 들어오고, 보던 장과 커서는 그대로입니다. 같은 글을 둘이 다르게 고치면 내 글이 남고, 다른 쪽 글로 바꾸는 단추가 나옵니다. 사본이 생기지 않습니다.
- 위쪽에 덱을 연 사람이 동그라미로 보이고, 누르면 누가 몇 장에 있는지 나옵니다. 슬라이드 목록에는 그 장에 있는 사람의 점이, 슬라이드에는 그 사람이 고르거나 고치는 상자의 선이 보입니다. 누가 고치는 상자는 그 사람이 나갈 때까지 다른 사람이 고칠 수 없습니다.
- 팀원 누구나 고칠 수 있게: 덱을 만든 사람, Owner, Semi-Owner가 켜면 프로젝트의 Editor 누구나 그 덱을 검토 없이 바로 고칩니다. 기본은 꺼져 있습니다.
- 슬라이드 댓글: 위쪽 댓글을 누르면 오른쪽에 이 장, 또는 모든 장의 댓글이 나옵니다. 모두에게 또는 나만 보게 남기고, AI에게도 물을 수 있습니다. 댓글이 있는 장은 슬라이드 목록에 개수가 붙고, 내가 안 본 새 댓글이 있으면 댓글 단추에 점이 찍힙니다.
- AI가 한 장을 고칠 때(`get_slide`, `revise_slide`) 받은 `slide_version`을 넘기면, 그사이 사람들이 다른 장을 고쳐도 그 장이 그대로면 바로 저장됩니다. AI 지침은 65판입니다.
- 데이터베이스 단계가 있습니다: 마이그레이션 `20261126200000_deck_rooms`(덱 방에 들어올 수 있는 사람, 팀원 누구나 고치기, 페이지 작성자의 댓글 지우기). 사이트와 함수(`research-loop-mcp`)도 올립니다.

## 0.134.1 — 2026-11-26

0.134.0 did not reach the website: on GitHub its database check ran without the Supabase CLI it needs. The step that installs the CLI asked GitHub's API for the latest version on every run, a call that most likely failed on a runner's shared address, and the check's cleanup then failed on top of it. The check now installs a pinned version, which downloads without asking, and the steps that read or stop the local database run only when the CLI is there and the database started. 0.134.1 carries everything in 0.134.0 and changes nothing else.

- 0.134.0은 GitHub의 데이터베이스 검사에서 멈춰 사이트에 올라가지 않았습니다. 검사가 쓰는 Supabase CLI가 설치되지 않았고, 마지막 정리 단계(`supabase stop`)까지 "command not found"로 실패했습니다.
- 설치 단계는 실행할 때마다 GitHub API에 최신 버전을 물었습니다. 여러 러너가 함께 쓰는 주소는 이 API 한도에 걸리기 쉬워서, 이번에도 거기서 막혔을 가능성이 큽니다.
- 이제 CLI 버전을 2.122.0으로 고정해 묻지 않고 바로 받습니다. GitHub이 지금 최신으로 표시한 릴리스입니다.
- 로컬 DB를 읽거나 멈추는 단계는 CLI가 설치되고 DB가 떴을 때만 돕니다. 설치가 실패하면 빨간 단계는 그 하나뿐입니다.
- 0.134.1에는 0.134.0의 변경이 모두 들어 있고, 그 밖에 바뀐 것은 없습니다. 데이터베이스 단계와 함수 배포는 없습니다. 브랜치와 `v0.134.1` 태그를 푸시하면 됩니다.

## 0.134.0 — 2026-11-26

Slide type. A notebook deck's titles are now set in the same sans as their words, bold, instead of a thin serif, and the words under a slide's title are never more than two thirds of its size, so a title always stands clearly larger. The paper look keeps its serif.

- 노트 모양 덱의 제목을 얇은 명조 대신 본문과 같은 고딕으로, 굵게 씁니다. 표지와 절 제목도 같습니다.
- 슬라이드 제목 아래의 본문은 제목 크기의 3분의 2를 넘지 않습니다. 제목이 늘 본문보다 1.5배 이상 큽니다. 글만 있는 슬라이드가 커질 때도 거기까지입니다.
- 논문 모양은 명조를 그대로 씁니다. 연구실 양식과 직접 정한 크기는 그대로입니다.
- 데이터베이스 단계는 없습니다. 함수(`research-loop-mcp`)와 사이트를 올리면 됩니다.

## 0.133.0 — 2026-11-26

Decks in one place. Editing and presenting are one screen: Esc or Edit in the show returns to the slide you were on, F5 and Shift+F5 present, and Audience view shows a slide as the show draws it. A saved deck can be shared by link as its slides, without speaker notes. Slides stay 16:9 on a phone. ⌘ or Ctrl with the wheel, a pinch or two fingers zoom around the pointer, and Fill window gives the slide the whole window. Closing asks about unsaved changes, drafts can be deleted, Contents scrolls, and Korean slide titles end in a noun.

- 편집과 발표가 한 화면입니다. 발표 중에 Esc나 오른쪽 위 '편집'을 누르면 보던 장의 편집으로 돌아옵니다. 목록에서 발표를 시작해도 같습니다. F5는 처음부터, Shift+F5와 ⌘/Ctrl+Enter는 지금 장부터 발표합니다.
- 캔버스 위 '발표 모습'(P)을 누르면 편집 표시가 사라지고 발표 화면에 보이는 그대로 보입니다.
- 저장한 덱을 링크로 공유할 수 있습니다. 덱 화면 위와 목록 줄에 '공유'가 있습니다. 받은 사람은 슬라이드를 발표 화면으로 넘겨 보고, 발표자 메모는 보지 못합니다.
- 폰에서도 슬라이드가 16:9 그대로입니다. 옆으로 들면 화면을 채우고, 한 번 누르면 위아래 막대가 나옵니다. 글로 읽고 싶으면 '글로 보기'를 누릅니다.
- ⌘이나 Ctrl을 누른 채 휠을 굴리거나, 트랙패드나 화면에서 두 손가락을 벌리면 포인터 둘레를 400%까지 확대합니다. 끌어서 옮기고, 0을 누르면 맞춤으로 돌아옵니다. '꽉 채우기'는 위아래 막대를 걷고 슬라이드에 창을 다 줍니다.
- 닫을 때 저장하지 않은 것이 있으면 저장, 초안으로 두기, 버리기를 묻습니다. 덱을 열기만 해서는 초안이 생기지 않고, 목록의 초안마다 휴지통이 있습니다.
- 목차가 길어도 화면 안에서 스크롤됩니다.
- 한국어 슬라이드 제목이 문장이 아니라 명사로 끝납니다(정확도 3%p 향상). 편집기 검사와 AI 지침(64판)이 같은 규칙을 씁니다.
- 데이터베이스 단계는 없습니다. 함수 두 개(`research-loop-mcp`, `shared-page`)와 사이트를 올리면 됩니다.

## 0.132.0 — 2026-11-26

Lighter on every first visit. The connection guide, the privacy policy and the terms are now plain pages from the server with a small stylesheet of their own: 76 KB instead of 467 in English, 225 instead of 646 in Korean, and nothing moves as they load. The front page fetches its account code only when a hand reaches for sign-in, and the Korean page no longer fetches the whole Hangul face. The workspace's first load leaves out the presentation code. Size budgets now stop a build, a release and a deploy. The presenter's zoom fills the window.

- 연결 안내, 개인정보 처리방침, 약관이 서버가 바로 그린 글자 페이지가 됐습니다. 영어는 467 KB에서 76 KB로, 한국어는 646 KB에서 225 KB로 줄었고, 열리는 동안 글자가 움직이지 않습니다.
- 첫 화면은 로그인 단추에 손이 갈 때만 계정 코드(60 KB)를 받습니다. 한국어 첫 화면은 한글 글꼴 전체(142 KB) 대신 이 페이지의 글자만 담은 33 KB짜리를 씁니다. 영어 438 KB에서 365 KB로, 한국어 639 KB에서 455 KB로.
- 작업 공간의 첫 로드에서 발표 코드와 로그인 화면이 빠졌습니다. 1,266 KB에서 1,070 KB로, 스크립트는 3.0 MB에서 2.5 MB로. 한가할 때 미리 받는 화면은 이 브라우저에서 최근에 연 화면 여섯 개뿐이고, 데이터 절약 모드나 느린 회선에서는 받지 않습니다. 이 목록은 로그아웃하면 지워집니다.
- 크기 예산(`budgets.json`)이 생겼습니다. 넘으면 빌드, 릴리스, 배포가 멈춥니다.
- 발표 화면의 '확대'가 슬라이드보다 작게 열리던 문제를 고쳤습니다. 이제 창을 가득 채웁니다.
- 데이터베이스 단계는 없습니다. 함수 두 개(`research-loop-mcp`, `shared-page`)와 사이트를 올리면 됩니다.

## 0.131.0 — 2026-11-25

Security, hardened. Every page is now signed with its own script nonce, so a script injected into a page does not run, and every HTML response refuses framing, isolates its window and is never cached; HTTPS is pinned for a year. React is updated against a remote code execution in Server Components. Personal settings can sign out every other device. The site publishes where to report a security problem.

- 사이트의 모든 페이지가 요청마다 새로 만든 열쇠(nonce)로 자기 스크립트에 서명합니다. 페이지에 끼어든 스크립트, `javascript:` 링크, 이벤트 속성은 실행되지 않습니다.
- 페이지는 저장되지 않고, 다른 사이트 안에 넣을 수 없고(ChatGPT, Claude의 패널 화면은 그대로), 다른 사이트가 연 창에서 이 창을 다룰 수 없습니다(AI가 여는 연결 창은 그대로). HTTPS는 1년 동안 고정됩니다.
- React를 19.2.9로 올렸습니다. 서버 컴포넌트에서 인증 없이 코드가 실행될 수 있던 문제를 막습니다. Next와 Cloudflare 도구도 올렸습니다.
- 개인 설정에 '로그인한 기기'가 생겼습니다. '다른 기기에서 로그아웃'은 이 기기만 남기고 모두 로그아웃합니다. 로그인해서 연결한 ChatGPT, Claude는 다시 연결해야 하고, API 키로 연결한 AI는 그대로입니다.
- `/.well-known/security.txt`가 보안 문제를 알릴 곳(개인정보 처리방침의 보호책임자)을 알려 줍니다.
- AI 서버 함수가 패널 화면을 압축해 담습니다. 함수가 4.8MB에서 3.5MB로 줄어, Supabase가 Docker 없이 받는 5MB 한도 아래로 다시 올라갑니다.
- 데이터베이스 단계는 없습니다. 함수 두 개(`research-loop-mcp`, `shared-page`)와 사이트를 올리면 됩니다.

## 0.130.0 — 2026-11-25

The research board is now in hand. The home shows what is alive: each live line's newest step as its board card. On the board an editor drags a card onto another to tie it there, told before letting go what it will make; a record from beside the board lands the same way. A string drawn from a card's dot asks which relation it is and draws it. The bar offers either back. A chosen step's panel lists its relations, cut after a question or made by keyboard. On a phone a card moves by its grip. On looks without a head row a top logo keeps clear of the title.

- 홈의 큰 방향 아래에 '살아 있는 길'이 생겼습니다. 이어지는 길마다 맨 끝 걸음을 관계도의 카드 그대로 보여 주고, 카드 위에 그 길의 이름과 걸음 수를 적습니다. 지금 하는 일이 먼저, 그다음 최근 순으로 네 장까지 놓습니다. 카드를 누르면 그 페이지가, '관계도에서'를 누르면 그 카드를 고른 관계도가 열립니다.
- 관계도에서 카드를 끌어 다른 카드에 놓으면 그 카드에서 이어집니다. 끄는 동안 놓을 수 있는 카드에 테두리가 생기고, 판 아래에 놓으면 무엇이 되는지(다음 걸음, 새 가지)가 미리 뜹니다. 자기에게서 이어진 카드와 이미 이어진 카드에는 놓을 수 없고, 왜 안 되는지 알려 줍니다. 빈 곳에 놓거나 Esc를 누르면 아무것도 바뀌지 않습니다.
- '관계도에 없는 기록'의 기록도 카드에 끌어 놓으면 그 자리에 놓입니다.
- 카드 오른쪽 아래의 점을 끌어 다른 카드에 놓으면 어떤 관계인지 묻습니다(지지, 반박, 검증, 사용, 참고, 관련). 고르면 관계가 이름과 함께 그려집니다.
- 옮기거나 관계를 이은 뒤에는 판 위 줄에 한 일과 '되돌리기'가 남습니다. 다음 변경을 하거나 관계도를 떠날 때까지 있습니다. 그 사이 관계도가 바뀌었으면 덮어쓰지 않고 그렇다고 알려 줍니다.
- 고른 걸음의 칸에 '관계'가 생겼습니다. 이어진 관계를 종류, 방향과 함께 보여 주고, '끊기'는 한 번 물어본 뒤 끊습니다. '정리하기'의 '관계 잇기'로 키보드만으로도 잇습니다.
- 폰에서는 카드를 눌러 고른 뒤 왼쪽 위 손잡이를 끌어 옮깁니다. 손가락으로 카드를 끌면 판이 움직입니다. 끄는 동안에는 아래에서 올라온 걸음 칸이 비켜 줍니다.
- 쥔 카드를 판의 끝으로 가져가면 판이 따라 흐릅니다.
- 선명, 무대 모양의 본문처럼 머리줄이 없는 장에서 위쪽 로고가 제목과 24 떨어지도록 올라갑니다. 자리가 없으면 다음 모서리로 갑니다.
- 데이터베이스 단계는 없습니다. MCP 함수와 사이트를 올리면 됩니다.

## 0.129.0 — 2026-11-25

A project's logo now goes on its decks. Owners and Semi-Owners put the lab's logo in once, in the project's settings, choose its corner, size and strength, and see a cover and a slide drawn with it; every deck in a look then carries it, made by a person or an AI, on screen, in the presenter and in the PPTX. It sits in a corner of the margin, the head or foot there making room, and is drawn reversed where it would not read, on the dark look and a report's band. One deck can leave it out; a deck on a lab template keeps the template's own marks.

- 프로젝트 설정의 발표 칸에 '로고'가 생겼습니다. 한 번 올리면 이 프로젝트의 발표마다 들어갑니다. 자리(네 모서리), 크기, 진하기, 표지에서의 크기를 고르는 대로 저장하고, 표지와 본문 한 장을 로고와 함께 그려 보여 줍니다. 다섯 모양에서 어떻게 보일지도 바로 볼 수 있습니다.
- 로고는 여백의 모서리에 앉고, 그 모서리의 머리말이나 꼬리말이 비켜 줍니다. 슬라이드의 글은 움직이지 않습니다.
- 어두운 무대 모양과 보고서의 띠에서는 로고를 흰색으로 뒤집어 그립니다.
- 스튜디오, 발표자 보기, AI 결과 검토, 내려받은 PPTX가 같은 자리에 같은 진하기로 그립니다.
- 한 발표에서만 빼려면 스튜디오의 '발표 전체'에서 '프로젝트 로고'를 끕니다. 랩 양식으로 만든 발표에는 넣지 않습니다.
- 올릴 때 투명한 여백을 잘라 여백 끝에 맞추고, 크기를 줄여 둡니다. PNG, JPEG, WebP, SVG를 1MB까지 받습니다.
- 'AI에게 맡기기' 메뉴의 'AI N개가 이 요청을 가져갈 수 있습니다' 줄을 메뉴 단추와 같은 크기, 같은 시작선으로 맞췄습니다.
- 데이터베이스 단계는 없습니다. MCP 함수와 사이트를 올리면 됩니다.

## 0.128.0 — 2026-11-25

Decks now follow the order a listener asks in. The presentation guide puts a research talk in order: the problem, the closest prior way and its shortfall, what was tried and why this way, AS-IS / TO-BE, each experiment with the claim it tests, what is unknown and what to decide. A project keeps its 발표 지침, written by its Owners and Semi-Owners and read by an AI before a deck. AI decks are built only from layouts, in chat too, and the studio and the AI review name boxes drawn by hand, a change told only in words and one layout for every claim.

- 연구 발표 지침이 63판이 됐습니다. 듣는 사람이 묻는 순서가 규칙의 뼈대입니다: 문제(구체적인 경우와 왜 중요한지), 가장 가까운 기존 방법과 그 한계(같은 축으로), 원인을 찾은 측정, 해 본 것과 각각 보인 것과 이 길을 고른 이유, AS-IS / TO-BE, 주장마다 그것을 시험한 실험, 아직 모르는 것, 정할 것과 다음 확인. 제목만 이어 읽어도 논증이 되게 쓰고, 이득에는 비용과 조건을 붙입니다. 보여 주신 지도교수 피드백은 뜻만 녹였고 그 말은 넣지 않았습니다.
- 프로젝트 설정에 '발표' 칸이 생겼습니다. 작업 지침 바로 아래에서 발표 지침(4,000자까지)을 쓰고, 발표 예시도 이 칸으로 옮겼습니다. Owner와 Semi-Owner가 쓰고, AI는 발표를 만들기 전에 이 지침을 먼저 읽습니다(바꾸지는 못합니다).
- 대화에서 발표를 만들어 달라고 하면 AI가 `create_presentation`으로 레이아웃에 맞춰 만들어 '미팅 발표' 노트로 저장합니다. 맡긴 작업과 같은 계약입니다. AI가 좌표로 상자를 놓는 슬라이드는 이제 만들 수 없습니다.
- 스튜디오와 AI 결과 검토가 세 가지를 알려 줍니다: 손으로 그린 상자와 화살표(도해로 그리면 단계와 이름이 이어집니다), 제목이 말하는 숫자의 변화를 보여 줄 그림이나 표가 없는 장, 모든 주장에 같은 레이아웃.
- 좌표로 놓은 상자의 글이 PowerPoint처럼 상자의 세로 가운데에 섭니다.
- 설정에서 한 칸(작업 지침, 프로젝트 정보)을 저장하면 다른 지침 칸에 쓰던 글이 사라지던 문제를 고쳤습니다. 같은 글이 다른 곳에서 바뀌었을 때만 알리고, 다시 누르면 지금 쓴 내용으로 바꿉니다.
- 데이터베이스 마이그레이션이 하나 있습니다(발표 지침). 배포 안내의 SQL 단계를 먼저 하세요. 프로젝트 로고(발표 양식)는 0.129.0에 옵니다.

## 0.127.1 — 2026-11-25

The plugin screen now works inside ChatGPT's limits. ChatGPT's sandbox answers the browser's confirm box with "no" at once and blocks the clipboard, new windows and downloads, so 51 buttons that ask first did nothing, copy buttons failed and saved files never arrived. Questions are now asked in the page, on the website too; copies fall back to the copy command; links and files go through ChatGPT. The project gear no longer slips from under the pointer, and the plugin screen's foot, with the account row, is no longer cut off.

- ChatGPT 안의 플러그인 화면에서 확인을 묻는 버튼 51개가 눌러도 진행되지 않았습니다. ChatGPT는 플러그인을 격리된 틀(sandbox)에서 돌리고, 그 안에서는 브라우저의 확인 창이 뜨지 않고 바로 '취소'로 답합니다. 페이지 삭제, AI 작업 취소, AI 권한 철회, 프로젝트 나가기, 구성원 내보내기, Google 연결, 저장하지 않은 수정을 버리고 이동하기가 모두 그랬습니다.
- 이제 확인은 페이지 안의 창에서 묻습니다. 묻는 말 아래에 '취소'와 할 일의 이름(삭제, 나가기, 철회, 버리고 이동)이 섭니다. 지우거나 버리는 질문은 '취소'에 초점이 먼저 갑니다. Esc나 창 바깥을 누르면 취소입니다. 사이트에서도 같은 창을 씁니다.
- 복사 버튼 16개가 ChatGPT 안에서 실패했습니다. 이제 클립보드가 막히면 브라우저의 복사 명령으로 복사하고, 그것도 안 되면 글을 선택해 둔 창을 띄웁니다. '복사했습니다'는 실제로 복사됐을 때만 뜹니다.
- 다른 사이트로 가는 링크, Google 로그인, 저장된 파일 보기, '사이트 열기'는 ChatGPT를 거쳐 엽니다. 파일 저장과 PPTX 내보내기는 ChatGPT에 저장을 요청하고 '대화 화면에서 저장하세요'라고 알립니다. ChatGPT가 그 기능을 주지 않으면 주소를 복사하게 하거나 사이트의 같은 화면으로 안내합니다. 발표자 보기는 사이트에서 엽니다.
- 왼쪽 메뉴의 프로젝트 톱니바퀴가 누르는 순간 15px 내려가 클릭이 빗나가던 것을 고쳤습니다. 플러그인 화면에서만 생겼습니다. 연구 흐름 판의 접기 표시도 같은 이유로 빗나가서 같이 고쳤습니다.
- 플러그인 화면의 아래 48px가 늘 잘려 있었고, 왼쪽 메뉴의 내 프로필 줄이 거기 있었습니다. 이제 화면이 플러그인 틀에 맞습니다. 대화 안에 띄운 화면에서는 메뉴 끝에서 휠이 대화로 넘어가 아래까지 내려가고, 전체 화면에서는 ChatGPT가 알려 주는 아래 여백만큼 비웁니다.
- 발표의 'AI에게 맡기기' 메뉴에서 'AI 6개가 이 요청을 가져갈 수 있습니다' 줄만 글자가 컸던 것을 고쳤습니다(16px에서 13px).
- 저장하는 데이터, 마이그레이션, MCP 도구는 바뀌지 않았습니다. 플러그인 패널이 바뀌어 MCP 함수를 다시 배포합니다.

## 0.127.0 — 2026-11-25

The experiments list now lays out what is current and folds what is past. In a module, each older setup folds to one line saying only what differs from the current setup; a line of the research board that ended folds under its name and what it learned or why it stopped. A search opens the folds it reaches, the setup filter is gone, and a module's version opens the list at its own fold. The demo's methods now run under three setups of one module. Implementation reports open with three lines.

- 실험 목록이 지금 하는 것은 펼치고 지난 것은 접습니다. 모듈별로 보면 현재 설정의 실험이 펼쳐져 있고, 이전 설정은 한 줄로 접혀 지금과 다른 것만 말합니다(예: 지금과 다른 것 allocation uniform → layerwise, middle_share 추가 외 1줄). 질문별로 보면 관계도에서 끝난 길(보류, 결론, 폐기)이 그 길의 이름과 배운 것 한 문장으로 접힙니다. 무엇이 지난 것인지는 모듈의 현재 설정과 관계도의 길 상태로만 정하고, 날짜나 제목으로 짐작하지 않습니다.
- 접힌 줄은 페이지 링크와 같은 기호(○ ‖ ✓ ×)와 말(이전 설정, 보류한 길, 결론이 난 길, 폐기한 길)을 씁니다. 누르면 그 아래에 실험이 펼쳐집니다. 검색이 접힌 줄 안의 실험에 닿으면 그 줄이 열리고, 검색을 지우면 다시 접힙니다. 내가 연 줄은 그대로 둡니다.
- 모듈 이름 아래에 현재 설정이 링크로 섭니다. '현재 설정만, 모든 설정, 이전 설정, 설정 미지정' 선택 상자와 '설정 미지정 실험 N개 보기' 링크는 없앴습니다. 모듈에 있지만 설정이 없는 실험은 그 줄에 '설정 미지정'이라고 적습니다. 모듈 페이지에서 버전의 '실험 N개'를 누르면 그 버전의 접힌 줄이 열린 채로 보입니다.
- 데모의 KV 프로젝트에 모듈 'KV 예산 평가'와 설정 세 개(v1 균일 예산, v2 sink 보존, v3 레이어별 예산)를 넣었습니다. 끝난 실험에는 결과 목록을 적어, 실험 목록에 남은 점검 표시는 128k 재실험의 '일부 결과만' 하나입니다.
- 구현 확인 보고가 세 줄로 시작합니다: 지시의 문장을 어떻게 했나, 요청 밖 변경이 어디에 닿나, 보고가 설명하지 않은 파일. 섹션 제목 아래에서 제목을 다시 설명하던 줄과 '설명보다 코드 줄과 확인 결과를 보고 정하세요'는 없앴습니다.
- 저장하는 데이터, 마이그레이션, MCP 서버는 바뀌지 않았습니다.

## 0.126.0 — 2026-11-24

Slides with a figure now read from the back of the room: in the presenter a diagram's step words stand at 14 pt (they were 10), a big figure takes the band an empty conclusion line leaves (plots grow by a fifth or more), a long chapter bar fades where it goes on and keeps the current chapter in view, and notes show bold. From the studio, one slide of a saved deck can be handed to your own AI, which reads it with get_slide and changes its title, notes and words with revise_slide; nothing else on the deck can change. Writing guide revision 62.

- 발표 화면에서 도해의 단계 글이 슬라이드에서 14pt로 섭니다. 범례와 단계 번호는 12pt쯤입니다. 전에는 M1 도해의 단계 글이 10pt, 범례가 9pt쯤이었습니다. 그림은 맞춘 크기 그대로입니다. 이미 그만큼 큰 도해(E1)는 그대로 둡니다.
- 큰 그림 슬라이드에서 한 줄 결론이 비어 있으면 그 띠까지 그림이 씁니다. 공부 노트(N-plots)의 수식 그래프 네 장이 22~49% 높아졌습니다(슬라이드 기준 230px이던 KL 발산 그래프가 287px). 결론 줄에 글을 쓰면 원래 배치로 돌아오고, 스튜디오에서는 '한 줄 결론 넣기'로 다시 넣습니다. 표는 행 수대로 서서 그대로입니다.
- 방법 페이지(M1)의 식은 이렇게 생긴 자리에 그래프가 섭니다. 그래프가 기호 이름보다 먼저라는 수식 판의 순서(0.98.0)대로 기호 이름 자리에 서고, 이름은 발표자 메모에 있습니다. 식 안의 기호는 글자 획이 아닌 그 기호의 상자 어디를 가리켜도 밝아집니다.
- 발표 목차의 챕터가 칸보다 길면 이어지는 쪽 끝이 흐려지고, 지금 챕터가 흐림 밖에 오도록 따라 움직입니다. 전에는 E1의 마지막 챕터가 표시 없이 잘렸고, 챕터 이름이 줄어들며 서로 겹쳤습니다. 스튜디오 안 발표에서 챕터에 상자 테두리가 생기던 것도 밑줄로 고쳤습니다.
- 발표자 메모의 `**굵게**`가 발표 화면과 발표자 화면에서 굵게 보입니다. PPTX의 메모에는 표시 없이 글만 들어갑니다.
- 스튜디오에서 슬라이드 옆 '이 장 AI에게 맡기기'로 그 장만 내 AI에게 맡길 수 있습니다. 저장한 덱에서만 켜집니다. 누르면 스튜디오가 닫히고, AI에게 맡기기 창이 그 장을 한 줄로 보여 줍니다. 무엇을 고칠지만 적으면 됩니다.
- AI는 `get_slide`로 그 장만 읽고(덱 전체 대신 그 장 몇백 토큰), `revise_slide`로 제목, 글, 노트만 바꿉니다. 다른 장의 블록, 그림, 글의 종류를 바꾸는 요청은 거절됩니다. 서버가 앱과 같은 발표 코드로 덱을 다시 써서 다른 장은 바뀌지 않습니다. 응답에 바뀐 장과 점검 결과가 오고, AI는 바꾼 점과 바꾸기 전 글을 맡긴 작업 결과에 남깁니다.
- 글쓰기 지침 62판: 한 장을 고치는 요청은 `get_slide`와 `revise_slide`로 하고 덱 전체를 다시 쓰지 않습니다.
- 저장하는 데이터와 마이그레이션은 바뀌지 않았습니다. MCP 서버에 도구 두 개가 생겼습니다.

## 0.125.1 — 2026-11-24

0.124.0 stopped in the release checks before it reached the website, and 0.125.0 would have stopped there too: the MCP server's own tests still expected revision 60 of the writing guide, which 0.124.0 moved to 61. Those tests and the guide's sample prompt now follow revision 61. 0.125.1 carries everything in 0.124.0 and 0.125.0 and changes nothing else.

- 0.124.0은 GitHub의 릴리스 검사에서 멈춰 사이트에 올라가지 못했습니다. 글쓰기 지침을 61판으로 올렸는데, MCP 서버 자체 검사는 아직 60판을 기대했습니다. 이 검사는 Deno로 도는데, 릴리스를 만든 곳에 Deno가 없어서 건너뛰었습니다.
- 서버 검사가 61판을 기대하도록 고치고, 지침 시험용 프롬프트(`docs/guide-trial/equation.md`)를 지침에서 다시 만들었습니다. 바뀐 줄은 판 번호 하나입니다.
- 0.125.1에는 0.124.0과 0.125.0의 변경이 모두 들어 있고, 그 밖에 바뀐 것은 없습니다.
- 이제 릴리스를 만들기 전에 CI가 돌리는 서버 검사 네 묶음(MCP, 캘린더, 계정 삭제, 공유 페이지)을 Deno로 먼저 돌립니다.

## 0.125.0 — 2026-11-24

A screen now shows once its words are set: nothing already painted moves when the fonts or the formatting arrive, and on a slow line the screen keeps the system's fonts instead of jumping. The paper reading no longer drops its text on first open. The front page draws the app's own research board, a new account starts on two steps (make a project, connect an AI), the index starts folded between a phone and a desk so the screen keeps the window, and single-letter shortcuts can be turned off in settings.

- 화면이 글자가 자리 잡은 뒤에 나타납니다. 글꼴이나 수식이 늦게 와도 이미 보인 글자는 움직이지 않습니다. 전에는 논문 읽기를 처음 열면 본문이 197px 내려앉았고, 글꼴이 늦으면 홈, E1, M1이 밀렸습니다.
- 기다림은 길어야 1초입니다. 그 안에 글꼴이 오지 않으면 그 화면은 컴퓨터에 있는 글꼴로 보이고, 보는 도중에 바뀌지 않습니다. 다음 화면에서는 다시 Research Loop의 글꼴을 씁니다.
- 논문 읽기는 처음 열 때 본문 전체의 자리를 한 번 잡은 뒤에 화면 밖 블록을 건너뜁니다. 첫 화면 근처의 수식은 보이기 전에 조판됩니다.
- 랜딩의 연구 과정에 앱의 관계도를 그대로 그렸습니다. 지금 하는 실험이 맨 위에 있고, 접은 가지와 멈춘 가지는 갈라진 카드 옆에 한 줄씩 남습니다. 가지 표, 일곱 단계 목록, 방법 버전 목록은 뺐습니다.
- 새 계정의 내 연구는 두 단계로 시작합니다. 프로젝트 만들기, AI 연결. AI를 연결하면 "연결됨: Claude Code"처럼 적힙니다. 보관한 프로젝트만 있는 계정은 전처럼 보관함으로 안내합니다.
- 화면 폭이 721~1100px이면 색인이 아이콘만 남기고 접힌 채 시작합니다. 768px에서 본문 폭이 494px에서 약 690px로 늘었습니다. 직접 펴거나 접으면 그 선택을 기억합니다. 1024px에서는 페이지 주변 관계도가 줄과 함께 넓게 그려집니다.
- 접힌 색인의 아이콘이 가운데에 섭니다. 현재 프로젝트 아이콘이 40px로 줄어 있던 것도 다른 아이콘처럼 44px입니다.
- 개인 설정에 키보드 항목이 생겼습니다. 한 글자 단축키(E 편집, F 전체 화면, O 발표 목차, N 발표자 메모)를 끌 수 있습니다. 끄면 단추에 적힌 키 안내도 사라집니다. ⌘K, 방향키, Space, Esc는 그대로입니다.
- 단계의 날짜 범위는 연도를 한 번만 적습니다(2026.1.9~5월).
- 저장하는 데이터, 마이그레이션, AI 도구와 지침은 바뀌지 않았습니다.

## 0.124.0 — 2026-11-24

A deck made from a page written in two layers now leads with its claims: each claim takes a slide titled by its sentence, with its number large, its name and how sure it is under the number, its table or figure beside it and its facts under both, and the sections of record follow the closing slide. Tables are set at the size of the slide's words instead of the caption size, a reading stands right under the figure it reads, and a slide of words sets them larger when it has the room. Decks made from the demo pages come back from the check with nothing to fix.

- 두 층으로 쓴 페이지로 발표를 만들면 주장마다 슬라이드가 하나씩 생깁니다. 주장 문장이 제목이고, 수치가 크게 놓입니다. 수치 아래에는 수치의 이름과 얼마나 확실한지가 적힙니다("한 번 실행 (실행 중, 200문항까지)"). 근거 표나 그림은 옆에, 사실 목록은 둘 아래에 놓입니다.
- 전에는 주장이 발표자 메모로 들어가고, 표 슬라이드 셋의 제목이 모두 절 이름("알게 된 것")이었습니다. 표가 없는 주장은 슬라이드가 없었습니다.
- 발표자 메모는 주장 전체와 확실한 정도로 시작합니다. 슬라이드에 다 싣지 못한 근거는 그 주장의 메모에 있습니다.
- 기록으로 표시한 절(질문과 배경, 실험 설계, 재현 정보 등)은 '정리' 뒤로 갑니다. 발표는 결론에서 끝나고, 기록은 질문이 나올 때 넘겨 보는 뒷장이 됩니다. 주장이 없는 페이지는 순서를 그대로 둡니다.
- 표는 슬라이드 글자 크기로 놓입니다(진행 보고 20pt). 전에는 캡션 크기(14pt)였습니다. 칸은 글자가 필요한 만큼만 넓고, 해석 옆에 두기에 너무 넓은 표는 본문 폭을 다 씁니다.
- 표나 그림 아래 해석은 그림 바로 밑에 붙습니다. 전에는 본문 맨 아래에 떨어져 있었습니다.
- 글만 있는 슬라이드는 자리가 남으면 글자가 커집니다(진행 보고에서 24pt나 28pt). 문단이 한 줄보다 더 늘어나는 크기는 쓰지 않습니다. 서면 보고, 랩 템플릿, 요약 줄이 있는 슬라이드, 손으로 크기를 정한 슬라이드는 그대로입니다.
- 그림을 목록이 읽고 있으면 그림 바로 앞 문단의 첫 문장이 제목이 됩니다. 방법 페이지의 도해에는 그림을 읽는 문장 한 줄을 더했습니다. 데모 페이지 다섯 곳과 연구 이야기로 만든 발표는 점검에서 고칠 것이 없습니다.
- AI 발표 요청: 큰 수치 슬라이드가 옆 칸에 글을 받고 둘 아래에 해석 칸을 둡니다. 글쓰기 지침(61판)은 수치 설명에 이름과 얼마나 확실한지를 적으라고 합니다.
- 도해는 이번에 그대로 둡니다. 재 보니 세로로 쌓아도 그림이 커지지 않았습니다. 단계 글을 그림 크기와 따로 정하는 일은 수식 그래프를 크게 그리는 일과 함께 다음 발표 작업에서 합니다.

## 0.123.1 — 2026-11-24

Changing the size of the board or the mind map with ⌘ or Ctrl and the wheel now keeps the card under the pointer exactly where it was. On a screen that fits each letter to the pixel grid, a line in a card can fit at one size and break at another, and the card under the pointer used to move by that line. The sign-up form no longer asks, on a second line, for the revised Terms of November 24, which are now in force. 0.123.0 did not reach the website because of the first change; 0.123.1 carries everything in it.

- 관계도와 마인드맵을 ⌘ 또는 Ctrl과 휠로 키우고 줄일 때 포인터 아래 카드가 제자리에 있습니다. 글자를 픽셀에 맞춰 그리는 컴퓨터에서는 같은 문장이 크기에 따라 한 줄에 들어가기도 하고 꺾이기도 합니다. 그래서 위쪽 카드가 한 줄을 잃으면 포인터 아래 카드가 26px쯤 밀렸습니다.
- 카드 사이 빈 곳에 포인터가 있으면 가장 가까운 카드를 기준으로 맞춥니다.
- 가입 화면에서 11월 24일 시행 약관에 동의를 구하던 둘째 줄을 지웠습니다. 약관이 시행되어 필요 없어졌고, 그 줄은 0.120.1에서 철회한 프로젝트 한도(Free 2개)를 적고 있었습니다.
- 0.123.0은 이 문제로 배포 전 브라우저 검사에서 멈춰 사이트에 올라가지 않았습니다. 0.123.1에 0.123.0의 변경이 모두 들어 있습니다.

## 0.123.0 — 2026-11-23

Reading and editing a page now keep their place: after a save the page comes back where you were editing, with what changed marked for a moment; E starts editing at the block in view and Escape returns to reading. Text typed in the editor is stored as typed: periods, hyphens, tildes and underscores no longer get a backslash, which connected AI clients used to read and repeat. Every screen works out its styles in about half the time, pages open with far fewer layout passes, and the board and the mind map change size under ⌘ or Ctrl with the wheel, or a pinch on a trackpad.

- 페이지를 고치고 저장하면 고치던 자리로 돌아옵니다. 바뀐 블록은 잠깐 표시됩니다. 전에는 맨 위로 올라갔습니다.
- 읽다가 E를 누르면 보던 자리에서 편집이 열립니다. 글자를 골라 두고 누르면 그 글자가 골라진 채로 열립니다. 같은 글자가 블록에 여러 번 있어도 고른 그 자리입니다. 편집 중 Esc는 읽기 화면으로 돌아가고, 바꾼 것이 있으면 먼저 묻습니다. 키는 각 단추에 적혀 있습니다.
- 편집기가 글을 입력한 그대로 저장합니다. 전에는 손댄 블록의 마침표, 하이픈, 물결표, 밑줄 앞에 백슬래시를 붙여 저장했습니다("92다\\.", "1\\~300"). 화면에는 안 보였지만 연결한 AI는 그대로 읽고 다시 썼습니다. 이미 저장된 백슬래시는 그 블록을 다음에 저장할 때 없어집니다.
- 모든 화면에서 스타일 계산이 절반쯤으로 줄었습니다. 글자를 골랐을 때의 색을 정하는 규칙 한 줄이 원인이었습니다. 250블록 페이지로 재면 여는 데 0.18초가 0.14초로, 편집을 여는 데 0.39초가 0.28초로 줄었습니다.
- 페이지를 여는 동안 화면 배치를 다시 계산하는 횟수가 실험 페이지는 14번에서 5번, 방법 페이지는 14번에서 9번, 그림이 많은 노트는 12번에서 4번으로 줄었습니다.
- 단계별 도해는 접힌 곳 안에 있어도 단계를 넘길 때 아래 글을 밀지 않습니다.
- 관계도와 생각 정리의 마인드맵을 ⌘ 또는 Ctrl을 누른 채 휠로 키우고 줄입니다. 트랙패드에서는 두 손가락을 벌리거나 오므립니다. 포인터가 있는 곳을 중심으로 바뀌고, 휠만 굴리면 전처럼 움직입니다.
- 크기 단추(−, +)는 10% 눈금에 맞춰 움직입니다.

## 0.122.0 — 2026-11-23

When Claude or ChatGPT saves a page, Research Loop now tells it how the page reads: a sentence said twice, a sentence that speaks to whoever asked or only announces what follows, words run together, stray backslashes, emoji or mostly bold text, one long flat list, or one note stamped on several steps of the tree. It is advice, two kinds at a time, about what that save added, and the page is saved either way. In a page, a list item that is only a link to another page now shows that page's one-line conclusion under the link.

- AI가 페이지를 저장하면 그 글이 어떻게 읽히는지 서버가 알려 줍니다. 같은 문장을 두 번 쓴 곳, 요청한 사람에게 말을 걸거나("요청하신 대로", "도움이 되길 바랍니다") 뒤에 올 내용을 예고만 하는 문장, 띄어쓰기 없이 붙여 쓴 구절, 변환하다 남은 백슬래시, 이모지와 지나친 굵은 글씨, 열두 줄이 넘는 한 겹짜리 목록입니다. 한 번에 두 가지까지만 말하고, 저장은 그대로 됩니다.
- 그 저장이 새로 넣은 글만 봅니다. 예전부터 있던 글은 다시 묻지 않습니다.
- 관계도의 메모도 봅니다. 같은 문장이 세 걸음 이상에 똑같이 붙으면 알려 줍니다.
- 목록의 한 줄이 다른 페이지로 가는 링크뿐이면 그 페이지의 한 줄 결론이 링크 아래에 보입니다. 링크를 하나씩 열어 보지 않아도 됩니다. 따로 적는 글이 아니어서, 그 페이지의 결론이 바뀌면 같이 바뀝니다.
- 화면의 군말을 줄였습니다. '이 페이지를 참조하는 기록' 아래의 설명 문장과 '데이터셋 예시' 옆의 안내를 뺐습니다. 길어서 자른 한 줄은 괄호 중간에서 끊기지 않습니다.
- 글쓰기 지침(60판)에 두 줄을 더했습니다. 저장한 뒤 서버가 무엇을 보는지, 그리고 링크만 있는 줄에는 그 페이지의 요약을 다시 쓰지 않는다는 것입니다.

## 0.121.0 — 2026-11-23

A page now says where it stands before anything else: a page on a path that ended shows that path's state, what it learned and where the research goes on, and an experiment run in an earlier setup says which one. Links to such pages carry the same sign, and resting on a link shows that page's line without opening it. The board can stand around a single page, showing the step it grew from, what followed, what it rests on and where it is used, and it can take the whole window (F).

- 끝난 길에 있는 페이지는 제목 아래에서 그 사실부터 말합니다. 보류한 길, 결론이 난 길, 폐기한 길 중 무엇인지, 그 길이 무엇을 배웠는지, 지금은 어디서 이어지는지가 나옵니다. 지금 진행 중인 페이지에는 아무것도 붙지 않습니다.
- 모듈의 현재 설정이 아닌 설정으로 돌린 실험과 그 결과는 '이전 설정'이라고 말하고, 돌린 설정과 현재 설정, 바뀐 값을 보여 줍니다.
- 그런 페이지로 가는 링크는 제목 앞에 기호가 붙습니다(‖ 보류, ✓ 결론, × 폐기, ○ 이전 설정). 링크에 마우스를 잠시 올리거나 키보드로 닿으면 그 페이지의 한 줄 결론과 상태가 카드로 뜹니다.
- 관계도를 한 페이지 중심으로 볼 수 있습니다. 가운데가 그 페이지이고, 아래는 그 페이지가 자란 걸음, 위는 거기서 이어진 걸음, 왼쪽은 근거와 참조, 오른쪽은 쓰인 곳입니다. 옆의 카드를 누르면 그 페이지가 가운데로 오고, 브라우저의 뒤로 가기로 되돌아갑니다.
- 여는 길은 셋입니다. 기록 페이지에서 길의 이름을 누르거나, 트리의 걸음이 아닌 페이지(문헌, 데이터셋, 노트)에서 '이어진 기록 N개'를 누르거나, 관계도에서 카드를 고른 뒤 '이 페이지만 보기'를 누릅니다.
- 관계도를 전체 화면으로 볼 수 있습니다. 머리 줄의 단추나 F로 켜고 Esc로 끕니다.
- 관계도 옆 패널을 줄였습니다. 관계도가 이미 그리고 있는 이어진 곳, 여기서 이어진 걸음, 다른 관계의 목록을 뺐고, ★ 중요와 지금 하는 일은 '정리하기' 안으로 옮겼습니다.
- 말을 둘 고쳤습니다. 속성이 가리키는 기록의 관계는 '참조'가 아니라 '관련'입니다('참고'와 한 글자 차이였습니다). 트리에 없는 기록의 '관계도에 놓기'는 '자리 정하기'가 되었습니다.

## 0.120.1 — 2026-11-22

There is no limit on the number of projects you own. The limits announced for November 24 (2 for a general account, 10 with the invitation benefit) are withdrawn: the revised Terms and the notice now say so, and that any future limit will be announced 30 days ahead. Personal settings name your plan without a number and say there is no limit, and the new project dialog no longer counts your projects.

- 소유 프로젝트 수에 한도를 두지 않습니다. 11월 24일부터 적용한다고 알렸던 한도(일반 계정 2개, 초대 혜택 계정 10개)는 적용하지 않습니다.
- 이용약관 개정안과 개정 공지의 그 대목을 고쳤습니다. 앞으로 한도를 두게 되면 시행 30일 전에 알립니다. 다른 개정 내용과 시행 시각(11월 24일 00:00)은 그대로입니다.
- 개인 설정의 플랜은 Free, Paid (초대 혜택)이라고만 부르고 "지금은 프로젝트 수에 한도가 없습니다"라고 적습니다. 새 프로젝트 창에는 플랜 안내가 나오지 않습니다.
- 초대 코드와 플랜은 그대로입니다. 지금은 Free와 Paid의 차이가 없습니다.

## 0.120.0 — 2026-11-22

The research tree is now a board. Each step is a card that says its page's one-line conclusion, joined by a string to the step it grew from. What is alive reaches the top row; a line that ended folds into one slip beside the card it left and says what it learned; short separate beginnings wait beside the board. Choosing a card draws its other relations. Your AI is told to rewrite the page a fact belongs to instead of adding pages, and to give each step its own sentence.

- 연구 흐름을 열면 관계도가 나옵니다. 걸음 하나가 카드 한 장이고, 카드는 종류, 제목, 그 페이지의 결론 한 줄, 상태, 시점을 말합니다. 카드가 자란 걸음이 아래에 선으로 이어지고, 고침, 다시 실험, 새 가지, 질문 전환은 선에 적힙니다.
- 살아 있는 길의 끝은 깊이와 상관없이 모두 맨 윗줄에 옵니다. 끝난 길은 갈라진 카드 옆에 쪽지 한 장으로 접혀 무엇을 배웠는지 한 문장으로 말하고, 펴면 그 옆에서 아래로 읽습니다. 펴도 다른 카드는 움직이지 않습니다.
- 걸음이 여섯을 넘는 줄기가 있으면, 여섯 이하의 짧은 시작은 관계도 옆 '따로 시작한 길'에서 기다립니다. 어디서 이어졌는지 모르는 기록은 '관계도에 없는 기록'에 수와 함께 접혀 있습니다.
- 카드를 고르면 근거, 사용, 지지, 반박 같은 다른 관계가 점선으로 나타나고, 옆 패널이 그 걸음의 한 줄부터 보여 줍니다. 상태와 이유를 고치는 칸은 '정리하기' 아래에 있습니다.
- 화면보다 큰 관계도는 창 안에서 스크롤하거나 바탕을 끌어 옮기고, −, +, 맞춤으로 크기를 바꿉니다. 화살표 글쇠로 카드를 따라 걷습니다.
- 가지를 한 줄씩 적던 표는 뺐습니다. 연구사는 그대로입니다.
- AI가 받는 지침을 고쳤습니다. 고친 내용이나 같은 실행의 새 숫자는 그 페이지를 고치고, 곧 하지 않을 후속 작업은 새 페이지가 아니라 그 페이지의 다음 줄에 적습니다. 트리의 메모는 걸음마다 그 걸음만의 한 문장이고, 후속 실험은 새 뿌리가 아니라 자란 걸음에 잇습니다. 'AI로 관계도 정리'가 보내는 요청문도 같은 뜻입니다.

## 0.119.0 — 2026-11-19

The thinking canvas edits like an outliner. Shift+Enter puts a line break inside a thought, kept on the board, in the mind map and through a reload, while Enter still starts the next thought. The up and down arrows move along the lines as drawn and keep their column, across thoughts and past short lines. Tab pressed right after Korean typing now indents instead of leaving the field, and Tab on an empty new line starts one under the last thought.

- 생각 안에서 Shift+Enter로 줄을 바꿀 수 있습니다. 캔버스, 마인드맵, 새로 고침 뒤에도 그대로 남습니다. Enter는 지금처럼 다음 생각입니다. AI는 그 줄바꿈을 " / "로 읽습니다.
- ↑↓가 화면에 그려진 줄을 따라 움직이고, 생각의 첫 줄과 끝 줄에서는 위아래 생각으로 같은 자리(열)에 넘어갑니다. 짧은 줄을 지나도 처음 자리를 지키고, 다른 곳을 누르면 누른 자리가 새 기준이 됩니다.
- 한글을 치다가 바로 Tab을 누르면 칸을 떠나던 문제(Safari)를 고쳤습니다. 이제 글자가 끝난 뒤 한 번 들여 씁니다. 더할 줄에 아무것도 없을 때 Tab은 위 생각 아래에 빈 줄을 엽니다.
- 아래의 글쇠 안내: Enter 다음 생각, Shift Enter 줄바꿈, Tab 안으로, Shift Tab 밖으로, Alt ↑↓ 옮기기, Esc 나가기.

## 0.118.1 — 2026-11-19

When your AI finds that the records say otherwise than a thought, its words now lead with where they come from, From the records, in the same quiet colour as its other words, and the button to revise reads Refine the thought. The AI is asked to start from what the record shows, with its number, and never to call a thought a mistake. The keys at the foot of the canvas show only while you write in a line.

- AI가 생각을 기록과 견줘 기록이 다르게 말한다고 할 때, 줄에 "기록과 다름" 대신 "기록에 따르면"이 붙고 호박색 바탕을 없앴습니다. 맵과 수에서는 "기록 참고"로 보이고, 단추는 "생각 다듬기"입니다.
- AI가 받는 지침도 바꿨습니다. 기록이 보여 주는 것을 수와 함께 먼저 쓰고, 살펴볼 점으로 남기며, 틀렸다고 쓰지 않습니다. 검토를 맡길 때 보내는 요청문도 같은 뜻으로 고쳤습니다.
- 캔버스 아래의 글쇠 안내는 줄에 쓰는 동안만 보입니다. AI의 말이나 메뉴를 누를 때는 나오지 않습니다.

## 0.118.0 — 2026-11-19

The thinking canvas is redrawn. Your intent reads as one statement and the other areas as cards with their own mark and colour; an AI's reply folds to one line under its thought until opened, and new replies are counted in the head and walked with Next. A thought can be dragged by its handle to any card and depth, with the move offered back, and the mind map draws chips and two-line boxes, narrower so more of it shows at its own size. On phones, the canvas's head and the menus in To-dos and Presentations no longer run off the screen.

- 생각 정리를 다시 그렸습니다. 의도는 맨 위에 한 문장으로, 이해한 것, 고민, 조언 구함은 카드로 놓이고, 영역마다 표시와 색이 다릅니다. 카드 머리에 기록과 같음, 풀림, 답 기다림 수가 붙습니다.
- AI가 남긴 답, 기록과 다름, 제안은 생각 아래 한 줄로 접혀 있다가 누르면 펼쳐집니다. 기록과 같음은 줄 끝의 체크로, 답을 기다리는 물음은 시계로 보입니다.
- 머리 둘째 줄에 공개 범위, AI가 읽은 날, 새로 남긴 말 수, 누구의 생각인지가 놓입니다. 새로 남긴 말을 누르면 하나씩 펼쳐 보여 주고, 다음 버튼이 화면 아래에도 따라옵니다.
- 생각을 손잡이로 끌어 다른 카드나 다른 깊이로 옮깁니다(마우스와 펜). 놓을 자리와 깊이가 선으로 보이고, Esc로 그만두며, 옮긴 뒤 5초 동안 되돌릴 수 있습니다. 휴대폰에서는 지금처럼 메뉴로 옮깁니다.
- 마인드맵은 영역 이름을 표시가 있는 칩으로, 생각을 두 줄 상자로 그리고, 선에 영역 색을 씁니다. 글자가 작아지지 않게 제 크기로 열고, 전보다 좁게 그려 한 화면에 더 많이 보입니다. 칩의 +는 숨지 않고 작게 늘 보입니다.
- 쓰는 중에 되돌리기를 누르면 버튼이 움직여 눌리지 않던 문제를 고쳤습니다.
- 휴대폰에서 생각 정리 머리의 보기 전환과 공개 범위가 화면 밖으로 밀리던 문제(영어, 일본어, 프랑스어)를 고쳤습니다. 할 일의 정렬과 보기, 발표의 AI에게 맡기기 메뉴가 화면 왼쪽 밖에서 열리던 문제도 고쳤습니다.

## 0.117.0 — 2026-11-18

Personal settings now show your plan, Free or Paid, and take an invite code: whoever enters a code that a super account made is on Paid at no charge, and super accounts make, copy and stop their codes in the same place. The operator also gets three read-only usage reports to paste into the SQL Editor; the generated panel bundles are built on install instead of committed; old release notes fold into a one-line timeline; and two large files are split by feature.

- 개인 설정에 플랜이 나옵니다. Free인지 Paid인지, 내 프로젝트를 몇 개까지 만들 수 있는지 적힙니다. Free 계정은 여기서 초대 코드를 넣으면 바로 Paid가 되고, 결제는 없습니다.
- 슈퍼 계정은 같은 곳에서 초대 코드를 만듭니다. 쓸 사람 수(1~100)와 메모를 정하고, 복사하거나 막을 수 있습니다. 막아도 이미 넣은 사람은 Paid로 남습니다. 슈퍼 계정은 운영자가 SQL 한 줄로 정합니다.
- 운영자용 사용 현황 보고서 셋을 더합니다. 주별 사용, 계정 흐름, AI 도구 호출 결과입니다. `npm run -s report:sql -- weekly`로 SQL Editor에 붙여 넣으며, 수만 세고 이름이나 글은 읽지 않습니다.
- 패널 번들(생성 파일, 2.2MB)을 git에 두지 않고 `npm ci`가 빌드합니다. 바뀔 때마다 저장소에 쌓이던 사본이 더는 쌓이지 않습니다.
- 지난 릴리스 노트를 한 줄짜리 기록(`docs/history/README.md`)으로 접고, 실행이 끝난 계획을 지웁니다. 전문은 git에 남습니다.
- 대화상자 넷과 페이지 편집기의 블록 편집기들을 각자의 파일로 옮깁니다. 화면과 동작은 같습니다.

## 0.116.4 — 2026-11-18

Scopes the Codex desktop workspace's frame policy to the validated registration address supplied with each request. Other plugin sandboxes remain blocked, and the policy is served without shared caching. Browser regression coverage checks both the registered Codex panel and unrelated or mismatched parent origins.

- 0.116.3에서 HTTPS 샌드박스 전체로 넓어진 frame 허용을 해당 요청의 검증된 등록 주소 하나로 좁힙니다.
- 실제 브라우저에서 Codex 등록 주소의 표시와 다른 플러그인·위조한 부모 주소의 차단을 함께 검사합니다.

## 0.116.3 — 2026-11-18

Fixes Open Research Loop in the Codex desktop app. The embedded workspace accepts Codex's registered HTTPS panel addresses as well as its existing desktop addresses, with complete-origin validation for the AI conversation bridge and the existing account, project and message checks.

- Codex가 등록별 HTTPS 주소에서 여는 Research Loop 화면을 브라우저가 차단하던 문제를 고칩니다.
- `/plugin`의 frame 허용과 AI 대화 연결의 주소 검사를 함께 맞춥니다. 등록 ID 형식·출처·계정·프로젝트·nonce 검사와 다른 페이지의 frame 차단을 검증합니다.

## 0.116.2 — 2026-11-17

No change to the app. 0.116.1 did not reach the site: on a slow runner its browser tests ran past their 35 minutes, and a release ships only after every check passes. They now run in three parts at once, each on its own runner. This version brings 0.113.0 to 0.116.1 to the site.

- 0.116.1도 사이트에 나가지 않았습니다. 브라우저 검사가 느린 검사 기계에서 35분 제한에 걸려 335개 중 240개에서 멈췄습니다. 그때까지 실패한 시험은 없었습니다.
- 브라우저 검사를 세 부분으로 나눠 기계 셋에서 동시에 돌립니다. 부분마다 시험의 3분의 1씩이라, 느린 기계에서도 20분 안팎에 끝납니다.
- 앱, DB, 함수는 0.116.1과 같습니다. 0.113.0부터 0.116.1까지가 이번 버전과 함께 나갑니다.
- 배포: 새 DB 마이그레이션은 없습니다. 함수 둘을 다시 올리고(버전만 바뀜), 브랜치와 `v0.116.2` 태그를 푸시합니다.

## 0.116.1 — 2026-11-17

Fixes the two things the release checks found on a clean machine, which kept 0.116.0 off the site; this version brings 0.113.0 to 0.116.0 with it. The front page fetches the fonts its example record is set in together with the page, so its first screen no longer shifts when they arrive late. On the thinking canvas a number, its percent sign and the particle after it, such as 25%냐고, stay on one line: in the mind map, a thought's card, an AI's replies and a shared canvas.

- 0.116.0은 사이트에 나가지 않았습니다. GitHub의 브라우저 검사가 아래 두 가지를 잡아 배포를 막았습니다. 0.113.0부터 0.116.0까지의 내용은 이번 버전과 함께 나갑니다.
- 랜딩: 첫 화면의 예시 기록에 쓰는 명조 글꼴을 페이지와 함께 미리 받습니다. 그 글꼴이 늦게 오면 첫 화면이 움직이던 것이 없어졌습니다(휴대폰에서 28px).
- 생각 정리: 마인드맵, 고른 생각의 카드, AI의 말, 함께 보는 캔버스에서 "25%냐고"처럼 숫자, %, 조사가 한 줄에 남습니다. 전에는 % 뒤에서 줄이 바뀌어 조사만 다음 줄로 갈 수 있었습니다.
- 배포: 새 DB 마이그레이션은 없습니다. 0.116.0의 것(`20261116100000`)이 아직이면 먼저 적용합니다. 함수 `research-loop-mcp`와 `shared-page`를 올리고, 브랜치와 `v0.116.1` 태그를 푸시합니다.

## 0.116.0 — 2026-11-17

Each project now has a thinking canvas, one for each person. Write a thought a line under Intent, Understanding, Undecided and Advice wanted, step thoughts in with Tab, settle a worry once it is decided, or see the same thoughts as a mind map. Your AI reads your intent before it starts work and leaves words under a thought: an answer, a check against the records, a suggestion. Accept them, dismiss them or make a to-do of them; it never edits what you wrote. Only you and your AI see the canvas unless you share it with the project.

- 프로젝트마다 "생각 정리"가 생겼습니다. 색인에서 프로젝트의 첫 줄입니다. 사람마다 하나씩 갖습니다.
- 한 줄에 생각 하나를 적습니다. 칸은 넷입니다. 의도, 이해한 것, 고민, 조언 구함. 칸이 더 필요하면 묶음을 여덟 개까지 만듭니다.
- 칸의 맨 아래 줄을 누르고 적습니다. Enter는 다음 생각, Tab은 안으로, Shift+Tab은 밖으로입니다. 고민과 물음은 ⌘Enter로 "풀린 고민", "풀린 물음"에 내립니다. 줄마다 ⋯ 메뉴에 같은 일이 있습니다.
- "마인드맵"으로 바꾸면 같은 생각이 프로젝트의 질문을 가운데 두고 가지로 보입니다. 거기서도 적고, 끌어서 옮깁니다.
- AI는 일을 시작하기 전에 의도를 읽습니다. 읽고 나서 생각 아래에 말을 남깁니다. 답, 기록과 같음, 기록과 다름, 제안입니다. 받아들이거나, 할 일로 만들거나, 닫습니다. AI는 사람의 글을 고치지 못합니다.
- 새로 온 말은 색인에 수로 뜹니다. 캔버스 위의 띠에서 "차례로 보기"로 하나씩 봅니다.
- 기본은 나와 연결한 AI만 봅니다. "공개 범위"에서 프로젝트 사람들과 함께 볼 수 있습니다. 함께 보는 캔버스는 읽기만 됩니다.
- ⌘J 창의 "어디에"에서 생각 정리의 네 칸을 고를 수 있습니다. "AI에게 검토 맡기기"는 캔버스 전체를 AI에게 맡깁니다.
- 프로젝트를 떠나거나 계정을 지우면 캔버스도 지워집니다.
- AI에게: `get_project_instructions`에 `thinking`(의도, 열린 고민과 물음의 수)이 붙습니다. 새 도구 묶음 `thinking`에 `get_thinking`과 `reply_to_thought`가 있습니다. 답하는 규칙은 `get_thinking`의 결과에 실려 옵니다. 쓰기 지침은 그대로입니다.
- 배포: DB 마이그레이션 하나(`20261116100000`), 함수 `research-loop-mcp`, 사이트. 순서는 DB → 함수 → 사이트입니다.

## 0.115.0 — 2026-11-16

Research Loop can now be read on white paper. In Personal settings, Background offers Paper, White and Dark. On White the screen, the index and the page are pure white and areas are told apart by hairlines, so a capture pasted into a slide or a document brings no cream rectangle with it. The choice is kept in the browser and is on the page from its first paint, the front page included. The sidebar's light and dark button returns to the paper you chose. Paper stays the default: nothing changes until you choose.

- 배경색에 흰색이 생겼습니다. 개인 설정의 "배경색"에서 종이색, 흰색, 어두운색 가운데 하나를 고릅니다.
- 흰색을 고르면 화면, 왼쪽 색인, 페이지의 바탕이 모두 흰색(`#ffffff`)입니다. 영역은 색이 아니라 가는 선으로 나뉩니다.
- 화면을 캡처해 흰 슬라이드나 문서에 붙여도 종이색 사각형이 따라오지 않습니다.
- 고른 색은 이 브라우저에 남습니다. 다음에 열 때 첫 화면부터 그 색입니다. 랜딩과 약관 문서도 따릅니다. 공유 페이지는 전부터 흰 바탕입니다.
- 색인 아래의 해·달 단추는 그대로입니다. 어둡게 갔다가 돌아오면 고른 밝은 색입니다.
- 기본값은 지금처럼 종이색입니다. 고르지 않으면 달라지는 것이 없습니다.
- 글자, 강조색, 그림과 표의 색은 그대로입니다. 바탕, 옅은 채움, 선의 색 열 가지만 바뀝니다.
- 배포: DB와 AI 지침은 바뀌지 않습니다. 0.114.0과 한 번들입니다. 0.114.0의 순서(DB → 함수 → 사이트)대로 올리고, 태그는 `v0.115.0` 하나만 올립니다.

## 0.114.0 — 2026-11-16

Experiment, analysis and claim pages now read in two layers. On top is what a person reads: the conclusion, then a few claims, each one sentence with its number and how sure it is. Under each claim its record folds away: the table, the conditions, the runs. A claim says when its record changed after it was written. An AI reads the top layer in one call, and a save checks that each claim rests on its record. Pages written before stay exactly as they were.

- 실험, 분석, 주장 페이지를 두 층으로 읽습니다. 위에는 사람이 읽는 문장이 있고, 그 아래에 근거가 접혀 있습니다. 내용을 줄인 것이 아니라 아래로 옮긴 것입니다.
- 페이지를 열면 질문, 결론 한 문장, 주장 몇 개가 보입니다. 주장은 한 문장입니다. 옆에 수치가 붙고, 아래에 얼마나 확실한지가 붙습니다(확인됨, 한 번 실행, 가설, 접음, 보류).
- 주장을 누르면 그 아래 기록이 펼쳐집니다. 비교한 것, 표, 다른 설명, 한계입니다. 오른쪽 위의 [읽기 | 기록]은 모두 펴고 모두 접습니다.
- 기록이 바뀌었는데 문장이 그대로면 주장에 "근거가 바뀜"이 붙습니다. "문장 다시 쓰기"는 AI에게 맡기고, "그대로 둠"은 표시를 지웁니다.
- 데모의 실험 페이지로 쟀습니다. 같은 글을 한 층으로 그리면 5,461px이고, 두 층으로 열면 2,674px입니다. 휴대폰에서는 7,363px과 3,136px입니다.
- 편집기에서 문단을 주장으로 표시하고, 수치와 확실한 정도를 고칩니다. 섹션 제목은 "기록으로 접기"를 할 수 있습니다.
- 지금 있는 페이지는 한 글자도 바뀌지 않습니다. 실험·분석·주장 페이지의 "페이지 도구"에 "두 층으로 고쳐 쓰기"가 생겼습니다. 누르면 AI에게 맡깁니다.
- 새 실험 페이지와 분석 페이지의 틀이 두 층에 맞게 바뀌었습니다. 알게 된 것, 실패하거나 접은 시도, 지금 위치, 다음 할 일이 위층이고, 그 아래가 기록입니다.
- AI는 `get_research_page`의 `view: "reading"`으로 위층만 한 번에 읽습니다. 데모 페이지에서 네 번(16.1KB)이 한 번(5.1KB)이 됩니다.
- AI가 주장을 저장하면 서버가 확인합니다. 한 문장인지, "확인됨"에 기록이 있는지, 수치가 기록에 있는지. 맞지 않으면 무엇을 고칠지 알려 주고 저장하지 않습니다.
- 쓰기 지침(개정 59)에 `layers` 절이 생겼습니다. 주장을 쓰는 법, 확실한 정도를 고르는 법, 기록의 순서, 작은 예시 페이지가 있습니다.
- 공유 페이지와 ChatGPT·Claude 안의 패널도 두 층으로 보입니다.
- 고친 것: 블록을 복제하면 원본의 id가 바뀌던 것(메모가 떨어졌습니다). 목록 블록의 "바꾸기"가 아무 일도 하지 않던 것. 코드 언어 창이 화면 맨 위에 뜨던 것.
- 배포: DB 마이그레이션 `20261115100000_two_layer_page`를 **먼저** 적용합니다. 다음에 함수 `research-loop-mcp`와 `shared-page`를 배포하고, `cloudflare` 브랜치와 `v0.114.0` 태그를 올립니다. 배포한 뒤에는 열어 둔 탭을 새로 고칩니다.

## 0.113.0 — 2026-11-14

The front page now arrives drawn. The server sends it in the visitor's language with a stylesheet and two fonts of its own, and its code follows in steps, so on a slow phone line the page shows in 1.6 s where it took 3.8 s. Nothing moves as fonts and code arrive, and a button pressed early is answered. Drawings keep accented words whole, and no word of any screen's text is left broken across two lines in Korean, English, French or Japanese.

- 랜딩이 그려진 채로 옵니다. 전에는 빈 틀이 먼저 오고, 브라우저가 스크립트 59개와 앱 전체 스타일시트를 받은 뒤에 그렸습니다. 이제 서버가 방문자의 언어로 그려서 보냅니다.
- 느린 휴대폰 회선(느린 4G)에서 화면이 뜨는 시간이 3.8초에서 1.6초가 됐습니다. 빠른 회선에서는 1.2초에서 0.6초입니다.
- 한국어 브라우저에는 처음부터 한국어 랜딩이 갑니다. 전에는 영어가 먼저 왔습니다. 로그인하지 않은 사람에게는 브라우저의 언어로 보이고, 화면에서 고른 언어는 그 기기에 남습니다.
- 랜딩은 자기 스타일시트만 받습니다. 앱의 규칙 5,070개 중 랜딩이 쓰는 1,167개입니다. 96.9KB가 27.1KB가 됐습니다.
- 랜딩 글꼴이 둘 생겼습니다. 랜딩이 보여 주는 글자만 담은 작은 파일입니다. 큰 글꼴이 늦게 와도 글줄이 다시 나뉘지 않습니다.
- 코드는 차례로 옵니다. 테마 단추와 언어 선택이 먼저 살아나고, 예시가 다음입니다. 로그인 코드는 화면이 한가해지거나 손이 로그인 단추에 닿을 때 옵니다. 코드가 오기 전에 누른 단추는 맡아 두었다가 답합니다.
- 히어로 예시는 한 바퀴만 돌고 전체 그림에서 멈춥니다. 전에는 끝없이 돌았습니다.
- 스크립트를 끈 브라우저에서도 랜딩이 앱의 모양으로 보입니다.
- 작업 공간이 처음에 받는 코드가 압축 기준 22KB 줄었습니다(707KB → 684KB). Google AI 동의 창과 개인정보 글은 그 창을 열 때 받습니다.
- 도해 안의 이름에서 악센트가 있는 낱말이 끊기지 않습니다. 프랑스어 랜딩의 휴대폰 화면에서 "d’abord"가 "d’ab…"로 잘리고 "inversés"가 두 줄로 끊겼습니다. AI가 프랑스어나 독일어로 쓴 도해도 같이 고쳐집니다.
- 화면의 글에서 낱말이 두 줄에 걸친 곳을 고쳤습니다. 프로젝트 홈의 할 일 종류("Quest/ion"), 빈 목록의 안내("모입/니다."), 주간 목표, 데이터셋 설명, 로그인 창의 안내, 할 일의 완료 기준, 원문 읽기가 없는 문헌의 제목, 팀원 업무 정보의 안내, 랜딩 주간 예시의 이름 셋입니다.
- 도해 아래 화살표 옆의 안내가 휴대폰에서 화면 밖으로 나가던 것을 고쳤습니다(영어, 프랑스어, 일본어).
- 프로젝트 홈의 작업 띠 아래 질문 이름이 칸이 남는데도 잘리던 것을 고쳤습니다. 이제 칸 끝에서 한 번만 잘립니다.
- 발표 편집기의 저장 단추 글자가 가운데에 섭니다. 일본어 상태 문장 뒤에 쉼표가 붙던 것("。、")을 고쳤습니다.
- 랜딩 문구가 프랑스어 네 곳, 영어 한 곳에서 짧아졌습니다(도해의 "A puis B", 주간 예시의 "État de l’art", "Random-order experiment" 등).
- 배포: DB 변경은 없습니다. 함수 `research-loop-mcp`를 배포하고(패널 묶음이 다시 만들어졌습니다), `cloudflare` 브랜치와 `v0.113.0` 태그를 올립니다.

## 0.112.0 — 2026-11-13

Pages written by an AI now fit the screen they are read on. Tables are as wide as their content, with numbers right-aligned and horizontal rules only; a table or a line of code that runs past the column fades at that edge, and a wide table keeps its first column. Words inside figures are at least 13px. An AI connected to Research Loop is told the reading column first, a new guide section gives it in numbers, and a save points out paragraphs, lists and tables that do not fit.

- 표가 논문의 표처럼 보입니다. 표는 내용만큼만 넓습니다. 숫자는 오른쪽에 맞추고, 선은 가로만 긋습니다. 전에는 모든 표가 520px 이상이라, 휴대폰에서는 세 열짜리 표도 오른쪽이 잘렸습니다.
- 하이픈이나 빗금으로 이은 낱말(`NQ-long`, `2k–4k`)이 표 안에서 끊기지 않습니다.
- 본문 칸보다 넓은 표만 옆으로 밉니다. 더 있는 쪽 끝이 흐려지고, 끝까지 밀면 또렷해집니다. 첫 열은 자리에 남아서 어느 줄인지 알 수 있습니다. 짧은 열 다섯 개까지는 휴대폰에서도 밀지 않고 다 보입니다.
- 옆으로 미는 표에서는 비고처럼 문장을 담은 칸이 넓어집니다. 한 줄에 한 낱말씩 서지 않고 한두 줄로 읽힙니다.
- 긴 코드 줄도 넘치는 쪽 끝이 흐려집니다.
- 넘치는 표만 탭 키로 멈춥니다. 전에는 모든 표에서 멈췄습니다.
- 인쇄할 때는 흐림과 붙잡은 열이 없고, 코드는 줄을 바꿉니다.
- 그림 안의 글자가 13px 이상입니다. 전에는 12px인 곳이 있었습니다. 설명 그림에서 물러난 부품의 이름은 흐려지지 않고 옅은 글자색으로 남습니다. 발표의 수식 그림 눈금도 읽히는 색입니다.
- 콜아웃의 위아래 여백이 같습니다. 편집할 수 있는 사람에게만 아래가 넓게 보였습니다. 구분선은 가는 선입니다.
- 할 일의 체크 상자가 24px입니다. 손가락 화면에서는 누르는 자리가 44px입니다.
- 논문 정리의 빈 절 제목 안에 단추가 들어 있던 것을 뺐습니다. `모두와 보기`, `가설`, `방법론`의 글자색을 읽히는 대비로 올렸습니다.
- AI 지침(쓰기 지침 개정 58): 연결하면 가장 먼저 읽는 문장이 화면입니다. "Pages are read in a 38 em column, half that on a phone, so write paragraphs of 2–4 sentences, two-level lists and tables of about five short columns." 새 절 `shape`(`get_guide(topic:writing, section:shape)`)가 화면 너비, 한 줄의 글자 수, 문단·목록·표·코드의 기준을 숫자로 줍니다. 숫자는 데모 앱에서 잰 값입니다.
- 저장할 때 화면에 안 맞는 곳을 짚어 줍니다. 한글 250자를 넘는 문단이 둘 이상이거나 400자를 넘는 것이 하나면 `advice.long_paragraph`, 네 단계 이상 들어간 목록은 `advice.deep_list`, 본문 칸에 안 들어가는 표는 `advice.wide_table`입니다. 저장은 막지 않습니다. 이번 저장이 더하거나 고친 것만 봅니다. `get_research_page(view:outline)`도 같은 것을 알려 줍니다.
- 연결 지침이 149자 늘었습니다(2,138자 → 2,288자). 한도를 2,350자로 올렸습니다. 핵심 지침은 6,491자 → 6,768자이고 한도는 6,800자입니다.
- 지침 시험(`npm run guide:eval`)의 읽기 쉬움 표에 열이 셋 늘었습니다: 긴 문단, 목록 깊이, 넓은 표.
- 배포: DB 변경은 없습니다. 함수 `research-loop-mcp`를 배포하고, `cloudflare` 브랜치와 `v0.112.0` 태그를 올립니다.

## 0.111.0 — 2026-11-12

Decks made in Research Loop now say their message and look like the app. A slide of words takes its first sentence as its title, an empty side note is no longer a finding, a long list takes the whole slide, and titles break into even lines. A fifth look, Notebook, wears the app's paper, serif titles and hairlines; new talks and progress reports start in it. The research story names its chapters in the reader's language, and the guide for AI-made decks asks for the same.

- 페이지로 만든 발표의 제목이 주장을 말합니다. 글만 있는 슬라이드는 구역의 첫 문장이 제목이 되고, 나머지 문장이 요점이 됩니다. 원문은 발표자 메모에 남습니다. 첫 줄이 통째로 굵은 글씨면 그 줄이 제목입니다. 첫 문장이 제목 두 줄에 안 들어가면 전처럼 구역 이름이 제목입니다.
- 읽는 문단이 없는 차트는 표에 적어 둔 '강조한 이유'가 슬라이드 제목이 됩니다.
- 점검이 빈 곁 칸을 세지 않습니다. 곁 메모, 해석, 한 줄 결론, 다음 단계 같은 칸은 비워 둬도 됩니다. 점검은 빈 주 칸(그림, 항목, 표, 수식, 도해, 결론)과 켜 둔 채 비어 있는 요약 줄만 말합니다.
- 긴 목록, 표, 정리는 슬라이드 본문 전체를 씁니다. 곁 칸이 비어 있을 때만 그렇습니다. 이때 곁 칸은 레이아웃 이름 아래의 "곁 메모 넣기"(표는 "읽는 법 넣기", 정리는 "다음 단계 넣기") 버튼으로 넣습니다. 넣으면 배치가 자리를 냅니다.
- 표지의 부제가 두 줄까지 들어갑니다. 페이지의 결론 한 줄이 표지에 나옵니다.
- 두세 줄짜리 제목과 부제는 줄 길이를 고르게 끊습니다. 따옴표나 괄호 안에서는 되도록 끊지 않고, 쉼표 뒤에서 끊는 쪽을 고릅니다. 글자 크기와 줄 수는 그대로입니다. PPTX에서도 같은 자리에서 끊깁니다.
- 연구 이야기 발표의 챕터가 읽는 사람의 언어로 나옵니다(시작, 전환점, 접어 둔 길, 지금). 한 줄을 넘는 받침 줄은 말줄임표로 줄입니다.
- 새 모양 '노트'가 생겼습니다. 앱과 같은 종이색 바탕, 명조 제목, 가는 선입니다. 제목만 명조이고 나머지는 고딕입니다. 모양은 이제 노트, 선명, 논문, 무대, 보고서 다섯입니다.
- 학회·세미나 발표와 랩 미팅 진행 보고가 노트 모양으로 시작합니다. 새 발표, 페이지로 만든 발표, 연구 이야기, AI 발표 요청이 모두 그렇습니다. 서면 보고는 보고서 모양, 논문 소개는 논문 모양 그대로입니다. 이미 만든 발표는 바뀌지 않습니다.
- 새 발표 창에서 모양 다섯이 한 줄에 놓입니다. 휴대폰에서는 창이 길어져서, 닫기와 만들기가 창 아래에 붙어 있습니다. 편집 화면의 '발표 전체'에서는 모양이 세 개씩 두 줄입니다.
- AI 발표 요청 창에 입력한 글이 굵게 보이던 것을 고쳤습니다.
- 머리말이 바닥글과 같은 말을 되풀이하지 않습니다. 페이지로 만든 발표는 발표 제목과 슬라이드의 출처가 같아서, 머리말에서 발표 제목을 뺍니다.
- 데모에서 약 82%와 80%로 어긋나던 숫자를 맞췄습니다.
- AI 지침(쓰기 지침 개정 57): 챕터는 사용자의 언어로 쓴 짧은 명사구입니다. 축과 범례 이름만 짧은 영어입니다. 곁 칸은 채울 말이 없으면 비워 둡니다. 글자 수는 전보다 3자 줄었습니다. 플러그인의 발표 안내에 남아 있던 "발표의 구조는 영어"라는 옛 문장도 고쳤습니다.
- 그림 도우미(research-plot)가 노트 모양을 받습니다: `slide_context("notebook", …)`. 그림 기록(`made.look`)에도 `notebook`을 쓸 수 있습니다.
- 배포: 마이그레이션이 하나 있습니다(`20261112090000_plot_look_notebook`). 이것을 먼저 적용한 뒤 함수 `research-loop-mcp`를 배포하고, `cloudflare` 브랜치와 `v0.111.0` 태그를 올립니다.

## 0.110.0 — 2026-11-12

An AI connected to Research Loop now explains in plain sentences. The writing guide gains a section on how an explanation is followed on one reading, with the same facts written dense and plain in Korean, English, Japanese and French, and a save points out sentences that take two readings. The first call of a session, who_am_i, is about a quarter of its size and says what waits and what comes first. The requests the app writes for an AI now read in each of the four languages.

- AI가 따라 쓸 본보기가 생겼습니다. 쓰기 지침에 `plain` 구역이 생겼고, 같은 내용을 어렵게 쓴 글과 쉽게 쓴 글을 나란히 보여 줍니다. 결과, 원리, 용어를 한 쌍씩 실었습니다. 본보기는 한국어, 영어, 일본어, 프랑스어로 따로 있고, AI는 쓰는 언어의 것만 읽습니다(`get_guide(topic:writing, section:plain-ko)`).
- 쓰는 방법은 아홉 가지입니다. 답을 먼저 말한다. 한 문장에 새 정보는 하나. 글자나 코드가 아니라 하는 일로 부른다. 읽는 사람이 아는 것에서 시작한다. 그래서, 그런데, 왜냐하면으로 잇는다. 한 문장에 숫자는 셋까지. 명사를 쌓지 않고 동사로 말한다. 추상적이면 작은 예를 든다. 쉽게 쓰되 사실은 하나도 빼지 않는다.
- 프로젝트의 작업 지침에 마음에 드는 글을 "이 글의 문체를 따를 것"과 함께 붙여 넣으면, 그 프로젝트에서는 그 글이 기본 본보기보다 앞섭니다.
- AI가 페이지를 저장할 때 한 번에 읽히지 않는 문장이 세 개 이상 새로 들어오면 조언이 붙습니다. 저장은 막지 않습니다. 보는 것은 네 가지입니다. 문장이 180칸을 넘는다(한글만으로 90자). 괄호가 세 쌍 이상이다. 괄호 밖 숫자가 다섯 개 이상이다. 한국어에서 "~의, ~에 대한, ~을 통한" 같은 말이 네 번 이상 이어진다. 접히는 구역, 인용문, 표, 코드, 논문 원고는 보지 않습니다.
- `who_am_i`가 가벼워졌습니다. 진행 중인 프로젝트 8개와 배정 5건이 있는 계정에서 17,597자가 4,628자가 됐습니다. 프로젝트 설명과 보관된 프로젝트는 `list_projects`가, 배정의 진행 메모와 완료 기준은 `get_my_research_tasks`가 줍니다.
- 기다리는 일이 있으면 `who_am_i`가 순서를 한 줄로 말합니다. 대화에서 요청한 일을 먼저 합니다. 메모 질문에는 답합니다. 맡긴 작업과 팀원의 질문은 무엇이 기다리는지 알리고, 시작해도 되는지 묻습니다.
- 앱이 요청 칸에 미리 써 주는 요청문 넷(할 일의 보고서, 연구 트리 최신화, 후속 질문 정리, 이번 주 계획)이 영어, 일본어, 프랑스어 화면에서 그 언어로 나옵니다. 전에는 한국어로 나왔습니다. 보고서 요청문에는 "문장은 plain 지침의 본보기처럼 한 번 읽고 이해되게 쓰세요"를 더했습니다.
- 지침 시험(`npm run guide:eval`)의 요약에 읽기 쉬움 표가 생겼습니다. 페이지와 답변 각각에서 쉬운 문장의 비율과 문장 길이를 보여 줍니다.
- 배포: 마이그레이션은 없습니다. 함수 `research-loop-mcp`를 배포한 뒤 `cloudflare` 브랜치와 `v0.110.0` 태그를 올립니다.

## 0.109.0 — 2026-11-06

Choosing words anywhere now brings the same three actions, Discuss, Memo and Add to basket, and memos work on every research page as in a paper reading. A memo is painted on its words; on a wide page its card stands beside them in the right column, which switches between the outline and the memos, and on a narrow page it opens from the painted words. A memo is kept to yourself or shown to everyone in the project, and can be asked of your own AI, whose answer appears under it; inside ChatGPT or Claude the question goes to the conversation at once.

- 글을 고르면 연구 페이지, 논문 읽기, ChatGPT와 Claude 안 어디서나 토론, 메모, 바구니에 담기가 이 순서로 나옵니다. 토론은 예전의 '토론으로 보내기'입니다. 보기 권한만 있는 사람에게는 메모만 나옵니다. 고른 말을 AI에게 묻는 일은 이제 메모의 'AI에게 묻기'가 맡고, 막대의 'AI에게 맡기기'는 빠졌습니다. 프로젝트 AI에게 일을 맡기는 'AI에게 맡기기'는 위쪽 막대에 그대로 있습니다.
- 모든 연구 페이지에 메모를 남길 수 있습니다. 질문, 방법, 실험, 결과, 노트, 문헌 페이지 어디든 본문 블록의 말을 고르면 됩니다. 제목, 속성 줄, 할 일의 기준은 메모가 붙잡을 블록이 없어 메모가 나오지 않습니다. 메모는 논문처럼 말 위에 칠해지고, 페이지가 고쳐져도 그 말을 다시 찾으며, 말이 사라지면 '자리를 잃은 메모'로 남습니다.
- 넓은 화면에서는 오른쪽 칸 머리가 '이 페이지 / 메모 n' 전환이 됩니다. 메모 쪽에서는 카드가 저마다 제 말 옆에, 위 카드와 겹치지 않게 놓입니다. 목차가 없는 페이지는 메모 칸만 생기고, 한 번 메모가 생기면 그 방문 동안 칸이 남습니다. 어느 쪽을 보는지는 이 기기에 기억되고, 칠한 말을 누르면 메모 쪽으로 돌아와 그 카드를 보여 줍니다.
- 좁은 화면(휴대폰, 참고 창, AI 패널)에서는 칠한 말을 누르면 카드가 그 아래(휴대폰은 아래에서 올라오는 시트)로 뜨고, 페이지 위에 붙은 줄의 '메모 n'이 이 페이지의 메모 목록을 엽니다.
- 공유 설정은 '나만 보기 / 모두와 보기'입니다(페이지와 논문 모두). 모두는 프로젝트 멤버 전원이고, 공유 링크로 보는 사람에게는 메모가 보이지 않습니다. 모두와 보기는 진행 중인 프로젝트의 Owner, Semi-Owner, Editor만 고를 수 있습니다. 논문 읽기 목록은 '다른 사람의 메모 n'을 셉니다.
- 메모에서 'AI에게 묻기'를 누르면 연결한 내 AI가 `list_reading_questions`로 페이지 질문도 함께 받고(질문마다 그 말이 든 문단과 위 제목), `answer_reading_memo`로 메모 밑에 답합니다. 도구 이름은 그대로입니다. AI는 메모로 페이지를 고치지 않고, 고쳐 달라는 질문에는 고칠 말을 답에 적습니다. ChatGPT나 Claude 안에서는 질문이 바로 그 대화로 갑니다.
- 데모에서는 방법 페이지 M1에 김지훈의 모두와 보기 메모(Claude의 답 포함)와 내 메모가 처음부터 있습니다.
- 배포: 마이그레이션 `20261106100000_page_memos` 하나(표 `research_page_memos`, 그 정책과 함수, AI의 두 함수, 프로젝트를 떠날 때와 계정 삭제)를 SQL Editor로 먼저 적용합니다. 그다음 함수 `research-loop-mcp`, 마지막으로 `cloudflare` 브랜치와 `v0.109.0` 태그를 올립니다.

## 0.108.1 — 2026-11-05

On the landing, every method version now takes the same two lines at every width and in every language: the setting it changed where the stages say what they keep, and what its experiment found under it. In 0.108.0 the two shared one line that wrapped where it ran out of room, so in French on a desktop one version's finding sat beside its setting and the next one's under it. Versions stand apart from each other, and neither the caption nor a finding leaves a word alone on its last line.

- 랜딩의 방법 버전이 모든 너비와 언어에서 같은 두 줄이 됩니다. 바꾼 설정은 단계 설명이 시작하는 자리에, 실험에서 나온 것은 그 아래 같은 자리에 놓입니다. 0.108.0에서는 둘이 한 줄을 나눠 쓰다 자리가 모자라면 넘어가서, 프랑스어 1,440px과 한국어 760px에서 어떤 버전은 결과가 설정 옆에, 다음 버전은 아래에 놓였습니다.
- 버전 사이(16px)를 버전 안의 두 줄 사이보다 넓게 띄워 버전 하나가 한 덩어리로 읽힙니다.
- 아래 설명 줄은 두 줄이 되면 길이를 맞추고(영어에서 'found.'가 혼자 남았습니다), 넘어가는 결과는 낱말 하나만 내려보내지 않습니다(휴대폰 영어의 'models').
- 휴대폰에서 첫 버전 위의 세로선이 위 칸의 선을 4px 넘던 것을 맞췄습니다.
- 배포: 마이그레이션은 없습니다. 함수 `research-loop-mcp`를 다시 올린 뒤(버전을 알립니다) `cloudflare` 브랜치와 `v0.108.1` 태그를 올립니다. 0.108.0은 따로 배포하지 않습니다(0.108.1에 들어 있습니다).

## 0.108.0 — 2026-11-05

The landing no longer draws the brand's loop between method and experiment. In its place, on the ledger's own columns, the example project's method versions read from oldest to current, each with the setting it changed and what its experiment found, and a caption says that versions keep both. The loop's drawing, its moving dot and their code are gone, and the first screen is 337 bytes lighter.

- 랜딩의 '연구 과정'에서 3(연구 방법 고안)과 4(실험 및 방법 고도화) 사이에 있던 무한대 그림을 뺐습니다.
- 그 자리에 예시 프로젝트(평가 신뢰도)의 방법 버전이 표의 칸에 맞춰 오래된 것부터 나옵니다. 버전마다 바꾼 설정과 실험에서 나온 것이 있고, 지금 버전은 표시가 채워져 있습니다: `order: fixed` 순서를 바꾸자 선택의 14%가 뒤집힘, `calibration: position` 다른 평가 모델에서 재현되지 않아 폐기, `order: shuffle × 3` 반복 평가에서 선택이 안정되는지 보는 중.
- 아래 한 줄: '방법과 실험은 필요한 만큼 오갑니다. 버전마다 바꾼 것과 실험 결과가 남습니다.' 휴대폰에서는 이름, 설정, 결과가 차례로 쌓입니다.
- 무한대의 도형, 돌던 점, 그 코드와 스타일이 빠져 첫 화면이 337B 가벼워졌습니다. 로고는 그대로입니다.
- 배포: 마이그레이션은 없습니다. 함수 `research-loop-mcp`를 다시 올린 뒤(버전을 알립니다) `cloudflare` 브랜치와 `v0.108.0` 태그를 올립니다.

## 0.107.0 — 2026-11-05

Experiment modules, from the owner's pull request: a module keeps setup versions that never change, and each experiment records the setup it ran with. A setup page now shows what changed from the version before, line by line with the moved words marked; a module page is the history of its versions, each with what changed and how many experiments ran on it. Saving a version makes it current in one press. An experiment's head names its module and setup, the experiments list opens on every setup, and the brief lists modules for an AI.

- 실험 모듈(소유자의 PR): 모듈은 설정 버전을 모아 두고, 저장한 설정은 바뀌지 않으며, 실험은 돌린 모듈과 설정을 기록합니다. 현재 설정은 모듈의 포인터 하나가 정하고, 이름이나 날짜로 짐작하지 않습니다. 브라우저, MCP 서버, DB 트리거가 같은 규칙을 지킵니다. 팀 공간에는 원문을 열 때까지 남는 받은 소식과 '함께 만들기'(발표 함께 만들기, 이번 주 공유)가 생겼습니다.
- 바뀐 것: 설정 버전 페이지가 바로 앞 버전과 줄마다 비교합니다. 값이 바뀐 줄은 옛 값에 취소선, 새 값에 형광펜을 긋고, 더하거나 지운 줄은 +와 −로 표시합니다. 바뀌지 않은 줄이 둘 이상 이어지면 '같은 줄 N개'로 접습니다. YAML, JSON, TOML, 명령줄 옵션의 키를 읽고, 맨 위 한 줄로 요약합니다(앞 버전 v1: allocation uniform → layerwise, rescore_every 4 → 16).
- 모듈 페이지: 목적, 현재 설정과 그 조건, 버전 기록 순입니다. 버전마다 앞 버전과 바뀐 것과 그 설정으로 한 실험 수가 나오고, 실험 수를 누르면 그 설정의 실험 목록이 열립니다. 버전이 없는 모듈은 '첫 설정 버전 만들기'가 주 동작입니다.
- 새 설정 버전은 현재 설정의 조건에서 시작하고, 저장하면 바로 현재 설정이 됩니다(상자를 끄면 그대로 둡니다). 그사이 다른 사람이 현재 설정을 바꿨다면 버전만 저장하고 그렇게 알려 줍니다.
- 실험과 설정 버전 페이지의 머리 자리 줄에 모듈이 나옵니다(모듈 KV 예산 배분 실험 v1 현재는 v2). 정보의 속성에서 같은 것을 되풀이하지 않습니다.
- 실험 목록은 '모든 설정'으로 열립니다. 전에는 '현재 설정만'으로 열려 8개 중 1개만 보였습니다. 모듈 아래의 행은 모듈 이름을 빼고, 이전 설정으로 돌린 실험이면 '이전 설정'이라고 씁니다.
- 모듈과 설정 버전은 노트 목록, 노트 분류, 이전글/다음글, 미분류 수에서 빠집니다. 모듈이 정리합니다.
- AI: get_research_brief가 프로젝트의 모듈(8개까지, 현재 설정과 버전 수)과 실험을 모듈에 묶는 법을 한 문장으로 줍니다. 모듈이 없는 프로젝트의 브리핑은 그대로입니다.
- 배포: 마이그레이션 `20261104075011_research_modules_and_setup_versions`를 먼저 적용합니다(0.106.0의 `20261104070000_table_chart_baseline`을 아직 적용하지 않았다면 그것부터). 그다음 함수 `research-loop-mcp`, `cloudflare` 브랜치와 `v0.107.0` 태그를 올립니다.

## 0.106.0 — 2026-11-04

Pages an AI writes now read as reports. The server holds them to a reading budget by type (a result page is about five screens), few tables, a chart for a numeric comparison, no run details or generic caution in the text, and Korean spaced around numbers and Latin terms; complete tables go under a folded 부록 or on linked pages, and a page already too long may shrink but not grow. A chart can draw differences from a baseline. The writing guide (revision 55) gives a results page its shape; a page read in outline says what to repair, and the brief lists experiments to tidy.

- 보고서 분량: AI가 쓰는 페이지의 펼친 글을 유형별로 셉니다(한글 1자 = 2칸). 분석 12,000칸(한글 약 6,000자, 데스크톱 약 5화면), 실험 16,000칸, 질문 12,000칸, 방법론·데이터셋 16,000칸, 주장·가설·결정 8,000칸, 노트 24,000칸입니다. 넘으면 저장하지 않고 '결론·핵심 그림·판단 근거는 본문에, 전체 표·조건별 세부·예시는 맨 끝 ## 부록이나 별도 페이지로' 옮기라고 안내합니다. 이미 넘친 페이지는 줄이는 수정만 받습니다. 문헌, 논문 구성, 리뷰 쟁점, 할 일, 마감 페이지와 '논문'·'Rebuttal' 분류의 노트는 분량을 세지 않습니다.
- ## 부록: '부록'이나 'Appendix'로 시작하는 큰 제목 아래는 ## 재현 정보처럼 접혀 보입니다. 접힌 부분은 60,000칸까지이고, 그보다 많으면 별도 페이지로 나눕니다.
- 표와 그림: 분석 페이지는 펼친 표 4개, 실험 페이지는 6개까지입니다. 그림 없는 표는 15행까지입니다. 숫자를 비교하는 표가 있는 분석 페이지에는 그림이 하나는 있어야 합니다.
- 경로·잡 번호·커밋 해시: 분석·실험 페이지 본문(표 칸과 캡션 포함, 코드 블록 제외)에 쓰면 저장하지 않고 ## 재현 정보나 구현 확인 보고로 보냅니다. 지금까지는 조언이었습니다.
- 판에 박힌 단서 문장('해석에 주의가 필요하다', '추가 검증이 필요하다' 같은)은 분석·실험·주장 페이지에 세 문장까지입니다. 구체적인 한계는 세지 않습니다.
- 소수 넷째 자리까지 쓴 숫자가 새 글에 셋 이상이면 반올림하라고 조언만 합니다. 화학처럼 그 정밀도가 맞는 분야가 있어 막지 않습니다.
- 띄어쓰기: '정확도는0.53'처럼 숫자·영문에 붙여 쓴 것과 'SCROLLS 의'처럼 조사를 떼어 쓴 것을 거절합니다. 페이지 본문과 모든 짧은 칸에 해당하고, 고칠 자리와 고친 모양을 함께 알려 줍니다. '제1저자'와 한 번 쓴 '실험2'는 통과합니다.
- 거절 문구는 함께 걸린 다른 문제도 알려 줘서 한 번에 고치게 합니다. 사람이 앱에서 쓰는 글은 검사하지 않습니다.
- 기준 대비 차이 그림: 표 그림에 '기준'(열이나 가로축 값)을 정하면 선·막대·점 그림이 나머지를 기준과의 차이로 그립니다. 0선이 기준이고 세로축 제목이 그것을 말합니다(Full 대비 차이 (%p)). %는 %p가 되고 표는 원래 값을 그대로 둡니다. 가리키면 값과 차이가 함께 보이고, 슬라이드에서는 'Ours − Baseline'처럼 이름이 붙습니다. 페이지 편집기의 그림 설정에 '기준'이 생겼습니다.
- AI 지침 55판: 분석 페이지는 5화면 이내이고, 본문에는 핵심 그림 하나, 판단 근거, 한계 하나를 둡니다. 전체 표·조건별 세부·예시는 ## 부록이나 별도 페이지로 갑니다. 숫자는 퍼짐이 허락하는 만큼(보통 유효숫자 셋) 반올림합니다. 판단 보류는 데이터가 예측을 검증할 수 없을 때만 쓰고, 효과가 예측보다 작으면 '예측과 다름'입니다. 한국어 띄어쓰기 규칙도 한 줄 넣었습니다.
- 고칠 거리: AI가 페이지를 outline으로 열면 무엇을 어디서 어떻게 고칠지 함께 받습니다. 브리핑에는 14일 넘게 멈춘 실행 중 실험, 질문에 이어지지 않은 실행 중 실험, 예측 없는 실험이 나옵니다. 예측 없이 실험을 만들거나 실행으로 바꾸면 예측부터 쓰라고 조언합니다.
- 화면: 연구 이야기 덱의 제목·라벨·기록 종류가 한국어입니다(챕터는 영어 그대로). 휴대폰에서 제목 줄이 '·'로 시작하지 않습니다. 연구 트리 줄이 페이지 제목을 되풀이하지 않습니다. 홈의 작업 막대가 '다른 질문' 대신 질문마다 이름(RQ2 같은 코드나 앞 낱말)을 씁니다.
- 배포: 마이그레이션 하나(`20261104070000_table_chart_baseline`)를 먼저 적용하고, 함수 `research-loop-mcp`를 올린 뒤 `cloudflare` 브랜치와 `v0.106.0` 태그를 올립니다.

## 0.105.1 — 2026-11-03

Every CI job now names its Ubuntu image. GitHub is moving `ubuntu-latest` to Ubuntu 26.04, where the Playwright this repository uses installs no Chromium, so 0.105.0's checks stopped before its browser tests ran and nothing shipped. The jobs run on `ubuntu-24.04`, and the app is 0.105.0's.

- CI: GitHub이 `ubuntu-latest`를 Ubuntu 26.04로 옮기는 중이라(2026-10-19~11-19), v0.105.0 태그의 브라우저 검사가 26.04 기계를 받았고 Playwright 1.56.0이 거기에 Chromium을 설치하지 못해 멈췄습니다. 네 검사가 모두 통과해야 배포되므로 웹사이트도 플러그인도 올라가지 않았습니다.
- 이제 모든 작업이 `ubuntu-24.04`에서 돕니다. 브라우저 테스트가 만들어지고 마지막으로 통과한 이미지입니다. 다른 이미지로 바뀌면 `scripts/workflows.test.mjs`가 실패합니다. 26.04로는 그곳을 지원하는 Playwright로 올리고 브라우저 테스트를 통과한 뒤에 옮깁니다.
- 앱 코드는 0.105.0과 같고 버전 번호만 바뀝니다.
- 배포: 마이그레이션은 없습니다. 함수 `research-loop-mcp`를 다시 올린 뒤(버전을 알립니다) `cloudflare` 브랜치와 `v0.105.1` 태그를 올립니다. `v0.105.0` 태그와 실패한 실행은 그대로 둡니다.

## 0.105.0 — 2026-11-02

A research page shows its bottom line at a glance: its head is the title, one line of status, author and date, and one line naming the question it answers and its line in the research tree, each fact said once, with no tags above the title. The front page explains again, as it did in 0.102.0. And a field an AI writes keeps its spaces: text whose spaces were taken out to fit a limit is refused, and the AI is told to cut words instead. A sign-in that fails keeps what was typed into it.

- 기록 페이지: 제목 위 태그 줄(프로젝트, 종류, 상태)을 없앴습니다. 종류는 상단 막대가 말하고, 프로젝트는 프로젝트 첫 화면에서 열었을 때 막대가 말합니다. 그 밖의 곳에서 열면 아래 줄 맨 앞에 프로젝트의 색 표와 짧은 이름이 붙습니다.
- 제목 아래 두 줄: 첫 줄은 상태, 작성자, 날짜(올해면 연도 없이), 마지막 수정입니다. 상태는 색 있는 낱말이고, 편집자는 그 자리에서 바꿉니다. 둘째 줄은 '답하는 질문'과 '연구 트리'의 가지입니다. 질문 제목은 잘리지 않고 줄을 바꾸고, 가지 이름을 누르면 트리가 열립니다.
- 판정은 한 번: 질문 줄의 '예측대로/판단 보류'를 빼고 핵심 결론의 판정만 남겼습니다. 같은 판단을 두 번 쓴 것이었습니다.
- 휴대폰에서 데모 분석 페이지의 결론이 화면 위 468px에서 354px로 올라왔습니다. 공유 페이지의 머리도 같은 모양입니다.
- 랜딩: 0.103.0에서 뺀 설명을 되살렸습니다. 히어로의 두 번째 문장, 단계를 따라 움직이는 도해, 섹션 제목 아래 문장, 연구 트리 창과 단계 설명, 순환 아래 문장, 수식 창, AI가 사람에게 묻는 칸, 예시마다의 캡션입니다. 0.104.0의 고리 그림은 그대로입니다.
- 띄어쓰기: AI가 쓰는 짧은 칸(제목, 핵심 결론의 세 문장, 질문 노트, 결과의 의미, 예측, 완료 기준)에 띄어쓰기 없이 한글이 15음절 이상 이어지면 서버가 저장하지 않고, 띄어쓰기를 지키고 단어를 줄이라고 안내합니다. 한도는 지금처럼 띄어쓰기를 셉니다. AI 지침 54판에도 한 줄 넣었습니다. 사람이 앱에서 쓰는 글은 검사하지 않습니다.
- 고친 것: 로그인에 실패하면 이메일과 비밀번호 칸이 비던 문제를 고쳤습니다. 첫 화면, 작업 공간의 로그인 화면, AI 연결의 로그인 화면 모두 입력한 내용이 그대로 남습니다.
- 고친 것: ChatGPT·Claude 패널의 로그인 화면에서 패널이 다 뜨기 전에 이름을 입력하면 뒷글자가 사라질 수 있었습니다. 패널이 자리를 잡는 순간에도 입력하던 칸과 커서가 그대로 남습니다.
- 배포: 마이그레이션은 없습니다. 함수 `research-loop-mcp`를 올린 뒤 `cloudflare` 브랜치와 `v0.105.0` 태그를 올립니다.

## 0.104.0 — 2026-11-02

The loop on the front page is drawn the way the brand mark is built: the curve at its own proportions, one teal ribbon passing over itself at the crossing, and the mark's dot going round it at a steady pace, resting in its place for readers who ask for reduced motion. The two stages it joins stand under their lobes.

- 무한대: 로고 곡선을 늘이지 않고 제 비율로 그립니다. 브랜드 청록 한 가닥이고, 교차점에서 오른쪽 고리 위에서 왼쪽 고리 아래로 가는 가닥이 다른 가닥 위로 지나갑니다. 방법 색과 실험 색은 그림에서 뺐습니다.
- 점: 흰 바탕에 테두리를 두른 점 대신 로고의 점이 선을 끊고 앉아, 한 바퀴 12초의 일정한 속도로 돕니다. 화면에 보일 때만 움직이고, 움직임 줄이기 설정이면 로고 속 자리에 멈춰 있습니다.
- 단계 이름: '3 연구 방법 고안'과 '4 실험 및 방법 고도화'가 각 고리 아래 가운데에 놓입니다. 브랜드 지침대로 로고 안에는 글을 넣지 않고, 휴대폰과 데스크톱이 같은 배치입니다.
- 크기: 첫 화면 스타일 −154B, 스크립트 +48B(gzip). 고리의 기하는 테스트가 계산해 상수로 둡니다.
- 배포: 마이그레이션은 없고 패널 코드도 그대로입니다. Mac의 `cloudflare`가 아직 0.99.1이면 0.103.0과 같은 순서로 함수 `research-loop-mcp`를 올린 뒤 `cloudflare` 브랜치와 `v0.104.0` 태그를 올립니다.

## 0.103.0 — 2026-11-01

The front page says less. Its sections are a heading and a picture each, with no explaining sentence under the heading, and its examples show the screens without their manuals: the opening figure is one still picture, the research path is the stages and the loop, and the figures are a table, its chart and one typeset formula. The page shows about a third of the words it did, and loads less script.

- 섹션: 'AI 검토', '연구 과정', '일정', '그림과 수식'의 제목 아래 설명 문장을 뺐습니다. 앱이 지키는 '제목 아래 설명 문장을 두지 않는다'를 랜딩도 지킵니다. 첫 화면 소개는 한 문장입니다("Claude Code, Codex, ChatGPT가 질문과 실험, 결과를 페이지로 남깁니다.").
- 첫 화면의 도해: 단계 버튼, 단계 설명, "그림을 눌러도 넘어갑니다", 자동 재생을 빼고 모든 부품이 그려진 그림 한 장으로 둡니다. 단계 설명은 화면 읽기 프로그램이 읽는 개요에 남습니다.
- 예시 창: AI 창은 검토할 변경과 연결된 AI 둘만 둡니다(사람에게 묻는 질문 칸을 뺐습니다). 연구 과정에서는 연구 트리 창과 단계별 설명, 순환 아래 문장을 뺐습니다. 일정은 날짜별 요약줄과 '이번 주 배분' 제목을 뺐습니다. 그림과 수식은 창 하나로, 표와 그래프 아래에 수식 한 줄만 둡니다(기호 풀이, 유도 과정, 슬라이더 창을 뺐습니다).
- 캡션: 예시마다 '가상 데이터' 한 마디만 둡니다.
- 글의 양: 보이는 글이 1,977자에서 689자가 됐습니다(공백, 그림 속 글자, 수식 제외). 800자를 넘으면 테스트가 실패하고, 규칙은 DESIGN.md에 적었습니다.
- 크기: 랜딩이 불러오는 스크립트가 199.0KB에서 167.4KB로 줄었습니다(gzip, 42개 → 33개 파일). 첫 화면 스타일 −468B, 번역 파일은 언어마다 약 1.5KB 줄었습니다. 패널은 −40B입니다.
- 배포: 마이그레이션은 없습니다. 패널의 도해와 수식 코드가 바뀌었으므로 함수 `research-loop-mcp`를 다시 올린 뒤 `cloudflare` 브랜치와 `v0.103.0` 태그를 올립니다.

## 0.102.0 — 2026-11-01

The front page shows the loop it is named for. The headline is larger, the example page opens on its whole figure with the conclusion in focus, and between the stages of research the brand's own loop is drawn with method and experiment in its two lobes. The section that says AI changes are reviewed now comes right after the opening, every lede runs to its column and every example window ends on the same edge.

- 첫 화면: 제목이 48px에서 64px이 되고, 소개 문장은 19px 두 줄입니다.
- 예시의 첫 상태: 히어로의 도해가 마지막 단계(부품이 모두 그려지고 결론의 14%에 초점)에서 시작합니다. 그다음 1단계부터 돌고, 마지막 단계는 두 배 오래 머뭅니다. 움직임 줄이기 설정이면 전체 그림에 머뭅니다.
- 순환 장면: 연구 단계 목록의 2.2와 5 사이에 브랜드 로고의 ∞ 곡선을 그립니다. 3 연구 방법 고안은 왼쪽 고리(방법 색), 4 실험 및 방법 고도화는 오른쪽 고리(실험 색)에 있고, 작은 점이 고리를 돕니다. 아래 13px 각주는 없앴습니다.
- 순서: 히어로 다음이 'AI의 변경은 검토를 거쳐 반영됩니다'입니다. 그 뒤로 연구 과정, 일정, 그림과 수식이 옵니다. AI 예시 창은 검토할 변경이 맨 위입니다.
- 글 폭과 가장자리: 섹션 소개 문장이 칸 폭(약 20자)까지 씁니다. AI 예시 창의 폭 제한을 없애 모든 예시 창의 오른쪽 끝을 맞췄습니다.
- 크기: 첫 화면 스타일 +218B, 스크립트 +556B(gzip). 패널은 +35B입니다.
- 배포: 마이그레이션은 없습니다. 패널의 도해 코드가 바뀌었으므로 함수 `research-loop-mcp`를 다시 올린 뒤 `cloudflare` 브랜치와 `v0.102.0` 태그를 올립니다.

## 0.101.0 — 2026-11-01

Decks say their message. A figure made from a page takes the first sentence of the words that read it as its title, and the studio asks for one where a slide only names its chapter. A list or a table with nothing beside it runs the slide's width instead of keeping an empty column, and new decks are the brand's green. On the presentations page a draft's captions keep their titles, and the presenter's index reads as a table of contents.

- 그림 슬라이드의 제목: 페이지로 만든 발표에서 그림(차트, 표, 플롯, 이미지, 도해)을 읽어 주는 문단이 있으면, 그 문단의 첫 문장이 슬라이드 제목이 됩니다. 마침표는 떼고, 제목 두 줄에 들어갈 때만입니다. 나머지 문장은 전처럼 그림 옆이나 아래에 남고, 페이지의 소제목은 슬라이드의 챕터로 남습니다. 예시 페이지 R1의 변화량 차트는 '현상' 대신 '잃은 22%p 중 18%p를 회복했다'가 제목입니다. 물음표는 그대로 두고, '2.6%p', 'e.g.', 따옴표 안의 마침표에서는 문장을 자르지 않습니다. 글이 없는 그림, 목록으로 읽는 그림, 수식, 두 줄을 넘는 문장은 소제목을 그대로 씁니다.
- 점검: 그림 슬라이드의 제목이 챕터 이름과 같으면 점검에 '제목이 챕터 이름과 같습니다. 그림이 말하는 것을 한 문장으로 쓰세요.'가 뜹니다. 조언이라 저장과 내보내기를 막지 않고, 제목을 바꾸면 사라집니다.
- 빈 칸: 목록의 곁 메모, 그림과 표의 해석, 수식의 기호 풀이처럼 내용 옆 칸이 비어 있으면, 글자를 줄이지 않고 들어가는 배치 가운데 빈 칸이 옆에 남지 않는 것을 고릅니다. 곁 메모가 없는 목록은 슬라이드 폭을 다 씁니다. 글자를 줄여야만 넓게 들어가는 긴 목록은 그대로 둡니다. 스튜디오, 발표 화면, 썸네일, PPTX가 모두 같습니다. 빈 칸에 글을 쓰면 다시 옆으로 옵니다.
- 색: 선명 모양의 강조색이 브랜드 초록(#1D7568), 파랑(#2457D6), 빨강, 보라 순서가 됐습니다. 페이지, 연구 흐름, 갤러리, AI 요청으로 새로 만드는 발표가 모두 초록이고, 플러그인의 그림 도우미도 강조 계열을 초록으로 그립니다. 이미 저장한 발표는 저장한 색을 지킵니다. 두 번째 초록(#0E7C66)은 목록에서 빠졌고, 그 색으로 이미 맡긴 AI 요청은 그대로 읽어 그 색으로 펼칩니다.
- 캡션과 목차: 발표 페이지에서 연구 흐름으로 만들 초안의 캡션은 번호와 제목뿐이고 제목이 두 줄까지 보입니다. 챕터 이름은 그 챕터의 첫 슬라이드 위에 한 번만 씁니다. 발표 화면의 목차는 챕터를 제목처럼 한 번 쓰고 그 아래에 슬라이드를 놓습니다. 슬라이드 제목이 모두 챕터 이름과 같으면 챕터 제목은 생략합니다.
- 발표 화면 버튼: 스튜디오에서 발표할 때 버튼을 가리키면 앱의 바탕색이 깔려, 다크 모드에서는 흰 발표 위에 어두운 상자가 생겼습니다. 이제 버튼은 발표의 강조색으로 바뀝니다.
- 속도: 그림마다 제목이 두 줄에 들어가는지 볼 때 슬라이드 전체를 배치하던 것을 제목만 재도록 바꿨습니다. 그림마다 해석 문단이 있는 250블록 페이지가 17.8ms에서 9.7ms가 됩니다.
- 크기: 첫 화면은 그대로입니다. 스튜디오, 발표 화면, 발표 페이지와 배치 모듈이 gzip으로 합쳐서 약 0.85KB 늘었습니다. 패널은 그대로입니다.
- 배포: 마이그레이션은 없습니다. 패널이 발표의 모양을 그리므로 함수 `research-loop-mcp`를 다시 올린 뒤 `cloudflare` 브랜치와 `v0.101.0` 태그를 올립니다.

## 0.100.0 — 2026-11-01

Reading gets a floor. No word is smaller than 13px, Korean words no longer break between syllables in answers, lists of facts and tables, and the faintest ink is kept off words. A result page leads with its bottom line at 23px, references to records read as underlined text, tags lose their borders, and text actions are teal with a real target. The row to look at now is one strength of yellow everywhere, the home's side column follows as you scroll, and a page's bar keeps one line on a phone.

- 글자 크기: 가장 작은 글자가 12px에서 13px이 됐습니다. 라벨, 보조 줄, 배지 숫자가 한 단계를 같이 쓰기 때문에 앱, 발표 스튜디오의 도구 글자, AI 앱 안 패널의 12px 낱말이 한꺼번에 13px이 됩니다. 한글 음절은 획이 많아서 12px이면 보통 화면에서 획이 붙습니다. 그 위 단계(14, 16, 19, 23, 28px)는 그대로입니다. 안내, 약관, 개인정보 페이지의 12px 낱말도 13px입니다.
- 낱말 끊김: 홈과 연구 흐름의 답이 '회/복', '분/을'처럼 음절 사이에서 끊기던 것을 고쳤습니다. 낱말을 지키는 규칙이 제목, 문단, 목록에만 있었는데 이제 정의 목록, 인용, 그림 설명, 표 칸에도 적용됩니다.
- 옅은 글자: 가장 옅은 잉크(3.2:1)는 비활성 컨트롤과 구분 기호에만 씁니다. 회차 번호, 예측과 결과 해석의 빈 줄, 연구 기록 목록의 추가 버튼은 한 단계 진한 잉크(5.5:1)로 바꿨습니다.
- 결과 페이지: 핵심 결론이 제목 다음으로 큰 문장입니다(23px, 연구 세리프). 그 위의 '답하는 질문'과 '연구 트리'는 상자 없이 한 줄씩 읽힙니다.
- 작은 것은 두 모양: 다른 기록을 가리키는 참조(결론의 근거, 답하는 질문, 홈의 가설과 방법, 실행 줄, 문단의 참조)는 글입니다. 유형은 그 색으로, 제목은 가는 밑줄로 쓰고 가리키면 밑줄이 진해집니다. 누르는 자리는 28px, 터치 화면에서는 44px입니다. 상태, 유형, 직위, AI 표시 같은 태그는 테두리 없는 옅은 알약입니다.
- 글로 된 동작: 초록 편집, 할 일 전체, 모두 확인, 목표 수정, 다시 배치가 회색 라벨처럼 보였습니다. 이제 청록이고, 높이 32px(터치 화면 44px)에 가리키면 바탕이 깔립니다.
- 노란 띠: 지금 볼 하나를 표시하는 행(홈의 다음 할 일, 연구 흐름의 진행 중 단계, 나에게 온 질문과 구현 확인, 구현 지도에서 연 문장)이 모두 같은 세기입니다. 형광펜 55%, 가리키면 80%이고 옆 띠는 없습니다. 전에는 홈의 띠가 형광펜 그대로라 첫 화면에서 가장 시끄러웠고, 협업 목록은 32%에 3px 띠였습니다. 낱말 안의 표시(바뀐 글, 코드 줄, '내가 답할 차례')는 그대로입니다. 할 일의 눌린 필터는 노랑 대신 회색 바탕입니다.
- 홈의 오른쪽 칸: 두 칸이 들어가는 넓은 화면에서 이번 주, 다른 마감, AI에게 맡긴 작업이 스크롤을 따라옵니다. 칸이 창보다 길면 그 칸만 따로 스크롤됩니다.
- 작은 것들: 왼쪽 색인의 '약관 변경 안내' 밑줄을 없앴습니다. 안내, 약관, 개인정보 페이지가 사이트와 같은 로고를 씁니다. 휴대폰에서 페이지 위 막대가 한 줄을 지킵니다. 돌아가는 곳 이름이 줄어들고(화면 읽기 프로그램에는 전체 이름), 페이지 이름은 온전히 보입니다. 서지정보에서 아직 없는 링크와 저자는 작은 회색 '미등록'으로 보입니다.
- 크기: 첫 화면의 스타일이 gzip으로 약 0.5KB 늘었습니다. 패널과 논문 읽기는 거의 그대로입니다.
- 배포: 마이그레이션은 없습니다. 패널의 글자 크기가 바뀌었으므로 함수 `research-loop-mcp`를 다시 올린 뒤 `cloudflare` 브랜치와 `v0.100.0` 태그를 올립니다.

## 0.99.1 — 2026-10-31

A security check. Research Loop runs no PHP, so PHP2Shell does not reach it. The MCP server moves to SDK 2.3.1 and zod 4.6.7, takes one JSON-RPC request per HTTP request and at most 25,000 elements in a tool call's arguments, so an oversized request is refused in a line instead of costing the function hundreds of megabytes. The site takes markdown-it 15.0.3 against a page built to freeze the tab that opens it, and next, vite and vitest take their fixes. npm audit finds nothing in production dependencies.

- PHP: 코드, 의존성, 호스팅 어디에도 PHP가 없습니다. 사이트는 Cloudflare Workers(vinext), 서버 함수는 Supabase Edge Functions(Deno), DB는 Supabase Postgres입니다. PHP2Shell(CVE-2026-109618, CVE-2026-109619)은 해당이 없습니다. 저장소에 비밀 값도 없습니다. `.env` 파일은 `.env.example`만 추적합니다.
- MCP 서버: `@modelcontextprotocol/server` 2.0.0 → 2.3.1, zod 4.5.4 → 4.6.7. 전에는 로그인한 계정이면 요청 하나에 메시지 12,000개를 실어 함수를 14초 붙잡거나, 잘못된 인자 30만 개(586KB)로 응답 18MB와 메모리 404MB를 쓰게 할 수 있었습니다. 함수 하나의 메모리 한도는 256MB입니다. 이제 HTTP 요청 하나에는 JSON-RPC 요청이 하나만 들어갑니다. 속도 제한이 HTTP 요청을 세기 때문입니다. 알림은 함께 실을 수 있고 모두 합쳐 100개까지입니다. 도구 호출 인자는 원소 25,000개까지입니다(`MAX_TOOL_INPUT_ELEMENTS`). 위의 두 요청은 이제 9–50ms 만에 한 줄로 거절됩니다. 표 다섯 개가 가득 찬 250블록 페이지(원소 22,112개)도 들어갑니다. `manage-agent-keys`도 zod 4.6.7을 씁니다.
- 웹: next 16.4.3, markdown-it 15.0.3, vite 8.2.4, vitest 4.1.12로 올렸습니다. zod 4.6.7, MCP client·core 2.4.0, xmldom 0.9.12(speech-rule-engine 4.1.5), source-map-js 1.2.2, fast-uri 3.1.9는 범위 안에서 따라 올라갑니다. next는 사이트에 배포되지 않습니다(vinext가 자체 런타임으로 돌립니다). 그래도 올려서 치명 등급 경고를 없앴습니다. markdown-it은 페이지에 넣은 링크 참조 정의 하나로 그 페이지를 여는 탭이 멈추던 문제를 고쳤습니다. 패널은 새 패키지로 다시 빌드했습니다.
- 남긴 것: Cloudflare 개발 도구(wrangler, miniflare, undici, sharp, `@cloudflare/vite-plugin`)는 고친 판이 나온 지 며칠 안 된 베타라 다음 릴리스에서 올립니다. 개발 기기와 빌드에서만 돌고 배포된 Worker에는 들어가지 않습니다. vinext의 `@vercel/og`·satori는 쓰지 않는 OG 이미지 기능입니다. `npm audit`는 19건에서 8건으로, 운영 의존성은 0건입니다.
- 테스트: `request_limits.test.ts`는 요청 수와 인자 원소 상한을 확인하고, `dependencyFloors.test.ts`는 고친 판보다 낮은 버전이 다시 들어오면 실패합니다.
- 배포: 마이그레이션은 없습니다. 함수 `research-loop-mcp`와 `manage-agent-keys`를 올린 뒤 `cloudflare` 브랜치와 `v0.99.1` 태그를 올립니다.

## 0.99.0 — 2026-10-30

A paper reading's plain explanations now fold under their paragraph. Each is one line hung from the paragraph by a hairline, with the paper's paragraph sign and its name; pressing it opens the explanation as an inset commentary in a bracket of the same line, and pointing at it lights the paragraph it explains. The View panel can keep them all open on this device, one opened stays open when the meanings or the language change, and only open ones print. Nothing in the database or the AI's tools changes.

- 접힌 한 줄: 쉬운 설명은 처음에 그 문단 아래 한 줄로 접혀 있습니다. 문단 바로 아래에서 가는 선이 내려와 꺾여 '¶ 쉬운 설명'으로 들어갑니다. ¶는 논문 글꼴입니다. 누르거나 Enter·Space로 펼치고, 다시 누르면 접힙니다. 다른 언어 화면에서는 하나를 가리키는 이름(Plain explanation, やさしい解説, Explication simple)입니다.
- 어느 문단의 것인지: 선이 위 문단에 매달려 있어 이름표가 다음 블록의 제목으로 읽히지 않습니다. 이름표나 펼친 글을 가리키면, 또는 키보드로 닿으면 그 문단이 옅은 청록으로 밝아지고 선도 청록이 됩니다. 가리켜서 밝히는 것은 포인터가 떠 있을 수 있는 화면에서만입니다. 휴대폰에서 누른 뒤 밝힘이 남지 않게 했습니다.
- 학문적인 꼴: 청록 상자를 없앴습니다. 펼친 글은 이름표 아래에 들여 쓰고(넓은 화면은 양쪽, 600px 이하는 왼쪽만), 같은 가는 선이 글 왼쪽을 따라 내려가 마지막 줄 아래에서 안으로 꺾여 괄호처럼 묶습니다. 글꼴, 크기, 색은 그대로입니다.
- 펼쳐 두기: 보기 판의 쉬운 설명 줄 아래 확인란입니다. 켜면 지금 읽기의 설명이 모두 펼쳐지고, 이 기기에서 여는 읽기도 펼쳐진 채 그려집니다. 끄면 모두 접힙니다. 층이 꺼져 있으면 흐려집니다. 판의 견본은 꺾인 선과 ¶입니다.
- 읽는 동안: 뜻을 켜고 끄거나 풀이 언어를 바꿔 읽기를 다시 그려도, 하나씩 펼치고 접은 것이 그대로입니다.
- 움직임과 인쇄: 지원하는 브라우저(Chrome 131 이상)에서는 220ms 동안 부드럽게 열리고 닫히며 여백 설명이 따라옵니다. 다른 브라우저와 동작 줄이기 설정에서는 바로 열립니다. 인쇄하면 펼친 것만 나옵니다. 초록의 설명은 문단과 같은 거리에 매달리고, 층을 끄면 초록 아래 여백이 그대로입니다.
- 크기: 읽기 화면의 스크립트와 스타일이 gzip으로 합쳐 1.05KB 늘었습니다.
- 배포: 마이그레이션은 없습니다. 서버의 동작은 그대로지만, MCP 서버와 그 패널이 0.99.0을 보고하도록 `research-loop-mcp`를 다시 올리고, `cloudflare` 브랜치와 `v0.99.0` 태그를 올립니다. `shared-page`는 바뀌지 않았습니다.

## 0.98.1 — 2026-10-30

Research Loop costs an AI less on every call. The tool list it carries every turn is a fifth smaller (3,992 to 3,187 tokens for Claude): two tools most turns never use now sit one describe_tools call away, and sentences said elsewhere left the descriptions. The project's work instructions come once, from get_project_instructions; other reads say which revision is current instead of repeating the text (286 tokens saved per read for a 485-character instruction). who_am_i says each rule and each role's capabilities once (591 to 379 tokens). Nothing in the database changes.

- 매 걸음 도구 목록: Claude 기준 17,688자(3,992토큰)에서 14,055자(3,187토큰)로, ChatGPT 기준 17,894자에서 14,261자로 줄었습니다(20%). `record_result_meaning`은 `questions` 그룹으로, `report_implementation`은 `projects` 그룹으로 갔습니다. `describe_tools`의 목차가 두 이름을 매번 보이고, 접속 지침의 마무리 줄이 두 도구를 부릅니다(`results: record_result_meaning; code/runs: report_implementation first`). `archive_project`는 남습니다. 호스트는 목록에 있는 파괴적 도구를 그 이름으로 부를 때만 사용자에게 확인을 받습니다.
- 겹치는 문장: 어느 쓰기 전에 어느 지침을 읽는지, 글쓰기 원칙, 지침을 언제 읽는지는 접속 지침이 한 번 말하므로 `get_research_page`, `patch_research_page`, `save_research_page`, `get_guide`, `call_tool_*`, 패널 도구의 설명에서 뺐습니다. 목록 스키마는 0이라는 하한과 1,000자 이상의 상한을 싣지 않습니다. 모든 호출은 지금처럼 엄격한 스키마로 검사하므로, 같은 값은 같은 필드 이름과 함께 거절됩니다.
- 작업 지침: 전문은 `get_project_instructions`만 줍니다. 다른 읽기는 `projectInstructions: {revision, textFrom: "get_project_instructions"}`만 싣고, 지침이 비었으면 `{revision, text: ""}`입니다. 연구 내용 안에 같은 이름의 키가 있어도 건드리지 않습니다. 이력 읽기(`get_project_context`, `sync_project`)는 지침을 바꾼 사건 안에 그 글을 그대로 보입니다. 485자 지침이면 보통 세션의 읽기 일곱 번이 5,510토큰에서 3,508토큰으로 줄었습니다.
- `who_am_i`: 고정 문장은 다른 곳에 없는 두 규칙(충돌의 뜻과 다시 쓰기, 여러 기록과 페이지 요약을 한 번에 쓰는 도구)만 남았습니다. 권한은 역할마다 한 번(`capabilitiesByRole`)이고, 역할과 권한이 다른 프로젝트만 자기 `capabilities`를 지닙니다. 프로젝트 색과 빈 설명은 싣지 않고, API 키의 범위와 만료는 `authentication`에 한 번만 있습니다. 프로젝트 하나일 때 591토큰에서 379토큰입니다.
- 플러그인: 스킬과 `record`, `task` 명령이 옮긴 도구 옆에 그룹을 적습니다.
- 대가: 옮긴 도구를 쓰는 작업은 `describe_tools`로 한 차례를 더 씁니다(답 428토큰과 290토큰). 참조 과제 11개를 그 차례까지 넣어 다시 돌리면 모두 합쳐 모델에게 보낸 글자가 9.4% 줄었고, 옮긴 도구를 쓰는 세 과제는 6–11% 늘었습니다. 세션이 길수록 더 줄어듭니다.
- 배포: 마이그레이션은 없습니다. 함수 `research-loop-mcp`와 `v0.98.1` 태그를 올립니다.

## 0.98.0 — 2026-10-30

An equation can now draw its graph. A curve compares up to four cases along one variable, marks where the reader stands, draws the slope there and says whether the value rises or falls; a 3D surface turns under a drag or the arrow keys; level lines show constraint regions with the lowest point in each, so Lasso's corner lands exactly on zero where Ridge's circle does not. The sliders move every plot on a page and while presenting, and PPTX keeps it as a picture. This release has a database migration.

- 그래프: 값 막대가 있는 수식 블록에 `plot`을 붙이면 세 가지 중 하나를 그립니다. 곡선(변수 하나를 따라 식 1–4개), 3D 곡면(변수 둘의 함수), 등고선과 제약 영역(위에서 본 같은 함수와 영역 1–3개, 영역은 식 ≤ 0인 곳)입니다. 축에 두지 않은 변수는 그대로 값 막대로 남아 그림의 모양을 바꿉니다. 식에 `sign`이 생겼습니다(0–1 손실).
- 곡선: 1, 2, 5 단위 눈금과 축 이름, 계열마다의 색과 지금 값을 적은 범례가 있습니다. 지금 자리에 세로선과 점을 두고, 첫 계열에는 접선을 점선으로 긋습니다. 가로축 위 띠가 늘어나는 구간, 줄어드는 구간, 그대로인 구간을 나누고, 결과 아래에 “y = 1: p 값이 커지면 ↘ 감소 (기울기 -3.333)”처럼 말합니다. −log p처럼 끝없이 커지는 값은 적은 곳에서 자르고, 곡선을 누르거나 끌면 그 자리로 값 막대가 옮겨 갑니다.
- 3D 곡면: 3D 라이브러리 없이 앱이 32×32 격자를 돌려 SVG로 칠합니다. 높이에 따라 옅은 초록에서 짙은 초록으로 칠하고, 지금 점을 지나는 두 단면을 굵게 그어 이름(“p만 바꿀 때”)을 붙입니다. 끌면 돌고(손가락은 가로로만, 세로는 페이지 스크롤), 화살표 키는 좌우로 15°씩 돌리고 위아래로 10°씩 기울이며, Home이나 두 번 누르기로 처음 각도로 돌아옵니다. 결과 아래에 두 변수의 기울기를 함께 말합니다.
- 등고선과 제약 영역: 등고선 10줄(낮을수록 진하게)과 지금 점, 영역마다 옅은 칠과 테두리를 그립니다. 영역 안의 최솟값을 좌표와 함께 찍고(“Lasso 최솟값 (0, 1)”), 전체 최솟값은 속이 빈 점입니다. 축 위로 옮겨도 영역 안이고 값이 커지지 않는 최솟값은 정확히 축에 붙으므로, Lasso의 마름모는 꼭짓점에서 한 가중치가 정확히 0이 되고 Ridge의 원은 두 가중치가 모두 0이 아닌 접점에서 만납니다. 누르면 그 자리로 두 값이 옮겨 가고, 휴대폰에서는 범례가 위로 가고 정사각이 카드 폭을 씁니다.
- 함께 움직이기: 값 막대를 움직이면 그래프, 결과, 계산식, 기울기 문장이 다음 프레임에 함께 바뀝니다. 그래프마다 화면 낭독기가 읽는 요약이 있고, 기울기 문장은 바뀔 때 읽힙니다. 그리스 문자 이름의 변수(`lam`, `alpha`)는 값 막대, 축, 단면, 문장, 계산식에서 λ, α로 보입니다.
- 슬라이드: 넓은 수식 무대에서는 그래프가 식과 유도 아래에 칸의 폭으로, 좁은 무대에서는 값 아래에 무대 폭으로 놓입니다. 자리가 모자라면 캡션과 기호의 뜻이 먼저 빠지고, 그래프는 값 막대 바로 앞에 빠집니다. 글자를 캡션 크기로 쓰고도 읽을 만한 그림이 남지 않으면 그리지 않습니다. 발표 중에는 값 막대가 그래프를 다시 그리고, 곡면은 끌거나 그 위의 화살표 키로 돌며 슬라이드는 넘어가지 않습니다.
- PPTX: 그래프는 SVG 그림 하나(PowerPoint가 쓰는 PNG 미리보기와 함께)로 들어가고, 그림의 설명과 노트에 요약(“예측 확률 p에 따른 손실. p = 0.3일 때 y = 1: 1.204, …”)이 붙습니다. 자리가 없어 그리지 못한 슬라이드도 노트에는 요약이 있습니다.
- AI: 쓰기 지침(개정 53)의 수식 부분이 세 가지를 언제 쓰는지, 계열과 영역은 TeX와 캡션이 말하는 것만 그린다는 것, 끝없이 커지는 값만 자른다는 것을 가르칩니다. 예시 수식에 곡선이 붙었습니다. 수식 부분은 5,770자(전 4,822자, 한도 6,000자)입니다. 저장할 때 잘못은 키를 짚어 돌려줍니다(`plot.y must differ from plot.x.` 등).
- DB: 마이그레이션 `20261030100000_equation_plot.sql`이 수식 블록이 받는 키에 `plot`을 더하고 모양(종류, 그 종류의 키, 블록의 변수인 축, 계열·영역의 수와 글자, 순서대로 된 축 끝)을 검사합니다. 다른 검사는 그대로입니다.
- 데모: 데모 프로젝트에 ‘공부 노트: 손실과 정규화를 그래프로’가 있습니다. 교차 엔트로피, 힌지·로지스틱·0–1 손실, 베르누이 KL 곡면, Lasso와 Ridge의 등고선, λ에 따라 줄어드는 계수(Lasso만 0에 닿음)를 담았습니다. 방법 페이지의 층별 예산 규칙과 데모 논문의 식 (2) 도구에도 곡선이 있습니다.
- 문구: 새 문구 14개를 영어, 일본어, 프랑스어로 옮겼습니다.
- 크기: 첫 화면의 스크립트와 작업 공간은 그대로입니다. 그래프 코드(15.0KB)는 페이지에 그래프가 있을 때만 받고, 슬라이드는 그리는 코드와 함께 받습니다(12.3KB). 그래프 스타일 0.7KB는 앱의 스타일시트에 있어 카드가 미리 자리를 잡습니다. 데모 노트(3.0KB)는 데모에서만 받습니다.
- 배포: 마이그레이션을 먼저 적용하고, 함수 `research-loop-mcp`와 `shared-page`, 그리고 `v0.98.0` 태그를 올립니다.

## 0.97.0 — 2026-10-29

A paper reading can now carry a plain explanation under its abstract and each paragraph: what it says in plain words, one example from the paper's own numbers, and what it is there for, in the reader's language. All of them together are about as long as the paper, so the AI asks before writing them and adds them only on a yes; an existing reading asks for them from View. They switch on and off like the other layers. The demo paper has one under its abstract and every summarized paragraph.

- 쉬운 설명: 초록과 본문 문단(40낱말 이상)마다, 처음 읽는 사람도 따라오게 그 문단이 하는 말을 쉬운 말로 풀고, 예시 하나(논문의 숫자를 직접 넣어 보거나 지어낸 예라고 밝힌 작은 경우)와 이 논문에서 왜 그 말을 하는지를 짧은 문장 2–4개로 씁니다. 그 문단 바로 아래의 옅은 상자에 놓이고, 읽는 사람의 언어로 씁니다.
- 먼저 묻기: 다 달면 읽을 글이 두 배쯤 늘고 시간이 더 들어서, AI가 원문 읽기를 만들기 전에 문단마다 쉬운 설명도 달지 한 번 묻고 그렇다고 할 때만 답니다. 요청에 이미 있으면 묻지 않습니다. 새 원문 읽기 요청 글은 이것을 말하지 않고, 어려운 대목의 풀이는 이제 “예시를 곁들인 설명”이라고 부탁합니다(‘쉬운 설명’은 새 층의 이름).
- 보기: 문단 요약 아래에 ‘쉬운 설명’ 줄(문단마다 예시와 함께, 개수, 스위치)이 있습니다. 끄면 다시 그리지 않고 바로 숨고, 고른 것은 이 기기에 남습니다. 없거나 일부만 있으면 그 줄의 ‘AI에게 맡기기’가 쉬운 설명만 부탁하고, 이 요청에는 AI가 다시 묻지 않습니다. PDF 사본에 쉬운 설명이 있으면 ‘이어서 만들기’가 다음 쪽에도 달라고 합니다.
- AI: `save_paper_glosses`가 `plain_explanations`를 받습니다(사람이 그렇다고 했을 때만이라는 설명과 함께, 한 번에 60개, 언어마다 1,000개, 600자). 결과가 몇 문단에 달렸는지 말하고, `get_paper_reading`은 쪽마다 쉬운 설명이 있는 블록을 알려 줍니다. 읽기 안내는 4,441자(전 3,799자), papers 도구 설명은 10,743자(전 10,290자)입니다. 늘 받는 도구 목록은 그대로입니다.
- 크기 검사: 서버가 풀이의 크기를 DB와 같은 방식(jsonb 글, 쌍점과 쉼표 뒤의 빈칸까지)으로 잽니다. 1 MiB를 넘는 쓰기는 DB의 오류 대신 서버가 이유와 함께 거절합니다.
- 데모: 데모 논문의 초록과 요약이 있는 13문단에 한국어 쉬운 설명이 있습니다. PDF 사본에는 없어서 보기에서 부탁하는 길을 볼 수 있습니다.
- 문구: 새 문구 5개와 바뀐 요청 2개를 영어, 일본어, 프랑스어로 옮겼습니다.
- 크기: 첫 화면은 그대로이고, 읽기 화면이 0.3KB, 작업 공간이 0.2KB 늘었습니다. 데모의 쉬운 설명 14개(2.6KB)는 데모에서만 받습니다.
- 배포: DB 변경이 없습니다. 함수 `research-loop-mcp`와 `shared-page`, 그리고 `v0.97.0` 태그.

## 0.96.1 — 2026-10-29

In ChatGPT and other AI clients, the full workspace hands work to the conversation as you submit it: a task handed to AI, or a question on a reading memo, starts there without a second request. The workspace fills the host's height, keeps the site's index beside record pages and opens a saved memo over a narrow reader without moving the text. The basket and page sharing work in the plugin as on the site. A paper reading's explanations now come in plain words with a worked example.

- 대화로 이어지는 맡긴 작업: AI 클라이언트 안의 작업 공간에서 `AI에게 맡기기`로 작업을 저장하거나 논문 메모에서 `AI에게 묻기`를 누르면, 저장한 요청이 지금 대화로도 갑니다. 요청을 다시 쓰지 않아도 AI가 시작합니다. 이 기기에서 방금 제출한 것만 보내고(불러오기, 새로고침, 다른 기기의 작업은 보내지 않음), 제출이 끝난 뒤 계정과 프로젝트, 저장하지 않은 편집을 다시 확인합니다. 작업은 그 작업을 읽고 확인해 가져간 뒤 시작하라고, 메모는 그 질문과 구절에 답해 그 메모에 저장하라고 정확한 대상을 적어 보냅니다. 대화에는 사람이 보낸 말로 보이므로 그 사람의 언어로 시작합니다(“방금 맡긴 작업을 시작해 주세요.”). 자동으로 다시 보내지 않습니다.
- 사이트와 같은 기능: 플러그인에서도 바구니와 페이지 공유(Owner와 Semi-Owner의 `공유`, 공유받은 페이지)를 씁니다. 바구니는 그 창의 브라우저 저장소에 있어서 사이트의 바구니와는 따로입니다. 로그인이 따로인 것과 같습니다.
- 화면: 호스트가 주는 높이를 다 씁니다(높이를 주지 않을 때만 760px, 좁은 화면 720px). 기록 페이지 옆에 사이트처럼 색인이 남고, 위쪽 한 줄에 공간 전환과 AI 입구가 있습니다. 그림의 두 동작(팀 초안에 담기, AI에게 맡기기)은 그림 가장자리의 아이콘입니다. 고른 글 옆의 메뉴는 글에서 8px 떨어져 뜨고, 아래에 자리가 없으면 위에 뜨며, 읽는 자리가 움직이면 닫힙니다.
- 좁은 화면의 메모와 돌아오기: 저장한 메모는 떠 있는 카드(휴대폰은 아래에서 올라오는 시트)로 열려 아래 문단이 밀리지 않습니다. 팀 공간에서 돌아오면 스크롤을 그대로 되살리고, 폭이 바뀌어 글이 다시 흘렀으면 고른 부분이 보이게 합니다.
- 말: 작업 공간은 ChatGPT, Codex 등 사이트를 띄우는 어느 호스트에서나 열리므로 한 호스트의 이름을 쓰지 않습니다(`AI에게 맡기기`, `AI와 다듬기`, 계정과 권한 안내). 요청 창 아래에는 “대화의 AI에게 바로 보냅니다. 맡긴 작업 목록에는 남지 않습니다.”가 있고, 요청을 준비만 하는 사이트의 요청 창은 ChatGPT와 Claude를 함께 안내합니다.
- 메모의 질문: AI 클라이언트 안에서 메모로 물은 질문은 이미 대화로 갔으므로, 카드에는 “이 대화의 AI가 답하면 여기에 달립니다.”라고만 씁니다. 데모의 안내는 “실제 작업 공간에서는 연결한 AI의 답이 여기에 달립니다.”입니다.
- 논문 설명: 논문 읽기의 어려운 대목에 다는 설명을, 쉬운 말로 뜻을 말하고 작은 예시(논문의 숫자를 직접 대입해 보기, 아주 작은 경우, 항 하나가 커지면 어떻게 되는지)로 보여 준 뒤 왜 중요한지까지 2–5문장으로 쓰게 했습니다(AI가 논문 읽기 전에 읽는 지침). 낱말 뜻의 보충 설명에는 한 줄 예시를 붙입니다. 앱이 보내는 논문 읽기 요청도 “어려운 대목에는 예시를 곁들인 쉬운 설명을”로 바뀌었고, 데모 논문의 설명 다섯 곳이 그 모양입니다.
- 크기: 첫 화면은 그대로이고 작업 공간이 0.4KB, 읽기 화면이 0.7KB 늘었습니다. 대화로 보내는 부분(1.1KB)은 플러그인에서만 받습니다.
- 배포: DB 변경이 없습니다. 함수 `research-loop-mcp`와 `shared-page`, 그리고 `v0.96.1` 태그만 올립니다(0.96.0이 함께 들어 있습니다).

## 0.96.0 — 2026-10-29

Slides speak in points. A page or story deck turns each paragraph in a list, a reading or a closing slot into one point per sentence; in Korean each point ends in 개조식 (회복함, 가설임), and the sentences stay in the speaker notes. Titles stay claims. Points past what a purpose shows on one slide continue evenly on the next. An AI deck keeps the structure its AI chose, ends its Korean words in 개조식 and always opens on a cover. As points, under Whole presentation, turns a saved deck's words into points in one step.

- 항목으로: 목록, 그림 곁의 해석, 수식의 기호 풀이와 조건, 곁 메모, 정리의 결론과 다음 단계, 비교의 양쪽은 문장이 둘 이상인 문단을 문장마다 글머리표 하나로 나눕니다. 한 문장이면 한 줄 그대로입니다. 목록은 번호가 있든 없든 그대로이고, 한 항목 안의 문장들은 끝만 바꿔 `. `로 잇습니다. 부제, 요지, 받침 줄, 요약 줄, 수식 아래 줄, 비교의 판정은 끝만 바꿉니다. 제목, 이름 줄, 큰 수치와 그 메모, 표와 차트, 캡션, 그림, 인용 블록은 쓴 그대로입니다.
- 개조식: 했다·합니다 → 함, 된다·됐다 → 됨, 이다·입니다 → 임, 아니다 → 아님, 값이나 명사 + 다 → 임(81.8%임, 원리임), 받침 + 다 → 음(왔음, 높음), 는다 → 음(바로잡음), ㄴ다 → ㅁ(줌, 모름, 씀), ㅂ니다 → ㅁ(감), ㄹ 받침 → ㄻ(긺). 연구 페이지에 나오는 불규칙(만듦, 어려움, 놀라움, 들음, 지음, 나음, 그러함, 것임)과 동사처럼 보이는 명사(차이임, 길이임, 이하임)를 압니다. 목적어 뒤의 동사 원형과 페이지가 원형으로 쓰는 동사는 ㅁ으로 끝냅니다(학습률을 낮추다 → 낮춤, 시간이 걸리다 → 걸림). 명사는 그대로 명사입니다(세 가지임, 줄이기임). 괄호, 인용 번호, 굵게는 제자리에 남습니다. 물음, 권유와 명령, 해요체, 느낌표, 인용, 영어, 조사로 끝나는 조각(토큰마다)은 쓴 그대로 둡니다. 명사로 끝나는 항목도 마침표를 떼어 한 목록 안의 모양이 같습니다.
- 노트: 끝맺음이 바뀐 칸은 페이지에 쓴 문단을 그 슬라이드의 노트에 한 번 둡니다. 영어를 항목으로 나누기만 했거나 마침표만 뗀 칸은 노트에 다시 쓰지 않고, 노트에 이미 있는 문장도 다시 쓰지 않습니다.
- 이어지는 항목: 한 장에 보이는 항목 수는 용도를 따릅니다(학회 발표 4, 저널 클럽 5, 랩 미팅 6, 서면 보고 8). 넘치면 같은 제목으로 다음 장에 이어지고, 장마다 고르게 나눕니다(다섯 개가 한 장에 넷까지 들어가면 넷과 하나가 아니라 셋과 둘).
- AI 덱: AI가 정한 구조는 그대로 두고 한국어 글의 끝만 바꿉니다(나누지 않고, 노트도 그대로). 첫 장은 늘 표지입니다. 뒤에 쓴 표지는 맨 앞으로 오고, 표지가 없으면 결과의 제목으로 하나 더합니다. 검토를 열 때 이름 줄이 빈 표지에 그 사람과 그날을 적어, 검토한 덱과 초안에 넣는 덱이 같습니다. 0.95.0의 계약으로 맡겨 둔 요청도 그대로 검토할 수 있습니다.
- 개조식으로: `발표 전체`의 `말투`에 있습니다. 저장된 덱의 모든 슬라이드를 같은 규칙으로 한 번에 바꾸고(레이아웃 없는 슬라이드는 글 상자의 끝만), 실행 취소 한 번에 모두 돌아옵니다. 상태 줄이 "슬라이드 2장에서 문장 3개를 개조식으로 바꿨습니다."처럼 말하고, 다시 누르면 "바꿀 문장이 없습니다."입니다. 슬라이드를 더하지는 않아서, 칸을 넘치는 항목은 점검에 `다음 슬라이드로 잇기`와 함께 나옵니다.
- 굵은 머리말: 굵은 부분이 있는 글을 통째로 굵게 재던 것을, 글자마다 제 굵기와 굵게 중 넓은 쪽으로 잽니다. 굵은 띄어쓰기가 보통 띄어쓰기보다 좁아서 굵은 머리말 뒤의 긴 줄이 상자를 7px까지 넘을 수 있었습니다(0.95.0부터).
- AI: 발표 지침(개정 52)이 슬라이드의 말을 문장이 아니라 항목으로, 항목 하나에 두 줄까지, 한국어는 명사나 ~함/~임/~됨으로 끝내고 ~다/~습니다는 쓰지 않게 합니다. 제목은 그대로 주장 한 문장이고, 완전한 문장은 노트로 갑니다. 덱 계약에 `slides[0] is the cover`가 들어갔습니다. 지침은 2,997자, 덱 계약과 합쳐 4,389자로 한도(3,000자, 4,400자) 안입니다.
- 문구: 새 문구 6개를 영어, 일본어, 프랑스어로 옮겼습니다.
- 크기: 개조식 규칙(3.3KB)은 덱을 처음 열 때 받는 덱 공용 덩어리에 들어갑니다. 첫 화면은 그대로이고 작업 공간은 0.1KB 늘었습니다.
- 배포: DB 변경이 없습니다. 함수 `research-loop-mcp`와 `shared-page`, 그리고 태그로 사이트와 플러그인.

## 0.95.0 — 2026-10-29

Slides read as designed. Each purpose sets its titles, body and captions on one scale, so a title stands well above its words, and the words beside a figure keep a column away. A page's words keep their bold lead-ins, a page deck never runs over its slides, and a wide picture keeps its height with its caption beside it. An equation sets out its symbols, derivation and values on the slide and answers while you present. A reading names its blurry arXiv figures, and Sharpen from the PDF cuts them again from the paper's PDF.

- 글자 위계: 내용 슬라이드의 제목, 본문, 캡션 크기를 용도가 함께 정합니다. 제목과 본문의 시작 크기(괄호 안은 칸이 모자랄 때 줄어드는 바닥)는 학회 발표 40pt(32)와 24pt(20), 랩 미팅 36(28)과 20(16), 서면 보고 30(24)와 16(13), 저널 클럽 36(28)과 22(18)입니다. 제목은 본문의 1.6배에서 시작하고, 가장 줄어도 본문의 시작 크기보다 25% 이상 큽니다. 데모의 랩 미팅 슬라이드는 제목 32pt와 본문 24pt에서 36pt와 20pt가 됐습니다. 모양은 제목의 굵기와 자리를 그대로 정합니다. 랩 템플릿은 제목 크기를 지키고 본문을 그 3/4 아래에서 시작합니다. 바닥의 쪽 번호, 출처, 챕터는 12pt입니다. 저장된 덱도 새 크기로 다시 흐르고, 사람이 칸에 정한 크기는 그대로입니다.
- 그림과 글 사이: 그림 곁의 해석, 표의 읽는 법, 목록의 곁 메모, 정리의 다음 단계, 수식의 기호 풀이가 그림에서 격자 한 칸 떨어집니다. 긴 해석은 좁은 칸에서 작아지기 전에 넓은 그림 아래로 가서 제 크기를 지킵니다. 그 자리에서 그림이 작아진다면(차트, 보통 비율의 그림) 그림은 곁에 제 크기로 남고 해석이 조금 작아집니다. 정리 슬라이드의 오른쪽 칸에 `다음 단계`라는 이름이 붙습니다.
- 넓은 그림: 칸을 다 채우지 못하는 그림(낮은 칸의 넓은 그림, 세로로 긴 그림)은 칸의 높이를 다 쓰고 캡션이 그 옆에 섭니다. 데모의 넓은 그림이 발표 슬라이드에서 436×147에서 734×248이 됐습니다. PowerPoint도 같습니다.
- 페이지에서 온 글: 굵은 머리말(`**노이즈:**`)이 굵게 남고, 빈 줄은 문단 나눔 하나가 되며, `=`나 `÷` 같은 기호로 줄이 시작하지 않고, 차트의 음수는 `−22`로 씁니다.
- 페이지 덱: 칸을 넘치는 본문은 다음 슬라이드로 이어지고, 그림 곁의 긴 해석은 앞 문장만 남기고 전체를 노트에 둡니다. 서면 보고 덱에 빈 요약 줄이 붙지 않고, 정리의 결론과 불확실함은 목록입니다.
- 수식 무대: 기호, 유도, 값이 있는 수식은 큰 그림 레이아웃에서 식, 번호 붙은 유도와 그 이유, 식에서처럼 그린 기호와 이름, 값 슬라이더와 크게 쓴 결과와 작은 곡선을 함께 펼칩니다. 자리가 모자라면 캡션, 기호의 뜻, 곡선, 계산식, 이유 순으로 물러나고 값은 끝까지 남습니다. 편집기와 PowerPoint에는 유도의 마지막 줄이 보이고, PowerPoint의 글은 고칠 수 있는 텍스트, 식은 그림입니다.
- 발표 중 수식: 슬라이드에 들어서면 유도의 첫 줄이 보이고, Space나 →가 한 줄씩 넘긴 뒤 다음 슬라이드로 갑니다. 기호를 가리키면 식과 유도의 모든 줄에서 그 기호가 밝아지고, 누르면 밝은 채로 남습니다. 값을 움직이면 결과와 곡선이 따라옵니다. 화면 낭독기는 단계와 값을 듣습니다. 휴대폰에서는 페이지의 수식 그림이 그대로 나옵니다.
- 논문 그림 선명하게: arXiv HTML 판의 그림은 100 DPI로 그려져 레티나 화면에서 흐립니다. 읽기 화면이 그림을 보이는 크기로 재어, 그림을 넣을 수 있는 사람에게 머리에 "그림 N개가 흐립니다."와 `PDF로 선명하게`를 보입니다. 누르면 논문 PDF(이 탭에서 연 것, 고른 것, 데모의 것)로 흐린 그림과 빠진 그림을 차례로 다시 자릅니다. 캡션이 분명히 그 그림의 것인 쪽에서만 자르고, 이미 선명한 그림은 두며, 바꾼 그림마다 `되돌리기`, 찾지 못한 그림마다 `직접 고르기`가 있습니다. 사람이나 AI가 넣은 그림은 건드리지 않고, PDF는 이 기기에서만 읽습니다.
- AI: 발표 지침(개정 51)은 기호, 유도, 값이 있는 수식을 `figure`에, 맨 수식만 `equation`에 놓고, 그림 곁의 글은 한두 문장으로 쓰게 합니다. 논문 읽기 지침은 arXiv 사본의 흐린 그림을 `PDF로 선명하게`로 바꿀 수 있다고 사람에게 알리게 합니다.
- 크기: 읽기 화면은 0.7KB(gzip) 늘었고, 선명하게 하는 창(3.4KB)은 처음 누를 때 받습니다. 수식 무대(4.0KB)와 MathJax의 추가분(0.4KB)은 수식이 있는 덱에서만 받습니다. 첫 화면은 그대로입니다.
- 배포: DB 변경이 없습니다. 함수 `research-loop-mcp`와 `shared-page`, 그리고 태그로 사이트와 플러그인.

## 0.94.0 — 2026-10-28

Share one page with people outside your project, the way Google Drive shares a file. An Owner or Semi-Owner opens Share on a page, adds people by email or opens it to anyone with the link, and copies the link or sends it from their own mail app. They read that page alone, view only, with its pictures and files, and nothing else of the project: not its name, its other records or its members. Pages shared with you wait under Shared with me, project settings list every shared page, and an AI reading a page is told whether it is shared. No tool shares a page.

- 공유: 페이지를 읽는 화면의 `편집` 앞에 `공유`가 있습니다. Owner와 Semi-Owner에게, 활성 프로젝트의 공유할 수 있는 페이지에서만 보입니다(할 일, 마감, 토론 노트, 연구 트리 노트는 공유하지 않습니다). 아이콘이 상태를 말합니다: 사람 더하기(아직 아무도), 사람들(추가한 사람), 지구(링크가 있는 누구나). 다른 멤버에게는 머리에 `링크로 공개`나 `3명에게 공유` 칩이, 공유된 페이지를 편집하는 사람에게는 편집기 위에 "저장하면 바로 보입니다" 한 줄이 보입니다.
- 공유 창: 사람 추가(쉼표, 띄어쓰기, 줄바꿈으로 여럿. 한 번에 20명, 한 페이지에 50명. 프로젝트 팀원은 넣지 않고 형식이 틀린 주소는 그 주소를 말합니다), 방금 추가한 사람에게 `메일로 알리기`(내 메일 앱, 여럿이면 숨은 참조), 볼 수 있는 사람과 빼기, `추가한 사람만`(기본)과 `링크가 있는 누구나`, `링크 복사`, `···` 안의 `링크 다시 만들기`와 `공유 중지`. 고르는 대로 바로 저장되고, 실패하면 그 전으로 돌아갑니다. 저장하는 동안에도 키보드가 창 안에 있습니다. 휴대폰에서는 아래에서 올라오고, 창의 코드는 처음 누를 때 내려받습니다.
- 공유된 페이지(`/share#…`): 그 페이지 하나가 프로젝트에서와 같은 모양으로 열립니다. 종류와 상태, 제목, 쓴 사람, 핵심 결론, 속성, 본문과 그림·파일. 프로젝트 이름, 다른 기록, 토론, 변경 이력, 이메일은 서버가 처음부터 보내지 않고, 본문 속 다른 기록의 링크는 작은 자물쇠가 붙은 글자로 남아 열리지 않습니다. 그림 주소는 1시간 가고, 깨지면 1분에 한 번까지 새로 받습니다. 링크 ID는 주소의 `#` 뒤에 있어 서버 기록과 다른 사이트에 남지 않고, 검색 엔진에 실리지 않습니다. 받은 사람의 브라우저 언어로 열리고(고른 언어나 계정 언어가 있으면 그것), 문서처럼 스크롤되며, 인쇄하면 본문만 나옵니다. 작업 공간 묶음을 내려받지 않습니다.
- 받는 사람: `추가한 사람만`이면 그 이메일로 로그인해야 열립니다(확인된 이메일만). 계정이 없으면 같은 주소로 가입하면 되고, 확인 메일의 링크가 열려던 페이지로 돌아옵니다. 다른 계정이면 "이 계정으로는 열 수 없습니다"와 `다른 계정으로 로그인`. 중지한 공유, 바뀐 링크, 휴지통의 페이지, 보관한 프로젝트는 모두 "열 수 없는 링크"입니다. 그 프로젝트의 멤버에게는 `프로젝트에서 열기`가 있습니다.
- 공유받은 페이지: 내 연구 아래에 있고, 하나라도 있을 때만 보이며 아직 열지 않은 수가 붙습니다. 줄마다 종류, 제목, 공유한 사람과 날짜, `새로`. 누르면 새 탭에서 열립니다. 로그인한 채 `/share`만 열어도 같은 목록이 나옵니다.
- 프로젝트 설정: 팀 다음에 `공유 중인 페이지`. 범위, 공유한 사람, 날짜가 보이고, Owner와 Semi-Owner는 줄마다 `공유 설정`으로 공유 창을 엽니다.
- AI: `get_research_page`가 `sharing`(`{ "anyoneWithLink": …, "people": … }`, 공유하지 않았으면 null)을 돌려줍니다. 지침은 공유된 페이지를 고치면 밖에서도 바로 보인다는 것과, 어떤 도구도 페이지를 공유하거나 그 링크를 주지 않는다는 것을 말합니다. Claude와 ChatGPT의 패널에는 공유 단추가 없습니다(칩과 편집 줄은 보입니다).
- 데이터와 보안: 마이그레이션 `20261028200000_page_sharing`이 공유 표 둘과 함수들을 더합니다. 표는 직접 읽거나 쓸 수 없고, 바꾸는 함수는 Owner와 Semi-Owner만 통과하며, 공유된 페이지를 읽는 `rl_read_shared_page`는 서비스 역할만 부릅니다. 새 Edge Function `shared-page`가 링크를 확인하고 보여도 되는 것만 골라, 그 페이지의 첨부만 서명합니다. AI의 OAuth 토큰은 로그인한 사람으로 치지 않습니다.
- 문구: 공유된 페이지의 말은 번역 묶음의 새 `share` 부분에 있어, 공유된 페이지가 작업 공간의 번역을 내려받지 않습니다. 새 문구 79개를 영어, 일본어, 프랑스어로 옮겼습니다.
- 법적 문서: 개인정보 처리방침(공유받는 사람의 이메일, 지우는 때, 누가 무엇을 보나), 이용약관(공유하는 사람의 확인), 개정 공지(10월 28일 추가)에 페이지 공유가 들어갔습니다. 11월 24일 시행을 알린 공지에 나중에 더한 것이라, 다시 공지할지는 소유자가 정합니다.
- 크기: 공유된 페이지는 처음에 스크립트 299.5KB(gzip)를 받습니다(첫 화면은 326.7KB). 그 가운데 공유된 페이지만의 것은 50.0KB이고, 차트 표·설명 그림·수식의 코드(50.6KB)는 그런 그림이 있는 페이지만 받습니다. 처음 만든 빌드는 모든 페이지가 이 코드와 발표 코드를 받아 357.6KB였습니다. 글을 꾸미는 코드(markdown-it과 KaTeX, 133.4KB)는 작업 공간처럼 필요할 때 받습니다. 번역의 `share` 부분은 언어마다 10~11KB, 공유 창은 7.3KB(처음 누를 때), 작업 공간 묶음은 1.8KB 늘었습니다.
- 배포: 마이그레이션 `20261028200000_page_sharing` → 함수 `shared-page`(JWT 검사 없이, `--no-verify-jwt`) → 함수 `research-loop-mcp` → 태그로 사이트와 플러그인. `shared-page`는 사이트와 허용 목록을 함께 쓰므로 이제 릴리스마다 함께 배포합니다(릴리스 명령의 안내와 `docs/release.md`). 사이트가 먼저 올라가면 마이그레이션 전에는 공유 창이 상태를 읽지 못하고, 함수 전에는 공유된 페이지가 "페이지를 불러오지 못했습니다"를 보입니다.

## 0.93.0 — 2026-10-28

Open Research Loop has a team space. What teammates asked of you, the discussions, the work you gave to AI and the people on the project are in one place, in ChatGPT and in Claude, with a count beside its name. In ChatGPT you answer, ask, accept and decline in your own name. In Claude the panel hands each of these to Claude as one request and never writes as you. Claude's panel trades its side index for four places along the top, and ChatGPT's workspace has one bar fewer.

- 팀 공간: ChatGPT 작업 공간과 Claude 패널에 같은 모양, 같은 말로 있습니다. 나에게 온 것(질문, 할 일 요청, 결과 확인, 막힌 작업, 답변), 토론(최근 여섯), 맡긴 작업(넷), 팀원(나부터) 순서입니다. 머리의 `질문하기`나 팀원 줄의 `질문하기`로 세 명까지 묻고, 아무도 고르지 않으면 토론이 됩니다. 구획마다 불러오는 중, 비었음, 실패(다시 불러오기), 찬 상태가 있고, 실패한 뒤에 예전 줄을 보여 주지 않습니다.
- 새로 온 것: 목적지 이름 옆에 나에게 온 것의 수가 붙고(`팀 공간 3`), 새로 생기거나 움직인 줄에 `새로`가 붙습니다. ChatGPT 쪽은 사이트의 안 읽음(`새 답글 2`, `알림 3`), Claude 쪽은 이 기기에서 그 프로젝트의 팀 공간을 마지막으로 본 때가 기준이고, 패널은 읽음을 바꾸지 않습니다. 패널이 닫혀 있을 때는 `who_am_i`가 기다리는 것이 있을 때만 `ownerWaiting` 한 줄을 돌려주어, AI가 대화의 첫 답에서 누가 무엇을 기다리는지 알립니다. 호스트의 플러그인 아이콘 배지나 푸시는 MCP Apps가 앱에 열어 두지 않았습니다.
- ChatGPT 작업 공간: 사람의 사이트 로그인으로 움직입니다. `답하기`는 작업 공간의 그 토론 답변 칸으로 갑니다. `질문하기`는 내 이름으로 올리고 질문받은 사람에게만 알림이 갑니다. `수락`은 바로, `거절`은 같은 줄에서 한 번 더 묻습니다. 이 기기의 공유 초안은 `공유 초안 2`로 팀 공간 안에서 열리고 그리로 돌아옵니다. 보기 권한이면 읽기만 합니다.
- Claude 패널의 팀 공간: 패널의 쓰기는 연결한 AI의 이름으로 기록되므로, 사람 대신 쓰거나 수락·거절하거나 읽음을 바꾸지 않습니다. 동작마다 Claude에 요청 하나(의도, 대상 ID, 사용자가 쓴 말)를 보냅니다. 질문의 `답하기`는 패널 안에서 토론을 열고 끝에 `Claude에 답변 요청`과 `사이트에서 내가 답하기`를 둡니다. 할 일 요청은 `Claude와 살펴보기`와 사이트, 결과 확인은 패널 안의 작업 상세입니다. 연결된 기록은 패널이 읽은 적 있으면 제목으로 보입니다.
- Claude 패널의 틀: 왼쪽 색인 대신 위에 목적지 넷(연구 홈, 연구 기록, 할 일, 팀 공간)이 있습니다. 연구 홈은 나에게 온 것부터, 연구 기록은 검색과 갈래 칩(노트 포함), 할 일은 `목록 | 일정` 전환입니다. 예전 자리(노트, 일정, AI 협업)로 가는 링크는 모두 그대로 열립니다. 목록 폭은 760px입니다.
- ChatGPT의 머리줄: 로그인한 사이트가 틀을 그린다고 알리면 바깥 틀의 머리줄이 사라지고 데스크 줄 하나가 남습니다(`작업 공간 | 팀 공간`, `ChatGPT에 요청`, `···` 안의 최신 내용·밝게·어둡게·사이트 열기, `넓게 보기`). 전체 화면에서는 `작게 보기`로 바뀝니다. 함수와 사이트의 판이 섞여도 넓게 보기와 사이트 열기는 남습니다. `연구 노트` 공간은 `작업 공간`이 되었습니다.
- MCP: 앱 전용 읽기 도구 `get_panel_team`이 팀 공간을 한 번에 채웁니다(팀원 100, 질문 10, 요청 10, 결과 5, 막힘 5, 답변 5, 토론 6, 작업 4, 본문 없이 제목만). 마이그레이션 `owner_task_requester`가 `get_my_research_tasks`의 배정마다 맡긴 사람(`assigned_by_name`)과 시각(`requested_at`)을 더합니다. `open_research_panel`의 설명, 플러그인 스킬의 `references/panel.md`, `docs/MCP.md`가 팀 공간과 패널이 하지 않는 일을 말합니다.
- 크기: Claude 패널 HTML 2,081,970자(0.92.0보다 29,260자, 한도 40,000자). 번들에 남았지만 화면에 나오지 않던 문구 99개(16,190자)를 패널 빌드에서 뺐습니다. ChatGPT 작업 공간 틀은 328자 늘었습니다. 사이트(gzip)는 앱 본체가 0.7KB, 작업 공간 데스크가 스크립트 8.9KB와 스타일 1.9KB, 번역 묶음이 각각 약 1KB 늘었습니다.
- 라이선스: 플러그인 파일(스킬, 명령, 참고 문서, 스크립트, 매니페스트)은 Apache License 2.0을 따릅니다(소유자 결정). 플러그인 폴더와 마켓플레이스 맨 위에 같은 LICENSE가 있고, Claude 매니페스트가 `Apache-2.0`을 밝힙니다. Research Loop의 이름과 로고는 이 라이선스에 들어 있지 않고, 서비스 이용은 이용약관을 따릅니다. 이제 `claude plugin validate --profile directory`가 아무것도 지적하지 않습니다.
- 배포: 마이그레이션 `20261028100000_owner_task_requester` → MCP 함수(`research-loop-mcp`) → 태그로 사이트와 플러그인. 마이그레이션 전에는 할 일 요청이 맡긴 사람 없이 보일 뿐 실패하지 않습니다.

## 0.92.0 — 2026-10-28

Research Loop now sets up properly in Claude. Add the connector at airesearchloop.com/mcp in Claude's Customize → Connectors and it carries Research Loop's own icon; add this marketplace in Customize → Plugins and the plugin's guidance and commands work in chat, in Cowork and, signed in with the same account, in Claude Code. Tools that only read say so, and Claude runs them without asking. Codex and the ChatGPT app keep their connection exactly as it is.

- MCP 주소: `https://airesearchloop.com/mcp`가 같은 MCP 서버입니다. 사이트가 요청을 함수로 넘기고, 답은 흘려보냅니다(SSE 포함, 본문 2 MiB까지, 쿠키는 넘기지 않음). Claude는 커넥터 아이콘을 주소의 도메인에서 가져오므로, 이 주소로 연결하면 Research Loop 아이콘이 보입니다(Supabase 주소는 번개 모양이었습니다). 함수 주소도 그대로 답해서 Codex 플러그인, ChatGPT 앱, 그전의 연결은 바뀌지 않습니다.
- 인증: 서버가 연결한 주소의 메타데이터(`/.well-known/oauth-protected-resource/mcp`)와 401 안내를 돌려주고, 동의 함수가 두 주소를 받습니다(마이그레이션 `mcp_site_resource`). 끝에 `/`가 붙거나 대소문자가 다른 주소는 지금처럼 거절합니다. 토큰은 어느 주소로 연결했든 함수 주소 하나를 대상으로 합니다. 브라우저로 `/mcp`를 열면 연결 안내로 갑니다.
- AI 연결 화면: '연결하기'의 첫 칸이 Claude입니다. 번호 붙은 세 걸음으로 커넥터(주소 복사, Claude의 커넥터 설정 열기, Register automatically), 플러그인(마켓플레이스 복사, 플러그인 설정 열기), 같은 계정의 Claude Code를 안내합니다. 이 화면이 보여 주고 복사하는 MCP 주소가 사이트 주소입니다(Codex·Claude Code 직접 연결 설정 포함). 옛 'Claude 웹, 데스크톱, iOS' 줄은 없어졌습니다.
- 플러그인: Claude가 읽는 `.mcp.json`은 서버 하나, 이름 `research`, 사이트 주소입니다. Claude Code의 도구 이름이 가장 긴 것도 62자로 API의 64자 한도 안에 듭니다(옛 이름으로는 74자). Codex는 매니페스트가 가리키는 `.mcp.codex.json`(서버 이름 `research-loop-plugin`, 함수 주소, OAuth 설정)을 그대로 씁니다. Claude 매니페스트에 표시 이름, Claude에서 하는 일을 말하는 설명, 1024px 아이콘, 문서·개인정보·약관 주소가 있고, 플러그인 폴더에 영어 README가 있습니다. `claude plugin validate --strict`를 플러그인과 마켓플레이스 모두 통과하고, 디렉터리 기준으로는 라이선스만 남았습니다(정하실 일입니다).
- 도구 표시: `get_project_instructions`를 읽기로 표시해 Claude가 묻지 않고 실행합니다(읽은 지침 판의 기록은 연구 내용을 바꾸지 않습니다). `call_tool_write`는 덮어쓰기·지우기를 부르므로 파괴적으로 표시해 Claude가 늘 묻습니다. 제목 셋을 고쳤습니다(Find Research Records, Read the Research Brief, Check Workspace Access). 서버 정보의 아이콘에 사이트의 SVG와 512px PNG를 더했습니다.
- 아이콘: `public/favicon.svg` 하나에서 favicon.ico(16·32·48), apple-touch-icon(180), icon-512.png, 플러그인 목록 아이콘(1024)을 그립니다(`node scripts/build-icons.mjs`). 큰 아이콘은 꽉 찬 바탕이라 플랫폼이 모서리를 둥글려도 표지가 잘리지 않습니다. `/favicon.ico`는 이제 SVG로 넘기지 않고 진짜 ICO를 줍니다.
- 패널: Claude 패널의 `ui.domain`이 연결한 주소에 맞습니다(사이트 주소와 옛 함수 주소 각각).
- 안내: 연결 안내(한국어·영어)가 Claude(웹·데스크톱·모바일·Cowork)로 시작하고, Claude Code 절은 계정으로 따라오는 길과 터미널 길을 함께 적습니다. MCP만 연결하는 주소는 사이트 주소입니다. 문제 해결에 번개 모양 아이콘, 등록 방식, 패널을 더했습니다.
- 라이브 확인: `npm run check:site`가 `/mcp`의 401 안내와 메타데이터의 resource까지 봅니다.
- 다시 연결: Claude 앱의 옛 커넥터(Supabase 주소)는 지우고 사이트 주소로 다시 추가합니다. Claude Code에 플러그인으로 연결해 둔 사람은 서버 이름과 주소가 바뀌어 `/mcp`에서 한 번 다시 인증합니다. 승인 화면의 '연결할 AI'에서 쓰던 AI를 고르면 이름·권한·프로젝트 승인이 이어집니다.
- 배포: 마이그레이션 `20261027233000_mcp_site_resource` → MCP 함수(`research-loop-mcp`) → 태그로 사이트와 플러그인. 이 순서가 아니면 사이트 주소로의 연결이 거절됩니다(동의 함수가 주소를 모르거나, 메타데이터가 함수 주소를 말함). 0.91.0을 아직 올리지 않았다면 이번 배포가 그 내용까지 싣습니다.

## 0.91.0 — 2026-10-27

A paper reading now has layers you switch on and off: the meanings, the notes, the memos, a short summary before each paragraph in your language, and the key sentences the paper rests on, painted like a highlighter. View holds them all, with a sample of how each looks, how many there are and its switch, keeps your choice on the device, and hands summaries or key sentences that are missing to your AI. Your AI writes both when it makes a reading, and the reading guide says what a good summary and a good key sentence are.

- 보기: 읽기 화면 위 줄의 '보기'가 층 다섯을 한 판에 모읍니다. 줄마다 화면에서 보이는 모양 그대로의 견본, 개수, 스위치가 있고, 줄의 글을 눌러도 스위치가 바뀝니다. '모두 끄기'와 '모두 켜기', 풀이 언어 고르기도 이 판에 있습니다(위 줄의 '뜻' 스위치와 언어 고르기는 판으로 옮겼습니다). Esc나 바깥을 누르면 닫히고, 휴대폰에서는 아래에서 올라옵니다. 고른 것은 이 기기에 남고, 처음에는 모두 켜져 있습니다.
- 문단 요약: 본문 문단(40낱말 이상)과 목록마다 그 앞에 한두 문장의 요약이 풀이 언어로 섭니다. 논문 글자보다 작은 고딕에 왼쪽 청록 선이라 원문과 섞이지 않고, 화면 읽기 도구에는 '문단 요약:'이 먼저 들립니다. 부록 문단은 부탁할 때만 요약합니다.
- 핵심 문장: 논문을 떠받치는 문장(질문, 발견, 주된 결과, 한계 같은)을 문헌 색의 옅은 칠로 보여 줍니다. 메모의 칠 아래에 깔리고, 글자는 건드리지 않습니다. 칠할 수 없는 브라우저에서는 판의 줄이 그렇다고 말합니다.
- 설명과 메모 숨기기: 설명을 끄면 여백 카드, 접힌 줄, 보조 도구 줄과 인용에 칠한 바탕이 사라지고 여백이 다시 놓입니다. 메모를 끄면 메모 카드와 칠이 사라집니다. 메모를 끈 채 새 메모를 쓰거나 목록에서 메모로 가면 메모가 다시 켜집니다. 한국어 설명은 줄이 바뀔 때 낱말을 끊지 않습니다.
- AI 도구: `save_paper_glosses`가 `summaries`(한 번에 120개, 언어마다 1,000개, 한 요약 300자)와 `key_sentences`(한 번에 60개, 언어마다 200개, 그 블록의 문장을 그대로 8~600자)를 받고, `remove.summaries`(블록 id)와 `remove.key_sentences`로 뺍니다. `get_paper_reading`은 읽은 쪽의 요약과 핵심 문장을 돌려주고, 저장 결과는 아직 요약이 없는 문단 수를 알려 줍니다. 매 차례 모델이 받는 도구 목록은 그대로이고, papers 묶음 설명이 약 560자 늘었습니다.
- 지침: 읽기 안내(`get_guide(topic:reading)`)가 좋은 요약(문단마다 한 문장, 많아야 두 문장, 문단에 없는 말을 더하지 않음)과 핵심 문장(온전한 문장을 그대로, 초록과 관련 연구에는 두지 않음)을 말합니다. 안내는 약 720자 늘었고, 읽기를 만들 때 한 번 읽습니다.
- 요청: 새 원문 읽기를 부탁하는 글이 요약과 핵심 문장까지 부탁합니다. 판의 'AI에게 맡기기'는 없는 것만 부탁합니다(요약이 없는 문단 수를 적어서).
- 문헌 페이지의 원문 읽기 줄에 요약 수가 붙습니다(뜻 36 · 설명 6 · 요약 13 · 한국어).
- 데모: arXiv 데모 논문에 한국어 요약 13개와 핵심 문장 7개가 있습니다. PDF 데모에는 없어서 판에서 'AI에게 맡기기'를 볼 수 있습니다.
- 크기(gzip, 0.90.1 대비): 읽기 화면 코드 +2.4KB, 스타일 +0.9KB, 앱 첫 화면 +0.4KB.
- 슬라이드: 글자를 힌팅하는 화면(CI의 리눅스 러너가 그렇습니다)에서도 슬라이드의 줄이 상자를 넘지 않습니다. 줄은 글꼴의 실제 폭으로 나누는데, 힌팅은 글자마다 폭을 화면 크기에서 반올림해 한국어 줄을 2~3% 넓혔습니다(R1 셋째 장의 한 줄이 상자 1,136에 1,142). 슬라이드 그림, 요소 그림, 도식, 발표 화면의 차트가 이제 글자를 실제 폭 그대로 놓습니다(`text-rendering: geometricPrecision`). 0.90.0과 0.90.1을 CI에서 멈춘 그 시험입니다.
- 시험: 빈 프로젝트 시험이 가입 직후 주소에 남은 데모 프로젝트 대신 새로 만든 프로젝트를 기다립니다(0.90.1 CI의 다른 실패). 브라우저 시험은 `E2E_FONT_HINTING=full`로 CI처럼 힌팅한 글자를 그릴 수 있습니다.
- 배포: 마이그레이션은 없습니다(요약과 핵심 문장은 언어별 풀이에 들어가고, 데이터베이스 검사는 그대로 받습니다). MCP 함수(`research-loop-mcp`)를 올린 뒤 태그로 사이트와 플러그인을 올립니다. 0.90.0과 0.90.1은 CI에서 멈춰 사이트와 플러그인으로 나가지 않았으므로, 그 두 버전의 내용도 이번에 함께 나갑니다.

## 0.90.1 — 2026-10-27

Research Loop is in order (0.90.0's work, which ships here): every place has one name, every screen is drawn from one system of space, type and colour, and each screen leads with what you came for. The research tree is a table of branches that says what each line has learned; empty places say what is missing; the latest records say who made each one. Deadlines sent to Google Calendar are labelled as each language writes a label.

- 0.90.0은 CI에서 멈춰 사이트와 플러그인으로 나가지 않았습니다. 0.90.1이 0.90.0의 내용을 그대로 싣습니다(아래 0.90.0 항목).
- 구글 캘린더로 내보내는 마감 제목은 언어마다 이름표를 쓰는 방식대로 씁니다: `마감: 제목`, `Deadline: …`, `締切: …`, 프랑스어는 쌍점 앞에 줄바꿈 없는 공백을 둔 `Échéance : …`. 캘린더 함수를 배포하면 다음 동기화에서 내보낸 마감 제목이 한 번씩 바뀝니다.
- 시험: 캘린더 Deno 시험이 새 제목을 기대하고, 슬라이드 맞춤 브라우저 시험은 슬라이드마다 그 글꼴을 다 받은 뒤 잽니다(느린 서버에서 글꼴 조각이 늦게 와도 결과가 같음).
- 배포: 마이그레이션은 없습니다. MCP 함수(`research-loop-mcp`)와 캘린더 함수 둘(`google-calendar`, `google-calendar-worker`)을 올린 뒤 태그로 사이트와 플러그인을 올립니다.

## 0.90.0 — 2026-10-27

Research Loop is in order: every place has one name, every screen is drawn from one system of space, type and colour, and each screen leads with what you came for. The research tree is a table of branches that says what each line has learned; empty places say what is missing and how to fill it; the latest records say who made each one, a person or whose AI. In the AI apps' panels, a record's title field shows its edge while edited and empty lists say what gathers there.

- 이름과 자리(1부): 갈 곳마다 이름이 하나입니다. 색인의 항목, 화면의 제목, 경로의 끝이 같은 말을 씁니다(내 연구, 프로젝트 이름, 연구 기록, 노트, 정리할 메모, 맡긴 작업, AI에게 맡기기, AI 연결). 할 일과 AI 협업은 색인이 연 범위를 따르고, 화면 안의 프로젝트 고르기는 없어졌습니다. 도구 서랍 대신 내보내기는 프로젝트 설정과 계정 화면에, 시각화 가이드는 연구 기록의 머리와 검색에 있습니다.
- 체계(2부): 공간 열 단계, 글자 여섯 크기와 세 굵기, 모든 색은 토큰, 층마다 하나의 모서리, 떠 있는 것만 그림자. 단추와 칸은 36px(작은 것 32px, 터치 44px)이고, 초점은 칸 가장자리의 2px 고리입니다. 값 사이의 가운뎃점은 쉼표와 괄호로, 링크 끝의 화살표는 낱말로, 범위는 `1~300`으로 씁니다. 작성 가이드 개정 50.
- 화면(3부): 연구 트리는 가지의 표입니다. 상태마다 묶음(살아있는 가지, 보류 중인 가지, 결론이 난 가지, 접힌 폐기된 가지), 줄마다 배운 것 한 문장과 걸음 수, 연구 날짜. 첫 화면은 노트북 한 화면에 들어옵니다. 빈 자리는 무엇이 없는지와 채우는 법을 한 문장으로 말하고, 화면마다 그 화면에 온 까닭이 맨 앞에 옵니다. 제목 속 개수는 모두 제목 옆으로 나왔습니다.
- 데이터셋 목록이 다른 기록 목록과 같은 머리, 검색, 줄을 씁니다.
- 최근 수정한 기록과 최근 추가에 만든 사람이 붙습니다. 사람의 이름, 또는 누구의 AI인지(`Claude (오정석의 AI)`). 기록되지 않았으면 붙지 않습니다.
- 패널: 기록 페이지의 제목 칸이 편집 중에 가장자리를 그리고, 빈 기록 목록이 무엇이 모이는지 말합니다.
- 배포: 가장 새 릴리스 태그만 사이트와 플러그인으로 나갑니다(옛 태그는 검사만). 마이그레이션은 없습니다. MCP 함수(`research-loop-mcp`)를 올린 뒤 태그로 사이트와 플러그인을 올립니다.

## 0.86.0 — 2026-10-26

Your AI finds what a job needs in fewer steps and less text: tools are grouped by the job and listed in a line each before any schema, writes return what they made, and a scheduling write returns the next planning token. The guides take what good public skills do well. Tables mark the best value among what competes, such as the best model on each dataset; a table with a row per method and condition is drawn with a colour per method; names in charts are read whole; and a reading's notes say what they explain.

- 도구 묶음을 하는 일로 다시 나눴습니다(열 개). 논문 읽기는 `papers`, 그림 올리기는 `media`로 나뉘었습니다. `describe_tools(group)`은 도구마다 한 줄 쓰임새만 돌려주고(묶음 하나가 130~290토큰), 스키마는 부를 도구의 이름으로 받습니다. 웹 그림 하나를 가져오는 데 읽는 양이 1,910토큰에서 461토큰으로, 논문 읽기 하나를 여는 데 3,640토큰에서 431토큰으로 줄었습니다. 매 차례 모델이 받는 목록과 접속 지침은 0.85.0보다 10토큰 늘었습니다(4,419 → 4,429).
- 쓰기 결과: 바로 만든 기록은 id로 알려 주고, 데이터베이스의 작업·이벤트 id처럼 모델이 쓰지 않는 것은 뺍니다. 영향 확인 안내는 연구 기록을 바꾼 쓰기에만 붙습니다(할 일·일정·토론에는 붙지 않음).
- 일정 쓰기(할 일, 마감, 주간 계획)는 다음 계획 토큰과 그 쓰기가 닿은 날의 부하를 돌려줍니다. 연달아 쓸 때 일정을 다시 읽지 않습니다. 시험의 '이번 주 목표와 할 일 셋'이 호출 10번에서 7번으로, 모델이 다시 읽은 글자가 37% 줄었습니다.
- 지침(쓰기 개정 49, 문헌 개정 6): AI가 쓴 티가 나는 표현(본론 전 뜸 들이기, 맺음 구호, 부풀린 의의, 겹친 얼버무림, 문서에 대한 문장 등)을 저장 전에 거르고, 고쳐 쓰기는 사실을 더하지 않습니다. 검색은 어디서 언제 찾았는지 적고 '선행 연구 없음'이라고 쓰지 않습니다. 문헌의 요약은 반박할 수 있는 핵심 주장 한 문장이고, 여러 논문은 질문·주제별로 묶습니다. 실험 반복은 주장 수준으로 합니다(학습 주장은 seed, 일반성 주장은 다른 데이터셋·과제).
- 표의 가장 좋은 값: 행이 데이터셋이고 열이 모델이면 같은 데이터셋 안에서 가장 좋은 모델을 칠합니다(전에는 모델마다 가장 점수 높은 데이터셋을 칠했습니다). 첫 열 머리글(Dataset, Task, Benchmark, 데이터셋, 지표 …)과 단위를 읽으므로 이미 쓴 표도 다시 쓰지 않고 바르게 보입니다. 그림 설정에 '가장 좋은 값: 자동 · 행마다 · 열마다'가 생겼고, AI는 가장 좋은 값을 손으로 굵게 칠하지 않고 `bestIn`으로 정합니다.
- 그림의 긴 이름: 히트맵 열 이름은 칸 위에 세 줄까지 쓰고, 넘치면 45°로, 칸이 좁으면 세워서 씁니다. 행 이름은 두 줄까지 씁니다. 막대·점·선 그림의 이름 붙은 가로축 값은 하나도 건너뛰지 않고 두 줄이나 사선으로 씁니다. `attention_entropy`처럼 띄어쓰기 없는 이름은 `_ - / .`와 camelCase 경계에서 끊습니다.
- 긴 표: '방법 × 출력 × batch'처럼 한 행이 방법 하나와 조건 하나인 표에서 한 열을 그리면, 조건마다 한 자리, 방법마다 한 색으로 그리고 범례를 붙입니다(히트맵은 방법을 세로로, 조건을 가로로). 가장 좋은 값은 같은 조건 안에서만 비교합니다. 조건이 저마다 열로 있는 표에 해당하며, 그림 한도는 행 수가 아니라 조건 수로 셉니다. 실제 분석 페이지의 24행 처리량 표가 같은 색 막대 24개에서 네 자리 × 여섯 색이 됐습니다.
- 표 칸은 단어와 숫자 중간에서 줄을 바꾸지 않습니다('93.9|9', 'ba|tc|h'였던 칸은 열이 넓어지고, 넘치면 표가 옆으로 넘어갑니다). 경로처럼 띄어쓰기 없이 40자가 넘는 칸만 아무 데서나 끊습니다.
- 한 결과가 같은 질문의 두 회차에 쓰이면 결과 페이지에 '답하는 질문'을 한 번만 씁니다.
- 결과 지침: 설정·데이터·평가 방식은 실험 페이지에 두고 링크합니다. 조건은 행 이름에 붙이지 않고 열마다 나눕니다. 숫자는 본문처럼 씁니다(1,024; −0.3). 예시는 주장을 보이는 두세 개만 고른 이유와 함께 둡니다. 확인한 것과 못 한 것, 사용자 지시, 대기열 상태 같은 작업 과정은 답에 쓰고 페이지에 쓰지 않습니다. 점마다 '~로 확대하지 않는다'를 덧붙이지 않습니다.
- 논문 읽기: 설명마다 무엇의 설명인지 첫 줄에 씁니다(인용한 말, 식 (3), Figure 2, Table 1, 이 문단). 좁은 화면에서 접힌 설명의 단추도 같습니다. 식·그림·표·문단 전체에 단 설명을 가리키면 그 블록이 함께 밝아지고, 블록을 가리키면 그 설명이 밝아집니다. 키보드로 옮겨 가도 같습니다.
- 플러그인: 읽기 순서 노트(`get_reading_guide`)와 논문 읽기(`get_paper_reading`)가 이름으로 헷갈리지 않게 설명을 고쳤고, 참고 문서가 새 묶음 이름을 씁니다.
- 배포: 마이그레이션 `20261026190000_table_chart_best_in`을 적용한 뒤 MCP 함수(`research-loop-mcp`)를 올리고, 태그로 사이트와 플러그인을 올립니다.

## 0.85.0 — 2026-10-26

Paper readings can now get their missing figures from your AI: where a copy has no picture, the AI puts in the paper's own figure, fetched from the web with its source or cut from the PDF page, and the caption says which AI put it there. A figure you put in stays yours. Readings also carry aids where the paper explains: an equation to move, with its symbols, its derivation line by line and values to try, or an explainer that steps through a method. Each is drawn only when opened, and goes into the basket like any figure.

- 원문 읽기에서 그림이 빠진 자리를 AI가 채웁니다. 새 MCP 도구 `place_reading_figure`는 논문 자신의 그림을 웹 주소로 가져오거나(서버가 공개 인터넷에서 받아 출처를 남깁니다) AI가 PDF 쪽에서 잘라 올린 그림을 넣습니다. 사본을 마쳤을 때와 arXiv 그림을 다 복사했을 때 결과가 빈 그림의 이름을 알려 줍니다.
- 캡션 아래에 누가 넣었는지가 보입니다. 'Claude가 가져온 그림'(출처 줄과 함께), 'Claude가 PDF 3쪽에서 잘라 넣은 그림'입니다. 사람이 넣은 그림은 AI가 바꾸지 못하고, 사람은 AI가 넣은 그림을 바꾸거나 뺄 수 있습니다.
- 읽기 머리의 '그림 2개가 아직 PDF에만 있습니다' 옆에 'AI에게 맡기기'가 생겼습니다. 빠진 그림의 이름을 담은 요청으로 AI 요청 창이 열립니다.
- 식 풀어 보기와 도해: AI가 뜻·설명을 달 때 논문마다 1–3개를 함께 답니다. 식 아래 '식 (2) 풀어 보기'를 펼치면 기호를 가리켜 보고, 유도를 한 줄씩 넘기고, 값을 움직여 볼 수 있습니다. 방법을 말하는 문단 아래 '도해로 보기'는 단계별 도해입니다. 페이지의 수식·도해와 같은 것이라 같은 검사(손으로 푼 점검값)를 받고, 펼칠 때 처음 그리며, 바구니에 담아 페이지와 발표에 씁니다.
- 읽다가 식이나 방법을 AI에게 물으면, 그 프로젝트를 편집할 수 있는 AI는 답과 함께 그 블록에 식 풀어 보기나 도해를 달고 답에 그렇게 적습니다.
- 데모 논문의 식 (2)에 식 풀어 보기(논문의 설정대로 24층, 하한은 층마다 고르게 나눈 몫의 4%쯤), Method 첫 문단에 다섯 단계 도해가 붙었습니다.
- 코드: 로그인한 앱의 첫 화면 코드가 0.3KB(gzip) 늘었고, 읽기 화면은 코드 1.1KB와 스타일 0.2KB가 늘었습니다. 식과 도해를 그리는 코드는 연구 페이지가 이미 받는 것을 함께 씁니다.
- 배포: 마이그레이션 `20261026180000_ai_reading_figures`를 적용한 뒤 MCP 함수(`research-loop-mcp`)를 올리고, 태그로 사이트와 플러그인을 올립니다.

## 0.84.0 — 2026-10-26

Lab templates now show what they hold: the deck's template card draws the current slide on yours with its layouts, colours and faces, turns the page number off and sets the footer, and takes a dropped file; the preview draws a cover, a section and a body slide on it. EMF and WMF logos are drawn, fixed text wraps, and saved files keep the template's placeholders and fonts. Templates exported from Google Slides now work. Paper contents give long section names room, and the home page's Sign in no longer breaks apart at mid widths.

- '발표 전체 → 연구실 양식'이 카드 하나가 됐습니다. 이 슬라이드를 그 양식으로 그린 그림, 이름, 표지·절 구분·본문이 쓰는 양식의 레이아웃, 색 견본, 제목·본문 글꼴, 쪽 번호 켜고 끄기, 바닥글 글, '다른 양식으로 바꾸기', '양식 빼기'가 있습니다. 양식이 없으면 PowerPoint 파일을 끌어다 놓거나 고르는 자리가 있고, 최근 양식 세 개는 저마다 자기 그림으로 그려집니다.
- 미리보기는 이 발표의 표지·절 구분·본문 세 장을 양식에 그리고, 장마다 어느 레이아웃인지 적습니다(없으면 '본문 레이아웃으로'). 색, 글꼴과 크기, 쪽 번호, 바닥글, 화면이 그리지 못한 것도 보입니다. 휴대폰에서는 미리보기가 옆으로 넘어갑니다.
- 쪽 번호와 바닥글은 발표마다 정하고 실행 취소 한 번으로 돌아갑니다. 화면, 썸네일, 발표 화면, PPTX가 같습니다. 표지에는 둘 다 없습니다.
- EMF·WMF 로고를 브라우저에서 PNG로 그립니다(rtf.js, 양식에 메타파일이 있을 때만 받음). PPTX에는 원본이 그대로 갑니다. 양식의 고정 글은 상자 폭에서 줄을 바꿉니다.
- PPTX: '한 문장' 슬라이드의 문장이 제목 개체 틀이 되고, 마스터에만 있는 쪽 번호·바닥글도 개체 틀로 들어가며, 양식에 묻힌 글꼴이 함께 갑니다(하나 10MB, 모두 25MB까지).
- Google Slides에서 내보낸 양식(연구실 실제 양식으로 확인)을 제대로 읽습니다. 레이아웃 종류 대신 개체 틀과 이름으로 표지·절 구분·본문을 고르고, 개체 틀에 적힌 글꼴(Noto Sans KR)을 쓰고, 글상자로 그린 쪽 번호를 쪽 번호 자리로 읽습니다. 전에는 이런 양식으로 PPTX를 저장하면 기본 모양으로 저장됐습니다.
- 표지와 절 구분의 제목·부제가 양식 자리의 크기·굵기·색·정렬·세로 위치를 따릅니다(본문 슬라이드 제목은 이미 그랬습니다). 이미 양식을 쓴 발표의 표지 제목이 가운데로 오거나 크기가 바뀔 수 있습니다.
- 랜딩: 영어·프랑스어·일본어 화면에서 창 폭에 따라(900–1,330px, 프랑스어는 휴대폰 폭에서도) 머리의 '로그인'이 한두 글자씩 세로로 쪼개지던 것을 고쳤습니다. 머리의 단추와 링크는 줄을 바꾸지 않고, 섹션 링크는 자리가 모자라면 가운데에서 비켜나다가 그래도 모자라면 숨습니다. 휴대폰에서 수식 예시의 항목 설명이 화면의 3분의 1 폭에 갇히던 것도 고쳤습니다. 320–1,600px, 네 언어에서 시험합니다.
- 앱 안에서도 같은 종류를 고쳤습니다. 할 일 머리의 '목록/일정' 전환(영어 Schedule, 프랑스어 Planning), 휴대폰 일정의 주·월 전환(이제 한 줄을 차지합니다), 기록 페이지 속성의 질문 링크(한국어가 음절 중간에서 끊김), 시각화 가이드의 이름, 기록 목록의 종류 칸(일본어 データセット)입니다. 로그인한 앱의 모든 화면을 다섯 폭, 네 언어로 시험합니다.
- 발표 편집 화면의 접힌 묶음 이름('발표 전체' 등)이 옆의 긴 양식 이름에 밀려 '발표 전 / 체'로 쪼개지지 않습니다.
- 바구니: 빼기·비우기·되돌리기가 화면 읽기 프로그램에 말해지고, 창의 이름이 한 줄로 맞춰지며, 휴대폰에서 알림이 시트를 가리지 않습니다. 같은 알림은 한 번만 뜹니다.
- 논문 읽기의 차례: 넓은 화면에서 차례 칸이 넓어지고(216–272px) 절·소절 번호가 한 열로 서서 긴 이름도 깔끔히 접힙니다. 길면 끝이 흐려지고 읽는 절이 차례 안에서 따라 보입니다.
- 첫 화면의 코드는 그대로이고 공통 스타일이 0.1KB(gzip) 늘었습니다. 로그인한 앱의 코드는 2.0KB 늘었고, 발표 편집 화면은 코드가 0.5KB 줄고 스타일이 0.4KB 늘었습니다. 양식 미리보기(1.7KB와 스타일 0.7KB), 양식 읽기(13.1KB), 양식으로 PPTX 저장(5.1KB)은 쓸 때 받고, 메타파일 그리기(rtf.js, 28KB)는 양식에 EMF·WMF 그림이 있을 때만 받습니다.
- 배포: 마이그레이션이 없습니다. MCP 함수(`research-loop-mcp`)를 올린 뒤 태그로 사이트와 플러그인을 올립니다.

## 0.83.0 — 2026-10-26

Paper readings now have a place of their own in each project, Reading (논문 읽기), next to the research flow in the project menu: the papers you are in the middle of, with where you stopped on any device and how long is left, every paper with how far you have read it, and adding a paper from arXiv, a PDF or a literature record. Drag over a passage to leave a memo: it is painted in place and set in the margin, kept to yourself or shared with the team, and can be asked of your own AI, which answers under it. The literature list and page say how far you have read and where your memos are.

- 프로젝트 메뉴의 연구 흐름 다음에 '논문 읽기'가 생겼습니다. 맨 위 '이어 읽기'에는 읽다 만 논문이 최근 순으로 카드로 있고, 카드마다 몇 %까지 읽었는지, 어느 절에서 멈췄는지, 남은 시간, 메모 수가 보입니다. 누르면 그 자리에서 이어 읽습니다. 아래 '모든 논문'은 읽는 중·안 읽음·다 읽음으로 고르고 제목·저자로 찾습니다. 원문 읽기가 없는 문헌은 접어 두고, 거기서 바로 원문 읽기를 만들게 합니다.
- '논문 추가'는 arXiv 주소나 번호, PDF, 이미 있는 문헌 가운데 하나를 고르면 문헌 기록을 만들고(있으면 그것을 쓰고) AI에게 원문 읽기를 요청하는 창까지 한 번에 갑니다. PDF는 이 기기에서 제목과 쪽 수만 읽고 올리지 않습니다.
- 읽던 자리와 읽은 비율이 서버에 남아 다른 기기에서도 이어 읽습니다. 바뀌었을 때만, 10초에 한 번 이하로 쓰고, 창을 닫거나 탭을 떠날 때 바로 씁니다.
- 읽다가 글을 끌어 고르면 '메모'가 맨 앞에 뜹니다(보기 전용 멤버에게도). 메모한 대목은 형광펜처럼 칠해지고, 넓은 화면에서는 여백에 카드로, 휴대폰에서는 문단 아래 접힌 줄로 보입니다. 기본은 나만 보기이고 편집할 수 있는 사람은 팀과 나눕니다. 위 줄의 '메모'가 이 논문의 메모 목록을 열고, 논문 읽기의 '메모' 탭에는 프로젝트의 모든 메모가 있습니다. 원문이 다시 옮겨져도 메모는 그 글로 자리를 다시 찾습니다.
- 메모의 'AI에게 묻기'는 프로젝트 대기열이 아니라 그 메모를 쓴 사람의 AI에게만 갑니다. AI는 대화를 시작할 때(`who_am_i`) 질문이 있다는 것을 듣고, `list_reading_questions`로 질문과 그 대목의 문단을 받아 `answer_reading_memo`로 답합니다. 답은 메모 아래에 AI 종류 이름으로 달립니다.
- 문헌 목록의 줄에 '읽는 중 62%', '다 읽음', '원문 읽기', 'AI 요청 대기 중'과 '메모 n'이 붙고, 머리에 '논문 읽기'가 있습니다. 문헌 페이지의 원문 읽기 입구는 읽기 시작한 뒤에는 '42% 읽음 메모 2'처럼 내 진행을 보여 줍니다.
- 논문 읽기에서 연 읽기 화면은 '논문 읽기'로 돌아가고, 머리 끝의 '문헌 기록'이 문헌 페이지를 위에 엽니다.
- 데모에서 처음부터 해 볼 수 있습니다. 진행과 메모는 이 탭에만 남고, AI의 답을 지어내지 않습니다.
- 첫 화면은 그대로입니다. 로그인한 앱의 코드는 11.0KB(gzip), 읽기 화면은 7.3KB 늘었고, 논문 읽기 화면(4.4KB)과 논문 추가 창(3.3KB)은 처음 열 때 받습니다.
- 배포: 마이그레이션 `20261026160000`을 먼저 적용합니다(`npm run -s migration:sql -- 20261026160000 | pbcopy`를 SQL Editor에 붙여 실행). 그전에는 논문 읽기가 진행과 메모를 읽지 못하고 '다시 불러오기'를 보여 줍니다. 다음 MCP 함수(`research-loop-mcp`), 그다음 태그로 사이트와 플러그인을 올립니다.

## 0.82.0 — 2026-10-26

A paper reading's missing figures can now be put in by the person reading. On a figure's place, Add figure opens a dialog: open the paper's PDF on this device (it is never uploaded), and the app turns to the figure's page with the part around it already chosen; adjust it by dragging or with the keys and put it in, cut sharp. A picture file or a screenshot works too, a figure that has a picture can be replaced, and the reading says where each figure came from. The AI tells the person when a copy it finished still lacks figures.

- 원문 읽기에서 그림이 빠진 자리마다 편집할 수 있는 사람에게 '그림 넣기'가 있습니다. 읽기 머리에는 '그림 2개가 아직 PDF에만 있습니다'와 'PDF에서 그림 넣기'가 있어 빠진 그림을 차례로 채웁니다. 캡션만 있고 그림 줄이 없던 그림도 자리가 생겼습니다.
- 넣기 창의 'PDF에서 자르기': 논문 PDF를 고르거나 끌어 놓으면 이 기기에서만 열고(올리지 않습니다) 그 그림이 있는 쪽을 엽니다. 캡션과 잉크로 그림 둘레를 찾아 두고, 끌거나 손잡이로, 화살표(Shift는 크게, Alt는 크기)로 고쳐 Enter로 넣습니다. 고른 부분만 선명하게(1pt에 4px) 잘라 이 문헌 기록에 올립니다. 빠진 그림이 더 있으면 '넣고 다음 그림'으로 PDF를 연 채 이어 갑니다. 쪽 수나 제목이 다르면 같은 논문인지 확인하라고 알립니다.
- '그림 파일': 그림을 고르거나 끌어 놓거나 ⌘V·Ctrl+V로 붙여 넣습니다(PNG·JPEG·WebP·GIF, 25MB). 그림이 있는 자리에는 '바꾸기'가 있고, 바꿀 때 지금 그림이 제목 옆에 작게 보입니다. 사람이 넣은 그림은 '넣은 그림 빼기'로 되돌립니다.
- 사람이 넣은 그림은 캡션 아래에 'PDF 3쪽에서 잘라 넣은 그림' 또는 '직접 넣은 그림'이라고 적힙니다. 읽기본 옆에 그림 번호로 따로 두므로 AI가 사본을 다시 지어도 남고, 다른 논문이 들어오면 지워집니다. 바구니에 담으면 사람이 넣은 그림이 담깁니다.
- PDF 도구(pdf.js)는 넣기 창에서 PDF를 열 때만 받습니다. 사이트 보안 정책은 그대로입니다. 첫 화면은 그대로이고, 읽기 화면은 1.7KB(gzip) 늘었습니다.
- AI가 그림 없이 PDF 사본을 마치거나 arXiv에서 복사하지 못한 그림이 남으면, 그 수를 알려 주고 사람이 읽기 화면에서 넣을 수 있다고 전하게 합니다(사람이 이미 넣은 그림은 빼고 셉니다).
- 데모에서 데모 논문의 실제 PDF로 처음부터 끝까지 해 볼 수 있습니다('데모 논문 PDF 열기'). 넣은 그림은 새로 고치면 사라집니다.
- 배포: 마이그레이션 `20261026100000`을 먼저 적용합니다(`npm run -s migration:sql -- 20261026100000 | pbcopy`를 SQL Editor에 붙여 실행). 그전에는 읽기 화면은 전처럼 열리고 그림 넣기만 실패합니다. 다음 MCP 함수(`research-loop-mcp`), 그다음 태그로 사이트와 플러그인을 올립니다.

## 0.81.1 — 2026-10-26

Exported decks are now checked the way PowerPoint reads them: every part against the Office Open XML schemas and the package's references and ids, in the test suite. The check found and fixed three faults that every PPTX carried (the notes master listed after the slides, content types for parts that were not there, repeated shape ids in masters from LibreOffice templates). A paper reading's text width can now be set from its bar, and a template's footer prompt is no longer taken for a footer.

- 내보낸 PPTX를 PowerPoint가 읽는 방식으로 검사합니다. 모든 XML을 Office Open XML 표준 스키마(ISO/IEC 29500 Transitional)로 검사하고, 관계·콘텐츠 형식·개체 id·마스터·레이아웃·슬라이드 id가 맞는지도 봅니다. 양식 없는 발표, 양식 발표, LibreOffice로 만든 양식 발표를 시험이 매번 검사합니다(CI는 Python lxml을 설치합니다).
- 검사가 찾은 세 가지를 고쳤습니다. `presentation.xml`이 노트 마스터를 슬라이드 목록 뒤에 적던 것(지금까지의 모든 PPTX), 없는 부분을 가리키는 콘텐츠 형식, LibreOffice 양식에서 옮겨 온 마스터의 겹친 도형 id입니다. PowerPoint는 예전 파일도 열었지만, 이제 표준이 허락하는 모양 하나로 씁니다.
- 원문 읽기 위 줄에 '본문 폭'이 생겼습니다. 끌면 글이 바로 넓어지거나 좁아지고(520–960px, 기본 680), 폭의 이름과 한 줄에 들어가는 글자 수를 보여 줍니다. 고른 폭은 이 기기에 모든 읽기 공통으로 남고 '기본 폭'으로 돌아갑니다. 넓은 폭이 차례·메모와 함께 들어가지 않으면 차례를 위 줄로 접고, 글이 화면을 이미 채우는 좁은 화면에서는 보이지 않습니다.
- LibreOffice가 양식의 바닥글 자리에 써 두는 'Footer'·'<footer>'·'바닥글' 같은 안내 글을 연구실의 바닥글로 쓰지 않습니다.
- 배포: 마이그레이션은 없습니다. 이 버전 번호를 알리도록 MCP 함수를 다시 올리고, 태그로 사이트와 플러그인을 올립니다. 0.72.0부터 한 번에 올린다면 0.72.0–0.79.0의 마이그레이션 여섯 개를 번호 순서대로 먼저 적용합니다.

## 0.81.0 — 2026-10-26

A deck can now take a lab's own PowerPoint template. Imported in the deck editor, the template is read in the browser and previewed on the deck's cover and current slide; used, every slide flows into its title and body places on its own ground and art, and the exported PPTX is written on the template's own master, with titles, page numbers and footers in its placeholders and words in its theme fonts.

- 발표 편집 화면 '발표 전체'의 모양 목록 끝에 '연구실 양식'이 생겼습니다. 'PowerPoint 양식 가져오기'로 연구실의 .pptx나 .potx를 고르면 브라우저 안에서 읽고(서버에 보내지 않습니다), 이 발표의 표지와 지금 슬라이드를 그 양식에 그려 보여 줍니다. 찾은 레이아웃·그림·제목 서체와, 화면이 그리지 못하는 그림·효과·도형의 수도 말합니다.
- '이 양식 쓰기'를 누르면 모든 슬라이드가 양식의 제목 자리와 본문 자리로 흐릅니다. 제목은 그 자리의 크기·색·정렬·세로 맞춤을 따르고, 열두 열은 본문 자리 너비로 나뉩니다. 표지·절 구분은 양식의 표지·구역 머리글 레이아웃에, 쪽 번호와 바닥글은 양식의 자리에 놓입니다. 실행 취소 한 번으로 돌아오고, '양식 빼기'로 바탕 모양으로 돌아갑니다.
- 색과 서체도 양식에서 나옵니다. 배경·글·제목 색과 테마의 강조색(배경 위에서 읽히는 것만), 제목 크기와 굵기, 명조·고딕을 양식에서 읽고, 표와 차트, 목록 표시는 가장 가까운 모양(선명·논문·무대)을 따릅니다.
- PPTX로 내보내면 양식의 첫 마스터가 그대로 들어갑니다. 슬라이드마다 그 종류의 레이아웃을 쓰고, 제목·부제·절 요약은 개체 틀, 쪽 번호는 슬라이드 번호 필드, 글은 테마 서체로 씁니다. 10인치 16:9 양식(Google Slides)은 와이드에 맞게 늘립니다. 4:3 양식은 받지 않고 PowerPoint에서 바꾸는 길을 알려 줍니다. 양식 파일을 읽지 못하면 기본 모양으로 저장했다고 말합니다.
- 양식은 발표 페이지의 블록(요약, 원본 .pptx, 그림)으로 저장되고 저장할 때 한 번 올립니다. 최근에 저장한 양식 셋은 이 기기에 사람마다 남아 다음 발표에서 바로 고를 수 있고(로그아웃하면 지웁니다), 같은 프로젝트의 다른 발표에 쓴 양식도 고를 수 있습니다. 양식 블록이 망가진 발표는 양식 없이 열리고 그렇다고 알립니다.
- 매크로가 든 파일, DOCTYPE, 25MB를 넘는 파일은 받지 않고, 양식의 XML이나 SVG를 그대로 쓰지 않습니다. 화면의 양식 그림은 읽은 숫자·색·이스케이프한 글로만 짓고, 그림은 페이지가 가진 주소로만 그립니다.
- 배포: 마이그레이션이 없습니다. MCP 함수를 다시 올리면 발표 참고 도구의 안내(양식 블록을 그대로 두라)가 나가고, 그다음 태그로 사이트를 올립니다.

## 0.80.0 — 2026-10-25

Things worth a slide can now be gathered while reading. On a page or in a paper reading, Add on a figure, plot, table, equation or diagram, or Add to basket on selected words, keeps a copy in the project's basket on this device. The deck editor shows the basket beside the slides: press an item to put it in the chosen slot or the first free slot that takes it, else on a new slide right after, or drag it onto a slot. Each item keeps where it came from, and a paper's figure its credit.

- 읽다가 슬라이드에 쓸 것을 바구니에 담습니다. 페이지와 원문 읽기의 그림·Python 그림·표·수식·도해마다 '담기'가 있습니다. 마우스를 올리거나 키보드 초점이 오면 오른쪽 위에 보이고, 손가락 화면에서는 그것 아래에 있어 아무것도 가리지 않으며, 표로 그린 차트에서는 그림/표 전환 바로 앞에 있습니다. 글을 고르면 도구 줄에 '바구니에 담기'가 생깁니다. 담은 것은 담은 때의 모습 그대로 남습니다.
- 바구니는 사람과 프로젝트마다 이 기기에 둡니다(서버를 부르지 않습니다). 새로 고침과 다른 창에서도 같고, 로그아웃하면 이 기기에서 지워집니다. 50개, 항목 하나 200KB, 바구니 하나 1MB까지 담고, 같은 것은 한 번만 담깁니다. 프로젝트를 고칠 수 있는 사람에게만 보이고, ChatGPT·Claude 안의 패널에는 없습니다.
- 페이지 창과 원문 읽기의 위 줄에 '바구니 3'이 생깁니다. 열면 무엇을 어디서 담았는지 보이고, '원래 자리'로 그 블록에 가거나, 하나씩 빼거나, 비울 수 있습니다(창이 열려 있는 동안 '되돌리기'). '발표로 가기'가 이 프로젝트의 발표 화면을 엽니다. 휴대폰에서는 아래에서 올라오는 판입니다.
- 발표 편집 화면 오른쪽의 '바구니'에서 슬라이드로 넣습니다. 누르면 고른 빈 칸에, 없으면 이 슬라이드에서 그것을 받는 첫 빈 칸에(글은 문단이 들어갈 칸에만), 없으면 바로 다음에 그것에 맞는 레이아웃의 새 슬라이드로 들어갑니다(제목은 캡션의 첫 문장). 끌면 받는 칸이 점선으로 보이고, 빈 칸에 놓으면 넣고, 채워진 칸에 놓으면 바꾸고, 왼쪽 목록의 슬라이드에 놓으면 그 슬라이드로 갑니다. 한 번 넣기는 실행 취소 한 번이고, 넣은 것도 바구니에 남습니다.
- 넣은 것은 출처를 잃지 않습니다. 슬라이드의 출처 줄에 담은 페이지나 논문이 더해지고, 논문의 그림은 '그림: 저자 · 라이선스 · arxiv.org'를 달고 가서 0.76.0의 라이선스 점검을 그대로 받습니다. 고른 글 속 수식은 TeX로 옮깁니다.
- 발표 목록은 바구니에 무엇이 있으면 위에 한 줄로 알립니다.
- 첫 화면에는 위 줄의 수와 '담기' 단추만 들고, 바구니 창과 보관소, 담는 일은 처음 쓸 때 불러옵니다.
- 배포: 마이그레이션이 없습니다. MCP 함수를 다시 올리면 이 버전으로 다시 지은 ChatGPT·Claude 패널이 나갑니다(패널에는 바구니가 없고 페이지는 전처럼 보입니다). 그다음 태그가 사이트와 플러그인을 올립니다.

## 0.79.0 — 2026-10-25

A paper that is not on arXiv can now be read from its PDF. The AI reads the PDF with its own tools and transcribes it a few pages at a time with save_paper_text; Research Loop keeps the transcription, builds the same kind of reading from it with citations, figures, tables, equations and sections linked, and tells the AI what looks wrong so it can send a page again. The reader says the text is an AI's copy, gives each part's PDF page and asks readers to check the PDF before citing.

- arXiv에 없는 논문도 원문 읽기를 만들 수 있습니다. AI가 PDF를 자기 도구로 읽어 몇 쪽씩 마크다운으로 옮기면, 서버가 그 원고로 같은 읽기본을 짓습니다. arXiv에 있는 논문은 지금처럼 arXiv의 HTML에서 가져옵니다(정확하고 공짜입니다).
- 서버는 옮긴 원고를 쪽마다 보관하고 부를 때마다 처음부터 다시 짓습니다. 쪽 넘김에 끊긴 문단과 목록을 잇고, 번호로 제목 수준을 정하고, 초록과 참고문헌을 따로 두고, 캡션을 그림·표·알고리즘과 짝짓습니다. 번호 인용은 모든 번호가 참고문헌에 있을 때, 저자–연도 인용은 성과 연도가 한 항목에만 맞을 때 참고문헌을 열고, 'Figure 2', 'Table 1', 'Eq. (3)', 'Section 4'는 그 자리로 갑니다.
- 의심되는 곳은 거절하지 않고 점검으로 AI에게 알립니다. 다른 쪽보다 훨씬 짧은 쪽, 빈 쪽, 짝 없는 $, 닫히지 않은 수식·코드·주석, 칸 수가 다른 표 줄, 표 없는 표 캡션, 참고문헌에 없는 인용, 짝 없는 각주, 건너뛴 절 번호, 언급했지만 없는 그림과 표입니다. AI는 그 쪽을 다시 보내 고칩니다.
- MCP 도구 `save_paper_text`(편집자 이상)가 생겼습니다. 한 번에 40,000자, PDF 500쪽까지, 1쪽부터 빠짐없이 보내고, 보낸 쪽을 다시 보내면 그 쪽이 바뀝니다(뜻과 설명은 그 단어가 남아 있으면 그대로). 결과가 쓴 블록의 id와 첫 단어를 알려 주므로 AI는 원문을 다시 읽지 않고 뜻과 설명을 답니다. 그림은 AI가 잘라 올릴 수 있을 때만 이 기록에 올리고, 아니면 'PDF n쪽' 자리로 둡니다. PDF를 옮기는 지침 `get_guide(topic:reading, section:pdf)`(2,295자)는 PDF일 때만 읽습니다.
- 읽기 화면은 사본임을 숨기지 않습니다. 메타 줄에 'Claude가 PDF에서 옮긴 사본'(학회와 DOI도), 차례에 PDF 쪽 번호, 그림 자리에 'PDF n쪽'(공개된 PDF면 그 쪽으로 가는 링크), 끝에 '인용하기 전에 PDF와 대조하세요'가 있습니다. 옮기는 중인 사본도 열리고, 어디까지 옮겼는지 말합니다.
- 문헌 페이지는 모든 논문에 '원문 읽기 만들기'를 보여 줍니다(요청 글이 PDF가 필요하면 말해 달라고 합니다). 옮기는 중인 사본에는 '옮기는 중 3/12쪽'과, 편집할 수 있는 사람에게 '이어서 만들기'가 나옵니다.
- 데모의 KV 프로젝트에 PDF에서 옮긴 두 번째 설명용 가상 논문(3쪽, 600단어, 올린 그림 하나와 'PDF 3쪽' 자리 하나, 한국어 뜻 17개와 설명 3개)이 있습니다.
- 배포: 마이그레이션 `20261025230000`을 먼저 적용하고(`npm run -s migration:sql -- 20261025230000 | pbcopy`를 SQL Editor에 붙여 실행, 0.78.0의 `20261025200000` 다음), 다음 MCP 함수, 그다음 태그로 사이트와 플러그인을 올립니다. 마이그레이션 전에는 `save_paper_text`만 실패합니다.

## 0.78.0 — 2026-10-25

A literature record can now carry its paper as a reading: the paper in its own words, read like a long article, with meanings on the words a reader may not know and short explanations of hard passages, in the reader's language. An AI makes it from arXiv's HTML, built from the authors' source rather than the PDF, and writes only the meanings and explanations. The demo includes a synthetic paper to try it.

- 문헌 기록에 논문의 '원문 읽기'가 생깁니다. 논문은 원어 그대로 두고, 모를 만한 단어에만 이 논문의 문맥에 맞는 뜻을, 어려운 대목에 짧은 설명을 답니다. 뜻이 달린 단어(점선 밑줄)를 누르면 작은 창에 뜻과 풀이가, 설명은 넓은 화면에서 본문 옆 여백에, 좁은 화면에서는 문단 아래 접힌 줄로 나옵니다. 문장 전체는 번역하지 않습니다.
- 원문은 PDF를 글자로 읽은 것이 아닙니다. 서버가 arXiv가 저자의 LaTeX 소스로 만든 HTML(없으면 ar5iv)을 옮기고, 수식은 TeX로, 그림·표·인용·각주는 원래 구조대로 둡니다. arXiv의 변환이 실패한 곳이 있으면 그 수를 세어 읽기 화면에 PDF 링크와 함께 알립니다.
- 문헌 페이지의 '원문 보기' 옆에 '원문 읽기'(뜻·설명 수와 언어)가, 읽기본이 없는 arXiv 논문에는 '원문 읽기 만들기'가 나옵니다. 만들기는 이 기록과 요청 글(화면 언어로 뜻과 설명을 달아 달라는)을 채운 'AI에게 맡기기'를 엽니다. 채팅에서 AI에게 직접 부탁해도 됩니다. AI는 뜻이 필요한지, 어느 언어인지 한 번 묻고, 말하지 않으면 계정 언어로 답니다.
- 읽기 화면: 680px 단에 논문 글자(Newsreader), 900px부터 여백 설명, 1,200px부터 왼쪽 차례, 위에 돌아가기·차례·뜻 표시·뜻 언어·원문·전체 화면이 있는 얇은 줄과 읽은 만큼 차는 선. 인용을 누르면 참고문헌이, 각주 표시는 그 각주를 찾아 줍니다. 수식은 보이는 곳부터 조판하고, 긴 논문도 화면 근처부터 그려 40쪽짜리가 약 0.4초에 처음 보입니다. 다시 열면 멈춘 곳부터 이어 읽을 수 있고, 주소(`reading=1`)로 뒤로 가기·새로 고침·링크가 됩니다. 글을 고르면 지금의 '토론'·'AI에게 요청'이 그대로 떠서 뜻이 없는 단어도 물을 수 있습니다.
- MCP 도구 `import_paper_reading`(arXiv에서 원문과 그림을 가져와 만들거나 새 판으로, 뜻은 남김), `get_paper_reading`(약 24,000자씩 쪽으로), `save_paper_glosses`(뜻과 설명을 원문에 맞춰 검사해 합침, 동시 저장은 한 번 더 합치고 `expected_revision`이면 충돌을 알림)와 지침 `get_guide(topic:reading)`(1,582자)이 생겼습니다. 읽기본은 프로젝트 멤버만 보고, 쓰기는 MCP 서버의 전용 함수로만 합니다.
- 데모의 KV 프로젝트에 설명용 가상 논문(1,444단어, Python으로 그린 그림, 한국어 뜻 36개와 설명 6개)이 문헌 기록으로 들어 있습니다.
- 배포: 마이그레이션 `20261025200000`을 먼저 적용하고(`npm run -s migration:sql -- 20261025200000 | pbcopy`를 SQL Editor에 붙여 실행), 다음 MCP 함수, 그다음 태그로 사이트와 플러그인을 올립니다. 마이그레이션 전에는 읽기 도구가 실패하고 문헌 페이지에 원문 읽기가 나오지 않습니다.

## 0.77.0 — 2026-10-25

Every way of making a deck now starts in layouts and a look: a page, the research story and an AI's deck. An AI request names the deck's purpose, look and accent, and its result is slides in layouts that the review shows as slides. Graphs an AI draws from data are Python figures in the deck's look, sized to their slot, with a record of the data and code that drew them under the plot's caption.

- 페이지의 '발표 편집'이 레이아웃 발표로 열립니다. 논문은 저널 클럽(논문 모양), 나머지는 랩 미팅 진행 보고(선명 모양)로 시작하고, 상태 줄이 무엇으로 만들었는지와 '발표 전체'에서 바꿀 수 있다는 것을 알려 줍니다. 제목마다 절이 되고, 그림마다 한 장(도해는 큰 도해, 수식은 수식, 표는 표, 차트·그림은 주장+그림)에 그 그림을 읽는 글이 붙습니다. 슬라이드에 넣지 못한 글과 코드는 발표자 노트로 가고 그 수를 알려 줍니다. 레이아웃 발표에 페이지를 넣으면 절 슬라이드와 함께 그 발표의 모양으로 들어갑니다.
- 연구 이야기 초안도 선명 모양의 레이아웃 발표입니다. 표지(프로젝트·질문·발표자), 지금까지의 답, 출발점, 전환점마다 주장과 그 페이지의 그림, 접은 갈래, 지금, 남은 질문 순서입니다.
- AI 발표 요청 창에서 용도, 모양, 강조색을 고릅니다. AI는 좌표·색·글꼴 없이 레이아웃과 칸만 고른 결과(형식 2)를 보내고, 앱은 읽지 못하는 결과에 무엇이 어디서 틀렸는지 말합니다. 이미 대기 중인 이전 형식의 요청은 그대로 검토합니다.
- 검토 창은 AI의 발표를 슬라이드 그림으로 보여 줍니다. 슬라이드마다 그 슬라이드의 점검(넘침, 빈 칸, 다른 모양에 맞춘 그림 등)이 붙고, 글·노트·출처는 접혀 있습니다. AI가 올린 그림은 도착하는 대로 칸에 들어갑니다. 반영하면 레이아웃 발표 그대로 편집 화면이 열립니다.
- 플러그인의 그래프 도우미에 `slide_context`가 생겼습니다. 발표의 모양(바탕·글자·축·강조색), 칸의 크기(96px = 1인치라 그림 속 글자 크기가 슬라이드 글자 크기와 같음), 용도의 글자 크기, 발표의 글꼴(Research Loop Sans·Serif를 플러그인에 넣음)로 Matplotlib 그림을 그립니다.
- 플롯 블록이 만든 방법(`made`: 데이터·코드의 저장소 경로와 SHA-256, 커밋, 도구, 모양, 칸, 날짜)을 가질 수 있습니다. 도우미의 `figure_record`가 만들고, 페이지와 리더는 캡션 아래에 '만든 방법' 한 줄로 보여 줍니다. 발표의 모양과 다르면 다시 그리라고 알리고, 그림 파일을 바꾸면 지워집니다. 절대 경로나 저장소 밖 경로는 받지 않습니다.
- AI 지침(개정 48)의 발표 절을 레이아웃 발표와 Python 그림에 맞춰 다시 썼습니다. 요청 계약과 합쳐 4,212자로, 이전(6,931자)보다 39% 짧습니다.
- 배포: 마이그레이션 `20261025180000`을 먼저 적용하고(`npm run -s migration:sql -- 20261025180000 | pbcopy`를 SQL Editor에 붙여 실행), 다음 MCP 함수, 그다음 태그로 사이트와 플러그인을 올립니다. 마이그레이션 전에는 데이터베이스가 `made`가 든 플롯 블록을 거절합니다.

## 0.76.0 — 2026-10-25

An AI can now bring a picture from the web with import_research_image: given the image's address and the page it is on, Research Loop copies it from the public internet only and records the page, author, licence and the day it was copied. Pages, slides and PowerPoint show that source under the picture, and a licence nobody knows, or one that limits reuse, is flagged on save and before a talk. The demo's v2 page shows the StreamingLLM figure with its credit.

- AI가 인터넷의 그림을 가져올 수 있습니다. `import_research_image`에 그림 파일 주소와 그 그림이 실린 페이지 주소를 주면, 서버가 공개 인터넷에서만 가져와 프로젝트에 복사하고 출처(페이지, 작성자, 라이선스, 가져온 날)를 그림 블록에 남깁니다. 페이지는 바뀌지 않습니다. 사설·로컬 주소, 다른 포트, 10 MiB 넘는 파일, SVG, 3,200만 화소 넘는 그림은 받지 않습니다.
- 라이선스는 위키미디어의 파일 정보, arXiv 논문의 권리 링크, 페이지가 스스로 밝힌 라이선스 링크에서 읽습니다. 읽지 못하면 AI가 페이지에서 읽은 값을, 그것도 없으면 '모름'으로 둡니다.
- 페이지와 플러그인 리더는 캡션 아래에 출처 한 줄을 둡니다. 서버가 확인하지 못한 라이선스는 '(확인 안 됨)', 재사용이 제한된 라이선스는 '재사용 제한', 없으면 '라이선스 모름'으로 표시합니다.
- 슬라이드(편집 화면, 썸네일, 발표 화면, 발표자 화면)와 PPTX는 그림 캡션의 마지막 줄에 '그림: 작성자 · 라이선스 · 사이트'를 넣습니다.
- 편집기의 그림 창에서 출처 페이지, 작성자, 라이선스를 고칠 수 있습니다. 그림을 바꾸면 예전 출처는 지워집니다.
- 라이선스를 모르거나 재사용이 제한된 그림이 있는 페이지를 저장하면 쓰기는 되고 조언(`advice.image_licence`)이 붙습니다. 발표 점검도 그런 그림을 알려 줍니다.
- AI 지침(개정 47)은 원래 그림이 꼭 필요할 때(논문의 그림, 실제 장치·사진)만 가져오고, CC·퍼블릭 도메인을 먼저 찾고, 출처를 지우지 않고, 남의 그림을 우리 결과의 근거로 쓰지 말라고 합니다.
- 데모의 v2 페이지(attention sink 보존)에 StreamingLLM 논문의 그림 1을 출처와 함께 넣었습니다. 페이지의 그림 캡션은 그림과 8px 떨어지고 한국어 어절을 끊지 않습니다.
- 배포: 마이그레이션 `20261025130000`을 먼저 적용하고(`npm run -s migration:sql -- 20261025130000 | pbcopy`를 SQL Editor에 붙여 실행), 다음 MCP 함수, 그다음 태그로 사이트와 플러그인을 올립니다. 마이그레이션 전에는 데이터베이스가 출처가 든 그림 블록을 거절합니다.

## 0.75.0 — 2026-10-25

Explainers now draw each part as what it is: models as filled blocks, vectors as strips of cells, operations where arrows join as small circles with their sign, stores as cylinders, and the step to the next stage as a double arrow. Columns fit what they hold, link labels stay off other links' lines, and a slide lays a diagram out across when upright it would be too tall. The database and AI guidance accept the new kinds; a page with parts lacking a kind still saves, with a note. Exported PPTX keeps control-link dashes and link labels.

- 도해의 부품은 무엇인지에 따라 모양이 다릅니다. 모델은 채운 블록, 벡터는 칸 띠(이름은 띠 아래, 연결은 띠의 가운데로), 연산은 알약, 화살표가 만나는 곳의 원소별 연산은 기호(더하기·빼기·곱하기·나누기·이어붙이기·내적)를 그린 작은 원, 저장소는 원통, 데이터는 겹친 장, 판단은 마름모입니다. 원은 글자 없이 기호만 그리고, 이름과 설명은 올려 두거나 포커스하면 나옵니다. 종류가 없는 부품은 예전 그대로의 상자입니다.
- 다음 단계나 다음 시점으로 넘어가는 연결은 끝이 열린 두 줄 화살표로 그립니다.
- 열 너비는 담긴 것에 맞습니다. 이름의 긴 단어는 자리가 있으면 끊지 않고, 원만 있는 열은 좁게(40), 상자는 260보다 넓지 않습니다. 0.74.0에서 가로로 서던 도해는 지금도 가로로 섭니다.
- 다른 행에서 오는 갈래는 원의 위나 아래로 한 번 꺾여 들어갑니다(휴대폰의 세로 그림에서는 옆으로). 연결 이름은 다른 연결의 선 위에 놓이지 않고, 돌아가는 선은 이미 그린 선을 덜 가로지르는 쪽을 고르며, 휴대폰에서 첫 열을 건너뛰는 선은 그림 옆의 좁은 길로 돕니다. 메모로 들어가는 화살표는 글자 앞에서 멈춥니다.
- 발표의 도해(편집 화면, 썸네일, PPTX)는 상자에 맞는 가장 큰 크기를 고릅니다. 세로로 서면 너무 길어지던 도해가 가로로 섭니다.
- PPTX에서 제어 연결의 점선이 빠지던 문제(0.47.0부터)와 연결 이름이 PowerPoint·LibreOffice에서 보이지 않던 문제를 고쳤습니다. 두 줄 화살표도 그대로 나갑니다.
- AI 지침(개정 46)은 부품마다 종류를 주라고 하고, 종류마다 무엇에 쓰는지와 모양을 말합니다. 종류 없는 부품이 있는 도해를 저장하면 쓰기는 되고 조언이 붙습니다.
- 데모의 방법 페이지(M1)에서 긴 문맥 토큰은 벡터, 레이어별 예산표는 데이터로 그립니다.
- 배포: 마이그레이션 `20261025100000`을 먼저 적용하고(`npm run -s migration:sql -- 20261025100000 | pbcopy`를 SQL Editor에 붙여 실행), 다음 MCP 함수, 그다음 태그로 사이트와 플러그인을 올립니다. 마이그레이션 전에는 데이터베이스가 vector, symbol, next를 거절합니다.

## 0.74.0 — 2026-10-25

New presentations start from a purpose and a look: four purposes (conference talk, lab meeting, written report to an advisor, journal club) and four looks, with twelve layouts whose slots set sizes, alignment and a single emphasis for you. A layout change moves what has no slot to the next slide, a dragged box places its slide by hand until you restore the layout, and arrows follow the figure they point at. Older decks open unchanged and can take a look. PPTX export follows the same layout and now keeps chart values exact.

- '빈 발표'는 용도 넷과 모양 넷을 고르는 창에서 시작합니다. 용도마다 시작하는 슬라이드와 본문 크기가 다르고(학회·세미나 발표 7장 28→24pt, 랩 미팅 진행 보고 8장 24→20pt, 교수님 서면 보고 10장 20→16pt, 논문 소개·저널 클럽 11장 26→22pt), 모양(선명, 논문, 무대, 보고서)마다 서체, 색, 머리와 바닥이 다릅니다. 표지에는 발표 제목과 계정 이름, 오늘 날짜가 들어갑니다. 화살표 키로 고르고 Enter로 만듭니다.
- 레이아웃은 12개입니다(표지, 절 구분, 한 문장, 주장+그림, 큰 그림, 비교, 큰 수치, 목록, 표, 수식, 도해, 정리). 빈 칸을 누르면 그 칸이 받는 것(그림 파일, 페이지 그림, 표, 도해, 수식, 글)이 나오고, 넣기만 하면 크기와 윗선, 간격이 맞습니다. 강조색은 Focus 칸에만 쓰입니다.
- 레이아웃 단추는 이 슬라이드를 12가지로 미리 보여 주고, 칸이 모자라 옮겨질 상자 수('+1')를 고르기 전에 알려 줍니다. 남는 상자는 바로 다음 새 슬라이드로 갑니다. 실행 취소 한 번이면 돌아옵니다.
- 칸에 든 상자를 끌거나 크기를 바꾸면 그 슬라이드는 직접 배치가 되고, '레이아웃으로 되돌리기'로 돌아갑니다. 화살표(8방향)와 도형은 그림 위의 자리를 기억해서, 모양이나 제목이 바뀌어 그림이 움직이면 따라갑니다.
- '발표 전체'에서 용도, 모양, 강조색을 바꾸면 모든 슬라이드가 다시 배치되고, 이것도 실행 취소 한 번으로 돌아옵니다. 예전 발표는 그대로 열리고 그대로 저장됩니다. '모양 고르기'로 모양을 입힐 수 있습니다.
- 한국어 줄바꿈: '그 결과', '할 것'처럼 붙어 있어야 읽히는 말은 함께 넘기고, 문단의 마지막 줄에 한 어절만 남기지 않습니다. PPTX에도 같은 자리에 줄바꿈 없는 공백을 넣습니다. 예전 발표에도 적용됩니다.
- 차트의 눈금은 둥근 수(1·2·5 단위)이고, 강조할 항목 하나를 고를 수 있습니다. PPTX 차트가 값을 정수로 반올림해 보이던 문제(79.5가 80으로)를 고쳤습니다. 예전 발표에도 적용됩니다.
- PPTX는 화면과 같은 배치로 나갑니다. 보고서의 띠, 논문의 머리 선, 화면과 기준선이 맞는 글, 강조 막대, 칸에 붙은 화살표, 도해 옆 단계 목록까지 같습니다.
- 배포: 마이그레이션은 없습니다. MCP 함수를 올리고(패널이 새 형식의 발표를 읽습니다), 태그로 사이트와 플러그인을 올립니다. 배포 전에 열어 둔 탭은 새로고침해야 새 발표를 엽니다.

## 0.73.0 — 2026-10-24

Research Loop's AI guidance now says each rule once and costs less on every turn: the connect instructions and tool list a model rereads each turn are 27% smaller (28% fewer tokens), and a writing task reads 21–24% less. Who applies a write and how a made-up key is written are one line each in the connect instructions; record guides give their sections without the empty page skeleton; describe_tools says each sentence once per answer. Strict input checks are unchanged. Also fixes six details from the 0.72.0 review.

- AI가 매 차례 다시 읽는 접속 지침과 도구 목록이 27% 줄었습니다(o200k 토큰 28%). 도구 설명은 언제 부르는지, 먼저 읽을 것, 그 도구만의 규칙만 말하고, 역할별 권한 목록은 서버가 지킵니다. 엄격한 입력 검사는 그대로라 지금 받는 호출은 그대로 받고 거절하는 호출은 그대로 거절합니다.
- 누가 쓰기를 바로 적용하는지(바로 적용할 수 없는 쓰기는 검토 요청이 되고, 다른 쓰기로 다시 시도하지 않습니다)와 AI가 지어내는 키(`idempotency_key`, `request_key`)의 형식은 접속 지침에 한 줄씩만 있습니다.
- 쓰는 일 하나에 읽는 core, 기록 지침, 지침 절이 21~24% 줄었습니다. core는 입구와 검토 항목을 되풀이하지 않고 그림 규칙은 한 줄입니다. 기록 지침은 빈 페이지 뼈대 대신 절 목록(표나 코드로 시작하는 절은 그 열이나 언어)과 쓰기 한 줄을 주고, 실험 역할은 속성에만 있습니다. 유형 없이 부르면 유형 목차를 줍니다. 문헌 지침은 절마다 한 번, 영어로 줍니다(지침 개정 5). 앱이 새 페이지에 주는 뼈대와 예전 템플릿 도구의 응답은 그대로입니다.
- `describe_tools`는 한 응답에서 문장을 한 번만 말합니다. 힌트는 읽기만 하는지와 파괴적인지만 주고, 앞 도구가 이미 설명한 필드는 그 도구를 가리킵니다. 숨은 도구 설명 가운데 가장 긴 다섯이 짧아졌습니다.
- 플러그인의 research-loop 스킬이 10,240바이트에서 8,079바이트가 되었습니다. 접속 지침과 같은 뜻의 규칙(요청이 명세, 소유자 대리, 입구 하나, 작은 수정, 짧은 끝맺음)은 남겼습니다.
- 지침 시험이 과제마다 모델에게 보낸 맥락 글자를 셉니다. 기준 답안 11개는 모두 완료, 쓰기 거절 0, 맥락 합계는 23% 줄었습니다.
- 0.72.0 검토가 남긴 여섯 가지를 고쳤습니다. 구현 확인은 실험·분석 페이지가 보여 주지 않을 실행을 모두 알려 줍니다(질문이나 노트에 대한 보고도). 실행 줄의 긴 호스트·장치 목록은 넓은 화면에서도 줄 안에서 줄바꿈합니다. 페이지의 실행 줄은 '실행 정보'라는 이름으로 읽힙니다. 복사 버튼은 두 번 연달아 눌러도 제 이름으로 돌아오고, 경로를 '코드'라고 부르지 않습니다. 폴더와 출력은 C1 제어 문자와 줄·문단 구분자를 거절합니다. 엇나간 주석을 제자리로 옮겼습니다.
- 배포: 마이그레이션은 없습니다. MCP 함수(지침과 도구 목록)를 올리고 태그로 사이트와 플러그인을 올립니다.

## 0.72.0 — 2026-10-24

Analyses now read experiment, observation, cause, conclusion, and always conclude: writing guide 44 adds a results section drawn from how leading researchers report, and new analysis and experiment pages follow it. Run details leave the reading. An implementation report carries the runs an AI started (where, how, how each ended), a sentence can be carried by runs, and Implementation check gets a Runs section that experiment and analysis pages open in one click. The server flags paths, job numbers and commit hashes in result pages.

- 결과 분석은 실험 → 현상 → 원인 규명 → 결론 순서로 쓰고, 끝은 늘 결론입니다. 쓰기 지침 44에 '결과' 절이 생겼습니다. 현상에서는 결정적인 비교를 먼저 차트로 보이고, 원인 규명에서는 그럴듯한 설명을 모두 놓고 ablation, 한 변수 비교, 용량-반응, 오류 분석 같은 확인으로 가립니다. 결론은 질문에 답하는 한 문장에 확신도와 그 이유, 결론을 뒤집을 결과를 붙입니다. 근거가 약해도 "아직 아니다, 이 확인이 가려 준다"까지 씁니다.
- 새 분석 페이지는 실험 · 현상 · 원인 규명 · 결론 절로 만들어집니다. 새 실험 페이지는 질문 → 조건 → 결정적인 비교 → 모든 실행 → 실패 → 관찰 → 세부 설정 순서입니다. 예전 템플릿으로 만든 페이지는 그대로 읽히고, 손대지 않은 빈 절은 지금처럼 숨습니다. 페이지의 '재현 정보' 절은 접혀 있습니다.
- 경로, 노드, GPU, 작업 번호, 명령 같은 실행 세부는 결과 본문에서 빠지고 구현 확인의 '실행'에 모입니다. AI가 돌린 실행마다 무엇을 돌렸는지, 어떻게 끝났는지(완료·실패·중단·진행 중), 어디서 어떻게 돌렸는지가 있고, 명령과 폴더는 복사할 수 있습니다. "seed 3개씩"을 시켰는데 2개만 돌았으면 그 문장이 '일부만'으로 뜹니다.
- 실험 페이지의 핵심 결론 아래 '실행 정보 · 5건 (실패 1)'을 누르면 그 보고의 '실행'으로 갑니다. 분석 페이지에는 근거가 된 실험마다 이 줄이 있습니다.
- AI가 실험·분석 본문에 절대 경로, 작업 번호, 커밋 해시를 쓰면 서버가 옮길 곳을 알려 줍니다. AI가 핵심 결론을 '판단 보류'로 둘 때는 그걸 가려 줄 확인 하나도 적어야 저장됩니다.
- 배포: 마이그레이션 `20261024100000_implementation_runs.sql` 하나를 SQL Editor로 적용하고, 태그의 깨끗한 사본에서 MCP 함수를 올린 뒤 브랜치와 태그를 올립니다. 순서가 바뀌어 사이트가 먼저 나가도 오류는 없고, 실행 정보 줄만 보이지 않습니다.

## 0.71.1 — 2026-10-24

Rebuilds the embedded AI panels using the exact locked dependencies so their checked-in output matches a fresh CI installation. The scheduled legal revisions, independent Google AI approvals, and Free/Paid project limits from 0.71.0 are unchanged.

- 로컬에 설치된 번들러가 잠금 파일보다 새 버전이어서 CI의 패널 원본 대조가 실패하던 문제를 해결했습니다. 잠금 파일대로 다시 설치하고 정식 릴리스 명령으로 패널을 생성합니다.
- 0.71.0의 법률 문서·별도 동의·프로젝트 한도 동작과 시행 일정은 그대로 유지합니다.
- 공급자에게 확인해야 하는 전체 처리국 문의 원고를 미발송 상태로 남겼습니다.

## 0.71.0 — 2026-10-24

Google busy times reach a connected AI only after a separate, recorded approval, including for existing users. New account entitlements prepare limits of two active owned projects for Free and ten for operator-invited Paid accounts, with archived projects excluded and enforcement deferred until the announced date. Korean and English legal revisions, a change notice, preserved previous texts, and current Google data guidance explain the actual service and verified operations.

- Google 바쁜 시간 가져오기와 본인 AI 전달을 분리하고 기존 이용자도 다시 선택하도록 합니다. 본인·팀 AI 전달은 고지 버전과 승인 시각을 기록하며, 재연결·중단 때 초기화합니다.
- Free 소유 프로젝트 2개, 운영자 직접 초대 혜택 Paid 계정 10개 한도를 DB에서 적용합니다. 보관함과 다른 사람 소유 프로젝트 참여는 제외하며 기존 프로젝트는 삭제하거나 강제 보관하지 않습니다. 실제 결제는 도입하지 않습니다.
- 한영 개인정보 처리방침·이용약관 개정안과 사전 공지, Google 별도 고지 및 이전 공개본을 제공합니다. 한도 적용은 공지된 시행일 이후 시작합니다.
- Docker를 복구하고 별도 PostgreSQL 17 Supabase에서 신규 마이그레이션과 전체 SQL 검사를 검증합니다.
- 배포: 새 마이그레이션 3개, MCP Edge 함수와 웹을 함께 올립니다. 운영자 권한과 한도 시행 시각은 확인한 운영 설정으로 별도 지정합니다.

## 0.70.2 — 2026-10-24

The research library's latest edits now continue past the first eight: a More button under the list opens twenty older records at a time, newest first, and the heading shows how many of how many are listed. The keyboard moves on to the first record that opened. The list starts again from eight when the project or the search words change. Nothing new is loaded; the records are the ones the app already holds.

- '모든 기록' 화면의 '최근 수정한 기록'이 8개에서 멈추던 것을 고쳤습니다. 목록 아래 '더 보기'를 누를 때마다 20개씩 더 보이고, 제목 줄 오른쪽에 '31개 중 8개'처럼 개수가 나옵니다.
- '더 보기'를 누르면 새로 열린 첫 기록으로 키보드 초점이 옮겨 가서, 읽던 곳에서 이어 볼 수 있습니다.
- 프로젝트를 바꾸거나 검색어를 바꾸면 다시 8개부터 보입니다. 이미 불러온 기록 목록이라 펼칠 때 페이지를 새로 받지 않습니다.
- 배포: 마이그레이션과 MCP 함수 변경은 없습니다. 사이트만 다시 올립니다.

## 0.70.1 — 2026-10-24

Bold and italics now close before Korean, Japanese and Chinese text even right after a parenthesis or quote, so **활용(exploitation)**이다 renders bold instead of showing its asterisks. Pages, notes, the editor and the plugin panel read Markdown with the CJK-friendly rule, and saved pages need no edit. The writing guide (43) now asks AIs to mark each section's one answer or decision as its key sentence, within the same limits.

- 괄호나 따옴표로 끝나는 굵은 글 바로 뒤에 조사가 붙으면 별표(**)가 그대로 보이던 문제를 고쳤습니다. 예: `**활용(exploitation)**이다`. 페이지, 노트, 편집기, 플러그인 패널이 한·중·일 문장에 맞춘 규칙으로 읽고, 영어 문장은 지금과 같습니다. 저장된 글은 고치지 않아도 굵게 보입니다.
- AI가 중요한 문장을 거의 칠하지 않던 문제: 쓰기 지침 43이 절마다 답이나 결정이 있으면 그 문장을 핵심(형광펜)으로 칠하라고 안내하고, 검토 단계에서 확인합니다. 한도(절마다 핵심 1개, 강조 3개)와 서버 검사는 그대로입니다.
- 배포: 마이그레이션은 없습니다. MCP 함수(지침, 패널)와 사이트를 다시 올립니다.

## 0.70.0 — 2026-10-23

Slides no longer cut words, and PPTX export no longer refuses. Text, lists, tables, captions and titles are measured with glyph widths taken from the fonts, set smaller down to a floor, and past it drawn whole and marked. A checks list in the studio names each place to fix, with one-click fixes: grow the box, or continue on the next slide. PPTX files use Pretendard with Korean attributes, soft wraps, point line spacing and tables shaped like the screen, and the studio says what went in overflowing.

- 슬라이드의 글이 상자 경계에서 잘리지 않습니다. 글·목록·도형·표·캡션·제목이 정한 크기로 들어가지 않으면 하한(본문·표 12pt, 제목 24pt)까지 줄이고, 그래도 넘치면 상자 밖까지 다 보이게 그린 뒤 '넘침'으로 표시합니다.
- 글자 폭을 어림하지 않고 글꼴 파일에서 잰 표로 잽니다. 줄은 화면 글꼴(Pretendard)로 나누고, 크기와 들어감은 PowerPoint·Google Slides가 대신 쓸 수 있는 글꼴까지 가장 넓은 폭으로 판정해, 어느 글꼴로 열어도 줄이 늘지 않습니다. 한글 줄은 전보다 상자를 더 채웁니다.
- 표는 내용에 맞춰 열 너비를 나누고 숫자 열은 오른쪽으로 정렬합니다. 그림 캡션은 필요한 만큼 여러 줄이 되고 그만큼 그림이 작아집니다(캡션이 상자의 40%를 넘으면 표시). 차트 항목 이름이 길면 16px까지 줄이고 두 줄로 씁니다.
- 편집 화면 머리의 '점검 N'에서 고칠 곳과 다듬을 곳을 한 번에 보고, 줄을 누르면 그 슬라이드의 그 상자로 갑니다. 고칠 곳이 있는 슬라이드에는 점이, 상자에는 주의 테두리와 꼬리표가 붙습니다. 상자를 고르면 '상자 키우기'나 '다음 슬라이드로 잇기'로 바로 고칩니다. 잇기는 들어가는 만큼 남기고 나머지를 바로 뒤 새 슬라이드로 옮깁니다(목록은 항목, 표는 행, 글은 문단이나 문장 단위).
- PPTX 내보내기는 맞춤 때문에 거부하지 않습니다. 글꼴은 Pretendard(세리프 슬라이드는 MaruBuri)이고, 한글 문자 집합과 ko-KR 언어를 적으며, 강제 줄바꿈 없이 문단만 나누고, 줄 간격은 화면과 같은 pt 값입니다. 표의 열 너비·선·정렬도 화면과 같습니다. 내보낸 뒤 머리 아래 띠가 넘친 곳과 읽지 못한 그림을 슬라이드 링크와 함께 알립니다.
- 음수 막대의 값이 아래 항목 이름과 겹치던 문제와, 고치는 중인 슬라이드의 썸네일이 바로 바뀌지 않던 문제를 고쳤습니다.
- 80장 발표를 그리는 시간이 8.19ms에서 3.27ms로 줄었습니다.
- 배포: 마이그레이션과 저장 형식 변경은 없습니다. 사이트와 MCP 함수(패널)를 다시 올립니다.

## 0.69.0 — 2026-10-20

Notes an AI writes as an A-to-Z explanation can now be bound like a book: a cover note's fields.series orders 2–40 notes. The cover lists the parts before its body; each part shows its series and place under its title, unfolds the contents, and ends with the previous and next parts. People reorder or take parts out on the cover, and the notes stay. The writing guide (42) tells AIs to write such explanations as a series, and the MCP server refuses a series that breaks a rule, naming it.

- AI에게 어떤 개념을 처음부터 끝까지, 단계별로 설명해 달라고 하면 보통 노트 여러 편으로 나눠 씁니다. 이제 이 노트들을 책처럼 시리즈로 묶습니다. 표지 노트 하나가 2–40편의 순서를 가지고, 데이터베이스 변경은 없습니다.
- 표지에서는 본문 앞의 목차에서 편마다 번호, 제목, 한 줄 설명을 보고 '1편부터 읽기'로 시작합니다. 각 편에는 제목 아래에 시리즈 이름과 '2/3편', 그 자리에서 펼치는 목차가 있고, 본문 끝에 이전 편과 다음 편이 있습니다. 첫 편의 이전과 마지막 편의 다음은 표지로 갑니다. 편을 넘겨도 읽기 창의 위치와 전체 화면은 그대로입니다.
- 표지의 '순서 편집'에서 편을 위아래로 옮기거나 뺍니다. 키보드로도 똑같이 쓸 수 있고, 빼도 노트는 지워지지 않습니다. 남는 편이 2개보다 적으면 '시리즈 풀기'로 풉니다. 편집하는 사이 다른 곳에서 순서가 바뀌었으면 저장하지 않고 알려 줍니다.
- 보관되었거나 찾을 수 없는 편은 목차에 흐리게 남고, 번호와 이전·다음에서는 빠집니다. 표지를 보관하면 시리즈가 풀립니다.
- 노트 목록에서는 표지에 '시리즈 · 3편', 각 편에 '시리즈 이름 · 2편' 라벨이 붙습니다. 시리즈 이름으로 검색하면 그 편들도 나옵니다.
- AI 지침: 쓰기 지침 42의 핵심에 여러 편으로 나눠야 하는 설명은 시리즈로 쓴다는 내용을 넣었고(8,093자), 쓰는 법은 노트 속성 안내(revision 10)에 있습니다. 각 편을 먼저 쓰고 표지는 마지막에 쓰며, 편 제목에 번호를 넣지 않고 본문에 목차나 다음 편 링크를 넣지 않습니다. 이미 있는 노트도 AI에게 부탁하면 시리즈로 묶습니다.
- MCP 서버는 규칙에 어긋난 시리즈를 규칙 이름(`series.shape`, `series.cover`, `series.chapter`, `series.nested`, `series.taken`)과 함께 거절합니다. 노트 만들기와 고치기, 일괄 고치기, 변경 제안에서 모두 검사합니다.
- 데모 프로젝트에 3편짜리 시리즈를 넣었습니다.
- 배포: 마이그레이션은 없습니다. MCP 함수(검사와 지침)와 사이트를 다시 올립니다.

## 0.68.0 — 2026-10-20

AIs can now mark the sentences a reader must not miss: [sentence]{.key} for the answer a section must keep, .support for evidence, .counter for a contrary result or risk, .unverified for an assumption or unrun check. Each has one look (marker, green, double red, wavy amber) and keeps the text colour. The writing guide allows one key and three marks per section, one per paragraph, one sentence each, and the MCP server refuses an AI write that adds marks past that. People mark and clear them in the editor.

- AI가 페이지의 중요한 문장을 네 가지 뜻으로 칠합니다. 핵심은 형광펜과 굵게, 근거는 초록 밑줄, 반대·위험은 빨간 이중 밑줄, 미확인은 주황 물결 밑줄입니다. 글자색은 그대로라 링크(색 글자)나 용어 설명(회색 점선)과 헷갈리지 않고, 마우스를 올리면 이름이 뜹니다.
- 너무 많이 칠하지 않게 한도를 둡니다. `##` 절마다 핵심 1개와 강조 3개, 문단이나 목록 항목마다 1개, 강조 하나에 한 문장까지이고, 제목·캡션·표·인용·콜아웃·코드에는 칠하지 않습니다. 쓰기 지침(revision 41)이 이렇게 안내하고, MCP 서버는 AI의 페이지 쓰기가 한도를 넘으면 규칙 이름(`emphasis.key` 등)과 함께 거절합니다. 사람이 칠해 둔 강조는 그대로 두고, AI의 쓰기가 강조를 늘릴 때만 거절합니다. 사람이 한도보다 많이 칠한 문단도 AI가 고칠 수 있습니다.
- 편집기에서 직접 칠하고 지울 수 있습니다. 도구 막대의 '강조'나 ⌘/Ctrl+Shift+H로 메뉴를 열고 1–4로 칠하고 0으로 지웁니다. 아무것도 고르지 않았으면 커서가 있는 문장을 칠합니다. 사람이 칠하는 강조에는 개수 제한이 없습니다.
- 편집기에서 굵게 쓴 문장의 일부만 강조하거나 링크를 걸고 저장하면 별표(**)가 그대로 보이던 문제를 고쳤습니다.
- 한 줄 미리보기와 슬라이드에는 표시 없이 글만 남습니다. 화면 낭독기는 '반대·위험: …'처럼 이름을 먼저 읽고, 복사한 글에는 이름이 섞이지 않습니다.
- 차트 문법은 쓰기 지침의 핵심에서 evidence 섹션으로 옮겼습니다. 차트를 그릴 때만 필요한 내용이라, 핵심 지침이 8,074자에서 8,050자로 줄었습니다.
- 배포: 마이그레이션은 없습니다. MCP 함수(검사, 지침, 패널), 사이트, 플러그인을 다시 올립니다.

## 0.67.1 — 2026-10-18

AIs now have one rule set for explaining a visual: say how to read it, what changes, what it means for the research and what is not verified, beside the visual and again in the final reply; keep interactions computed from one state and toy examples labelled. MCP clients read it as get_guide(topic:writing, section:visuals) and the plugin bundles it as a reference. Writers of numbers without a figure are not sent to it.

- AI가 그림이나 인터랙티브 설명을 만들 때 따를 규칙을 한곳에 모았습니다. 그림이 무엇에 답하는지, 어떻게 읽는지, 무엇이 보이거나 바뀌는지, 방법이나 결정에 무슨 뜻인지, 무엇이 확인되지 않았는지를 그림 옆과 최종 답변에 함께 씁니다. 파일·위젯·링크만으로는 설명이 아닙니다.
- 인터랙션은 관계를 더 잘 보여 줄 때만 쓰고, 계산되는 값은 같은 입력 상태에서 함께 바뀌게, 손으로 그린 단계는 그렇다고 밝히게 했습니다. 개념 예시·실측·실행 안 한 제안을 구분하고, 도식이 효과를 입증하지 않는다는 점(설명 분산 ≠ 과제 성능, FLOPs 감소 ≠ 실측 속도)을 적습니다.
- MCP에서는 `get_guide(topic:writing, section:visuals)`로, 플러그인에서는 `visual-explanations.md` 참조로 같은 원본을 읽습니다. explainer·equation 지침과 시각화 지침이 이곳을 가리키고, 숫자나 표만 쓰는 작업은 그림이 있을 때만 읽습니다.
- Codex가 만든 변경을 검토해 넣었습니다. AI가 읽는 문서에서 관리용 문장을 빼고, 섹션을 3,938자에서 2,254자로 줄였습니다.
- 배포: 마이그레이션은 없습니다. 지침이 바뀌었으니 MCP 함수를 다시 올립니다.

## 0.67.0 — 2026-10-18

A question's page puts the evidence it cites under its answer, counter-evidence first, and folds every round before the last three, saying how many still wait to be read. The briefing lists first the changes to what a checked conclusion or an open question cites, and says which. A judgment a person confirmed leads its page. Requests for AI now say to ask the AI to check its queue, which is what makes it take them. The usage history switch says what it counts. The trial's fidelity checks read what a run wrote, not only its numbers.

- 질문 페이지는 '지금까지의 답' 바로 아래에 '이 질문의 근거'를 둡니다. 질문이 인용한 기록을 모두 반대 근거, 불확실, 지지, 계획 순으로 보여 줘서, 근거가 6개를 넘어도 반대 근거가 지지 근거 뒤로 접히지 않습니다. 회차에도 나오는 결과는 여기서는 답에 대해 무엇을 말하는지로, 회차에서는 예측과 나란히 읽힙니다.
- 회차는 최근 3개만 펼치고 그 앞은 하나로 접어 위에 둡니다. 접힌 묶음에는 해석을 기다리는 결과 수나, 질문이 지금 머문 회차의 상태를 적습니다. 0.66.2는 해석을 기다리는 회차를 모두 펼쳐서, 그런 회차가 많으면 다시 전부 펼쳐졌습니다.
- 브리핑의 '지난 방문 이후'는 확인한 결론이나 열린 질문이 근거로 인용한 기록의 변경을 먼저 보여 주고, 제목 아래에 이유를 적습니다('…'에서 확인한 결론의 근거, 메인 질문의 근거, 질문 '…'의 근거). 인용은 먼저 보이는 이유일 뿐, 결론이나 답이 바뀌었다는 뜻은 아닙니다.
- 사람이 확인한 판단이 있으면 선택 이력이 그 페이지 본문 앞에 옵니다. 판단이 없거나 제안·저장 대기뿐이면 전처럼 끝의 정보 묶음에 있습니다. 쓰던 판단 초안은 다른 사람이 첫 판단을 확인해 자리가 바뀌어도 그대로 따라갑니다.
- AI 요청 문구를 바로잡았습니다. 0.66.2의 '다음 세션에 가져갑니다'는 지킬 수 없는 약속이었습니다. AI는 접속할 때 대기열을 알려 받지만 처리까지 정해져 있지는 않아서, 이제 'AI에게 대기열을 확인해 달라고 하면 가져갑니다'라고 씁니다.
- 내 사용 기록 스위치 아래에 무엇을 세는지 한 줄을 둡니다. 화면과 작업 종류별 횟수만 세고, 연구 내용은 남기지 않으며, 로그아웃하면 지워집니다.
- 시험(trial)의 충실 판정이 숫자만이 아니라 쓴 내용을 봅니다. ml-notebook-en은 LongBench의 3.1점 감소를 그 변화에 이어 적었는지, 반대 주장이 섞이지 않았는지 보고, med-literature-ko는 재입원율이 센서군 18.4%, 일반 진료군 27.1%에 바르게 붙었는지 봅니다. 0.67.0 전 기준선과는 충실률을 그대로 비교하지 않습니다.
- 배포: 마이그레이션은 없습니다. 이번 버전 번호를 알리도록 MCP 함수를 다시 올립니다.

## 0.66.2 — 2026-10-18

The privacy policy taking effect on October 25 states the basis for each kind of information, how it is destroyed, and each overseas recipient's contact and legal basis, and corrects three facts: Resend sends sign-up and password emails, the data is stored in Seoul, and Supabase contracts through Supabase Pte. Ltd. The previous policy stays readable. Invitations forget the invited address once used. Wording that lost a condition in 0.66.0 states it again, earlier rounds fold past a waiting one, equation checks must try each variable off 0 and ±1, and the briefing counts the reader's days.

- 개인정보 처리방침(10월 25일 시행)에 법이 공개를 요구하는 항목을 채웠습니다. 정보마다 처리 근거(계약 이행 또는 정당한 이익)를 적었고, 파기 방법과 국외 이전받는 회사의 연락처, 이전 시기와 방법, 근거를 넣었습니다. 실제와 달랐던 세 가지도 바로잡았습니다. 가입·비밀번호 메일도 Resend로 나가고, 데이터베이스는 서울에 저장되며, Supabase의 계약 회사는 Supabase Pte. Ltd.(싱가포르)입니다. 탈퇴 뒤 공동 기록에 남는 계정 번호와 되돌릴 수 없게 바꾼 이메일 값도 사실대로 적었습니다. 이름은 법에 맞춰 '개인정보 처리방침'이 되었고, 첫 화면의 링크는 다른 안내보다 굵게 보입니다.
- 이전 방침(10월 15일~24일)은 `/privacy/ko/2026-10-15`, `/privacy/2026-10-15`에서 그대로 읽을 수 있고, 새 방침의 변경 이력이 그곳을 가리킵니다.
- 가입 문구는 "이용약관에 동의하게 됩니다"까지입니다. 개인정보 처리방침은 동의를 받는 문서가 아니라 공개하는 문서이고, 서비스는 동의가 아니라 계약 이행을 근거로 처리하므로 링크로 보여주기만 합니다.
- 초대는 수락되거나 취소되면 초대받은 이메일 주소와 메시지를 바로 지우고, 30일 뒤에는 기록째 지웁니다. 수락되지 않은 채 기한이 지난 초대는 소유자의 멤버 목록에 30일 동안 남았다가 지워집니다. 매일 새벽에 도는 정리 작업이 맡습니다.
- 0.66.0에서 문구를 줄이다 빠진 조건을 되살렸습니다. AI 요청은 "AI를 연결하면 가져갑니다"가 아니라 "다음 세션에 가져갑니다"이고, 선택 이력의 검토는 승인되어도 Owner나 Semi-Owner가 그 화면에서 확인해야 현재 판단이 됩니다. 예측이 없는 회차는 "예측 없이 실행했습니다"가 아니라 "실행 전 예측 기록 없음"이라고 씁니다. 앱이 아는 것은 기록이 없다는 데까지이기 때문입니다. 디자인 원칙에 이런 조건은 줄여도 남긴다는 줄을 더했습니다.
- 질문 페이지는 오래된 회차 하나가 해석을 기다려도 나머지 정리된 회차를 접습니다. 지금까지는 맨 앞 회차 하나가 기다리면 나머지도 모두 펼쳐졌습니다. 기다리는 회차는 접힌 묶음 밖에 제 번호로 남습니다.
- 수식의 점검값은 다른 값을 가질 수 있는 변수마다 한 번은 0과 ±1이 아닌 값을 써야 합니다. 여러 식이 거기서 같은 값을 내서(x²와 x³은 0과 1에서 같습니다) 그런 점만으로는 확인되는 것이 없었습니다. 지침은 revision 39입니다.
- 브리핑의 '지난 14일 작업 423건'은 기록과 날짜의 짝을 센 값이라 작업 개수로 읽혔습니다. 이제 비율만 보여주고, 날짜도 UTC가 아니라 읽는 사람의 날짜로 셉니다.
- 배포: 마이그레이션 `20261018120000_forget_used_invitations.sql`을 먼저 적용합니다(`npm run -s migration:sql -- 20261018120000`). 수식 점검과 패널이 바뀌어 MCP 함수도 다시 올립니다.

## 0.66.1 — 2026-10-18

The AI connection page now scrolls, so a long list of AIs no longer hides the Allow button, and when the browser stays on the page after you allow or decline, the page says so within three seconds instead of showing the hand-off forever. AIs with the same name are told apart by when they were last used. Rows of the research tree beside many live branches shorten their tags instead of losing the title or running past the card.

- 승인 화면이 스크롤됩니다. 이 앱은 문서 전체가 아니라 화면마다 스크롤하는데, 승인 화면은 높이의 하한만 있어 스스로 스크롤하지 못했습니다. 그래서 AI 목록이 길면 권한과 허용 버튼이 창 아래로 잘렸습니다. 이제 창보다 긴 승인 화면은 위에서부터 시작하고 화면 자체가 스크롤됩니다.
- 허용하거나 거절한 뒤 3초 안에 AI 쪽 페이지로 넘어가지 않으면, 'AI로 돌아가는 중' 대신 '연결을 허용했습니다'와 다음 할 일을 보여줍니다: AI에서 연결됐는지 확인하고 창을 닫고, 안 됐으면 AI에서 다시 로그인. AI의 주소가 늦게 답하거나 답하지 않으면 브라우저가 이 페이지에 남는데, 지금까지는 로딩만 보여서 연결이 끝났는지 알 수 없었습니다. '승인 후 돌아갈 곳'은 버튼 이름에 맞춰 '허용하면 돌아갈 곳'이 되었습니다.
- 연결할 AI 목록이 마지막으로 쓴 시각까지 보여줍니다. 같은 날 다시 로그인해 생긴 같은 이름의 AI를 구별할 수 있습니다. 이름이 앱 이름과 같으면 앱 이름을 한 번만 씁니다.
- 연구 트리에서 살아 있는 가지가 많으면 선이 폭을 많이 차지해 줄의 글자가 쓸 자리가 좁아집니다. 지금까지는 태그와 관련 기록이 줄어들지 않아 제목이 사라지고, '지금' 표시와 관련 기록이 카드 끝에서 잘렸습니다. 이제 줄마다 남은 폭에 맞춰 덜 중요한 것부터 줄입니다: 갈래 종류는 기호만 남기고, 가지 이름은 줄였다가 숨기고, '중요'와 '지금'은 기호만 남기고, 관련 기록은 줄였다가 수를 줄입니다. 제목은 말줄임표로 끝날 뿐 사라지지 않습니다. 소개 페이지의 예시 트리도 휴대폰 폭에서 제목이 보입니다.
- 원격 서버에서 로그인이 `Address in use (os error 98)`로 끝나면 설정에 고정한 콜백 포트를 다른 프로그램이 쓰는 것입니다. 연결 안내의 문제 해결 표에 확인 방법과 다른 포트로 로그인하는 명령을 적었습니다.
- 배포: 웹사이트만 바뀝니다. 마이그레이션과 MCP 함수는 그대로입니다.

## 0.66.0 — 2026-10-18

When an AI tool signs in again, the approval screen now asks which AI it is: a new one, or one of yours, which keeps its name, permissions and project approvals while the connection it used before stops working. Until now each sign-in that registered a new client added another AI without project approvals. The interface's own words were rewritten to read as a person writes them: no sentences glued to labels, no arrows on links, short statuses.

- AI가 다시 로그인하면 승인 화면이 **연결할 AI**를 묻습니다. **새 AI**로 추가하거나 내 OAuth AI 중 하나를 고릅니다. 고른 AI는 같은 AI 그대로라 이름, 권한, 프로젝트 승인, 기록이 이어지고, 그 AI를 쓰던 이전 연결은 끊깁니다. 지금까지는 Codex처럼 로그인할 때마다 OAuth client를 새로 등록하는 도구가 다시 로그인하면 '내 AI'에 프로젝트 승인 없는 AI가 하나씩 늘었습니다.
- 목록에는 같은 앱의 AI가 먼저, 최근에 쓴 순서로 나옵니다. 기본은 새 AI이고, 기존 AI를 고르면 그 AI의 권한이 아래 권한 칸에 채워지며 무엇이 이어지고 무엇이 끊기는지 한 줄로 보입니다. 승인하는 연결이 이미 내 AI 중 하나라면 묻지 않습니다.
- '내 AI'에 같은 AI가 여러 개 있다면 다시 로그인할 때 생긴 것입니다. 쓰지 않는 것은 '내 AI'에서 지우고, 다음 로그인부터 쓰던 AI를 고르세요. 연결 안내의 문제 해결 표에도 적었습니다.
- 화면의 말을 사람이 쓰듯 고쳤습니다. 라벨 뒤에 가운뎃점으로 문장을 잇지 않고, '이름 — 설명'과 링크 끝의 화살표를 없앴습니다. 상태 메시지는 무엇이 일어났고 무엇을 하면 되는지만 씁니다("전달 결과 미확인 · 자동 재요청하지 않습니다…" 대신 "요청이 전달됐는지 확인하지 못했습니다. 다시 보내기 전에 AI 협업의 대기열을 확인하세요."). 제목 아래 설명 문장은 빼고, 주의할 점은 누를 때 보입니다. 영어, 일본어, 프랑스어도 함께 고쳤습니다.
- 소개 페이지의 문구를 새로 썼고("AI와 함께 쓰는 연구 노트"), 예시 창의 설명은 창 아래에 둡니다. 발표 화면에서 메모나 원문 창을 열 때 뒤를 흐리게 하던 효과는 어둡게만 가립니다.
- 이 규칙은 `docs/design-principles.md`의 '화면의 말'에 있고, `src/ui/copyStyle.test.ts`가 모든 화면 문구를 검사합니다.
- 배포: 새 마이그레이션 `20261018100000_continue_oauth_agent.sql`을 먼저 적용합니다(`npm run -s migration:sql -- 20261018100000`). 패널 문구가 바뀌어 MCP 함수도 다시 올립니다.

## 0.65.3 — 2026-10-18

Signing out of the website no longer signs out the AIs connected to your account: it ends that browser's session only, so Codex and Claude Code on other computers stay connected. The plugin no longer needs updating by hand: Codex picks up a new version when it starts, and Claude Code does once auto-update is on for this marketplace. On a remote server, `codex mcp login --no-browser` signs in without port forwarding. You can delete your account yourself from personal settings.

- 웹사이트에서 로그아웃하면 그 브라우저의 세션만 끝납니다. 지금까지는 Supabase의 기본값대로 계정의 모든 세션을 지워서, 다른 컴퓨터의 Codex·Claude Code 연결까지 끊겼고 다음 토큰 갱신에서 다시 로그인해야 했습니다. 비밀번호를 바꾸면 다른 세션이 모두 끝나는 것은 Supabase 서버의 동작이라 그대로입니다.
- 플러그인은 손으로 업데이트하지 않습니다. Codex는 시작할 때 Git 마켓플레이스를 확인해 새 버전을 받고, Claude Code는 이 마켓플레이스의 자동 업데이트를 켜 두면 받습니다. 연결 안내와 플러그인 README가 그렇게 말하고, 다시 설치하라는 안내는 뺐습니다. VS Code나 앱에서 다시 설치하면 Codex가 로그인을 새로 시작하고 '내 AI'에 연결이 하나 더 생깁니다.
- 원격 서버에서는 `codex mcp login research-loop-plugin --no-browser`로 로그인합니다. 나온 주소를 내 컴퓨터 브라우저에서 열어 승인하고, 열리지 않는 `127.0.0.1` 주소를 서버의 터미널에 붙여 넣으면 끝납니다. '내 AI'의 원격 서버 안내도 같은 방식입니다.
- 개인 설정에서 계정을 바로 삭제합니다. 운영자에게 메일을 보내던 절차 대신, 삭제 버튼이 이 계정이 정할 것을 묻고 창을 엽니다: 한 문장, 떠나는 공유 프로젝트, 내가 소유한 공유 프로젝트를 보관할지 지울지, 내보내기 링크, 비밀번호. 비밀번호는 세션을 남기지 않는 클라이언트로 다시 로그인해 확인하고, 서버는 5분 안에 비밀번호로 로그인한 토큰일 때만 지웁니다. 개인정보처리방침의 삭제 항목과 시행일(2026-10-25)을 고쳤습니다.
- 설정 화면들의 제목 아래 설명 문장을 뺐습니다. 버튼이 하는 일은 라벨에, 되돌리기 어려운 일의 결과는 누를 때 여는 확인 창에 있습니다. Google Calendar의 상태는 단어로, 알림은 문장으로 바뀌었고, 빈 목록은 '아직 없음'이라고 씁니다.
- 배포: 새 Edge Function `delete-account`를 올립니다(`npx supabase functions deploy delete-account`, `supabase/config.toml`의 `verify_jwt = true`를 따름). 새 마이그레이션은 없습니다.

## 0.65.2 — 2026-10-17

A release tag now deploys the website and publishes the plugin only after every CI check passes on the tagged commit. Under an equation's result, readers see the exact expression its sliders compute, and an AI that writes one gives two or three values worked out from the TeX: a save computes the expression there and refuses a disagreement. The guidance trial now grades whether a run wrote the request's facts, such as a result's direction and numbers, apart from whether it finished.

- 릴리스 태그를 올리면 그 커밋에서 CI 네 가지(웹, Deno, SQL, e2e)가 모두 통과한 뒤에만 웹사이트를 배포하고 플러그인을 냅니다. 지금까지는 태그와 함께 배포 워크플로가 따로 돌아서, 0.65.1은 SQL 테스트와 e2e 대부분이 그 커밋에서 돌지 않은 채 나갔습니다. Cloudflare의 Workers Builds가 켜져 있으면 이 순서를 건너뛰고 바로 배포하므로 꺼 둡니다(Workers → 설정 → Builds → 연결 끊기). `npm run check:site -- --wait 2400`이 CI와 배포를 기다렸다가 확인합니다.
- 수식의 결과 아래에 실제로 계산하는 식이 그대로 나옵니다(`계산식 B × 3 × s / (2 + s)`). 위의 식이 일반 규칙이고 슬라이더는 그 한 경우를 계산할 때(레이어 셋, 바깥 둘의 민감도 1) 무엇을 계산하는지 읽는 사람이 바로 봅니다.
- AI가 계산식을 쓰면 TeX로 손수 계산한 점검값 두세 개(`evaluate.checks`)를 함께 보내야 합니다. 서버는 그 점에서 계산식을 계산해 1% 넘게 어긋나면 두 값을 밝혀 저장을 거절합니다("B=0.6, s=6에서 계산식은 1인데 점검값은 1.35"). 점검값은 블록에 남아, 페이지를 통째로 다시 쓸 때도 다시 계산하지 않고 대조됩니다. 앱에서 사람이 수식을 고칠 때는 점검값을 요구하지 않고, 남아 있는 점검값만 계산식과 맞는지 봅니다.
- 데모의 예산 식과 가이드 예시가 보여 주는 식 그대로 계산합니다. 예산 슬라이더는 0.4까지이고, 식에 없던 상한(1)을 뺐습니다. 가이드(개정 38)는 계산식의 모든 부분이 TeX에 있거나 라벨·캡션이 말해야 한다고 적고, 소개 페이지의 식은 `196 * …` 대신 `1.96 * … * 100`으로 씁니다.
- 지침 시험에 '충실' 판정이 생겼습니다. 결과의 방향, 핵심 수치, 날짜, 프로젝트 규칙처럼 요청과 기록의 사실을 그대로 옮겼는지를 과제마다 기계적으로 봅니다. 결과를 거꾸로 적고도 완료로 세던 실행은 이제 완료이되 충실하지 않은 실행으로 나옵니다. `summary.md`의 모델별 표에 충실 열이 있고, 완료의 정의는 그대로라 이전 기준선과 비교됩니다.
- 배포: 새 마이그레이션 `20261017100000_equation_checks.sql`을 MCP 함수보다 먼저 적용합니다(`npm run -s migration:sql -- 20261017100000`).

## 0.65.1 — 2026-10-17

Code excerpts for implementation reports no longer read through a symbolic link, so a report cannot carry a file from outside the repository, and a new file nobody asked for (a checkpoint link, a large result file, a nested repository, a Korean file name) no longer stops the excerpt. The ChatGPT request dialog opens on a blank, focused request: suggestions only fill it, and the send button or Cmd/Ctrl+Enter sends. Account and task-assignment emails are in English, in one layout.

- 구현 보고에 코드를 옮겨 오는 도우미(`scripts/code-excerpt.mjs`)가 작업 트리의 심볼릭 링크를 따라가지 않습니다. 저장소 밖 파일(예: `~/.ssh` 아래)이 링크를 타고 보고에 실려 팀 프로젝트에 저장되던 길을 막았습니다. 발췌할 파일은 저장소 안의 5 MB 이하 일반 파일이어야 합니다.
- 발췌를 요청하지 않은 새 파일은 git처럼 세기만 합니다. 체크포인트·데이터 링크(링크는 git이 저장하는 대로 1줄), 큰 결과 파일, 저장소 안의 다른 저장소(0줄), 바이너리 파일(0줄)이 있어도 발췌가 멈추지 않습니다. 한글 이름 파일이 있으면 발췌가 멈추고 바뀐 한글 파일이 따옴표 붙은 이름으로 적히던 문제도 고쳤습니다.
- ChatGPT 요청 창이 빈 입력칸에 커서를 둔 채 열리고, 같은 대상을 다시 열면 쓰던 요청이 남아 있습니다. 쉽게 설명·근거 확인·개선안은 칸을 채우기만 하고, 보내기는 버튼이나 ⌘/Ctrl+Enter로만 합니다. Enter는 줄바꿈이고 한글을 조합하는 중에는 보내지 않으며, 저장하지 않은 편집이 있거나 전달 중일 때는 단축키도 동작하지 않습니다. 선택한 글의 인용은 글을 골랐을 때만 '인용 범위'에 나옵니다.
- 계정 메일(가입 확인, 초대, 로그인 링크, 이메일 변경, 비밀번호 재설정, 재인증 코드, 보안 알림 일곱 가지)과 작업 배정 메일이 같은 영어 양식을 씁니다. 작업 메일은 배정한 사람과 할 일 제목을 이스케이프하고 https 링크만 넣으며, 텍스트 본문도 함께 보냅니다.
- 배포: 작업 메일은 `task-email-worker` 함수를 배포해야 바뀝니다. 계정 메일 템플릿은 지금 값을 백업한 뒤 Supabase의 Email Templates 화면이나 Management API로 직접 넣고(`supabase/templates/README.md`), 보안 알림은 알림마다 켜야 나갑니다. 새 마이그레이션은 없습니다.

## 0.65.0 — 2026-10-17

A model now carries 18 tools on every turn instead of 75: the core tools and three meta tools. The other tools sit in eight groups; describe_tools gives their arguments, and call_tool_read or call_tool_write calls them through the same handler, checks and permissions. One get_guide replaces eleven guide tools. A first sentence that overviews show must fit 180 columns and a new title 120, and writes return what overviews will show, with advice on a missing bottom line, a title in codes or run ids up front.

- 모델이 매 차례 받는 도구 목록이 75개, 약 74,000자에서 18개, 약 24,000자로 줄었습니다. 핵심 도구 15개와 메타 도구 3개(`describe_tools`, `call_tool_read`, `call_tool_write`)만 목록에 두고, 나머지 49개는 records·questions·tree·planning·ai_tasks·reviews·discussions·projects 여덟 그룹에 있습니다. `describe_tools(group)`이 인자를 알려 주고, `call_tool_read`·`call_tool_write`는 직접 부를 때와 같은 처리기·입력 검사·권한으로 부릅니다. 어느 도구든 이름으로 부르면 지금처럼 동작하고, 패널이 부르는 도구는 그대로 목록에 있습니다.
- 가이드 도구 열한 개가 `get_guide({topic, section?, type?})` 하나가 됐습니다. 주제는 writing, record, question, tree, meeting, task_analysis, literature, visualization, workflow, manual이고 예전 도구와 같은 내용을 돌려줍니다. 예전 이름도 계속 동작합니다.
- 개요가 보여 주는 첫 문장은 쓰는 자리에서 지킵니다. 질문의 답, 결과의 뜻, 예측의 첫 문장은 180칸, AI가 새로 짓거나 바꾸는 제목은 120칸 안이어야 하고, 넘으면 규칙(`lead.*`, `title.width`)과 잰 폭·한계를 붙여 거절합니다. 저장된 글을 그대로 다시 보내면 통과하고, 패널에서 사람이 고친 제목은 저장 한도만 봅니다.
- 쓰기가 개요에 어떻게 보일지 돌려줍니다. 연구 기록을 쓰는 도구는 결과에 `readBack`(개요에 나갈 글)과 `advice`(핵심 결론이 없음, 코드뿐인 제목, 맨 앞의 실행 ID·경로)를 싣습니다. 조언은 쓰기를 막지 않고, 지침 계수기가 `advised`로 셉니다.
- 접속 지침이 목록에 없는 도구를 부르는 법과 쓰기 전에 읽을 `get_guide` 주제를 알려 줍니다(2,139자에서 2,125자로). 도구 설명·가이드·오류와 앱의 AI 요청 문구(네 언어)도 `get_guide`를 가리킵니다.
- 지침 시험은 `call_tool_*` 호출을 그것이 닿은 도구로 채점하고, 쓰기가 받은 조언 가운데 마지막 상태에서 고친 몫을 모델별로 보여 줍니다. 기준선(v0.64.3)과 같은 날 `npm run guide:eval -- --hosts claude,codex`로 비교합니다.
- 새 마이그레이션은 없습니다. MCP 함수만 배포합니다.

## 0.64.3 — 2026-10-17

Some Claude Code versions end a run that met the plan's usage limit with the limit message as an ordinary answer. The cross-model trial now reads such a message, given before any tool call, as the limit: the run is set aside and Claude Code's remaining runs are skipped, instead of each counting as the model failing its task. The guidance is unchanged.

- 사용 한도를 보통 답처럼 내놓는 Claude Code도 한도로 봅니다. 일부 버전은 한도에 닿은 실행을 오류가 아니라 답("You've hit your limit …")으로 끝내는데, 지금까지는 그 실행과 뒤의 실행이 모두 모델이 과제를 못 한 것으로 셈됐습니다. 도구를 하나도 부르기 전의 한도 문구는 이제 CLI의 한도로 보고, 그 실행은 수치에서 빼고 남은 실행은 건너뜁니다.
- 실제 Claude Code에 시험 도구를 하나 부르는 각본 응답을 이 기계 안에서 돌려, 권한 설정 아래에서 도구 호출이 통하고, 시험 서버가 그 호출을 기록하고, 토큰이 실행 전체로 합산되는 것을 확인했습니다.
- 지침 시험의 기준선은 이 버전으로 잽니다(`git checkout v0.64.3`).

## 0.64.2 — 2026-10-17

The cross-model trial now runs through Claude Code and Codex logged in with your own subscription: npm run guide:eval -- --hosts claude,codex. No API key is used or billed. Each task runs once in an empty folder, with the trial server as the CLI's only MCP server and the CLI's own tools, instruction files and memory off. A login that bills per token is refused before the first run, and a usage limit stops that CLI's remaining runs. The guidance itself is unchanged.

- 교차 모델 시험이 구독으로 돕니다. `npm run guide:eval -- --hosts claude,codex`가 과제마다 Claude Code(`claude -p`)와 Codex(`codex exec`)를 한 번씩 띄웁니다. API 키도 토큰 과금도 없고, 각 CLI에 로그인된 구독의 사용량만 씁니다. 모델은 `--hosts claude:opus,codex:<모델>`처럼 고릅니다.
- 과금될 일은 미리 막습니다. CLI는 키 환경 변수를 지운 채 실행되고, 시작 전에 로그인을 확인해 API 키나 클라우드 공급자 로그인이면 그 CLI를 돌리지 않습니다. CLI가 사용량 한도를 알리면 그 CLI의 남은 실행은 건너뜁니다.
- 실행마다 격리합니다. 저장소 밖의 빈 폴더에서 CLI를 띄우고, 시험용 MCP 서버 하나만 연결하며, CLI 자체 도구(셸·파일·웹)와 CLAUDE.md·메모리·사용자 설정은 끕니다. Codex는 `~/.codex/AGENTS.md`를 끄는 설정이 없어 그 파일이 있으면 돌리지 않습니다. 실제 두 CLI가 보내려던 요청을 이 기계 안에서 받아 확인했습니다.
- 모델 탓이 아닌 멈춤은 수치에서 뺍니다. 사용 한도, CLI가 더한 도구, 한 실행에 시험 서버가 둘 뜬 경우(Codex의 하위 에이전트)는 `멈춘 실행`에 이유와 함께 적고 모델별 수치에는 넣지 않습니다.
- 지침은 바꾸지 않았습니다. 도구 목록과 접속 지침은 0.64.1과 바이트 단위로 같습니다. 0.65.0의 지침 개편은 이 시험으로 기준선을 잰 뒤 같은 날 같은 방법으로 비교합니다.

## 0.64.1 — 2026-10-17

The cross-model trial now meets production's rules where a model can trip on them: a key reused for a different write is refused, and a week plan makes an earlier planning token stale. A provider request that never answers ends the run as an error after ten minutes instead of hanging the trial, and Claude requests cache the tool list and instructions, so later turns cost less. Token counts are unchanged.

- 시험용 프로젝트가 운영과 같은 곳에서 거절합니다. 같은 키를 다른 쓰기에 다시 쓰면 운영처럼 `invalid_request`로 거절되고(지금까지는 앞의 영수증을 돌려줘 성공처럼 보였습니다), 구현 보고의 요청 키는 그 보고의 것입니다.
- 일정 맥락이 운영과 같은 모양입니다. 끝난 일은 빠지고, 맡은 사람이 없으면 `unassigned`, 캘린더는 `disabled`, 그리고 주간 예산이 들어가 주간 계획을 세운 뒤에는 그 전에 읽은 계획 토큰이 운영처럼 낡은 것이 됩니다.
- 공급자가 10분 동안 답하지 않는 요청은 네트워크 실패로 보고 다시 보낸 뒤, 끝내 답이 없으면 그 실행만 오류로 남깁니다. 지금까지는 시험 전체가 멈춰 있을 수 있었습니다.
- Claude 요청은 도구 목록과 접속 지침을 프롬프트 캐시에 올립니다. 실행의 두 번째 차례부터 이 부분은 캐시 요금으로 읽히고, 세는 토큰 수는 그대로입니다.

## 0.64.0 — 2026-10-17

Measurement before the guidance changes. A field refused for its width now names the rule, and the MCP server counts each tool call's outcome per day by AI client, tool and rule, keeping nothing an AI wrote and no project or person. npm run guide:eval runs ten tasks in Korean and English against Claude, GPT and Gemini models through the real MCP handlers over an in-memory project, and grades what each one saved. The guidance itself is unchanged.

- 거절이 규칙을 밝힙니다. AI가 쓴 짧은 칸이 너비를 넘어 거절되면 오류에 `writing.answer`, `writing.prediction`처럼 어떤 규칙인지가 붙습니다. 메시지 문장은 그대로입니다.
- 지침 계수기. MCP 서버가 답한 도구 호출마다 결과 하나를 셉니다. 성공, 규칙별 거절(규칙이 없으면 `code:<오류 코드>`, 인자가 도구의 형식에 맞지 않으면 `schema`)이고, 하루에 AI 종류·도구·결과·규칙마다 한 줄입니다. 응답을 보낸 뒤에 기록하므로 기록이 실패해도 도구 결과는 그대로입니다. AI가 쓴 글, 인자, 프로젝트, 사람, 키는 남기지 않습니다. 주간 조회 SQL은 `docs/MCP.md`에 있습니다. 마이그레이션 `20261016140000_mcp_guidance_counts.sql`이 필요합니다.
- 교차 모델 시험. `npm run guide:eval`이 과제 열 개(한국어 다섯, 영어 다섯, 생물·사회과학·시스템·기계학습·화학·물리·의학·소프트웨어·일정)를 모델마다 돌립니다. 모델은 실제 MCP 처리기에 연결된 메모리 속 시험 프로젝트에서 도구를 부르고, 무엇이 저장됐는지를 기계적으로 채점합니다. 과제마다 완벽한 답안의 호출이 있어, 테스트가 열 과제 모두 실제 처리기로 끝까지 해낼 수 있음을 확인합니다.
- 비용을 먼저 봅니다. 모델마다 짧은 확인 요청을 먼저 보내 키나 모델 이름이 틀리면 그 모델만 건너뜁니다. 누적 토큰이 `--budget-tokens`에 닿으면 남은 실행은 돌리지 않고, `--dry-run`은 키 없이 과제와 모델마다 도구 목록의 크기와 토큰 하한을 보여 줍니다. 키는 결과 파일과 로그에 남지 않습니다.
- 지침은 바꾸지 않았습니다. 접속 지침과 도구 목록은 0.63.0과 바이트 단위로 같습니다. 지침을 고치는 일은 이 시험으로 기준선을 잰 뒤 0.65.0에서 합니다.

## 0.63.0 — 2026-10-16

Short fields now say one thing. Overviews show the first sentence of an answer, an open question, a prediction or a result, and the whole text stays on its page; a long prediction folds to what it expects, a to-do's completion criterion to two lines. Rows state facts instead of instructions, and sentences that repeated a label are gone. AIs are held to the same: an answer, a finding or a prediction written now must fit a width counted in columns (a Korean character takes two), and the error says what to cut; stored text passes unchanged.

- 브리핑, 연구 흐름, 위쪽의 큰 방향 막대, 회차 요약, 다음 할 일이 지금까지의 답·남은 의문·예측·결과를 첫 문장으로 보여 줍니다. 연구 흐름에서 지금 다루는 질문의 답만 두 문장입니다. 온전한 글은 질문과 기록의 페이지에 그대로 있습니다.
- 실험 페이지의 예측과 판단 기준이 길면 무엇을 예상하는지 한 문장과 '전체 보기'로 보입니다. 할 일 목록의 완료 기준은 두 줄까지 보이고, 가리키거나 고치면 다 열립니다. 두 줄 아래로 세 번째 줄 윗부분이 비치던 문제도 고쳤습니다.
- 접힌 글의 미리보기가 문장이 끝나는 자리에서 끝나고, '전체 보기'가 마지막 낱말 뒤에 붙습니다. 지금까지는 긴 미리보기 옆으로 밀려 '전체 보 / 기'처럼 세로로 끊겼습니다.
- 다음 할 일의 아래 줄이 방법 대신 사실을 말합니다. '밀린 일 2개 정리'에는 어떤 일인지, 오래 실행 중인 실험에는 '12일째 실행 중', 근거가 없는 주장에는 '연결된 근거 없음'이 붙습니다. 팀원의 AI가 물은 질문은 누가 물었는지만 적습니다.
- 반복되던 안내 문장을 뺐습니다. '큰 할 일 추가'와 '하위 할 일 추가' 옆의 설명, 연구 흐름의 빈 단계 문장(이제 '아직 없음'), 브리핑과 연구 흐름의 회차에 붙던 예측 안내와 '예측 없이 실행했습니다'입니다. 예측을 왜 미리 적는지는 질문 페이지가 계속 말합니다.
- 기록 페이지 위의 연구 트리 줄이 가지 이름과 '지금'만 보여 줍니다. 앞 걸음은 새 가지·수정·다시 실험처럼 보통의 다음 걸음이 아닐 때만 적고, 트리에 없는 기록에는 '트리에 놓기'만 있습니다.
- AI가 지금 쓰는 짧은 칸에 길이 한도가 생겼습니다. 지금까지의 답, 결과가 질문에 말해 주는 것, 질문의 배경은 240칸, 남은 의문은 160칸, 예측과 판단 기준은 300칸, 할 일의 완료 기준은 200칸입니다. 한글은 두 칸, 영문은 한 칸으로 세서 언어마다 거의 같은 폭입니다. 넘으면 저장하지 않고 몇 칸인지와 나머지를 어디로 옮길지 알려 줍니다. 이미 저장된 글은 그대로 다시 보내면 통과하므로, 예전에 쓴 노트와 할 일도 고치지 않고 이어서 쓸 수 있습니다.
- AI 지침에 '짧은 칸은 한 가지 생각, 주장 먼저'를 넣고, 완료 기준을 '끝나면 무엇이 남는가' 한 문장으로 쓰게 바꿨습니다(쓰기 지침 36판). 범위와 증거가 모자랄 때의 처리는 설명으로 옮깁니다. 접속할 때 보내는 지침과 도구 목록은 정해 둔 크기 안에 있습니다.

## 0.62.0 — 2026-10-16

The landing downloads about 40% fewer bytes. Its text now comes from a handful of font files instead of dozens of slices: the interface's own face holds its Latin, symbols and every Hangul syllable its messages write, and one small serif slice per weight holds the landing's examples. In Korean the page went from 36 font files (760 KB) to 6 (298 KB), in English from 16 (392 KB) to 3 (104 KB). The to-do page lines up every table and group heading on one set of columns where no text runs into the next, and wraps long titles. A pointed-at symbol's ring in an equation is no longer clipped.

- 처음 여는 소개 페이지가 훨씬 가벼워졌습니다. 한국어 페이지가 글꼴 파일 36개(760 KB)를 받던 것을 6개(298 KB)로, 영어 페이지는 16개(392 KB)를 3개(104 KB)로 줄였습니다. 페이지 전체로는 한국어 1.11 MB → 653 KB, 영어 758 KB → 472 KB입니다.
- 화면 글꼴(Pretendard)에서 앱이 실제로 쓰는 글자만 두 파일로 잘라 냈습니다. 하나는 네 언어의 라틴 문자와 기호, 다른 하나는 앱의 모든 한국어 문구에 쓰인 음절과 자주 쓰이는 음절입니다. 그 밖의 한글은 지금처럼 필요할 때 받습니다.
- 소개 페이지의 연구 예시에 쓰인 명조(마루 부리) 글자만 담은 작은 파일을 따로 만들어, 예시 몇 줄 때문에 명조 파일 15개를 받던 일이 없어졌습니다.
- 글꼴에 없던 기호(◎ ⠿ ↶ ↷ ⑂ ✕)를 아이콘으로 바꿨습니다. 연구 트리의 '지금' 표시, 끌어서 옮기는 손잡이, 되돌리기와 다시 하기입니다. 기기마다 다른 글꼴로 그려지거나 쓸데없는 파일을 받는 일이 없습니다.
- 할 일 페이지의 모든 표와 묶음 제목이 같은 열을 씁니다. 담당자, 진행, 근거와 동작 버튼, 삭제가 페이지 위아래로 한 줄에 섭니다. 묶음 제목의 체크와 제목, 담당자, 진행(하위 할 일 몇 개 완료), 버튼도 그 아래 행과 같은 자리에 있습니다. 진행할 것이 하나도 없으면 진행 열은 자리를 차지하지 않습니다.
- 창이 좁아(약 860px 아래) 열이 제목을 누르면 행이 카드로 바뀝니다. 마우스를 쓰는 기기에서는 분석·편집 버튼이 제목 줄에 함께 놓여, 빈 줄이 생기지 않습니다. 제목 아래 줄은 모두 제목 글자가 시작하는 자리에서 시작합니다.
- 할 일 표에서 '묶음 담당'이 옆 칸의 근거 제목 위에 겹쳐 찍히던 문제를 고쳤습니다. 칸마다 내용이 그 칸 안에서 줄을 바꾸고, 긴 이름은 말줄임으로 줄어듭니다. 내 진행 상태도 메뉴 안에서 '결..'처럼 잘리지 않고 글자로 다 보입니다.
- 하위 할 일의 근거 칸에 자기가 속한 묶음(상위 할 일)의 제목이 근거로 뜨던 문제를 고쳤습니다. 묶음과 그 하위 할 일은 서로의 근거로 세지 않습니다.
- 하위 할 일의 '묶음 담당'은 그 묶음에 담당자가 있을 때만 보입니다.
- 긴 할 일 제목이 잘리지 않고 줄을 바꿔 다 보입니다. Enter는 지금처럼 저장하고, 제목에 줄바꿈이 들어오면 띄어쓰기로 바뀝니다.
- 수식에서 기호를 가리킬 때 그리는 테두리가 줄 맨 앞에서 잘리거나 옆의 = 기호에 닿던 문제를 고쳤습니다.
- 연구 흐름으로 가는 탭 이름을 '흐름'에서 사이드바·페이지 제목과 같은 '연구 흐름'으로 맞췄습니다.
- 긴 페이지 끝의 보이지 않는 안내 문구가 페이지를 늘려, 화면 뒤쪽이 스크롤되던 문제를 고쳤습니다.

## 0.61.0 — 2026-10-16

An implementation report now opens with what it amounts to, in a sentence or two, and a map: the instruction's sentences on the left, the changed code on the right, a line from each sentence to the file that carries it, and the changes nobody asked for standing apart with no line. Pointing at a row lights what it is joined to, and every row opens its item. The list draws each report as its sentences and the changes beyond them. Equations with a term in a bare superscript showed their TeX source; they are typeset again.

- 구현 확인 보고가 네 개의 숫자 칸 대신 두 가지로 시작합니다. 먼저 보고가 무엇을 뜻하는지 한두 문장으로 말하고(지시 몇 문장이 의도대로 됐고 몇 문장이 결정을 기다리는지, 요청 밖 변경 중 몇 곳이 결과나 평가에 닿는지, 보고에 설명이 없는 파일이 있는지), 이어서 지도를 보여 줍니다. 결정을 기다리는 부분에는 형광펜이 칠해집니다.
- 지도는 지시의 문장을 왼쪽에, 바뀐 코드를 오른쪽에 두고 문장마다 그 일을 하는 파일로 선을 잇습니다. 요청 밖 변경은 선 없이 따로 서 있어서, 지시하지 않은 곳에서 무엇이 바뀌었는지가 한눈에 보입니다. AI가 정한 곳의 선은 진하게, 지시와 다르거나 일부만 한 곳은 경고색으로, 의도대로 된 곳은 옅게 그립니다. 문장 끝의 동그라미는 어떻게 확인했는지(테스트 통과, 실행, 코드만 읽음)를 채운 정도로 보여 줍니다.
- 행에 마우스를 올리면 그 문장과 선, 이어진 파일이 밝아지고 나머지는 흐려집니다. 파일에 올리면 그 파일이 맡은 문장이 모두 밝아집니다. 행을 누르면 아래의 그 항목으로 가서 잠깐 표시되고, 의도대로 된 문장은 코드가 펼쳐진 채로 열립니다. 휴대폰에서는 두 열이 위아래로 놓이고 문장마다 파일 이름과 줄이 붙습니다.
- 구현 확인 목록의 각 행이 보고를 작은 칸으로 그립니다. 문장마다 한 칸, 그다음 결과나 평가에 닿는 요청 밖 변경과 설명 없는 파일이 이어지고, 이미 정한 항목은 흐려집니다. 이 그림은 DB 마이그레이션 `20261016120000_implementation_list_items`를 적용한 뒤에 보이고, 그 전에는 지금처럼 숫자로 보입니다.
- 마이그레이션을 SQL Editor에 붙일 SQL을 만들어 주는 `npm run -s migration:sql`이 생겼습니다. 파일 내용을 한 트랜잭션으로 감싸, 앞선 마이그레이션이 기록에 없거나 이미 적용된 경우 아무것도 바꾸지 않고 멈추고, 끝에서 마이그레이션 기록에 스스로를 남깁니다.
- 수식에서 `\sum_{c=1}^d`처럼 중괄호 없이 쓴 위첨자 자리의 기호를 용어로 표시하면, 수식 전체가 그려지지 않고 원문 TeX가 보이던 문제를 고쳤습니다. 다른 이유로 표시가 거부되더라도 표시만 빼고 수식을 그리며, 앱이 넣는 내부 표시는 화면에 나오지 않습니다.

## 0.60.1 — 2026-10-16

Lists read title first. In record, note, discussion and implementation-check lists, a title is set in the serif's SemiBold at 16px, the conclusion or defining line under it at 13px in a lighter ink, and the facts that tell records apart at 12px, so the title no longer reads like one more line. An AI can now give a record only one of its type's statuses: a made-up one such as "reviewed" is refused with the statuses to use, and papers already marked that way show as Reviewed in the reader's language. Returning to a list keeps focus on the row you left.

- 기록 목록에서 제목과 그 아래 설명의 크기가 거의 같아 헷갈리던 문제를 고쳤습니다. 제목은 16px 세리프 굵은 글씨, 그 아래 결론이나 정의 한 줄은 13px 회색, 기록을 구별하는 사실(학회·연도, 카테고리, 질문)은 12px로 한 단계씩 작아집니다. 문헌·질문·방법·데이터셋·실험·분석·논문과 노트 목록이 모두 같습니다.
- 결론이 쓰인 기록은 설명 줄이 검게, 아닌 기록은 회색으로 보이던 것을 같은 색으로 맞췄습니다. 결론에는 지금처럼 뒷받침·반박·확인 중 같은 판정 단어가 붙습니다.
- 토론 목록, 구현 확인 목록, 최근 추가의 기록 제목도 같은 크기와 굵기로 맞췄습니다. 연구 트리, 연구 흐름, 모든 기록의 한 줄 목록은 그대로입니다.
- AI가 기록의 상태를 그 유형에 없는 말로 적지 못합니다. 예를 들어 문헌을 reviewed로 만들려 하면 서버가 planned · active · done 중에서 고르라고 알려 주며 거절합니다. 이미 reviewed로 적힌 문헌은 목록과 페이지에서 '검토됨'으로 보이고, 완료로 바꿀 수 있습니다.
- 구현 확인 보고에서 목록으로 돌아오거나 페이지를 닫을 때, 키보드 초점이 방금 보던 행이 아니라 화면 처음으로 가는 경우가 있던 문제를 고쳤습니다.
- 구현 확인에서 문장을 눌러 할 일 안의 그 자리를 열면 문장에 표시가 되는데, 페이지가 곧바로 다시 그려지며 표시가 사라지는 경우가 있던 문제를 고쳤습니다. 토론에서 인용한 원문을 열 때도 같습니다.

## 0.60.0 — 2026-10-16

When an AI changes code for a to-do or an AI request, it now reports each instruction sentence beside the line of code that carries it and how that was checked, plus what it decided itself, changes nobody asked for and what it could not check. The server checks what it can without trusting the AI. A new Implementation check tab in AI collaboration lets the researcher decide each item beside its code and send the decisions back to the same AI as one request.

- AI 협업에 구현 확인 탭이 생겼습니다. AI가 할 일이나 AI 요청을 하며 코드를 바꾸면, 끝내기 전에 지시의 문장마다 그 일을 하는 코드 줄과 확인 결과를 여기에 보고합니다. 결정할 것이 있는 보고가 위에 오고, 탭에 내 결정을 기다리는 보고의 수가 나옵니다.
- 보고는 지시의 문장을 왼쪽에, 그 문장을 하는 코드를 오른쪽에 둡니다. 그 일을 하는 한 줄에 형광펜이 칠해지고, 바뀐 줄에는 +와 −가 붙습니다. 할 일에 그대로 있는 문장은 연구자의 글씨체로, 대화에서 AI가 옮겨 적은 문장은 'AI가 옮긴 말'로 보입니다.
- 지시와 다르게 했거나 지시에 없던 것을 AI가 정한 곳, 일부만 했거나 빠뜨린 곳, 결과나 평가에 닿는 요청 밖 변경을 하나씩 정합니다. 이대로 두면 두 줄로 접히고, 바꾸게·마저 하게·되돌리게 하면 덧붙일 말을 적을 수 있으며 AI가 든 다른 선택지를 눌러 채울 수 있습니다. 확인 못 한 것은 확인하게 할 수 있습니다.
- 정한 것은 한 번에 보냅니다. 그 일을 한 AI의 작업 대기열에 요청 하나로 들어갑니다. AI가 다시 보고하면 같은 기록의 다음 보고가 되고, 그대로인 항목의 결정은 이어지며 바뀐 항목은 '새로 바뀜'으로 다시 기다립니다. 보낸 요청을 AI가 하지 않고 다시 보고하면 그렇다고 알려 줍니다.
- 서버가 AI를 믿지 않고 직접 확인합니다. 문장이 할 일에 그대로 있는지, 보고가 설명하지 않은 파일이 있는지, 요청 밖에서 테스트·평가 코드를 바꿨는지 봅니다. 요청 밖에서 평가 코드를 바꾸고 알리지 않은 보고는 받지 않습니다.
- 결정은 일을 맡긴 사람과 Owner·Semi-Owner가 합니다. 결정을 기다리는 보고는 알림 하나로 오고, 보고를 열거나 마지막 항목을 정하면 읽음이 됩니다.
- AI용 도구 report_implementation과 get_implementation_report, 쓰기 지침의 구현 절이 생겼습니다. Claude Code·Codex 플러그인에는 git에서 코드 줄을 그대로 옮겨 오는 도우미(scripts/code-excerpt.mjs)가 들어 있습니다.

## 0.53.0 — 2026-10-16

A question's page now reads as the rounds that tested it, in order: prediction, result, meaning and next move, with the step that waits holding what to do. Each prediction shows whether it was written before its result, keeps the sentence a result was read against if it changed afterwards, and is not read as a prediction if first written after. The server no longer lets an AI change a prediction once a result exists. An answered question no longer shows steps it never went through.

- 질문 페이지가 그 질문을 시험한 회차들로 열립니다. 실험 하나가 한 회차이고, 예측 · 결과 · 해석 · 다음이 한 줄씩 순서대로 놓입니다. 한 회차의 다음 수가 다음 회차가 됐으면 두 회차를 가는 선으로 잇습니다. 지난 회차는 접히지만, 아직 기다리는 것이 있는 회차는 접히지 않습니다.
- 회차가 기다리는 칸에 할 일이 있습니다. 아무도 읽지 않은 결과에는 해석 기록, 실행 전인데 예측이 없는 실험에는 예측 적기, 아직 아무 실험도 없는 질문에는 실험 계획하기가 있습니다. 실험 계획하기는 실험을 질문에 이어 만들고, 실행 전에 예측을 함께 적게 합니다.
- 예측 아래에 그 예측이 결과보다 먼저 쓰였는지가 나옵니다. 결과 전에 적었으면 날짜와 함께 '결과 전에 적음', 결과가 나온 뒤 고쳤으면 '결과 뒤 고침'과 함께 결과가 비교된 원래 문장을, 결과 뒤에 처음 적었으면 '결과 뒤 적음'을 보여 주고 그 결과는 예측대로가 아니라 질문에 대한 뒷받침·반대 근거로 읽습니다.
- 결과가 나온 실험의 예측은 AI가 더는 바꿀 수 없습니다. 가설의 예측도 그 가설을 시험한 실험에 결과가 나오면 마찬가지입니다. 서버가 거절하면서, 바뀐 기대는 다음 실험에, 바뀐 가설은 새 가설로 적으라고 알려 줍니다. 사람은 여전히 고칠 수 있고, 고치면 페이지에 결과 뒤 고침으로 남습니다.
- 브리핑과 연구 흐름은 지금 회차를 같은 모양으로 보여 줍니다. 진행률처럼 읽히던 고리는 없앴습니다.
- 결과 해석 창이 짧아졌습니다. 위에 회차가 그대로 있고 판정, 이 결과가 말해 주는 것, 다음 수 순서로 적습니다. 지금까지의 답과 남은 의문은 접혀 있다가 답 정리를 고르면 열립니다.
- 답 정리만 한 질문이 거치지 않은 단계까지 모두 지난 것처럼 보이던 문제를 고쳤습니다. 같은 실험의 나중 결과를 앞 결과의 다음 수로 세던 문제도 고쳤습니다.
- 사이트 검사를 비롯한 스크립트가 macOS에서 심볼릭 링크 경로로 실행되면 아무것도 하지 않고 성공으로 끝나던 문제를 고쳤습니다. 플러그인의 이미지 업로드 도우미도 같습니다.

## 0.52.0 — 2026-10-15

Tables now read as scatter plots and heatmaps as well as line, bar and dot charts: a scatter places each row by a column of numbers, on a log scale when sizes span orders of magnitude, and a heatmap colours every cell on one scale with the best value in bold. Explainers gain four layouts the app places by itself (a map of relations, a tree, a timeline and a cycle), so an AI states structure instead of positions. The visualization guide starts from the reader's question and says first what a page draws without an image.

- 표 그림에 산점도와 히트맵이 생겼습니다. 산점도는 숫자 열 하나를 가로축으로 삼아 행마다 점을 찍고, 모델 크기처럼 자릿수가 다른 값은 로그 눈금으로 읽습니다. 점이 많지 않으면 이름이 점 옆에 붙고, 강조한 점은 강조색 원 위에 놓입니다. 셀의 ±는 가로·세로 오차 막대가 됩니다.
- 히트맵은 표의 모든 칸을 한 색 척도로 칠하고 값을 칸 안에 적습니다. 0을 사이에 둔 변화량은 두 색으로 나뉘고, 좋은 방향을 정하면 가장 좋은 값이 굵게 보입니다. 단위가 다른 열을 섞으면 그리지 않고 이유를 알려 줍니다. 행을 가리키면 그 행의 값이 칸 색과 함께 나오고, 위아래 화살표로도 행을 옮겨 읽습니다.
- 단계별 도해에 모양이 네 가지 더 생겼습니다. 관계도는 연결만 적으면 앱이 왼쪽에서 오른쪽으로 놓고, 계층은 각 부분의 상위만 적으면 되고, 타임라인은 시점을 적은 순서대로, 순환은 2~8개 부분이 고리를 이루며 마지막에서 처음으로 돌아갑니다. AI는 위치 대신 구조만 적고 그림은 앱이 그립니다.
- 계층은 넓은 화면에서 위에서 아래로, 잎이 많으면 왼쪽에서 오른쪽으로, 좁은 화면에서는 들여쓴 목록처럼 그려져 이름이 잘리지 않습니다. 타임라인은 좁으면 위에서 아래로 흐릅니다. 관계도에서 여러 단을 건너는 연결은 다른 부분 위를 지나지 않고 자기 자리로 갑니다.
- 한 단계에서 강조한 부분이 둘 이상이면 그 부분들 사이의 연결만 강조색이 됩니다. 하나만 강조하면 지금처럼 닿는 연결이 함께 강조됩니다.
- SnapKV, StreamingLLM처럼 끊을 수 없는 이름은 상자 여백을 조금 써서 한 줄에 둡니다.
- 시각화 가이드가 독자의 질문에서 시작합니다. "어느 조건이 더 높은가?"에는 막대 표 그림, "어떤 조합이 결과를 가장 바꾸는가?"에는 히트맵, "무엇이 무엇으로 나뉘는가?"에는 계층 도해처럼 페이지에서 바로 그리는 방법을 먼저 알려 주고, 이미지는 논문·발표용이거나 페이지가 그릴 수 없는 그림에만 씁니다. 앱의 시각화 가이드도 유형마다 페이지에서 그리는 방법을 먼저 적습니다.

## 0.51.0 — 2026-10-15

Research Loop now speaks English, Japanese and French as well as Korean. Signed-out pages open in English until a device picks a language; the workspace follows the language saved on your account, so every device agrees, and accounts made before this release stay in Korean until you change it in personal settings. Dates, numbers and durations follow the language, and the ChatGPT and Claude panels speak the language of the app they open in. AIs pay about 28% fewer tokens for the tool list on every turn.

- 한국어, English, 日本語, Français로 쓸 수 있습니다. 개인 설정에서 언어를 고르면 계정에 저장되어 다른 기기에서도 같은 언어로 열립니다. 번역을 다 마친 언어만 목록에 나옵니다.
- 이전부터 쓰던 계정은 지금처럼 한국어로 열립니다. 다른 언어로 쓰려면 개인 설정에서 한 번 바꾸면 됩니다. 새 계정은 가입한 기기에서 고른 언어로, 고른 적이 없으면 브라우저 언어로 시작합니다.
- 로그인 전 화면은 영어로 열리고, 화면의 언어 선택으로 바꿀 수 있습니다. 이 기기에서 고른 언어는 다음에도 그대로입니다.
- 날짜, 숫자, 비율, 예상 시간이 언어에 맞게 표기됩니다. 프랑스어는 "1,5 h", "J-3"처럼, 일본어는 "あと3日"처럼 씁니다.
- 할 일 빠른 추가가 언어마다 날짜 표현을 알아듣습니다. "tomorrow", "明日", "demain", "+3", "来週月曜" 모두 됩니다. 프랑스어처럼 일/월 순서로 쓰는 언어에서는 "12/10"을 10월 12일로 읽습니다.
- Google Calendar에 만드는 캘린더와 마감 일정 이름이 계정 언어를 따릅니다.
- ChatGPT·Claude 안의 Research Loop 패널이 그 앱의 언어로 보입니다. 패널에서 AI에게 보내는 요청 문구도 같은 언어입니다.
- AI 연결 안내에 영어 페이지(/guide/ai)가 생겼고 한국어 안내는 /guide/ai/ko로 옮겼습니다. 내 AI 화면의 안내 링크는 쓰는 언어에 맞는 쪽을 엽니다.
- 최근 추가의 종류 칸이 언어에 맞는 너비가 되어 "Groupe de tâches", "データセット" 같은 이름이 줄바꿈되지 않고, 제목도 날짜 묶음과 상관없이 가지런히 놓입니다.
- AI가 매 턴 다시 읽는 도구 목록이 약 22,600토큰에서 16,200토큰으로 줄었습니다. 형식이 이미 말해 주는 정규식, AI가 읽은 값을 복사만 하는 ID의 패턴, 도구마다 붙던 스키마 버전 줄처럼 모델이 쓰지 않는 정보를 뺐고, 실제 호출은 전과 같은 기준으로 검사합니다. 패널 전용 도구는 설명을 한 줄로 줄였습니다.
- 시각화 기법 안내가 같은 규칙을 두 언어로 반복하지 않아 한 번 읽는 데 드는 토큰이 약 30% 줄었습니다. 쓰기 뒤에 붙는 영향 확인 안내도 짧아졌습니다.

## 0.50.0 — 2026-10-15

AI writes take fewer steps. A write now conflicts only with changes to the record it writes, so teammates' edits elsewhere and an AI's own earlier calls no longer force a reload. A page and its bottom line are saved in one call, and update_research_objects edits up to 20 records at once. Rate-limit and expired-token replies say what to do next. Experiment pages keep run problems apart from findings, literature pages say whether the full text or only the abstract was read, and equation symbols match however their braces are written.

- AI가 기록을 고칠 때 충돌을 그 기록 기준으로 판단합니다. 팀원이 다른 페이지를 고쳤거나 같은 AI가 방금 다른 기록을 고쳤다고 해서 다시 읽고 다시 보낼 필요가 없습니다. 질문 노트, 연구 트리, 할 일처럼 정확한 최신 상태가 필요한 기록은 지금처럼 확인합니다.
- 페이지 본문과 핵심 결론을 한 번에 저장해서, 목록에 보이는 요약이 본문보다 오래될 일이 없습니다.
- AI가 여러 기록을 한 번에(최대 20개) 고치고, 실패한 항목만 다시 보낼 수 있습니다. 영향 확인도 작업이 끝난 뒤 한 번만 합니다.
- 요청이 너무 많을 때는 몇 초 기다리면 되는지, 로그인이 만료됐을 때는 어떻게 다시 이어 가는지 응답에 적혀 옵니다.
- 실험 페이지 맨 끝에 '실행 기록'이 생겼습니다. 결과를 읽는 데 영향을 주는 실패는 본문에, 경로 오타나 설치 문제 같은 작업 중 문제는 실행 기록에 한 줄씩 남깁니다.
- 문헌 페이지에 '읽은 범위'(원문 전체 · 초록만 · 2차 자료)가 생겼고, 작성자 옆에 "초록만 읽고 정리"처럼 보입니다.
- 수식의 기호 설명이 `x_{t}`와 `x_t`처럼 괄호만 다르게 쓴 기호도 찾고, 못 찾으면 수식에 실제로 적힌 형태를 알려 줍니다.

## 0.49.0 — 2026-10-15

Each question now shows where it stands in its research loop (question, prediction, experiment, result, meaning, next move) on the briefing, the flow and the question page, with how long a result has waited. Experiments carry a prediction and decision rule written before they run, and results are read against it. One form records what a result means, revises the answer and starts the next experiment or question; an AI does the same with record_result_meaning. Chip and tree labels read cleanly on standard-density screens.

- 질문마다 지금 루프의 어디에 있는지(질문 · 예측 · 실험 · 결과 · 해석 · 다음 수) 브리핑, 연구 흐름, 질문 페이지에 보입니다. 결과가 나온 지 며칠 됐는지, 실험이 며칠째인지도 함께 나옵니다.
- 실험 페이지에 '예측과 판단 기준'을 적습니다. 실행 전인 실험만 적기를 권하고, 결과가 나오면 예측 옆에 결과가 놓여 "예측대로 · 예측과 다름 · 판단 보류"로 읽힙니다.
- **해석 기록** 한 번으로 예측과의 비교, 이 결과가 질문에 말해 주는 것, 지금까지의 답과 남은 의문, 다음 수(다음 실험 · 새 질문 · 답 정리 · 보류 · 폐기)를 남깁니다. 다음 실험을 고르면 예측까지 적은 실험이 바로 만들어집니다.
- 결과 페이지에 핵심 결론이 없으면 해석의 첫 문장이 핵심 결론이 됩니다. 실행 전 실험에는 결론 대신 예측을 먼저 묻습니다.
- AI도 record_result_meaning 한 번으로 같은 일을 하고, 연구 브리핑에서 해석을 기다리는 결과를 알게 됩니다.
- 칩 글자를 13px 보통 굵기로, 연구 트리의 작은 라벨을 12px로 바꿔 일반 해상도 모니터에서도 "활성" 같은 글자가 뭉치지 않습니다.

## 0.48.0 — 2026-10-15

Invitation links explain themselves before sign-in: the project, who invited you and as what, and the address, already filled in; joining lands you in the project. A Semi-Owner's AI now works without the owner's approval. A teammate's new records gather into one notice per project. A question stays open until an answer from records arrives, and an AI learns of its queued requests when a session starts. Tool results no longer repeat the AI's identity. Account deletion can be requested from Settings.

- 초대 링크를 열면 로그인하기 전에 어느 프로젝트에 누가 어떤 역할로 초대했는지, 그 역할로 무엇을 할 수 있는지, 초대한 사람의 메모와 초대받은 주소가 보입니다. 주소는 미리 채워져 있고, 가입하거나 로그인하면 바로 그 프로젝트로 들어갑니다.
- 다른 계정으로 로그인한 채 초대 링크를 열면 두 주소를 알려 주고, 맞는 계정으로 바꿔 들어갈 수 있습니다.
- 초대하는 쪽은 역할마다 할 수 있는 일을 보고 고른 뒤, 링크를 복사하거나 내 메일로 바로 보냅니다. 초대 목록에는 보낸 날이 나오고, 기한이 지난 초대는 새 링크로 다시 보낼 수 있습니다.
- Semi-Owner가 연결한 AI는 소유자의 승인 없이 프로젝트에서 일합니다. 역할이 Editor나 Viewer로 바뀌면 다시 승인을 받아야 합니다.
- 팀원의 새 기록 알림이 기록마다 오지 않고 프로젝트마다 하나로 모입니다("Attention sink 재현 외 6개"). 누르면 최근 추가에서 새로 들어온 기록에 점이 찍혀 있고, 기록마다 누가 추가했는지 보입니다.
- 내게 온 질문에 내 AI가 기록에서 답을 찾지 못해 "모른다"고만 답하면, 그 질문은 답한 것으로 치지 않고 나에게 그대로 남습니다.
- AI가 세션을 시작할 때 자기에게 맡겨진 AI 작업 요청이 있는지 알게 됩니다.
- AI 도구 응답마다 반복되던 연결 정보를 뺐습니다. AI가 같은 일을 하면서 토큰을 덜 씁니다.
- 개인 설정에 계정 삭제가 생겼습니다. 지워지는 것과 남는 것을 확인하고, 모든 프로젝트를 내보낸 뒤 삭제 요청 메일을 쓸 수 있습니다.

## 0.47.0 — 2026-10-15

Explainers now live inside decks: a slide carries a page's explainer as its own element, live while presenting, where a click or the presenter's keys walk its steps before the slide moves on, and exported to PPTX as a picture beside its steps. The studio's Page figures inserts any explainer, equation or chart from a saved page as a new slide. Clicking a part of an explainer opens the step about it; clicking elsewhere takes the next step. The privacy policy and terms of service are published in English and Korean and linked from sign-up and the AI connection screens.

- 발표 자료에 도해를 넣을 수 있습니다. 발표하는 동안에도 도해가 살아 있어서, 그림을 누르거나 → 키를 누르면 단계가 넘어가고 마지막 단계 다음에 슬라이드가 넘어갑니다. PPTX에는 그림과 단계 목록이 나란히 들어갑니다.
- 발표 편집 화면의 **페이지 그림**에서 저장된 페이지의 도해, 수식, 차트를 골라 새 슬라이드로 넣습니다.
- 도해에서 부분을 누르면 그 부분을 다루는 단계로 바로 갑니다. 빈 곳을 누르면 다음 단계로 넘어갑니다. 부분에 마우스를 올리면 몇 단계에서 다루는지 알려 줍니다.
- 개인정보처리방침과 이용약관을 한국어와 영어로 공개했습니다. 첫 화면 맨 아래, 가입 화면, AI 연결 화면에서 열 수 있습니다.
- 발표 편집 화면의 슬라이드 목록에서 수식이 크게 깨져 보이던 문제를 고쳤습니다.

## 0.46.3 — 2026-10-15

The sign-in consent page and the AI guide carry the site's security headers again, so no other site can frame them. A chart focus shows a tiny change (1e-5 → 2e-5) as the change it is instead of ±0, a to-do keeps the priority a person chose over the title's !, and ⌘K over a page returns to that page when search closes. Explainers are shown whole, and slide text is never cut: story decks measure each box as the slide draws it, and words longer than their box are set smaller, on screen and in PPTX.

- 로그인 동의 화면(/oauth/consent)과 AI 연결 안내(/guide/ai)에 빠져 있던 보안 헤더를 붙였습니다. 다른 사이트가 이 화면을 자기 안에 넣어 보여 줄 수 없습니다.
- 그림의 강조 지점이 아주 작은 변화(1e-5 → 2e-5)를 ±0으로 보여 주던 문제를 고쳤습니다. 변화는 셀에 적힌 자릿수와 표기 그대로(+1e-5, +0.00001) 나옵니다.
- 할 일 제목에 `!`를 넣고 우선순위를 직접 고르면, 고른 값(보통 포함)으로 등록됩니다. 고르기 전에는 우선순위 칸이 제목의 `!`를 따라 보여 줍니다.
- 페이지를 연 채 ⌘K로 검색을 열었다 닫으면 보던 페이지로 돌아갑니다. 한글 입력 상태에서도 ⌘K · ⌘J · ⌘S가 듣습니다.
- 도해 안에 스크롤이 생기지 않고 그림이 통째로 보입니다. 아래쪽 부품의 설명은 부품 위에 뜹니다.
- 발표 슬라이드의 글이 상자에서 잘리지 않습니다. 연구 흐름으로 만든 초안은 슬라이드와 같은 규칙으로 상자 높이를 재고, 이미 만든 발표에서 상자보다 긴 글은 작게 그립니다. 편집 화면에 몇 pt로 줄였는지 나오고 PPTX도 같은 크기로 나갑니다.

## 0.46.2 — 2026-10-14

The research serif's smallest slices now ship as font files. The production build had inlined three of them as data URLs, which the site's content security policy refuses, so a few rare Hangul syllables and CJK brackets were drawn in a fallback face. A build check now fails if a font is ever inlined again.

- 마루 부리 글꼴의 아주 작은 조각 세 개가 사이트 보안 정책(CSP)에 막혀, 드문 한글 음절과 괄호 기호 몇 개가 다른 글꼴로 보이던 문제를 고쳤습니다. 글꼴은 이제 언제나 파일로 내보내고, 빌드가 이를 검사합니다.

## 0.46.1 — 2026-10-14

Type is set in four weights and one size scale with a single name per size, and the research serif is asked only for the two faces it ships, so what the stylesheets say is what readers see. On every screen a deck now speaks the app's faces, Pretendard and the research serif, instead of a portable face with no Hangul, including on a phone, in a zoomed figure and inside an interactive scene. The type rules are written into the design principles that coding agents read first.

- 글자 굵기를 네 단계(400 · 500 · 600 · 700)로 정리했습니다. 그 사이 굵기(450 · 550 · 650)가 사라져 제목 · 라벨 · 본문의 차이가 분명해집니다.
- 마루 부리는 내려받는 두 굵기(400 · 600)로만 씁니다. 연구의 말과 도구의 말이 나뉘는 곳은 한 파일에만 있고, 기록 제목은 고칠 때도 읽을 때와 같은 글꼴 · 크기로 보입니다.
- 발표를 휴대폰으로 보거나, 그림을 확대하거나, 인터랙티브 장면을 열 때도 한글과 영문이 같은 글꼴로 나옵니다.
- 글자 크기 이름이 하나로 통일됐고, 디자인 원칙에 글자 절(두 목소리 · 크기 · 굵기 · 예외)이 생겼습니다.

## 0.46.0 — 2026-10-14

The website now runs on Cloudflare Workers at airesearchloop.com, deployed from the release tag, with the old address kept during the move. Notifications open on the category the red dot announced. To-dos are written as an outline, a goal with its sub-tasks, and every goal opens with its rows. Explainers step when the drawing is clicked and route links around the parts they skip; marks in figures use the accent and say why on hover, and a chart focus carries a one-sentence focusNote. The research voice is set in MaruBuri.

- 웹사이트가 airesearchloop.com으로 옮겨 Cloudflare Workers에서 돕니다. 릴리스 태그를 올리면 사이트가 배포되고 새 버전이 떴는지 확인까지 합니다(`npm run check:site`). 옮기는 동안 예전 chatgpt.site 주소도 함께 열리고, ChatGPT 안의 작업 공간은 새 주소를 쓰는 `workspace-v9`로 바뀌었습니다.
- 알림은 새 알림 · 응답 필요 · 변경 요청 · 팀 진행으로 나뉘어, 빨간 점이 알린 것이 있는 곳으로 바로 열립니다. 읽지 않은 알림이 먼저 오고, 한 줄은 종류 · 제목 · 프로젝트와 시각 순으로 읽힙니다.
- 할 일은 개요처럼 적습니다. 큰 할 일 아래 하위 할 일이 들여 쓰이고, 줄마다 완료 기준이 제목 옆에 있습니다. Enter로 다음 줄, Alt+→/←로 하위·큰 할 일, ⌘/Ctrl+Enter로 등록하고, 담당 · 일정은 제목의 `@이름 ~날짜 !`나 줄 옆의 담당 · 일정에서 정합니다. 목록의 큰 할 일은 하위 할 일을 펼친 채 열리고, 그 끝줄에서 바로 다음 하위 할 일을 더합니다.
- 설명 그림은 그림을 누르면 다음 단계로 넘어가고, 건너뛰는 연결은 부품 옆으로 돌아가며 이름표가 상자에 가려지지 않습니다. 수식은 유도 줄을 누르면 그 줄로 가고, 작은 기호도 넓게 집힙니다.
- 그림 · 표의 강조는 노란색 대신 강조색으로 그리고, 마우스를 올리면 이유를 말합니다. 그림의 강조 지점은 작성자가 남긴 이유(`focusNote`)와 직전 값 대비 변화를, 표의 칠한 값은 어느 열·행에서 무엇보다 좋은지를 보여 주고, 표 아래에 칠한 값의 뜻이 한 줄 붙습니다.
- 질문 · 답 · 제목처럼 연구가 말하는 문장은 마루 부리로 바뀌었습니다. 화면 글자는 Pretendard 그대로입니다.
- 열어 둔 메뉴(발표의 AI에게 요청, 페이지 도구, 노트 도구)가 화면이 뒤에서 다시 그려질 때 저절로 닫히지 않습니다. 쉬는 틈에 다른 화면의 코드를 받아 와도 지금 화면은 다시 그리지 않습니다.

## 0.45.0 — 2026-10-14

One version for the website, the MCP server, the panels and the plugin, released with one command. The Research Loop panel now opens in Claude (claude.ai, Claude Desktop, Claude iOS) through a custom connector as well as in ChatGPT, names the host it runs in, and the connection guides say where the one server address goes.

- 버전이 하나로 합쳐졌습니다. 이전의 MCP 0.44.0 · 플러그인 0.34.0 · 패널 UI 3.1.0/2.4.0이 모두 0.45.0이 되고, 이후로는 `package.json`의 번호 하나만 올립니다.
- Claude 앱에서 패널이 열립니다. 서버가 접속한 호스트를 보고 Claude에는 Claude의 샌드박스 도메인에서 도는 자체 완결형 패널을, ChatGPT에는 웹사이트가 내장된 작업 공간을 내보냅니다. 패널의 문구는 실제 호스트 이름(Claude, ChatGPT)을 씁니다.
- 연결 안내(내 AI, `/guide/ai`, 플러그인 스킬)에 Claude 웹·데스크톱·iOS 항목이 생겼고, 스킬은 패널을 "ChatGPT 전용"이라 부르지 않습니다.
- 첫 프로젝트의 브리핑이 다음 할 일로 AI 연결을 권하고, 할 일 페이지의 추가 줄은 한 줄로 쉬다가 쓸 때 펼쳐집니다. 발표 초안의 슬라이드는 내용에 따라 구성이 달라지고, 드물게 먼저 여는 화면의 코드는 처음 열 때 내려받습니다.

## 0.34.0 — 2026-10-13

Pages carry equations as data: TeX as the paper writes it, each symbol's name, the derivation line by line and variables to move. The app typesets the block, lights a symbol and its name together, walks the derivation and recomputes a value as a variable moves.

- 작성 가이드에 `equation` 모듈이 생겼고, 식 한 줄만 있는 문단은 저장 시 수식 블록으로 옮기라는 안내와 함께 거부됩니다.
- MCP 0.44.0 · 패널 UI 2.4.0과 함께 나왔습니다.

## 0.33.0 — 2026-10-13

The redesigned Research Loop: a briefing on every project, records that lead with their bottom line, tables read as charts and methods drawn as step-by-step explainers from AI-written intent, four Claude Code commands and a linked-repository file.

## 0.31.0 — 2026-10-07

Selected research evidence workspace: a sentence or plot selection prepares a bounded source draft, and only checked evidence enters a team draft.

## 0.30.0 — 2026-10-01

Presentation authoring and PowerPoint guidance.

## 0.29.0 — 2026-10-01

The full website workspace inside ChatGPT, with the human's separate sign-in and permissions.

## 0.28.0 — 2026-10-01

Presentation visual quality guidance and profiles.

## 0.27.0 — 2026-10-01

Presentation references and fullscreen guidance.

## 0.26.1 — 2026-10-01

Fix the Main and Sub to-do hierarchy.

## 0.26.0 — 2026-10-01

Mobile workspace and public review metadata.

## 0.25.0 — 2026-09-30

Native planning and AI coordination.

## 0.24.0 — 2026-09-30

Research workspace and saved-page presentations.

이전 버전의 내용은 플러그인 저장소의 커밋 기록과 앱 저장소의 `docs/plugin-extensions.md`에 있습니다.
