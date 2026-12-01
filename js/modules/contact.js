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

/**
 * Kiểm tra dữ liệu hợp lệ (validation) và xử lý gửi biểu mẫu liên hệ.
 */
export function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formStatus = document.getElementById("form-status");

  const errorMap = {
    name: document.getElementById("name-error"),
    email: document.getElementById("email-error"),
    message: document.getElementById("message-error")
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorEl, message) => {
    if (!input || !errorEl) return;
    errorEl.textContent = message;
    input.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const validateName = () => {
    const val = nameInput.value.trim();
    if (!val) {
      setFieldError(nameInput, errorMap.name, "Vui lòng nhập họ và tên của bạn.");
      return false;
    }
    if (val.length < 2) {
      setFieldError(
        nameInput,
        errorMap.name,
        "Họ và tên cần có ít nhất 2 ký tự."
      );
      return false;
    }
    setFieldError(nameInput, errorMap.name, "");
    return true;
  };

  const validateEmail = () => {
    const val = emailInput.value.trim();
    if (!val) {
      setFieldError(emailInput, errorMap.email, "Vui lòng nhập địa chỉ email.");
      return false;
    }
    if (!emailRegex.test(val)) {
      setFieldError(
        emailInput,
        errorMap.email,
        "Địa chỉ email chưa đúng định dạng (ví dụ: ten@domain.com)."
      );
      return false;
    }
    setFieldError(emailInput, errorMap.email, "");
    return true;
  };

  const validateMessage = () => {
    const val = messageInput.value.trim();
    if (!val) {
      setFieldError(
        messageInput,
        errorMap.message,
        "Vui lòng nhập nội dung tin nhắn."
      );
      return false;
    }
    if (val.length < 10) {
      setFieldError(
        messageInput,
        errorMap.message,
        "Nội dung tin nhắn cần có ít nhất 10 ký tự."
      );
      return false;
    }
    setFieldError(messageInput, errorMap.message, "");
    return true;
  };

  nameInput.addEventListener("input", () => {
    if (nameInput.classList.contains("is-invalid")) validateName();
  });
  emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("is-invalid")) validateEmail();
  });
  messageInput.addEventListener("input", () => {
    if (messageInput.classList.contains("is-invalid")) validateMessage();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "";

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const senderName = nameInput.value.trim();
    formStatus.textContent = `Cảm ơn ${senderName}! Tin nhắn của bạn đã được ghi nhận thành công. Tôi sẽ phản hồi sớm nhất qua email.`;
    formStatus.classList.add("is-success");
    form.reset();
  });
}
