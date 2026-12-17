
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