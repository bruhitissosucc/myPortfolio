import { t } from "./language.js";

/**
 * Quản lý chuyển đổi giao diện Sáng / Tối và lưu trạng thái vào localStorage.
 */
export function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const updateAriaLabel = (theme) => {
    toggleBtn.setAttribute(
      "aria-label",
      theme === "dark"
        ? t("navigation.themeToLight")
        : t("navigation.themeToDark")
    );
  };

  const currentTheme =
    document.documentElement.getAttribute("data-theme") || "light";
  updateAriaLabel(currentTheme);
  document.addEventListener("languagechange", () => {
    updateAriaLabel(document.documentElement.getAttribute("data-theme") || "light");
  });

  toggleBtn.addEventListener("click", () => {
    const active =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    const next = active === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateAriaLabel(next);
  });
}
