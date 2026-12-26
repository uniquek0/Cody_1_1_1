# Personal Portfolio — Yuil Kim

김유일의 개인 포트폴리오 웹사이트입니다. KAIST 수리과학 및 전기전자공학 배경, 연구 관심 분야, 기술 스택, GitHub 공개 프로젝트를 소개합니다. 외부 프레임워크 없이 이벤트 → 상태 → 렌더링 흐름을 구현하는 것이 핵심 목표입니다.

- GitHub 계정: https://github.com/uniquek0
- 저장소 이름 제안: `personal-portfolio`
- 배포 예정 URL: https://uniquek0.github.io/personal-portfolio/ (아직 배포하지 않음)

## 기술 및 구조

- HTML5: 시맨틱 요소, 접근성 속성, 문의 폼
- CSS3: Flexbox, Grid, CSS 변수, 미디어 쿼리, transition, box-shadow
- Vanilla JavaScript ES6+: const/let, 화살표 함수, 구조분해, 템플릿 리터럴, map/filter/forEach, async/await
- GitHub REST API, localStorage, Intersection Observer
- 외부 라이브러리 및 빌드 도구 없음

```text
personal-portfolio/
├── index.html
├── css/style.css
├── js/main.js
└── README.md
```

## 로컬 실행

저장소를 내려받고 해당 폴더에서 다음 명령을 실행합니다.

```bash
python -m http.server 8000
```

Chrome에서 http://localhost:8000 을 엽니다. Python이 없다면 VS Code Live Server를 사용할 수도 있습니다. 인터넷 연결은 GitHub API 호출에 필요합니다.

## 기능 명세

| 기능 | 구현 방식 |
|---|---|
| 반응형 | 모바일 퍼스트, 768px 태블릿, 1024px 데스크톱 |
| Header | Flexbox, sticky, 모바일 햄버거 메뉴 |
| Projects | Grid `repeat(auto-fit,minmax(min(100%,260px),1fr))` |
| 시각 효과 | 카드/버튼 hover, transition, box-shadow |
| 메뉴 | `classList.toggle('active')`, 링크 선택/Escape 시 닫기 |
| 부드러운 이동 | CSS scroll-behavior, scrollTo |
| 상단 이동 | scrollY >= 300에서 표시 |
| Header 변경 | scrollY >= 60에서 scrolled 클래스 적용 |
| 다크 모드 | CSS 변수, data-theme, localStorage |
| 스크롤 애니메이션 | Intersection Observer threshold 0.2, 최초 한 번 |
| 문의 폼 | 이름/이메일/메시지 필수, 이메일 정규식, 필드별 오류 |
| 언어 필터 | 공개 저장소의 language 기반 filter |
| 타이핑 효과 | 75ms 간격으로 Hero 문구 출력 |
| 시스템 테마 | prefers-color-scheme, 저장된 사용자 선택 우선 |
| 접근성 | aria-expanded/pressed/invalid, 상태 알림, 키보드 포커스, reduced-motion |

문의 폼은 입력 검증 데모이며 실제 이메일을 전송하지 않습니다. Formspree/EmailJS 연동은 선택 과제로 남겨 두었습니다. 사진 대신 이니셜을 사용했습니다.

## 상태 관리 설계

`main.js`의 state 객체는 테마, 프로젝트, 폼 상태를 관리합니다.

| 사용자 이벤트 또는 비동기 이벤트 | 상태 변경 | 렌더링 |
|---|---|---|
| 테마 버튼 click | state.theme | renderTheme(): data-theme, 아이콘, aria-pressed |
| API 요청 시작 | projects.status = loading | renderProjects(): 로딩 문구 |
| API 응답 | success/error 및 repos | renderProjects(): 카드/오류/빈 상태 |
| 필터 click | projects.filter | renderProjects(): 필터 및 카드 갱신 |
| 폼 input | form.errors, touched, success | renderForm(): 오류 및 성공 메시지 |
| 폼 submit | 모든 필드 검증 | renderForm(): 성공 또는 오류 |

HTML에는 onclick 및 인라인 스타일을 사용하지 않습니다. 스크립트는 defer로 연결하며 querySelector/querySelectorAll, textContent/innerHTML, classList.add/remove/toggle을 사용합니다. submit에서는 preventDefault로 페이지 이동을 방지합니다.

## GitHub API

```text
GET https://api.github.com/users/uniquek0/repos?per_page=100&sort=updated
```

`loadProjects()`는 로딩 상태를 먼저 렌더링한 후 fetch/await를 실행합니다. response.ok가 false이면 예외를 발생시키며 try/catch로 네트워크 오류 및 HTTP 403/404/429 등을 처리합니다. 성공하면 배열을 상태에 저장하고 map과 템플릿 리터럴로 카드 HTML을 생성합니다. 외부 텍스트는 HTML escape 처리합니다. 언어별 filter는 추가 API 호출 없이 로컬 배열에서 수행합니다.

| 상태 | 화면 |
|---|---|
| loading | 로딩 중... |
| success | 저장소명, 설명, 언어, 별, 포크, 링크 |
| success + 빈 배열 | 표시할 프로젝트가 없습니다. |
| error | 프로젝트를 불러올 수 없습니다. + 다시 시도 |

인증 없는 요청은 일반적으로 시간당 60회 제한이 있으므로 반복 새로고침을 피합니다. 토큰을 프런트엔드에 저장하지 않습니다. 현재 최대 100개 공개 저장소를 가져오며 추가 페이지 및 비공개 저장소는 표시하지 않습니다.

## GitHub Pages 배포

1. GitHub에서 `personal-portfolio`라는 공개 저장소를 생성합니다. 아래 git 명령을 사용할 경우 빈 저장소로 생성합니다.
2. 이 폴더에서 다음 명령을 실행합니다.

```bash
git init
git add .
git commit -m "Build vanilla JavaScript portfolio"
git branch -M main
git remote add origin https://github.com/uniquek0/personal-portfolio.git
git push -u origin main
```

3. 저장소 Settings → Pages → Build and deployment에서 Deploy from a branch를 선택합니다.
4. Branch: main, Folder: /(root)를 선택하고 Save합니다.
5. 배포 완료 후 https://uniquek0.github.io/personal-portfolio/ 에 접속합니다. 저장소 이름을 변경했다면 URL도 수정합니다.
6. 아래 테스트를 수행하고 스크린샷을 추가합니다.

## 수동 테스트 체크리스트

아래는 검증 절차이며 실제 브라우저 테스트 완료 기록은 아닙니다.

| ID | 테스트 | 기대 결과 |
|---|---|---|
| T01 | 375px, 768px, 1024px, 1440px에서 확인 | 가로 스크롤 없이 레이아웃 변경 |
| T02 | 375px에서 햄버거 두 번 클릭 | 메뉴 열림/닫힘 |
| T03 | 메뉴에서 Projects 선택 | 부드러운 이동, 모바일 메뉴 닫힘 |
| T04 | 60px 및 300px 전후 스크롤 | Header 색상 및 상단 버튼 변경 |
| T05 | 상단 버튼 클릭 | 페이지 상단 이동 |
| T06 | 테마 변경 후 새로고침 | 선택한 테마 유지 |
| T07 | localStorage의 portfolio-theme 삭제 후 시스템 테마 변경 | 시스템 설정 반영 |
| T08 | 섹션 진입 | 스크롤 애니메이션 실행 |
| T09 | 정상 네트워크에서 접속 | 공개 저장소 카드 표시 |
| T10 | DevTools Network Offline 후 새로고침 | 오류 및 재시도 버튼 표시 |
| T11 | 네트워크 복구 후 재시도 | 카드 표시 |
| T12 | API 응답을 []로 모킹 | 빈 상태 표시 |
| T13 | API 응답을 403으로 모킹 | 오류 상태 표시 |
| T14 | 언어 필터 클릭 | 해당 언어 카드만 표시 |
| T15 | 빈 폼 제출 | 필수값 오류 및 첫 오류 필드 포커스 |
| T16 | 잘못된 이메일 입력 | 이메일 오류 표시 |
| T17 | 정상 입력 후 제출 | 검증 성공, 페이지 이동 없음 |
| T18 | 키보드 Tab 및 Escape 사용 | 포커스 표시 및 메뉴 닫힘 |

API 모킹은 Chrome DevTools Local Overrides 등으로 수행할 수 있습니다. 로딩 상태는 Network throttling으로 확인합니다. JavaScript 구문은 `node --check js/main.js`로 검사할 수 있습니다.

## 제출용 스크린샷

아래 파일은 실제 배포 후 Chrome에서 촬영한 것입니다.
<img width="500" height="750" alt="스크린샷 2026-12-26 230047" src="https://github.com/user-attachments/assets/7fabb5fa-ef1e-44c1-87cf-2404e80566ec" />
<img width="500" height="750" alt="스크린샷 2026-12-26 230056" src="https://github.com/user-attachments/assets/ed9e2a45-9824-466f-a430-2a7be8ec60e3" />
<img width="500" height="750" alt="스크린샷 2026-12-26 230404" src="https://github.com/user-attachments/assets/a7ec15bd-f3b9-4099-851b-931346a8d893" />

아래 파일은 모바일에서 촬영한 것입니다.
<img width="540" height="1170" alt="KakaoTalk_261226_230543_11" src="https://github.com/user-attachments/assets/f39b2464-ab1c-4570-82a3-160cb5564d29" />
<img width="540" height="1170" alt="KakaoTalk_261226_230543_01" src="https://github.com/user-attachments/assets/62132dad-13ea-46c6-9a99-9c073ae675e8" />


## 제출 정보

- 저장소 예정 URL: https://github.com/uniquek0/personal-portfolio
- 배포 예정 URL: https://uniquek0.github.io/personal-portfolio/
- 배포 및 실제 Chrome 테스트: 사용자 수행 필요
- 작성자: 김유일 (Yuil Kim)
