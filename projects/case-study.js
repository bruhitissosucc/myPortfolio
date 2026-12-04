import { PROJECTS } from "../js/data/projects.js";
import {
  getProjectTranslation,
  initI18n,
  t
} from "../js/modules/language.js";
import { initThemeToggle } from "../js/modules/theme.js";

const root = document.getElementById("case-study");
if (!root) throw new Error("Case-study content root is missing.");

const projectId = new URLSearchParams(window.location.search).get("id");
const project = PROJECTS.find(
  (item) => item.id === projectId && item.isPublic
);

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function getOwnershipLabel(status) {
  const labels = {
    "owner-confirmed": "caseStudy.ownershipConfirmed",
    "group-work": "caseStudy.ownershipGroup",
    documented: "caseStudy.ownershipDocumented"
  };
  return t(labels[status] || "caseStudy.ownershipReview");
}

function renderNotFound() {
  root.replaceChildren(
    createElement("h1", "case-study__title", t("caseStudy.notFound")),
    createElement("p", "case-study__summary", t("caseStudy.notFoundMessage"))
  );
  document.title = `${t("caseStudy.notFound")} | ${t("metadata.title")}`;
}

function renderProject() {
  if (!project) {
    renderNotFound();
    return;
  }

  const content = getProjectTranslation(project);
  document.title = `${content.title} | PHAM THANH NHAN`;

  const header = createElement("header", "case-study__header");
  header.append(
    createElement("p", "case-study__category", content.categoryLabel),
    createElement("h1", "case-study__title", content.title),
    createElement("p", "case-study__summary", content.shortDesc)
  );

  const meta = createElement("dl", "case-study__meta");
  for (const [label, value] of [
    [t("caseStudy.period"), content.period],
    [t("caseStudy.ownership"), getOwnershipLabel(content.evidenceStatus)]
  ]) {
    const item = document.createElement("div");
    item.append(createElement("dt", "", label), createElement("dd", "", value));
    meta.appendChild(item);
  }
  header.appendChild(meta);

  const overview = createElement("section", "case-study__section");
  overview.append(
    createElement("h2", "", t("caseStudy.overview")),
    createElement("p", "", content.objective)
  );

  const stack = createElement("section", "case-study__section");
  stack.append(createElement("h2", "", t("caseStudy.technologies")));
  const tags = createElement("ul", "case-study__tags");
  content.tags.forEach((tag) => tags.appendChild(createElement("li", "", tag)));
  stack.appendChild(tags);

  const implementation = createElement("section", "case-study__section");
  implementation.append(createElement("h2", "", t("caseStudy.implementation")));
  const steps = createElement("ul", "case-study__list");
  content.steps.forEach((step) => steps.appendChild(createElement("li", "", step)));
  implementation.appendChild(steps);

  const actions = createElement("div", "case-study__actions");
  if (content.github) {
    const github = createElement("a", "btn btn--secondary", t("caseStudy.github"));
    github.href = content.github;
    github.target = "_blank";
    github.rel = "noopener noreferrer";
    actions.appendChild(github);
  }
  if (content.demo) {
    const demo = createElement(
      "a",
      "btn btn--primary",
      content.demoLabel || t("caseStudy.demo")
    );
    demo.href = content.demo;
    demo.target = "_blank";
    demo.rel = "noopener noreferrer";
    actions.appendChild(demo);
  }

  if (!actions.childElementCount) actions.hidden = true;
  root.replaceChildren(header, overview, stack, implementation, actions);
}

initI18n();
initThemeToggle();
renderProject();
document.addEventListener("languagechange", renderProject);
