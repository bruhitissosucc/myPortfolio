import { t } from "./language.js";

/**
 * Điều khiển menu điều hướng trên thiết bị di động.
 */
export function initMobileNav() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!navToggle || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", t("navigation.menuOpen"));
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? t("navigation.menuClose") : t("navigation.menuOpen")
    );
  });

  document.addEventListener("languagechange", () => {
    const isOpen = navMenu.classList.contains("is-open");
    navToggle.setAttribute(
      "aria-label",
      isOpen ? t("navigation.menuClose") : t("navigation.menuOpen")
    );
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });
}

/**
 * Đánh dấu liên kết điều hướng tương ứng với section đang hiển thị khi cuộn.
 */
export function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navbar__link");
  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isMatch);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

export function initBackToTop() {
  const backToTop = document.querySelector(".footer__top");
  if (!backToTop) return;

  const updateVisibility = () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 320);
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
}
