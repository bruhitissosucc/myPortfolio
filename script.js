/* ==========================================================================
   MAIN ENTRY POINT — PORTFOLIO MODULAR APPLICATION
   ========================================================================== */
import { loadComponents } from "./js/modules/componentLoader.js";
import { initThemeToggle } from "./js/modules/theme.js";
import { initMobileNav, initScrollSpy } from "./js/modules/navigation.js";
import { initProjectFilters, renderProjects } from "./js/modules/projects.js";
import { initModal } from "./js/modules/modal.js";
import { initCopyEmail, initContactForm } from "./js/modules/contact.js";
import { initScrollReveal, initFooterYear } from "./js/modules/reveal.js";

async function bootstrap() {
  try {
    await loadComponents();

    initThemeToggle();
    initMobileNav();
    initScrollSpy();
    initProjectFilters();
    renderProjects("all");
    initModal();
    initCopyEmail();
    initContactForm();
    initScrollReveal();
    initFooterYear();

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) target.scrollIntoView();
    }
  } catch (error) {
    const errorBox = document.getElementById("app-error");
    if (errorBox) {
      errorBox.hidden = false;
      errorBox.textContent =
        "Không thể tải đầy đủ giao diện. Hãy đảm bảo bạn đang truy cập qua máy chủ HTTP (ví dụ http://127.0.0.1:8080).";
    }
    console.error("Bootstrap error:", error);
  }
}

document.addEventListener("DOMContentLoaded", bootstrap);
