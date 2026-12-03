import { getTranslation } from "./language.js";

/**
 * Nút sao chép nhanh địa chỉ email.
 */
export function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  let resetTimer = null;

  copyBtn.addEventListener("click", async () => {
    const value = copyBtn.dataset.copy || "";
    if (!value) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = value;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      const label = document.getElementById("copy-email-label");
      if (label) label.textContent = getTranslation("contact.copied");
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        const label = document.getElementById("copy-email-label");
        if (label) label.textContent = getTranslation("contact.copy");
      }, 2000);
    } catch {
      const label = document.getElementById("copy-email-label");
      if (label) label.textContent = getTranslation("contact.copyFailed");
    }
  });
}
