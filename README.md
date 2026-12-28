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
- 문의 폼의 필수 입력값 및 이메일 형식 확인
- GitHub API를 통한 공개 저장소 목록 조회
- GitHub 저장소별 설명과 Star 개수 표시
- API 요청 중 로딩 표시 및 오류·빈 데이터 안내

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
├── images/
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   └── dark-mode.png
└── README.md
```

## 7. 실행 방법

1. 저장소를 내려받거나 복제합니다.
2. Visual Studio Code에서 프로젝트 폴더를 엽니다.
3. Live Server로 `index.html`을 실행합니다.

## 8. 화면 미리보기

### 데스크톱 화면

![데스크톱 화면](screenshots/desktop.png)

### 모바일 화면

![모바일 화면](screenshots/mobile.png)

### 다크 모드

![다크 모드 화면](screenshots/dark-mode.png)

## 9. 배포 URL

[사무행정직 지원자 포트폴리오](https://yseung012-alt.github.io/cody2/)

## 10. 구현 및 확인 사항

- Git을 이용해 변경 이력을 관리하고 GitHub에 업로드했습니다.
- GitHub Pages를 통해 웹사이트를 배포했습니다.
- 데스크톱 및 모바일 화면을 확인하고 반응형 레이아웃을 조정했습니다.
- 모바일 내비게이션 메뉴의 열기·닫기 동작을 확인했습니다.
- 다크 모드 전환 기능을 구현하고 화면을 캡처했습니다.
- GitHub Actions의 Pages 배포 작업이 성공한 것을 확인했습니다.

## 11. 제한 사항

- 문의 폼은 입력값 검증만 수행하며 실제 메시지 전송 기능은 제공하지 않습니다.
- GitHub 저장소 정보는 GitHub API 응답과 네트워크 상태에 따라 표시됩니다.

## 12. 개발 결과

개인 소개와 업무 관련 역량을 웹페이지로 정리하고, JSON 데이터 및 GitHub API를 연동해 동적인 콘텐츠를 표시했습니다. 또한 반응형 레이아웃, 모바일 내비게이션, 다크 모드 등의 사용자 인터페이스 기능을 구현했습니다.

프로젝트를 진행하며 HTML, CSS, JavaScript의 기초 활용뿐 아니라 Git을 통한 버전 관리와 GitHub Pages 배포 과정도 경험했습니다.