import { PROJECTS, getPdfUrl } from "../data/projects.js";
import { getProjectTranslation, t } from "./language.js";

/**
 * Điều khiển Popup / Modal hiển thị chi tiết đồ án và liên kết mở báo cáo PDF.
 */
export function initModal() {
  const modal = document.getElementById("project-modal");
  const projectsSection = document.getElementById("projects");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!modal || !projectsSection || !closeBtn) return;

  const modalImg = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalYear = document.getElementById("modal-year");
  const modalTitle = document.getElementById("modal-title");
  const modalCourse = document.getElementById("modal-course");
  const modalObjective = document.getElementById("modal-objective");
  const modalSteps = document.getElementById("modal-steps");
  const modalTags = document.getElementById("modal-tags");
  const modalPdf = document.getElementById("modal-pdf");
  const modalGithub = document.getElementById("modal-github");
  const modalDemo = document.getElementById("modal-demo");

  let lastTrigger = null;
  let activeProjectId = null;

  const openModal = (project, triggerEl) => {
    lastTrigger = triggerEl || null;
    activeProjectId = project.id;
    renderProject(project);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  const renderProject = (project) => {
    const content = getProjectTranslation(project);
    modalImg.src = content.image;
    modalImg.alt = `${t("projects.imageAlt")}: ${content.title}`;
    modalCategory.textContent = content.categoryLabel;
    modalYear.textContent = `${t("modal.period")}: ${content.period}`;
    modalTitle.textContent = content.title;
    modalCourse.textContent = content.course;
    modalObjective.textContent = content.objective;

    modalSteps.replaceChildren();
    content.steps.forEach((stepText) => {
      const li = document.createElement("li");
      li.textContent = stepText;
      modalSteps.appendChild(li);
    });

    modalTags.replaceChildren();
    content.tags.forEach((tagName) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tagName;
      modalTags.appendChild(span);
    });

    modalPdf.href = getPdfUrl(content.pdfFile);

    if (content.github) {
      modalGithub.href = content.github;
      modalGithub.hidden = false;
    } else {
      modalGithub.hidden = true;
    }

    if (content.demo) {
      modalDemo.href = content.demo;
      const demoLabel = modalDemo.querySelector("[data-i18n]");
      if (demoLabel) demoLabel.textContent = content.demoLabel || t("modal.demo");
      modalDemo.hidden = false;
    } else {
      modalDemo.hidden = true;
    }

  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    const projectId = activeProjectId;
    activeProjectId = null;
    const currentTrigger = Array.from(
      projectsSection.querySelectorAll("[data-project-id]")
    ).find((button) => button.dataset.projectId === projectId);
    const focusTarget = lastTrigger?.isConnected ? lastTrigger : currentTrigger;
    focusTarget?.focus();
  };

  projectsSection.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project-id]");
    if (!button) return;
    const project = PROJECTS.find((p) => p.id === button.dataset.projectId);
    if (project) {
      openModal(project, button);
    }
  });

  closeBtn.addEventListener("click", closeModal);
  document.addEventListener("languagechange", () => {
    if (modal.hidden || !activeProjectId) return;
    const project = PROJECTS.find((item) => item.id === activeProjectId);
    if (project) renderProject(project);
  });

  modal.addEventListener("click", (event) => {
    if (event.target.dataset.closeModal === "true") {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}
