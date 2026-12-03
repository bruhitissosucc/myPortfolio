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

      copyBtn.textContent = "Đã sao chép!";
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.textContent = "Sao chép";
      }, 2000);
    } catch {
      copyBtn.textContent = "Không thể sao chép";
    }
  });
}
