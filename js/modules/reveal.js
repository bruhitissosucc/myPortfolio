let revealObserver = null;

/**
 * Khởi tạo IntersectionObserver cho hiệu ứng hiện dần khi cuộn trang.
 */
export function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/**
 * Đăng ký theo dõi hiệu ứng reveal cho các phần tử mới được render động.
 */
export function observeReveal(container) {
  if (!container) return;
  container.querySelectorAll(".reveal").forEach((el) => {
    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      el.classList.add("is-visible");
    }
  });
}

/**
 * Hiển thị năm hiện tại trong phần Footer.
 */
export function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
