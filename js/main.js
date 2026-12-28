
async function loadProjects() {
  try {
    const response = await fetch("data/projects.json");

    if (!response.ok) {
      throw new Error("데이터를 불러오지 못했습니다.");
    }

    const projects = await response.json();

    const projectList = document.querySelector("#project-list");

    if (projects.length === 0) {
      projectList.textContent = "등록된 프로젝트가 없습니다.";
      return;
    }

    projects.forEach((project) => {
      const article = document.createElement("article");

      article.innerHTML = `
        <h3>${project.name}</h3>
        <p>${project.description}</p>
      `;

      projectList.appendChild(article);
    });

  } catch (error) {
    console.error("프로젝트를 불러오지 못했습니다.", error);
  }
}

loadProjects();

async function loadGitHubProjects() {
  const githubProjectList = document.querySelector(
    "#github-project-list"
  );

  // 로딩 상태 표시
  githubProjectList.textContent = "GitHub 프로젝트를 불러오는 중...";

  try {
    const response = await fetch(
      "https://api.github.com/users/yseung012-alt/repos"
    );

    if (!response.ok) {
      throw new Error("GitHub 저장소를 불러오지 못했습니다.");
    }

    const repositories = await response.json();

    // 빈 데이터 확인
    if (repositories.length === 0) {
      githubProjectList.textContent = "등록된 GitHub 저장소가 없습니다.";
      return;
    }
    githubProjectList.textContent = "";

    repositories.forEach((repository) => {
      const article = document.createElement("article");

      article.innerHTML = `
        <h3>${repository.name}</h3>
        <p>${repository.description || "프로젝트 설명이 없습니다."}</p>
        <p>Stars: ⭐ ${repository.stargazers_count}</p>
        <a href="${repository.html_url}" target="_blank" rel="noopener noreferrer">
          GitHub 저장소 보기
        </a>
      `;

      githubProjectList.appendChild(article);
    });  } catch (error) {
    console.error("GitHub 프로젝트 로딩 오류:", error);

    githubProjectList.textContent =
      "GitHub 저장소를 불러오지 못했습니다.";

    // 재시도 버튼 생성
    const retryButton = document.createElement("button");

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

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("모든 항목을 입력해 주세요.");
    return;
  }

  alert(`${name}님, 입력이 정상적으로 확인되었습니다.\n현재는 실제 메시지가 전송되지 않습니다.`);

  contactForm.reset();
});

const themeToggle = document.querySelector("#theme-toggle");

// 저장된 테마 불러오기
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "라이트 모드";
}

// 버튼 클릭 이벤트
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "라이트 모드";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "다크 모드";
  }
});

const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

sections.forEach((section) => {
  observer.observe(section);
});

// 스크롤 위치에 따라 헤더와 버튼 표시
const header = document.querySelector("header");
const backToTopButton = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {
  const isScrolled = window.scrollY > 50;

  header.classList.toggle("scrolled", isScrolled);
  backToTopButton.classList.toggle("visible", isScrolled);
});

// 버튼을 누르면 페이지 맨 위로 이동
backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});