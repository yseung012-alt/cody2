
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

    // 로딩 메시지 제거
    githubProjectList.textContent = "";

    repositories.forEach((repository) => {
      const article = document.createElement("article");

      article.innerHTML = `
        <h3>${repository.name}</h3>
        <p>${repository.description || "프로젝트 설명이 없습니다."}</p>
        <p>Language: ${repository.language || "미지정"}</p>
        <a href="${repository.html_url}" target="_blank" rel="noopener noreferrer">
          GitHub 저장소 보기
        </a>
      `;

      githubProjectList.appendChild(article);
    });

  } catch (error) {
    githubProjectList.textContent = "GitHub 저장소를 불러오지 못했습니다.";
    console.error("GitHub 프로젝트 로딩 오류:", error);
  }
}

loadGitHubProjects();