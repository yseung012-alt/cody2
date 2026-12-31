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
- CSS3
- JavaScript (ES6+)
- JSON
- Git / GitHub
- Linux

## 5. 주요 기능

- 자기소개, 보유 역량 및 자격증 소개
- JSON 파일에서 프로젝트 목록 불러오기
- 화면 크기에 대응하는 반응형 레이아웃
- 모바일 햄버거 메뉴 열기 및 닫기
- 다크 모드 전환 및 선택한 테마 저장
- 스크롤 위치에 따른 섹션 애니메이션
- 스크롤 기준값: 페이지 상단에서 50px 초과 시 헤더 스타일 변경 및 맨 위로 이동 버튼 표시
- 문의 폼: 필수 입력값 검사, 이메일 형식 검증 및 입력 중 실시간 피드백
- GitHub API를 통한 공개 저장소 목록 조회
- GitHub 저장소별 설명과 Star 개수 표시
- API 요청 중 로딩 표시 및 오류·빈 데이터 안내

> 문의 폼은 입력값을 확인하는 프런트엔드 기능입니다. 실제 이메일이나 메시지를 전송하지 않습니다.

## 6. 프로젝트 구성

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── data/
│   └── projects.json
├── images/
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

### 7-2. CSS 변수와 :root

`:root`에 공통으로 사용하는 색상과 간격을 변수로 선언했습니다.

```css
:root {
  --color-text: #333333;
  --color-background: #f5f7fa;
  --color-white: #ffffff;
  --color-heading: #1e293b;
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-muted: #475569;
  --color-border: #e5e7eb;
  --spacing-section: 60px;
  --spacing-card: 24px;
}
```

CSS에서는 `var(--color-primary)`와 같이 변수를 사용합니다.

공통 값을 한 곳에서 관리하면 색상이나 간격을 변경할 때 여러 CSS 규칙을 일일이 수정하지 않아도 됩니다.

### 7-3. JavaScript 이벤트 처리

JavaScript의 `addEventListener()`를 사용하여 버튼과 메뉴의 이벤트를 처리했습니다.

```javascript
themeToggle.addEventListener("click", function () {
  // 테마 변경 처리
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
  var response = await fetch("data/projects.json");

  if (!response.ok) {
    throw new Error("데이터를 불러오지 못했습니다.");
  }

  var projects = await response.json();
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

`filter()`, `map()`, `forEach()`를 순서대로 활용하여 프로젝트 데이터를 선별하고 화면에 표시합니다.

- `filter()`: 조건에 맞는 데이터만 선택하여 새로운 배열 생성
- `map()`: 배열의 각 항목을 HTML 카드 요소로 변환하여 새로운 배열 생성
- `forEach()`: 생성된 카드 요소를 순서대로 화면에 추가

프로젝트 데이터 처리 과정은 다음과 같습니다.

1. `filter()`로 프로젝트 이름과 설명이 모두 존재하는 데이터만 선별합니다.
2. `map()`으로 선별된 프로젝트 데이터를 HTML 카드 요소로 변환합니다.
3. `forEach()`로 생성된 카드 요소를 프로젝트 목록 영역에 추가합니다.

이처럼 데이터 선별, 요소 생성, 화면 렌더링 단계를 분리하여 코드의 역할을 명확하게 구성했습니다.

### 7-7. Flexbox와 Grid

CSS 레이아웃을 구성할 때 요소의 배치 목적에 따라 Flexbox와 Grid를 구분하여 사용하도록 설계했습니다.

| 구분 | Flexbox | Grid |
|---|---|---|
| 배치 방향 | 주로 한 방향 | 행과 열을 동시에 구성 |
| 적합한 용도 | 메뉴, 버튼, 가로·세로 정렬 | 카드 목록, 복잡한 격자 배치 |
| 특징 | 요소 간 정렬과 간격 조정 | 행과 열의 영역을 함께 관리 |

이 프로젝트에서는 내비게이션과 연락처 항목처럼 한 방향으로 정렬하는 영역에 Flexbox를 활용했습니다. Grid는 행과 열을 함께 제어해야 하는 카드형 레이아웃에 적합한 방식으로 비교했습니다.

### 7-8. STATE 객체

JavaScript의 `STATE` 객체에 화면의 주요 상태를 모아서 관리합니다.

```javascript
var STATE = {
  theme: "light",
  menuOpen: false,
  isScrolled: false
};
```

- `theme`: 현재 선택한 화면 테마
- `menuOpen`: 모바일 메뉴 열림 여부
- `isScrolled`: 스크롤 기준값 초과 여부

상태를 개별 변수로 흩어 놓는 대신 객체로 묶으면 관련 상태를 한 곳에서 확인하고 관리하기 쉽습니다.

### 7-9. 모바일 우선 반응형 디자인

모바일 화면을 기본 스타일로 작성하고, 화면 너비가 커질 때 미디어 쿼리를 통해 태블릿과 데스크톱 스타일을 확장하는 모바일 우선 방식을 적용했습니다.

- 기본 스타일: 모바일 화면
- 769px 이상: 태블릿 및 넓은 화면 대응
- 1025px 이상: 데스크톱 화면 대응

작은 화면에서 먼저 콘텐츠가 자연스럽게 배치되도록 구성하고, 화면이 넓어지면 여백과 카드 배치 등을 확장했습니다.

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

[사무행정직 지원자 포트폴리오](https://yseung012-alt.github.io/portfolio/)

## 11. 구현 및 확인 사항

- Git을 이용해 변경 이력을 관리하고 GitHub에 업로드했습니다.
- GitHub Pages를 통해 웹사이트를 배포했습니다.
- 데스크톱 및 모바일 화면을 확인하고 반응형 레이아웃을 조정했습니다.
- 모바일 내비게이션 메뉴의 열기·닫기 동작을 확인했습니다.
- 다크 모드 전환 기능을 구현하고 화면을 캡처했습니다.
- GitHub Actions의 Pages 배포 작업이 성공한 것을 확인했습니다.
- JavaScript에서 `const`, `let`을 사용하지 않고 `var`로 변수를 선언했습니다.
- HTML에서 인라인 이벤트와 인라인 스타일을 사용하지 않았습니다.
- 모바일 기본 스타일을 바탕으로 화면 너비에 따라 레이아웃이 확장되는 구조를 적용했습니다.

## 12. 제한 사항

- 문의 폼은 입력값 검증만 수행하며 실제 메시지 전송 기능은 제공하지 않습니다.
- GitHub 저장소 정보는 GitHub API 응답과 네트워크 상태에 따라 표시됩니다.

## 13. 개발 결과

개인 소개와 업무 관련 역량을 웹페이지로 정리하고, JSON 데이터 및 GitHub API를 연동해 동적인 콘텐츠를 표시했습니다. 또한 반응형 레이아웃, 모바일 내비게이션, 다크 모드 등의 사용자 인터페이스 기능을 구현했습니다.

프로젝트를 진행하며 HTML, CSS, JavaScript의 기초 활용뿐 아니라 Git을 통한 버전 관리와 GitHub Pages 배포 과정을 경험했습니다. 코드의 구조와 동작 원리를 이해하고, 실제 웹페이지에 적용하는 과정을 통해 웹 개발의 기초 역량을 익혔습니다.