import { t } from "./language.js";

/**
 * Nút sao chép nhanh địa chỉ email.
 */
export function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  let resetTimer = null;
  let copyState = "idle";

  const copyLabel = copyBtn.querySelector("[data-i18n]");
  const updateCopyLabel = () => {
    if (!copyLabel) return;
    const key =
      copyState === "success"
        ? "contact.copiedEmail"
        : copyState === "error"
          ? "contact.copyFailed"
          : "contact.copyEmail";
    copyLabel.textContent = t(key);
  };

  document.addEventListener("languagechange", updateCopyLabel);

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

      copyState = "success";
      updateCopyLabel();
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyState = "idle";
        updateCopyLabel();
      }, 2000);
    } catch {
      copyState = "error";
      updateCopyLabel();
    }
  });
}
