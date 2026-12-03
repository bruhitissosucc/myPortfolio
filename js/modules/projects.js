import { PROJECTS, getPdfUrl } from "../data/projects.js";
import { observeReveal } from "./reveal.js";
import { getLocalizedProject, getTranslation } from "./language.js";

/**
 * Khởi tạo thanh lọc danh mục đồ án theo lĩnh vực.
 */
export function initProjectFilters() {
  const filterBar = document.getElementById("project-filters");
  if (!filterBar) return;

  const publicProjects = PROJECTS.filter((project) => project.isPublic);
  const counts = {
    all: publicProjects.length,
    security: publicProjects.filter((p) => p.categoryKey === "security").length,
    network: publicProjects.filter((p) => p.categoryKey === "network").length,
    cloud: publicProjects.filter((p) => p.categoryKey === "cloud").length
  };

  Object.entries(counts).forEach(([key, total]) => {
    const badge = filterBar.querySelector(`[data-count="${key}"]`);
    if (badge) badge.textContent = String(total);
  });

  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    const filterValue = btn.dataset.filter || "all";
    filterBar.querySelectorAll(".filter-btn").forEach((item) => {
      const active = item === btn;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });

    renderProjects(filterValue);
  });

  window.addEventListener("languagechange", () => {
    const active = filterBar.querySelector(".filter-btn.is-active");
    renderProjects(active?.dataset.filter || "all");
  });
}

/**
 * Tạo một thẻ dự án dùng chung cho phần Featured và Project Archive.
 */
function createProjectCard(project) {
  project = getLocalizedProject(project);
  const card = document.createElement("article");
  card.className = "project-card reveal";

  const media = document.createElement("div");
  media.className = "project-card__media";
  const img = document.createElement("img");
  img.src = project.image;
  img.alt = `${getTranslation("projects.imageAlt")} ${project.title}`;
  img.loading = "lazy";
  media.appendChild(img);

  const body = document.createElement("div");
  body.className = "project-card__body";

  const topRow = document.createElement("div");
  topRow.className = "project-card__top";

  const category = document.createElement("span");
  category.className = "project-card__category";
  category.textContent = project.categoryLabel;

  const period = document.createElement("span");
  period.className = "project-card__period";
  period.textContent = project.period;

  topRow.append(category, period);

  const title = document.createElement("h3");
  title.className = "project-card__title";
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.className = "project-card__desc";
  desc.textContent = project.shortDesc;

  const tagList = document.createElement("div");
  tagList.className = "tag-list";
  project.tags.slice(0, 4).forEach((tagName) => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = tagName;
    tagList.appendChild(tag);
  });

  const actions = document.createElement("div");
  actions.className = "project-card__actions";

  const detailBtn = document.createElement("button");
  detailBtn.type = "button";
  detailBtn.className = "btn btn--primary btn--sm";
  detailBtn.dataset.projectId = project.id;
  detailBtn.textContent = getTranslation("projects.overview");

  const linksWrap = document.createElement("div");
  linksWrap.className = "project-card__links";

  if (project.pdfFile) {
    const pdfLink = document.createElement("a");
    pdfLink.href = getPdfUrl(project.pdfFile);
    pdfLink.target = "_blank";
    pdfLink.rel = "noopener noreferrer";
    pdfLink.className = "project-link";
    pdfLink.textContent = getTranslation("projects.report");
    linksWrap.appendChild(pdfLink);
  }

  if (project.github) {
    const githubLink = document.createElement("a");
    githubLink.href = project.github;
    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";
    githubLink.className = "project-link";
    githubLink.textContent = "GitHub";
    linksWrap.appendChild(githubLink);
  }

  actions.append(detailBtn, linksWrap);
  body.append(topRow, title, desc, tagList, actions);
  card.append(media, body);
  return card;
}

/**
 * Render Featured Projects và Project Archive theo danh mục đang chọn.
 */
export function renderProjects(filterKey = "all") {
  const featuredGrid = document.getElementById("featured-projects-grid");
  const archiveGrid = document.getElementById("archive-projects-grid");
  if (!featuredGrid || !archiveGrid) return;

  const publicProjects = PROJECTS.filter((project) => project.isPublic);
  const filtered =
    filterKey === "all"
      ? publicProjects
      : publicProjects.filter((project) => project.categoryKey === filterKey);

  featuredGrid.replaceChildren();
  archiveGrid.replaceChildren();

  const featured = filtered.filter((project) => project.featured);
  const archive = filtered.filter((project) => !project.featured);

  const featuredFragment = document.createDocumentFragment();
  featured.forEach((project) => featuredFragment.appendChild(createProjectCard(project)));
  featuredGrid.appendChild(featuredFragment);

  const archiveFragment = document.createDocumentFragment();
  archive.forEach((project) => archiveFragment.appendChild(createProjectCard(project)));
  archiveGrid.appendChild(archiveFragment);

  featuredGrid.closest(".featured-projects")?.classList.toggle("is-empty", featured.length === 0);
  archiveGrid.closest(".archive-projects")?.classList.toggle("is-empty", archive.length === 0);

  observeReveal(featuredGrid);
  observeReveal(archiveGrid);
}
