# 사무행정직 지원자 포트폴리오

## 1. 프로젝트 소개

사무행정직 및 일반행정직 지원을 위해 제작한 개인 포트폴리오 웹사이트입니다.

글로벌IT경영학과 전공과 온라인 쇼핑몰 및 공공기관 업무 경험을 바탕으로, 문서·데이터 관리 역량과 디지털 도구 활용 능력을 소개합니다.

HTML, CSS, JavaScript를 활용해 웹사이트의 구조와 디자인을 구성하고 주요 기능을 구현했습니다.

## 2. 프로젝트 목표

- 개인 소개와 보유 역량 정리
- 사무행정 업무와 관련된 경험 및 자격증 소개
- HTML, CSS, JavaScript 기초 활용
- JSON 파일을 이용한 프로젝트 데이터 관리
- GitHub API를 활용한 외부 데이터 연동
- 반응형 웹사이트 구현 및 GitHub Pages 배포

## 3. 개발 환경

- OS: Windows + WSL Ubuntu
- Editor: Visual Studio Code
- Version Control: Git, GitHub
- Deployment: GitHub Pages

## 4. 사용 기술

- HTML5
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리)
- JavaScript (ES6+, `const`/`let`, `async`/`await`)
- JSON
- Pretendard 가변 폰트
- Git / GitHub
- Linux

## 5. 주요 기능

- 자기소개, 보유 역량 및 자격증 소개
- JSON 파일에서 프로젝트 목록 불러오기
- CSS Grid 기반 카드 레이아웃 (모바일 1열 → 태블릿 2열 → 데스크톱 4열/3열)
- 화면 크기에 대응하는 모바일 우선 반응형 레이아웃
- 모바일 햄버거 메뉴 열기 및 닫기 (메뉴 링크 클릭·Esc 키로 닫힘, `aria-expanded` 동기화)
- 해·달 아이콘 슬라이딩 스위치로 다크 모드 전환 및 선택한 테마 저장
- 스크롤 위치에 따른 섹션 애니메이션
- 스크롤 기준값: 페이지 상단에서 50px 초과 시 헤더 스타일 변경 및 맨 위로 이동 버튼 표시
- 문의 폼: 필수 입력값 검사, 이메일 형식 검증 및 입력 중·포커스 이탈 시 실시간 피드백
- 이메일 주소 원클릭 복사 버튼
- GitHub API를 통한 공개 저장소 목록 조회
- GitHub 저장소를 최근 수정순으로 정렬하고 fork·보관 저장소 제외
- GitHub 저장소별 설명과 Star 개수 표시
- API 요청 중 로딩 표시 및 오류·빈 데이터 안내(재시도 버튼 포함)
- 프로젝트 카드에서 GitHub 저장소로 이동하는 링크 버튼

> 문의 폼은 입력값을 확인하는 프런트엔드 기능입니다. 실제 이메일이나 메시지를 전송하지 않습니다.

## 6. 프로젝트 구성

```text
cody2/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── data/
│   └── projects.json
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   └── dark-mode.png
└── README.md
```

### 파일별 역할

| 파일 | 역할 |
|---|---|
| index.html | 웹페이지의 콘텐츠와 전체 구조 |
| css/style.css | 색상, 글꼴, 배치, 반응형 및 다크 모드 디자인 |
| js/main.js | 메뉴, 테마, 스크롤, API 호출 등 동작 처리 |
| data/projects.json | 프로젝트 목록 데이터 저장 |
| screenshots/ | 데스크톱, 모바일, 다크 모드 화면 캡처 |

HTML, CSS, JavaScript를 분리하여 콘텐츠 구조, 디자인, 동작을 각각 관리할 수 있도록 구성했습니다.

## 7. 주요 구현 내용 및 코드 설명

### 7-1. HTML 시맨틱 태그

HTML5 시맨틱 태그를 사용하여 웹페이지의 구조와 콘텐츠 의미를 명확하게 구분했습니다.

| 태그 | 사용 목적 |
|---|---|
| header | 웹페이지 상단 영역과 로고 및 내비게이션 |
| nav | 페이지 내 주요 메뉴 |
| main | 페이지의 핵심 콘텐츠 |
| section | 자기소개, 역량, 프로젝트 등 콘텐츠 구역 |
| article | 독립적인 프로젝트 및 역량 정보 |
| footer | 페이지 하단 정보 |
| form | 문의 입력 영역 |

시맨틱 태그를 사용하면 문서 구조를 이해하기 쉽고 유지보수에도 유리합니다.

### 7-2. CSS 변수와 :root, 다크 모드

`:root`에 공통으로 사용하는 색상, 그림자, 간격, 모서리 값을 변수로 선언했습니다.

```css
:root {
  --color-text: #334155;
  --color-heading: #1e293b;
  --color-muted: #5b6b7e;
  --color-background: #f6f7f9;
  --color-surface: #ffffff;
  --color-primary: #35637f;
  --color-primary-hover: #284d63;
  --color-border: #e5e9ef;
  --radius-card: 16px;
  --shadow-soft: 0 6px 20px rgba(30, 41, 59, 0.05);
}
```

다크 모드는 별도의 색상 규칙을 반복해서 쓰지 않고, `body.dark-mode`에서 같은 변수값만 다시 정의합니다.

```css
body.dark-mode {
  --color-text: #e8ecf1;
  --color-background: #171b22;
  --color-surface: #1b2028;
  --color-card-bg: #202630;
  --color-primary: #8ab4d0;
  --color-border: #2c3542;
}
```

CSS에서는 `var(--color-primary)`와 같이 변수를 사용합니다. 색상 값을 한 곳에서 관리하므로 라이트·다크 모드의 색을 바꿀 때 여러 CSS 규칙을 일일이 수정하지 않아도 되고, 컴포넌트 스타일 규칙은 하나만 유지할 수 있습니다.

### 7-3. JavaScript 이벤트 처리

JavaScript의 `addEventListener()`를 사용하여 버튼과 메뉴의 이벤트를 처리했습니다.

```javascript
themeToggle.addEventListener("click", () => {
  const nextTheme = STATE.theme === "dark" ? "light" : "dark";

  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});
```

HTML에 `onclick`을 직접 작성하는 방식과 달리, 이벤트 처리 코드를 JavaScript 파일에서 관리할 수 있습니다.

이를 통해 HTML 구조와 JavaScript 동작을 분리하고 코드의 유지보수성을 높였습니다.

### 7-4. 이벤트와 상태에 따른 화면 변경

사용자의 이벤트가 발생하면 상태를 변경하고, 변경된 상태에 따라 화면을 업데이트하도록 구성했습니다.

예를 들어 스크롤 이벤트는 다음과 같은 순서로 동작합니다.

1. 사용자가 페이지를 스크롤합니다.
2. 현재 스크롤 위치를 확인합니다.
3. 스크롤 위치가 50px를 초과하면 `STATE.isScrolled` 값을 변경합니다.
4. `classList.toggle()`을 사용하여 헤더의 `scrolled` 클래스를 적용하거나 제거합니다.
5. 변경된 상태에 따라 헤더 디자인과 맨 위로 이동 버튼 표시 여부가 바뀝니다.

이벤트 → 상태 변경 → 화면 업데이트의 흐름으로 사용자 인터페이스를 구현했습니다.

### 7-5. 비동기 데이터 처리

`async`, `await`, `fetch()`를 사용하여 JSON 파일과 GitHub API에서 데이터를 가져옵니다.

```javascript
try {
  const response = await fetch("data/projects.json");

  if (!response.ok) {
    throw new Error("데이터를 불러오지 못했습니다.");
  }

  const projects = await response.json();
} catch (error) {
  // 오류 처리
}
```

- `fetch()`: 외부 또는 로컬 데이터 요청
- `await`: 비동기 작업이 완료될 때까지 결과 대기
- `async`: 비동기 함수를 선언
- `try`: 정상적으로 실행할 코드
- `catch`: 요청 또는 처리 과정에서 발생한 오류 처리

데이터 요청 중에는 로딩 상태를 표시하고, 요청 실패나 데이터가 없는 경우에는 사용자에게 안내 메시지를 표시하도록 구성했습니다.

### 7-6. 배열 데이터 처리

`filter()`, `sort()`, `map()`을 연결해 프로젝트 데이터를 선별·정렬·변환한 뒤 화면에 표시합니다.

- `filter()`: 조건에 맞는 데이터만 선택하여 새로운 배열 생성 (로컬 프로젝트는 이름·설명이 모두 있는 항목, GitHub 저장소는 fork·보관 저장소 제외)
- `sort()`: GitHub 저장소를 최근 수정일(`updated_at`) 기준 내림차순으로 정렬
- `map()`: 선별된 데이터를 HTML 카드 요소로 변환하여 새로운 배열 생성
- `forEach()`: 스크롤 애니메이션 대상 등록, 메뉴 링크 이벤트 등록 같은 반복 작업에 사용

```javascript
const repositoryCards = repositories
  .filter((repository) => repository.name && !repository.fork && !repository.archived)
  .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
  .map(createRepositoryCard);

githubProjectList.replaceChildren(...repositoryCards);
```

데이터 선별, 정렬, 요소 생성, 화면 렌더링 단계를 분리하여 코드의 역할을 명확하게 구성했습니다. 카드 내용은 `innerHTML` 대신 `textContent`로 넣어 외부 데이터가 HTML로 해석되지 않도록 했습니다.

### 7-7. Flexbox와 Grid

CSS 레이아웃은 요소의 배치 목적에 따라 Flexbox와 Grid를 구분해 사용했습니다.

| 구분 | Flexbox | Grid |
|---|---|---|
| 배치 방향 | 주로 한 방향 | 행과 열을 동시에 구성 |
| 사용한 곳 | 헤더 내비게이션, 연락처 목록, 문의 폼, 카드 내부 세로 정렬 | 스킬 카드(`.skills-grid`), 프로젝트 목록(`#project-list`, `#github-project-list`) |
| 특징 | 요소 간 정렬과 간격 조정 | 행과 열의 영역을 함께 관리 |

```css
.skills-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-card);
}

@media (min-width: 769px) {
  .skills-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1025px) {
  .skills-grid { grid-template-columns: repeat(4, 1fr); }
  #project-list,
  #github-project-list { grid-template-columns: repeat(3, 1fr); }
}
```

카드 목록은 행과 열을 동시에 맞춰야 하고 화면 너비에 따라 열 개수만 바꾸면 되므로 Grid가 적합합니다. `gap`으로 카드 간격을 균일하게 유지하고, 그리드 아이템은 같은 행의 높이가 자동으로 맞춰져 카드 높이가 들쭉날쭉하지 않습니다. 카드 내부는 Flexbox(`flex-direction: column`)로 제목·설명·링크를 세로로 배치하고, 링크에 `margin-top: auto`를 주어 카드마다 링크가 아래쪽에 정렬되도록 했습니다.

### 7-8. STATE 객체

JavaScript의 `STATE` 객체에 화면의 주요 상태를 모아서 관리합니다.

```javascript
const STATE = {
  theme: localStorage.getItem("theme") || "light",
  menuOpen: false,
  isScrolled: false
};
```

- `theme`: 현재 선택한 화면 테마 (새로고침 후에도 `localStorage`에서 복원)
- `menuOpen`: 모바일 메뉴 열림 여부
- `isScrolled`: 스크롤 기준값 초과 여부

상태를 개별 변수로 흩어 놓는 대신 객체로 묶으면 관련 상태를 한 곳에서 확인하고 관리하기 쉽습니다. 상태가 바뀌면 `aria-checked`(테마 스위치), `aria-expanded`(모바일 메뉴)와 같은 접근성 속성도 함께 갱신해 화면과 보조 기기가 같은 상태를 보도록 했습니다.

### 7-9. 모바일 우선 반응형 디자인

모바일 화면을 기본 스타일로 작성하고, 화면 너비가 커질 때 미디어 쿼리를 통해 태블릿과 데스크톱 스타일을 확장하는 모바일 우선 방식을 적용했습니다.

- 기본 스타일: 모바일 화면 (카드 1열)
- 769px 이상: 태블릿 및 넓은 화면 대응 (카드 2열)
- 1025px 이상: 데스크톱 화면 대응 (스킬 4열, 프로젝트 3열)

작은 화면에서 먼저 콘텐츠가 자연스럽게 배치되도록 구성하고, 화면이 넓어지면 여백과 카드 열 수를 확장했습니다.

### 7-10. 접근성과 UI 디테일

- 테마 스위치는 `role="switch"`, `aria-checked`, `aria-label`, `title`을 상태에 맞게 갱신합니다.
- 모바일 메뉴 버튼은 `aria-expanded`로 열림·닫힘 상태를 알려 주고, 메뉴 링크를 누르거나 Esc 키를 누르면 닫힙니다.
- 이메일 피드백은 `aria-live="polite"`, 입력창은 `aria-invalid`로 오류 상태를 전달합니다.
- `:focus-visible`로 키보드 사용자가 현재 위치를 확인할 수 있게 했습니다.
- `prefers-reduced-motion` 설정을 존중해 애니메이션을 줄입니다.
- 이메일 복사 버튼은 `navigator.clipboard`를 사용하고, 지원하지 않는 환경에서는 `textarea`와 `execCommand("copy")`로 대체합니다.

## 8. 실행 방법

1. 저장소를 내려받거나 복제합니다.
2. Visual Studio Code에서 프로젝트 폴더를 엽니다.
3. Live Server로 `index.html`을 실행합니다.

## 9. 화면 미리보기

### 데스크톱 화면

![데스크톱 화면](screenshots/desktop.png)

### 모바일 화면

![모바일 화면](screenshots/mobile.png)

### 다크 모드

![다크 모드 화면](screenshots/dark-mode.png)

## 10. 배포 URL

[사무행정직 지원자 포트폴리오](https://yseung012-alt.github.io/cody2/)

## 11. 구현 및 확인 사항

- Git을 이용해 변경 이력을 관리하고 GitHub에 업로드했습니다.
- GitHub Pages를 통해 웹사이트를 배포했습니다.
- 데스크톱, 태블릿, 모바일 화면과 라이트·다크 모드를 브라우저에서 확인하고 반응형 레이아웃을 조정했습니다.
- 모바일 내비게이션 메뉴의 열기·닫기 동작과 `aria-expanded` 갱신을 확인했습니다.
- 해·달 아이콘 슬라이딩 스위치로 다크 모드를 전환하고 `localStorage`에 저장되는 것을 확인했습니다.
- CSS Grid로 스킬·프로젝트 카드의 반응형 열 수를 조정하고, 같은 행의 카드 높이가 맞는 것을 확인했습니다.
- 다크 모드 색상을 `body.dark-mode`의 CSS 변수 재정의만으로 구현했습니다.
- GitHub 저장소를 `filter()`·`sort()`·`map()`으로 선별·정렬·변환했습니다.
- 이메일 주소 복사 버튼으로 클립보드에 복사되고 `복사됨!` 안내가 표시되는 것을 확인했습니다.
- Pretendard 가변 폰트를 CDN으로 불러와 적용했습니다.
- JavaScript에서 `const`, `let`을 사용하고 `var`는 사용하지 않았습니다.
- HTML에서 인라인 이벤트와 인라인 스타일을 사용하지 않았습니다.
- 모바일 기본 스타일을 바탕으로 화면 너비에 따라 레이아웃이 확장되는 구조를 적용했습니다.

## 12. 제한 사항

- 문의 폼은 입력값 검증만 수행하며 실제 메시지 전송 기능은 제공하지 않습니다.
- GitHub 저장소 정보는 GitHub API 응답과 네트워크 상태에 따라 표시됩니다.

## 13. 개발 결과

개인 소개와 업무 관련 역량을 웹페이지로 정리하고, JSON 데이터 및 GitHub API를 연동해 동적인 콘텐츠를 표시했습니다. 또한 반응형 레이아웃, 모바일 내비게이션, 다크 모드 등의 사용자 인터페이스 기능을 구현했습니다.

프로젝트를 진행하며 HTML, CSS, JavaScript의 기초 활용뿐 아니라 Git을 통한 버전 관리와 GitHub Pages 배포 과정을 경험했습니다. 코드의 구조와 동작 원리를 이해하고, 실제 웹페이지에 적용하는 과정을 통해 웹 개발의 기초 역량을 익혔습니다.