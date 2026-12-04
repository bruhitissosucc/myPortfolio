import { projectTranslations, translations } from "../data/translations.js";

const LANGUAGE_KEY = "portfolio-language";
const SUPPORTED_LANGUAGES = ["en", "vi"];
let currentLanguage = "en";

function getValue(dictionary, key) {
  return key.split(".").reduce((value, part) => value?.[part], dictionary);
}

export function t(key) {
  return (
    getValue(translations[currentLanguage], key) ??
    getValue(translations.en, key) ??
    key
  );
}

export function getLanguage() {
  return currentLanguage;
}

export function getProjectTranslation(project) {
  const projectLocales = projectTranslations[project.id];
  const content = {
    ...projectLocales?.en,
    ...projectLocales?.[currentLanguage]
  };
  return Object.keys(content).length ? { ...project, ...content } : project;
}

export function translatePage(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  const attributes = [
    ["data-i18n-placeholder", "placeholder"],
    ["data-i18n-title", "title"],
    ["data-i18n-aria-label", "aria-label"],
    ["data-i18n-alt", "alt"],
    ["data-i18n-content", "content"]
  ];

  attributes.forEach(([dataAttribute, targetAttribute]) => {
    root.querySelectorAll(`[${dataAttribute}]`).forEach((element) => {
      element.setAttribute(targetAttribute, t(element.getAttribute(dataAttribute)));
    });
  });

  document.title = t("metadata.title");

  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-language]").forEach((button) => {
    const active = button.dataset.language === currentLanguage;
    button.setAttribute("aria-pressed", String(active));
  });

  document.dispatchEvent(
    new CustomEvent("languagechange", { detail: { language: currentLanguage } })
  );
}

export function setLanguage(language) {
  if (!SUPPORTED_LANGUAGES.includes(language)) return;
  currentLanguage = language;
  localStorage.setItem(LANGUAGE_KEY, language);
  translatePage();
}

export function initI18n() {
  const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
  currentLanguage = SUPPORTED_LANGUAGES.includes(savedLanguage) ? savedLanguage : "en";

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  translatePage();
}
