// ========================================
// 1. 사이트 상태 관리 객체와 DOM 참조
// ========================================

const THEME_STORAGE_KEY = "theme";
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") {
      return stored;
    }
    return null;
  } catch (error) {
    return null;
  }
}

// 우선순위: 직접 고른 값(localStorage) > OS 설정(prefers-color-scheme) > 라이트
function getInitialTheme() {
  const storedTheme = getStoredTheme();
  if (storedTheme) {
    return storedTheme;
  }
  return colorSchemeQuery.matches ? "dark" : "light";
}

const STATE = {
  theme: getInitialTheme(),
  menuOpen: false,
  isScrolled: false,
  filter: "전체",
  repositories: [],
  repositoryNotice: ""
};

const SCROLL_THRESHOLD = 50;

const projectList = document.querySelector("#project-list");
const githubProjectList = document.querySelector("#github-project-list");
const repoFilters = document.querySelector("#repo-filters");
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const emailFeedback = document.querySelector("#email-feedback");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");
const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const header = document.querySelector("header");
const backToTopButton = document.querySelector("#back-to-top");
const copyEmailButton = document.querySelector("#copy-email");
const heroTyping = document.querySelector("#hero-typing");


// ========================================
// 2. 공통 UI 헬퍼
// ========================================

function createStatusMessage(message) {
  const paragraph = document.createElement("p");
  paragraph.className = "status-message";
  paragraph.textContent = message;
  return paragraph;
}

function createProjectLink(url) {
  const link = document.createElement("a");
  link.className = "project-link";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "GitHub 저장소 보기";
  return link;
}


// ========================================
// 3. 로컬 프로젝트 불러오기
// ========================================

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";

  const title = document.createElement("h3");
  title.textContent = project.name;
  article.append(title);

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;
  article.append(description);

  // 수행 내용 (문자열 또는 배열 모두 안전하게 표시)
  let taskText = "";
  if (Array.isArray(project.tasks)) {
    taskText = project.tasks.join(" · ");
  } else if (typeof project.tasks === "string") {
    taskText = project.tasks;
  }

  if (taskText) {
    const taskBlock = document.createElement("div");
    taskBlock.className = "project-task";

    const taskLabel = document.createElement("span");
    taskLabel.className = "project-label";
    taskLabel.textContent = "수행 내용";

    const taskContent = document.createElement("p");
    taskContent.className = "project-tasks";
    taskContent.textContent = taskText;

    taskBlock.append(taskLabel, taskContent);
    article.append(taskBlock);
  }

  // 사용 기술 태그 (배열 또는 콤마 구분 문자열 모두 지원)
  let techItems = [];
  if (Array.isArray(project.tech)) {
    techItems = project.tech;
  } else if (typeof project.tech === "string") {
    techItems = project.tech
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");
  }

  const validTechItems = techItems.filter((tech) => typeof tech === "string" && tech.trim() !== "");

  if (validTechItems.length > 0) {
    const techList = document.createElement("ul");
    techList.className = "project-tech";
    techList.setAttribute("aria-label", "사용 기술");

    validTechItems.forEach((tech) => {
      const techItem = document.createElement("li");
      techItem.textContent = tech;
      techList.append(techItem);
    });

    article.append(techList);
  }

  // url이 있는 프로젝트만 저장소 링크 버튼을 추가
  if (project.url) {
    article.append(createProjectLink(project.url));
  }

  return article;
}

async function loadProjects() {
  try {
    const response = await fetch("data/projects.json");

    if (!response.ok) {
      throw new Error("데이터를 불러오지 못했습니다.");
    }

    const projects = await response.json();

    if (!Array.isArray(projects) || projects.length === 0) {
      projectList.replaceChildren(createStatusMessage("등록된 프로젝트가 없습니다."));
      return;
    }

    // filter(): 이름과 설명이 모두 있는 프로젝트만 선별
    // map(): 선별된 데이터를 카드 요소로 변환
    const projectCards = projects
      .filter((project) => project.name && project.description)
      .map(createProjectCard);

    if (projectCards.length === 0) {
      projectList.replaceChildren(createStatusMessage("표시할 수 있는 프로젝트가 없습니다."));
      return;
    }

    projectList.replaceChildren(...projectCards);
  } catch (error) {
    console.error("프로젝트를 불러오지 못했습니다.", error);
    projectList.replaceChildren(createStatusMessage("프로젝트를 불러오지 못했습니다."));
  }
}

loadProjects();


// ========================================
// 4. GitHub 저장소 불러오기 및 언어 필터
// ========================================

// 실시간 API가 막혔을 때(403 레이트 리밋·네트워크 오류)를 대비한 캐시 키와 백업 목록
const GITHUB_CACHE_KEY = "github_repos_cache";

const FALLBACK_REPOS = [
  {
    name: "linux-docker-practice",
    description: "Linux 기본 명령어 · Docker · Nginx 웹서버 실습 기록",
    html_url: "https://github.com/yseung012-alt/linux-docker-practice",
    language: "HTML",
    stargazers_count: 0,
    updated_at: "2026-12-28T16:51:42Z"
  },
  {
    name: "portfolio",
    description: "HTML·CSS·JS 반응형 포트폴리오 웹사이트 (GitHub API 연동)",
    html_url: "https://github.com/yseung012-alt/portfolio",
    language: "CSS",
    stargazers_count: 0,
    updated_at: "2026-12-28T16:52:03Z"
  },
  {
    name: "mini-npu-simulator",
    description: "Python MAC 연산 기반 패턴 판정 및 연산 시간 측정 시뮬레이터",
    html_url: "https://github.com/yseung012-alt/mini-npu-simulator",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-12-28T16:53:14Z"
  },
  {
    name: "python-quiz-game",
    description: "Python 표준 라이브러리 기반 CLI 퀴즈 게임 (JSON 저장)",
    html_url: "https://github.com/yseung012-alt/python-quiz-game",
    language: "Python",
    stargazers_count: 0,
    updated_at: "2026-12-28T16:53:36Z"
  },
  {
    name: "my-schedule",
    description: null,
    html_url: "https://github.com/yseung012-alt/my-schedule",
    language: null,
    stargazers_count: 0,
    updated_at: "2026-12-28T23:13:31Z"
  }
].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

// 카드 표시에 필요한 필드만 남긴 요약 객체
function toRepositorySummary(repository) {
  return {
    name: repository.name,
    description: repository.description || "",
    html_url: repository.html_url,
    language: repository.language || null,
    stargazers_count: repository.stargazers_count,
    updated_at: repository.updated_at
  };
}

function saveRepositoryCache(repositories) {
  try {
    localStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify(repositories));
  } catch (error) {
    console.warn("GitHub 저장소 캐시를 저장하지 못했습니다.", error);
  }
}

function readRepositoryCache() {
  try {
    const raw = localStorage.getItem(GITHUB_CACHE_KEY);
    if (!raw) {
      return [];
    }

    const cached = JSON.parse(raw);
    if (!Array.isArray(cached)) {
      return [];
    }

    return cached
      .filter((repository) => repository && repository.name && repository.html_url)
      .map((repository) => ({
        name: repository.name,
        description: repository.description || "",
        html_url: repository.html_url,
        language: repository.language || null,
        stargazers_count: repository.stargazers_count || 0,
        updated_at: repository.updated_at
      }))
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  } catch (error) {
    console.warn("GitHub 저장소 캐시를 읽지 못했습니다.", error);
    return [];
  }
}

function createRetryButton() {
  const retryButton = document.createElement("button");
  retryButton.type = "button";
  retryButton.className = "retry-button";
  retryButton.textContent = "다시 시도";
  retryButton.addEventListener("click", loadGitHubProjects);
  return retryButton;
}

// 제한 안내 문구와 다시 시도 버튼을 그리드 전체 너비로 표시
function createRepositoryNotice(message) {
  const notice = document.createElement("div");
  notice.className = "github-notice";
  notice.setAttribute("role", "status");

  const text = document.createElement("p");
  text.textContent = message;

  notice.append(text, createRetryButton());
  return notice;
}

function createRepositoryCard(repository) {
  const article = document.createElement("article");

  const title = document.createElement("h3");
  title.textContent = repository.name;

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = repository.description || "프로젝트 설명이 없습니다.";

  const meta = document.createElement("p");
  meta.className = "project-meta";
  const metaParts = [`Stars: ⭐ ${repository.stargazers_count}`];
  if (repository.language) {
    metaParts.push(repository.language);
  }
  meta.textContent = metaParts.join(" · ");

  article.append(title, description, meta, createProjectLink(repository.html_url));

  return article;
}

function createFilterButton(label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter-btn";
  button.textContent = label;
  button.setAttribute("aria-pressed", String(STATE.filter === label));
  button.addEventListener("click", () => {
    if (STATE.filter === label) {
      return;
    }
    STATE.filter = label;
    renderRepositorySection();
  });
  return button;
}

// 실제 저장소 목록에서 중복 없는 언어 목록을 뽑아 필터 버튼을 다시 그림
function renderRepositoryFilters() {
  const languages = STATE.repositories
    .map((repository) => repository.language)
    .filter((language) => Boolean(language));

  const uniqueLanguages = Array.from(new Set(languages)).sort();

  if (STATE.filter !== "전체" && uniqueLanguages.indexOf(STATE.filter) === -1) {
    STATE.filter = "전체";
  }

  const filterLabels = ["전체"].concat(uniqueLanguages);
  const filterButtons = filterLabels.map(createFilterButton);
  repoFilters.replaceChildren(...filterButtons);
}

// STATE.filter 값에 따라 array.filter()로 걸러낸 저장소만 카드로 렌더링
function renderRepositorySection() {
  renderRepositoryFilters();

  const filteredRepositories = STATE.repositories.filter((repository) => {
    return STATE.filter === "전체" || repository.language === STATE.filter;
  });

  githubProjectList.replaceChildren();

  if (STATE.repositoryNotice) {
    githubProjectList.append(createRepositoryNotice(STATE.repositoryNotice));
  }

  if (filteredRepositories.length === 0) {
    githubProjectList.append(createStatusMessage("선택한 언어의 저장소가 없습니다."));
    return;
  }

  const repositoryCards = filteredRepositories.map(createRepositoryCard);
  githubProjectList.append(...repositoryCards);
}

async function loadGitHubProjects() {
  // 로딩 상태 표시
  githubProjectList.replaceChildren(
    createStatusMessage("GitHub 프로젝트를 불러오는 중...")
  );

  try {
    const response = await fetch(
      "https://api.github.com/users/yseung012-alt/repos?per_page=100"
    );

    if (!response.ok) {
      throw new Error(`GitHub 저장소를 불러오지 못했습니다. (HTTP ${response.status})`);
    }

    const repositories = await response.json();

    if (!Array.isArray(repositories) || repositories.length === 0) {
      STATE.repositories = [];
      STATE.repositoryNotice = "";
      repoFilters.replaceChildren();
      githubProjectList.replaceChildren(
        createStatusMessage("등록된 GitHub 저장소가 없습니다.")
      );
      return;
    }

    // filter(): fork·보관 처리된 저장소를 제외
    // sort(): 최근 수정일(updated_at) 기준 내림차순 정렬
    // map(): 저장소 데이터를 요약 객체로 변환
    const summaryRepositories = repositories
      .filter((repository) => repository.name && !repository.fork && !repository.archived)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .map(toRepositorySummary);

    if (summaryRepositories.length === 0) {
      STATE.repositories = [];
      STATE.repositoryNotice = "";
      repoFilters.replaceChildren();
      githubProjectList.replaceChildren(
        createStatusMessage("표시할 수 있는 GitHub 저장소가 없습니다.")
      );
      return;
    }

    // 성공한 목록을 다음 오프라인·제한 상황을 위해 저장
    saveRepositoryCache(summaryRepositories);

    STATE.repositories = summaryRepositories;
    STATE.repositoryNotice = "";
    renderRepositorySection();
  } catch (error) {
    console.error("GitHub 프로젝트 로딩 오류:", error);

    const cachedRepositories = readRepositoryCache();
    const hasCache = cachedRepositories.length > 0;
    const fallbackRepositories = hasCache ? cachedRepositories : FALLBACK_REPOS;

    STATE.repositories = fallbackRepositories;
    STATE.repositoryNotice = hasCache
      ? "실시간 GitHub 연결이 제한되어 저장된 저장소 목록을 표시하고 있습니다."
      : "실시간 GitHub 연결이 제한되어 기본 저장소 목록을 표시하고 있습니다.";

    renderRepositorySection();
  }
}

loadGitHubProjects();


// ========================================
// 5. 문의 폼 입력 검증 및 전송
// ========================================

// Formspree에서 발급받은 주소를 아래 따옴표 안에 붙여 넣으면 실제 전송이 활성화됩니다.
// 예: "https://formspree.io/f/xxxxxxxx"
const FORMSPREE_ENDPOINT = "";
const FORM_TIMEOUT_MS = 10000;

const submitButton = contactForm.querySelector('button[type="submit"]');
const submitButtonLabel = submitButton.textContent;

function setFormStatus(message, type) {
  formStatus.textContent = message;
  formStatus.classList.remove("success", "error");
  if (type === "success" || type === "error") {
    formStatus.classList.add(type);
  }
}

// 이메일 형식 검사 및 입력 상태 안내
function validateEmail() {
  const email = emailInput.value.trim();

  emailFeedback.classList.remove("error", "success");
  emailInput.classList.remove("is-invalid");

  if (email === "") {
    emailFeedback.textContent = "이메일을 입력해 주세요.";
    emailFeedback.classList.add("error");
    emailInput.setAttribute("aria-invalid", "true");
    return false;
  }

  if (!emailInput.validity.valid) {
    emailFeedback.textContent = "올바른 이메일 형식으로 입력해 주세요.";
    emailFeedback.classList.add("error");
    emailInput.classList.add("is-invalid");
    emailInput.setAttribute("aria-invalid", "true");
    return false;
  }

  emailFeedback.textContent = "사용 가능한 이메일 형식입니다.";
  emailFeedback.classList.add("success");
  emailInput.setAttribute("aria-invalid", "false");

  return true;
}

// 입력 중과 입력창을 벗어날 때 실시간 검사
emailInput.addEventListener("input", validateEmail);
emailInput.addEventListener("blur", validateEmail);

function resetEmailFeedback() {
  emailFeedback.textContent = "";
  emailFeedback.classList.remove("error", "success");
  emailInput.classList.remove("is-invalid");
  emailInput.setAttribute("aria-invalid", "false");
}

// Formspree로 JSON POST 전송 (10초 타임아웃, 전송 중 버튼 비활성화)
async function sendContactForm(data) {
  submitButton.disabled = true;
  submitButton.textContent = "전송 중...";
  setFormStatus("문의 내용을 전송하고 있습니다...", "");

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, FORM_TIMEOUT_MS);

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(data),
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`전송에 실패했습니다. (HTTP ${response.status})`);
    }

    setFormStatus("문의가 성공적으로 전송되었습니다. 감사합니다.", "success");
    contactForm.reset();
    resetEmailFeedback();
  } catch (error) {
    console.error("문의 전송 오류:", error);
    const isTimeout = error && error.name === "AbortError";
    setFormStatus(
      isTimeout
        ? "전송 시간이 초과되었습니다. 잠시 후 다시 시도해 주세요."
        : "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      "error"
    );
  } finally {
    window.clearTimeout(timeoutId);
    submitButton.disabled = false;
    submitButton.textContent = submitButtonLabel;
  }
}

// 폼 제출 시 전체 입력값 검사 후 Formspree 또는 mailto로 연결
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const isEmailValid = validateEmail();

  if (name === "" || email === "" || message === "") {
    setFormStatus("모든 항목을 입력해 주세요.", "error");

    if (name === "") {
      nameInput.focus();
    } else if (email === "") {
      emailInput.focus();
    } else {
      messageInput.focus();
    }

    return;
  }

  if (!isEmailValid) {
    setFormStatus("이메일 형식을 확인해 주세요.", "error");
    emailInput.focus();
    return;
  }

  if (FORMSPREE_ENDPOINT) {
    await sendContactForm({ name: name, email: email, message: message });
    return;
  }

  // Formspree 주소가 비어 있을 때는 메일 앱을 여는 mailto 방식으로 안전하게 연결합니다.
  const subject = encodeURIComponent(`[포트폴리오 문의] ${name}님의 메시지`);
  const body = encodeURIComponent(
    `보낸 사람: ${name}\n회신 이메일: ${email}\n\n${message}`
  );
  const mailtoUrl = `mailto:yseung012@gmail.com?subject=${subject}&body=${body}`;

  setFormStatus(
    "메일 앱으로 연결합니다. 메일 앱에서 전송 버튼을 꼭 눌러 주세요.",
    "success"
  );

  window.location.href = mailtoUrl;
  contactForm.reset();
  resetEmailFeedback();
});


// ========================================
// 6. 다크 모드 테마 스위치 및 시스템 설정 감지
// ========================================

function applyTheme(theme) {
  STATE.theme = theme;

  const isDark = theme === "dark";
  const label = isDark ? "라이트 모드로 전환" : "다크 모드로 전환";

  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.setAttribute("aria-checked", String(isDark));
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
}

// 저장된 테마 또는 OS 설정에 따른 초기 테마 적용
applyTheme(STATE.theme);

themeToggle.addEventListener("click", () => {
  const nextTheme = STATE.theme === "dark" ? "light" : "dark";

  applyTheme(nextTheme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (error) {
    console.warn("테마 설정을 저장하지 못했습니다.", error);
  }
});

// 사용자가 직접 고른 값이 저장되어 있지 않을 때만 OS 설정 변경을 따라감
function handleSystemThemeChange(event) {
  if (getStoredTheme()) {
    return;
  }
  applyTheme(event.matches ? "dark" : "light");
}

if (typeof colorSchemeQuery.addEventListener === "function") {
  colorSchemeQuery.addEventListener("change", handleSystemThemeChange);
} else if (typeof colorSchemeQuery.addListener === "function") {
  colorSchemeQuery.addListener(handleSystemThemeChange);
}


// ========================================
// 7. Hero 타이핑 효과 (setTimeout)
// ========================================

const TYPING_PHRASES = [
  "따뜻한 소통과 책임감 있는 업무 태도로 조직에 긍정적인 가치를 더합니다.",
  "새로운 업무도 빠르게 익혀 정해진 기간 안에 완성합니다.",
  "함께 일하는 사람들에게 신뢰를 주는 구성원이 되고 싶습니다."
];

const TYPING_HOLD_DELAY = 2200;
const TYPING_DELETE_DELAY = 45;
const TYPING_TYPE_DELAY = 70;
const TYPING_GAP_DELAY = 420;

let typingTimerId = null;
let typingPhraseIndex = 0;
let typingCharIndex = TYPING_PHRASES[0].length;
let typingDeleting = false;
let typingStarted = false;

function scheduleTyping(callback, delay) {
  window.clearTimeout(typingTimerId);
  typingTimerId = window.setTimeout(callback, delay);
}

function stopTyping() {
  window.clearTimeout(typingTimerId);
  typingTimerId = null;
  typingStarted = false;
}

function runTypingStep() {
  const currentPhrase = TYPING_PHRASES[typingPhraseIndex];

  if (!typingDeleting) {
    typingCharIndex = typingCharIndex + 1;
    heroTyping.textContent = currentPhrase.slice(0, typingCharIndex);

    if (typingCharIndex >= currentPhrase.length) {
      typingDeleting = true;
      scheduleTyping(runTypingStep, TYPING_HOLD_DELAY);
      return;
    }

    scheduleTyping(runTypingStep, TYPING_TYPE_DELAY);
    return;
  }

  typingCharIndex = typingCharIndex - 1;
  heroTyping.textContent = currentPhrase.slice(0, typingCharIndex);

  if (typingCharIndex <= 0) {
    typingDeleting = false;
    typingPhraseIndex = (typingPhraseIndex + 1) % TYPING_PHRASES.length;
    scheduleTyping(runTypingStep, TYPING_GAP_DELAY);
    return;
  }

  scheduleTyping(runTypingStep, TYPING_DELETE_DELAY);
}

function startTyping() {
  if (typingStarted) {
    return;
  }
  typingStarted = true;

  // 첫 문구는 HTML에 이미 표시된 전체 문장에서 시작해 잠시 보여 준 뒤 지웁니다.
  typingPhraseIndex = 0;
  typingCharIndex = TYPING_PHRASES[0].length;
  typingDeleting = false;
  heroTyping.textContent = TYPING_PHRASES[0];

  scheduleTyping(() => {
    typingDeleting = true;
    runTypingStep();
  }, TYPING_HOLD_DELAY);
}

function initHeroTyping() {
  if (!heroTyping) {
    return;
  }

  // 모션 최소화 설정: 첫 문구를 고정으로 표시하고 깜빡임·삭제 없음
  if (reducedMotionQuery.matches) {
    stopTyping();
    heroTyping.textContent = TYPING_PHRASES[0];
    return;
  }

  startTyping();
}

initHeroTyping();

if (typeof reducedMotionQuery.addEventListener === "function") {
  reducedMotionQuery.addEventListener("change", initHeroTyping);
} else if (typeof reducedMotionQuery.addListener === "function") {
  reducedMotionQuery.addListener(initHeroTyping);
}


// ========================================
// 8. 모바일 메뉴
// ========================================

function setMenuOpen(isOpen) {
  STATE.menuOpen = isOpen;

  navMenu.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!STATE.menuOpen);
});

// 메뉴 링크를 누르면 모바일 메뉴를 닫음
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (STATE.menuOpen) {
      setMenuOpen(false);
    }
  });
});

// Esc 키로 메뉴를 닫음
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && STATE.menuOpen) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});


// ========================================
// 9. 스크롤 애니메이션
// ========================================

const sections = document.querySelectorAll("section");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  });

  sections.forEach((section) => {
    observer.observe(section);
  });
} else {
  sections.forEach((section) => {
    section.classList.add("show");
  });
}


// ========================================
// 10. 스크롤 위치에 따른 헤더와 버튼 표시
// ========================================

function updateScrollState() {
  STATE.isScrolled = window.scrollY > SCROLL_THRESHOLD;

  header.classList.toggle("scrolled", STATE.isScrolled);
  backToTopButton.classList.toggle("visible", STATE.isScrolled);
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();


// ========================================
// 11. 맨 위로 이동
// ========================================

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ========================================
// 12. 이메일 주소 복사 버튼
// ========================================

let copyResetTimerId = null;

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Clipboard API를 쓸 수 없는 환경을 위한 대체 방법
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();

  const copied = document.execCommand("copy");
  textArea.remove();

  if (!copied) {
    throw new Error("클립보드 복사에 실패했습니다.");
  }
}

copyEmailButton.addEventListener("click", async () => {
  const email = copyEmailButton.dataset.email;

  try {
    await copyToClipboard(email);
    copyEmailButton.textContent = "복사됨!";
    copyEmailButton.classList.add("copied");
  } catch (error) {
    console.error("이메일 복사 오류:", error);
    copyEmailButton.textContent = "복사 실패";
    copyEmailButton.classList.remove("copied");
  }

  window.clearTimeout(copyResetTimerId);
  copyResetTimerId = window.setTimeout(() => {
    copyEmailButton.textContent = "복사";
    copyEmailButton.classList.remove("copied");
  }, 1500);
});
