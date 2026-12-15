// Renders the project cards and handles the mobile menu and active nav link.

import { projects } from "./projects.js";

/**
 * Builds one project card as an <article>.
 * @param {Object} project
 * @returns {HTMLElement}
 */

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";

  const tags = project.tags.map((tag) => `<li>${tag}</li>`).join("");

  article.innerHTML = `
    <img src="${project.image}" alt="${project.imageAlt}" class="project-image" loading="lazy" width="800" height="500">
    <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-teaser">${project.teaser}</p>
        <ul class="project-tags" aria-label="Technologies">${tags}</ul>
        <div class="project-links">
            <a href="${project.live}" class="btn btn-primary" target="_blank" rel="noopener">
                Live site<span class="visually-hidden"> for ${project.title} (opens in a new tab)</span>
            </a>
            <a href="${project.repo}" class="btn btn-secondary" target="_blank" rel="noopener">
                GitHub<span class="visually-hidden"> repository for ${project.title} (opens in a new tab)</span>
            </a>
        </div>
    </div>
`;

  return article;
}

/** Renders all project cards into the grid */

function renderProjects() {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  projects.forEach((project) =>
    fragment.appendChild(createProjectCard(project)),
  );
  grid.appendChild(fragment);
}

/** Opens and closes mobile menu, and closes it when a link is clicked. */
function initMenu() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  if (!button || !nav) return;

  function setOpen(isOpen) {
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", isOpen);
  }

  button.addEventListener("click", () => {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydwon", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });
}

/** Highlights the nav link for the section that is currently on screen. */

function initActiveLinks() {
  const links = document.querySelectorAll(".site-nav a");
  const sections = [...links].map((link) =>
    document.querySelector(link.getAttribute("href")),
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", isActive);
          if (isActive) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );

  sections.forEach((section) => section && observer.observe(section));
}

renderProjects();
initMenu();
initActiveLinks();
document.querySelector("#year").textContent = new Date().getFullYear();
