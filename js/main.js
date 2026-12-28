
// ========================================
// 1. 사이트 상태 관리 객체
// ========================================

var STATE = {
  theme: localStorage.getItem("theme") || "light",
  menuOpen: false,
  isScrolled: false
};


// ========================================
// 2. 로컬 프로젝트 불러오기
// ========================================

async function loadProjects() {
  try {
    var response = await fetch("data/projects.json");

    if (!response.ok) {
      throw new Error("데이터를 불러오지 못했습니다.");
    }

    var projects = await response.json();

    var projectList = document.querySelector("#project-list");

    // 데이터가 없는 경우
    if (projects.length === 0) {
      projectList.textContent = "등록된 프로젝트가 없습니다.";
      return;
    }

    // filter(): 이름과 설명이 모두 있는 프로젝트만 선별
    var validProjects = projects.filter((project) => {
      return project.name && project.description;
    });

    // 조건에 맞는 프로젝트가 없는 경우
    if (validProjects.length === 0) {
      projectList.textContent = "표시할 수 있는 프로젝트가 없습니다.";
      return;
    }

    // map(): 선별된 프로젝트 데이터를 HTML 카드 요소로 변환
    var projectCards = validProjects.map((project) => {
      var article = document.createElement("article");

      article.innerHTML = `
        <h3>${project.name}</h3>
        <p>${project.description}</p>
      `;

      return article;
    });

    // forEach(): 생성된 카드를 화면에 추가
    projectCards.forEach((article) => {
      projectList.appendChild(article);
    });

  } catch (error) {
    console.error("프로젝트를 불러오지 못했습니다.", error);
  }
}

loadProjects();


// ========================================
// 3. GitHub 저장소 불러오기
// ========================================

async function loadGitHubProjects() {
  var githubProjectList = document.querySelector(
    "#github-project-list"
  );

  // 로딩 상태 표시
  githubProjectList.textContent = "GitHub 프로젝트를 불러오는 중...";

  try {
    var response = await fetch(
      "https://api.github.com/users/yseung012-alt/repos"
    );

    if (!response.ok) {
      throw new Error("GitHub 저장소를 불러오지 못했습니다.");
    }

    var repositories = await response.json();

    // 빈 데이터 확인
    if (repositories.length === 0) {
      githubProjectList.textContent = "등록된 GitHub 저장소가 없습니다.";
      return;
    }

    githubProjectList.textContent = "";

    repositories.forEach((repository) => {
      var article = document.createElement("article");

      article.innerHTML = `
        <h3>${repository.name}</h3>
        <p>${repository.description || "프로젝트 설명이 없습니다."}</p>
        <p>Stars: ⭐ ${repository.stargazers_count}</p>
        <a href="${repository.html_url}" target="_blank" rel="noopener noreferrer">
          GitHub 저장소 보기
        </a>
      `;

      githubProjectList.appendChild(article);
    });

  } catch (error) {
    console.error("GitHub 프로젝트 로딩 오류:", error);

    githubProjectList.textContent =
      "GitHub 저장소를 불러오지 못했습니다.";

    // 재시도 버튼 생성
    var retryButton = document.createElement("button");

    retryButton.textContent = "다시 시도";
    retryButton.type = "button";
    retryButton.classList.add("retry-button");

    retryButton.addEventListener("click", () => {
      loadGitHubProjects();
    });

    githubProjectList.appendChild(retryButton);
  }
}

loadGitHubProjects();


// ========================================
// 4. 문의 폼 입력 검증
// ========================================

// ========================================
// 4. 문의 폼 입력 검증
// ========================================

var contactForm = document.querySelector("#contact-form");
var emailInput = document.querySelector("#email");
var emailFeedback = document.querySelector("#email-feedback");

// 이메일 형식 검사 및 입력 상태 안내
function validateEmail() {
  var email = emailInput.value.trim();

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

// 이메일 입력 중 실시간 검사
emailInput.addEventListener("input", validateEmail);

// 폼 제출 시 전체 입력값 검사
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  var name = document.querySelector("#name").value.trim();
  var email = emailInput.value.trim();
  var message = document.querySelector("#message").value.trim();

  var isEmailValid = validateEmail();

  if (name === "" || email === "" || message === "") {
    alert("모든 항목을 입력해 주세요.");

    if (name === "") {
      document.querySelector("#name").focus();
    } else if (email === "") {
      emailInput.focus();
    } else if (message === "") {
      document.querySelector("#message").focus();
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

  emailFeedback.textContent = "";
  emailFeedback.classList.remove("error", "success");
  emailInput.classList.remove("is-invalid");
  emailInput.setAttribute("aria-invalid", "false");
});


// ========================================
// 5. 다크 모드
// ========================================

var themeToggle = document.querySelector("#theme-toggle");

// 저장된 테마 상태 적용
if (STATE.theme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "라이트 모드";
} else {
  document.body.classList.remove("dark-mode");
  themeToggle.textContent = "다크 모드";
}

// 버튼 클릭 이벤트
themeToggle.addEventListener("click", () => {
  STATE.theme = STATE.theme === "dark" ? "light" : "dark";

  document.body.classList.toggle(
    "dark-mode",
    STATE.theme === "dark"
  );

  localStorage.setItem("theme", STATE.theme);

  themeToggle.textContent =
    STATE.theme === "dark" ? "라이트 모드" : "다크 모드";
});


// ========================================
// 6. 모바일 메뉴
// ========================================

var menuToggle = document.querySelector("#menu-toggle");
var navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", () => {
  STATE.menuOpen = !STATE.menuOpen;

  navMenu.classList.toggle("active", STATE.menuOpen);
});


// ========================================
// 7. 스크롤 애니메이션
// ========================================

var sections = document.querySelectorAll("section");

var observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

sections.forEach((section) => {
  observer.observe(section);
});


// ========================================
// 8. 스크롤 위치에 따른 헤더와 버튼 표시
// ========================================

var header = document.querySelector("header");
var backToTopButton = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {
  STATE.isScrolled = window.scrollY > 50;

  header.classList.toggle("scrolled", STATE.isScrolled);
  backToTopButton.classList.toggle("visible", STATE.isScrolled);
});


// ========================================
// 9. 맨 위로 이동
// ========================================

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
