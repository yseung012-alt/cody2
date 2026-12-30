// ========================================
// 1. 사이트 상태 관리 객체와 DOM 참조
// ========================================

const STATE = {
  theme: localStorage.getItem("theme") || "light",
  menuOpen: false,
  isScrolled: false
};

const SCROLL_THRESHOLD = 50;

const projectList = document.querySelector("#project-list");
const githubProjectList = document.querySelector("#github-project-list");
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const emailFeedback = document.querySelector("#email-feedback");
const messageInput = document.querySelector("#message");
const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const header = document.querySelector("header");
const backToTopButton = document.querySelector("#back-to-top");
const copyEmailButton = document.querySelector("#copy-email");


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

  const title = document.createElement("h3");
  title.textContent = project.name;

  const description = document.createElement("p");
  description.textContent = project.description;

  article.append(title, description);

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
// 4. GitHub 저장소 불러오기
// ========================================

function createRepositoryCard(repository) {
  const article = document.createElement("article");

  const title = document.createElement("h3");
  title.textContent = repository.name;

  const description = document.createElement("p");
  description.textContent = repository.description || "프로젝트 설명이 없습니다.";

  const meta = document.createElement("p");
  meta.className = "project-meta";
  meta.textContent = `Stars: ⭐ ${repository.stargazers_count}`;

  article.append(title, description, meta, createProjectLink(repository.html_url));

  return article;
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
      throw new Error("GitHub 저장소를 불러오지 못했습니다.");
    }

    const repositories = await response.json();

    if (!Array.isArray(repositories) || repositories.length === 0) {
      githubProjectList.replaceChildren(
        createStatusMessage("등록된 GitHub 저장소가 없습니다.")
      );
      return;
    }

    // filter(): fork·보관 처리된 저장소를 제외
    // sort(): 최근 수정일(updated_at) 기준 내림차순 정렬
    // map(): 저장소 데이터를 카드 요소로 변환
    const repositoryCards = repositories
      .filter((repository) => repository.name && !repository.fork && !repository.archived)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .map(createRepositoryCard);

    if (repositoryCards.length === 0) {
      githubProjectList.replaceChildren(
        createStatusMessage("표시할 수 있는 GitHub 저장소가 없습니다.")
      );
      return;
    }

    githubProjectList.replaceChildren(...repositoryCards);
  } catch (error) {
    console.error("GitHub 프로젝트 로딩 오류:", error);

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "retry-button";
    retryButton.textContent = "다시 시도";
    retryButton.addEventListener("click", loadGitHubProjects);

    githubProjectList.replaceChildren(
      createStatusMessage("GitHub 저장소를 불러오지 못했습니다."),
      retryButton
    );
  }
}

loadGitHubProjects();


// ========================================
// 5. 문의 폼 입력 검증
// ========================================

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

// 폼 제출 시 전체 입력값 검사
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const isEmailValid = validateEmail();

  if (name === "" || email === "" || message === "") {
    alert("모든 항목을 입력해 주세요.");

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
    emailInput.focus();
    return;
  }

  alert(
    `${name}님, 입력이 정상적으로 확인되었습니다.\n현재는 실제 메시지가 전송되지 않습니다.`
  );

  contactForm.reset();
  resetEmailFeedback();
});


// ========================================
// 6. 다크 모드 테마 스위치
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

// 저장된 테마 상태 적용
applyTheme(STATE.theme);

themeToggle.addEventListener("click", () => {
  const nextTheme = STATE.theme === "dark" ? "light" : "dark";

  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});


// ========================================
// 7. 모바일 메뉴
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
// 8. 스크롤 애니메이션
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
// 9. 스크롤 위치에 따른 헤더와 버튼 표시
// ========================================

function updateScrollState() {
  STATE.isScrolled = window.scrollY > SCROLL_THRESHOLD;

  header.classList.toggle("scrolled", STATE.isScrolled);
  backToTopButton.classList.toggle("visible", STATE.isScrolled);
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();


// ========================================
// 10. 맨 위로 이동
// ========================================

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ========================================
// 11. 이메일 주소 복사 버튼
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
