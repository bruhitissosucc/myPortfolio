/**
 * Nạp song song các tệp HTML component trong thư mục components/ vào các slot [data-component].
 */
export async function loadComponents() {
  const slots = Array.from(document.querySelectorAll("[data-component]"));
  if (!slots.length) return;

  await Promise.all(
    slots.map(async (slot) => {
      const path = slot.dataset.component;
      if (!path) return;

      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Không thể tải thành phần "${path}" (HTTP ${response.status})`);
      }

      const html = await response.text();
      const fragment = document.createRange().createContextualFragment(html);
      slot.replaceWith(fragment);
    })
  );
}
