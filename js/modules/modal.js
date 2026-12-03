import { PROJECTS, getPdfUrl } from "../data/projects.js";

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

  const openModal = (project, triggerEl) => {
    lastTrigger = triggerEl || null;

    modalImg.src = project.image;
    modalImg.alt = `Hình ảnh minh họa đồ án ${project.title}`;
    modalCategory.textContent = project.categoryLabel;
    modalYear.textContent = `Thời gian: ${project.period}`;
    modalTitle.textContent = project.title;
    modalCourse.textContent = project.course;
    modalObjective.textContent = project.objective;

    modalSteps.replaceChildren();
    project.steps.forEach((stepText) => {
      const li = document.createElement("li");
      li.textContent = stepText;
      modalSteps.appendChild(li);
    });

    modalTags.replaceChildren();
    project.tags.forEach((tagName) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tagName;
      modalTags.appendChild(span);
    });

    modalPdf.href = getPdfUrl(project.pdfFile);

    if (project.github) {
      modalGithub.href = project.github;
      modalGithub.hidden = false;
    } else {
      modalGithub.hidden = true;
    }

    if (project.demo) {
      modalDemo.href = project.demo;
      modalDemo.textContent = project.demoLabel || "Xem Demo ↗";
      modalDemo.hidden = false;
    } else {
      modalDemo.hidden = true;
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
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
