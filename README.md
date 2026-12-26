# Personal Portfolio — Yuil Kim

김유일의 개인 포트폴리오 웹사이트입니다. KAIST 수리과학 및 전기전자공학 배경, 연구 관심 분야, 기술 스택, GitHub 공개 프로젝트를 소개합니다. 외부 프레임워크 없이 이벤트 → 상태 → 렌더링 흐름을 구현하는 것이 핵심 목표입니다.

- GitHub 계정: https://github.com/uniquek0
- 배포 URL: https://uniquek0.github.io/Cody_1_1_1/

## 기술 및 구조

- **HTML5:** 시맨틱 요소, 접근성 속성, 문의 폼
- **CSS3:** Flexbox, Grid, CSS 변수, 미디어 쿼리, transition, box-shadow
- **Vanilla JavaScript ES6+:** const/let, 화살표 함수, 구조분해, 템플릿 리터럴, map/filter/forEach, async/await
- **Web API:** GitHub REST API, localStorage, Intersection Observer
- 외부 라이브러리 및 빌드 도구 없음

### 프로젝트 디렉터리

```text
personal-portfolio/
├── index.html
├── css/style.css
├── js/main.js
└── README.md
```

각 파일의 역할은 다음과 같습니다.

| 파일 | 역할 |
|---|---|
| `index.html` | 웹사이트의 콘텐츠 구조, 시맨틱 마크업, 접근성 속성 정의 |
| `css/style.css` | 레이아웃, 반응형 디자인, 테마, 애니메이션 및 시각적 스타일 관리 |
| `js/main.js` | 이벤트 처리, 상태 관리, GitHub API 호출 및 DOM 렌더링 |
| `README.md` | 프로젝트 소개, 구현 기술, 실행 및 테스트 방법 문서화 |

HTML에서 CSS 파일은 `<link>` 요소로 연결하고, JavaScript는 `<script defer>`로 연결합니다. 이를 통해 콘텐츠 구조, 디자인, 동작 로직을 분리하여 유지보수성을 높였습니다.

## 로컬 실행

저장소를 내려받고 해당 폴더에서 다음 명령을 실행합니다.

```bash
python -m http.server 8000
```

Chrome에서 http://localhost:8000 을 엽니다. Python이 없다면 VS Code Live Server를 사용할 수도 있습니다. 인터넷 연결은 GitHub API 호출에 필요합니다.

## 기능 명세

### 1. 반응형 디자인

모바일 퍼스트(Mobile First) 접근 방식을 사용합니다. 가장 작은 화면을 기본으로 설계한 후 화면이 커질수록 레이아웃을 확장합니다.

| 구간 | 화면 크기 | 레이아웃 변화 |
|---|---|---|
| 모바일 | 768px 미만 | 단일 열 중심, 세로 콘텐츠 배치, 햄버거 메뉴 사용 |
| 태블릿 | 768px 이상 | 콘텐츠 영역 확장, 프로젝트 카드 및 섹션 배치 조정 |
| 데스크톱 | 1024px 이상 | 넓은 콘텐츠 영역, 다중 열 레이아웃 및 데스크톱 내비게이션 활용 |

모바일 퍼스트를 선택한 이유는 작은 화면에서 필수 콘텐츠와 기능을 우선적으로 구성하고, 이후 화면 크기에 따라 필요한 스타일만 점진적으로 추가하기 위해서입니다. 기본 CSS가 모바일 환경을 대상으로 하므로 불필요한 초기 스타일을 줄이고, 미디어 쿼리를 통한 점진적 확장이 가능합니다.

### 2. 기능별 구현

| 기능 | 구현 방식 |
|---|---|
| 반응형 | 모바일 퍼스트, 768px 태블릿, 1024px 데스크톱 |
| Header | Flexbox, sticky, 모바일 햄버거 메뉴 |
| Projects | Grid `repeat(auto-fit,minmax(min(100%,260px),1fr))` |
| 시각 효과 | 카드/버튼 hover, transition, box-shadow |
| 메뉴 | `classList.toggle('active')`, 링크 선택/Escape 시 닫기 |
| 부드러운 이동 | CSS scroll-behavior, scrollTo |
| 상단 이동 | `scrollY >= 300`에서 표시 |
| Header 변경 | `scrollY >= 60`에서 scrolled 클래스 적용 |
| 다크 모드 | CSS 변수, data-theme, localStorage |
| 스크롤 애니메이션 | Intersection Observer threshold 0.2, 최초 한 번 |
| 문의 폼 | 이름/이메일/메시지 필수, 이메일 정규식, 필드별 오류 |
| 언어 필터 | 공개 저장소의 language 기반 filter |
| 타이핑 효과 | 75ms 간격으로 Hero 문구 출력 |
| 시스템 테마 | prefers-color-scheme, 저장된 사용자 선택 우선 |
| 접근성 | aria-expanded/pressed/invalid, 상태 알림, 키보드 포커스, reduced-motion |

### 3. 시맨틱 HTML 구조

HTML5의 시맨틱 요소를 사용하여 콘텐츠의 의미와 영역을 명확하게 구분했습니다.

| 요소 | 사용 목적 |
|---|---|
| `<header>` | 사이트 상단의 로고와 주요 내비게이션 제공 |
| `<nav>` | 페이지 내 주요 섹션으로 이동하는 링크 그룹 구성 |
| `<main>` | 페이지에서 가장 중요한 독립적인 콘텐츠 영역 지정 |
| `<section>` | About, Skills, Projects, Contact 등 주제별 콘텐츠 구분 |
| `<footer>` | 저작권 및 하단 부가 정보 제공 |
| `<form>` | 사용자 문의 입력 및 제출 처리 |

시맨틱 요소를 사용하면 문서의 구조를 브라우저와 보조 기술이 이해하기 쉬워집니다. 또한 요소의 목적이 명확해져 코드 가독성과 유지보수성이 향상됩니다.

### 4. 다크 모드 및 테마 관리

CSS 변수와 `data-theme` 속성을 이용하여 라이트 모드와 다크 모드를 전환합니다.

초기 테마는 다음 순서로 결정합니다.

1. localStorage에 저장된 사용자 선택이 있으면 해당 테마를 우선 적용합니다.
2. 저장된 선택이 없다면 `prefers-color-scheme`을 통해 운영체제의 테마 설정을 따릅니다.
3. 시스템 설정도 확인할 수 없는 경우 기본 라이트 모드를 적용합니다.

사용자가 테마 버튼을 클릭하면 상태를 변경하고, `renderTheme()`에서 DOM과 접근성 속성을 갱신합니다. 선택한 테마는 localStorage에 저장되어 새로고침 후에도 유지됩니다.

### 5. 인터랙션 및 이벤트 처리

각 인터랙션은 사용자 이벤트에 따라 상태를 변경하고, 변경된 상태를 바탕으로 DOM을 갱신하는 구조로 구현했습니다.

- **햄버거 메뉴:** 버튼 클릭으로 메뉴를 열거나 닫습니다. 메뉴 링크 선택 또는 Escape 키 입력 시 메뉴를 닫습니다.
- **Header:** 스크롤 위치가 60px 이상이면 scrolled 클래스를 적용하여 헤더 스타일을 변경합니다.
- **상단 이동 버튼:** 스크롤 위치가 300px 이상이면 버튼을 표시하고, 클릭하면 페이지 상단으로 이동합니다.
- **스크롤 애니메이션:** Intersection Observer로 요소가 화면에 일정 비율 이상 진입했을 때 애니메이션을 실행합니다. threshold는 0.2이며 최초 한 번만 실행합니다.
- **타이핑 효과:** 75ms 간격으로 Hero 영역의 문구를 출력합니다.

JavaScript의 `addEventListener()`를 사용하여 이벤트 처리 로직을 HTML 구조와 분리했습니다. 이를 통해 이벤트 동작을 한곳에서 관리하고, HTML 수정 없이 JavaScript에서 기능을 확장할 수 있도록 했습니다.

인라인 `onclick` 속성과 인라인 스타일은 사용하지 않습니다.

### 6. CSS 변수 및 레이아웃 설계

CSS 변수는 색상과 타이포그래피 등 반복적으로 사용되는 디자인 값을 중앙에서 관리하기 위해 사용합니다.

`:root`에 공통 디자인 값을 정의하고, 테마별 변수 값을 변경하여 여러 요소의 스타일을 일관되게 갱신할 수 있도록 구성합니다.

레이아웃은 Flexbox와 Grid의 특성에 따라 구분하여 사용합니다.

| 기술 | 적용 영역 | 선택 이유 |
|---|---|---|
| Flexbox | Header, 내비게이션, 버튼 및 요소 정렬 | 한 방향의 요소 배치와 정렬에 적합 |
| CSS Grid | Projects 카드 영역 | 행과 열을 함께 관리하며 화면 크기에 따라 열 개수를 유연하게 조절 |
| CSS Variables | 색상 및 공통 디자인 값 | 반복되는 스타일의 일관성 유지 및 테마 변경 용이 |
| Media Queries | 태블릿 및 데스크톱 레이아웃 | 화면 크기에 따라 점진적으로 스타일 확장 |

Projects 영역에서는 다음 Grid 설정을 사용합니다.

```css
grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 260px), 1fr));
```

이를 통해 컨테이너 너비에 맞춰 카드 열 개수가 자동으로 조정되며, 카드의 최소 너비를 유지하면서 사용 가능한 공간을 효율적으로 활용합니다.

### 7. 문의 폼

문의 폼은 실제 이메일을 전송하지 않는 입력 검증 데모입니다.

- 이름, 이메일, 메시지를 필수 입력 항목으로 지정합니다.
- 이메일 정규식으로 입력 형식을 검사합니다.
- input 이벤트에서 해당 필드의 입력값을 검사하고 오류 상태를 갱신합니다.
- submit 이벤트에서는 전체 필드를 다시 검증합니다.
- 오류가 있는 경우 필드별 오류 메시지를 표시하고 첫 번째 오류 필드에 포커스를 이동합니다.
- 모든 검증을 통과하면 성공 메시지를 표시합니다.

Formspree/EmailJS 연동은 선택 과제로 남겨 두었습니다.

사진 대신 이니셜을 사용했습니다.

## 상태 관리 설계

`main.js`의 state 객체는 테마, 프로젝트, 폼 상태를 중앙에서 관리합니다.

### 1. 상태 구조

| 상태 | 관리 내용 |
|---|---|
| `state.theme` | 현재 선택된 테마 |
| `state.projects.status` | 프로젝트 API 요청 상태 (loading/success/error) |
| `state.projects.repos` | GitHub API에서 가져온 저장소 배열 |
| `state.projects.filter` | 현재 선택된 언어 필터 |
| `state.form.errors` | 필드별 유효성 검사 오류 |
| `state.form.touched` | 사용자가 입력한 필드 여부 |
| `state.form.success` | 폼 검증 성공 여부 |

상태를 중앙에서 관리하면 여러 DOM 요소에 흩어져 있는 정보를 일관되게 유지할 수 있습니다. 또한 상태 변경 지점과 화면 갱신 지점을 명확하게 구분할 수 있어 디버깅과 기능 확장이 쉬워집니다.

### 2. 이벤트 → 상태 → 렌더링

기본적인 동작 흐름은 다음과 같습니다.

```text
사용자 이벤트 또는 비동기 이벤트
              ↓
        이벤트 핸들러
              ↓
         state 변경
              ↓
       렌더 함수 호출
              ↓
         DOM 업데이트
```

| 사용자 이벤트 또는 비동기 이벤트 | 상태 변경 | 렌더링 |
|---|---|---|
| 테마 버튼 click | `state.theme` | `renderTheme()`: data-theme, 아이콘, aria-pressed |
| API 요청 시작 | `projects.status = loading` | `renderProjects()`: 로딩 문구 |
| API 응답 성공 | status, repos 갱신 | `renderProjects()`: 프로젝트 카드 |
| API 요청 실패 | `projects.status = error` | `renderProjects()`: 오류 및 재시도 버튼 |
| 필터 click | `projects.filter` | `renderProjects()`: 필터 및 카드 갱신 |
| 폼 input | errors, touched 갱신 | `renderForm()`: 필드별 오류 |
| 폼 submit | 전체 필드 검증 및 success 갱신 | `renderForm()`: 성공 또는 오류 메시지 |

예를 들어 테마 버튼을 클릭하면 다음 순서로 처리됩니다.

1. 클릭 이벤트를 감지합니다.
2. `state.theme`을 반대 테마로 변경합니다.
3. `renderTheme()`을 호출합니다.
4. DOM의 `data-theme`, 아이콘 및 `aria-pressed` 속성을 갱신합니다.
5. 변경된 테마를 localStorage에 저장합니다.

이처럼 화면을 직접 수정하는 코드를 이벤트 처리 곳곳에 분산시키지 않고, 상태 변경 이후 렌더 함수를 호출하도록 구성했습니다. 이를 통해 동일한 상태에서는 일관된 화면이 표시되며, 렌더링 로직을 독립적으로 관리할 수 있습니다.

HTML에는 onclick 및 인라인 스타일을 사용하지 않습니다. 스크립트는 defer로 연결하며 querySelector/querySelectorAll, textContent/innerHTML, classList.add/remove/toggle을 사용합니다. submit에서는 preventDefault로 페이지 이동을 방지합니다.

## GitHub API

GitHub REST API를 이용하여 사용자의 공개 저장소를 동적으로 가져옵니다.

### API 요청

```text
GET https://api.github.com/users/uniquek0/repos?per_page=100&sort=updated
```

### 데이터 처리 흐름

`loadProjects()`는 다음 순서로 실행됩니다.

1. API 요청을 시작하기 전에 프로젝트 상태를 loading으로 변경하고 로딩 화면을 렌더링합니다.
2. `fetch()`와 `await`를 이용하여 GitHub REST API에 비동기 요청을 보냅니다.
3. `response.ok`가 false이면 예외를 발생시킵니다.
4. 정상 응답이면 JSON 데이터를 배열로 변환합니다.
5. 저장소 배열을 `state.projects.repos`에 저장하고 상태를 success로 변경합니다.
6. `renderProjects()`를 호출하여 변경된 상태를 화면에 반영합니다.

네트워크 오류 및 HTTP 403/404/429 등의 응답은 try/catch를 통해 처리합니다.

### 프로젝트 필터링 및 카드 렌더링

프로젝트 목록은 `filter()`를 이용하여 선택한 언어에 해당하는 저장소만 추출합니다. 이후 `map()`과 템플릿 리터럴을 이용하여 각 저장소를 HTML 카드로 변환합니다.

카드에는 다음 정보가 표시됩니다.

- 저장소 이름
- 저장소 설명
- 사용 언어
- Star 개수
- Fork 개수
- GitHub 저장소 링크

외부에서 가져온 텍스트는 HTML escape 처리를 거쳐 삽입합니다.

언어별 필터는 이미 가져온 로컬 배열에서 처리하므로 필터를 변경할 때마다 추가 API 요청을 보내지 않습니다.

### API 요청 상태

| 상태 | 화면 |
|---|---|
| loading | 로딩 중... |
| success | 저장소명, 설명, 언어, 별, 포크, 링크 |
| success + 빈 배열 | 표시할 프로젝트가 없습니다. |
| error | 프로젝트를 불러올 수 없습니다. + 다시 시도 |

API 요청에 실패하면 오류 메시지와 재시도 버튼을 표시합니다. 재시도 버튼을 클릭하면 `loadProjects()`를 다시 실행하며, 기존 오류 상태를 loading으로 변경하고 요청부터 렌더링까지의 과정을 다시 수행합니다.

인증 없는 요청은 일반적으로 시간당 60회 제한이 있으므로 반복 새로고침을 피합니다. 토큰을 프런트엔드에 저장하지 않습니다.

현재 최대 100개 공개 저장소를 가져오며 추가 페이지 및 비공개 저장소는 표시하지 않습니다.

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

API 모킹은 Chrome DevTools Local Overrides 등으로 수행할 수 있습니다. 로딩 상태는 Network throttling으로 확인합니다.

JavaScript 구문은 다음 명령으로 검사할 수 있습니다.

```bash
node --check js/main.js
```

## 제출용 스크린샷

아래 파일은 실제 배포 후 Chrome에서 촬영한 것입니다.

<img width="500" height="800" alt="스크린샷 2026-12-26 230047" src="https://github.com/user-attachments/assets/7fabb5fa-ef1e-44c1-87cf-2404e80566ec" />

<img width="500" height="800" alt="스크린샷 2026-12-26 230056" src="https://github.com/user-attachments/assets/ed9e2a45-9824-466f-a430-2a7be8ec60e3" />

아래 파일은 모바일에서 촬영한 것입니다.

<img width="500" height="1070" alt="KakaoTalk_261226_230543_11" src="https://github.com/user-attachments/assets/f39b2464-ab1c-4570-82a3-160cb5564d29" />

<img width="500" height="1070" alt="KakaoTalk_261226_230543_01" src="https://github.com/user-attachments/assets/62132dad-13ea-46c6-9a99-9c073ae675e8" />

## 제출 정보

- 저장소 URL: https://github.com/uniquek0/Cody_1_1_1
- 배포 URL: https://uniquek0.github.io/Cody_1_1_1/
- 작성자: 김유일 (Yuil Kim)
