/* =========================================================
   KAIZEN BİSİKLET - ANA BETİK
   Bölümler: Mobil menü, Randevu formu
   ========================================================= */

/* ---------- MOBİL MENÜ ---------- */
function setupMenu() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.getElementById("ana-menu");
  if (!button || !nav) return;

  const isOpen = () => button.getAttribute("aria-expanded") === "true";

  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };

  button.addEventListener("click", () => setOpen(!isOpen()));

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (isOpen() && !event.target.closest(".site-header")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });
}

/* ---------- RANDEVU FORMU ---------- */
// Ürün kartlarındaki "Bilgi al" bağlantıları: iletisim.html?urun=...
const PRODUCTS = {
  "sehir-bisikleti": { name: "Şehir Bisikleti", bike: "sehir" },
  "dag-bisikleti": { name: "Dağ Bisikleti", bike: "dag" },
  "yol-bisikleti": { name: "Yol Bisikleti", bike: "yol" },
  "kask": { name: "Bisiklet Kaskı" },
  "far-seti": { name: "Far Seti" },
  "kilit": { name: "U Kilit" },
};

function prefillProduct(form) {
  const slug = new URLSearchParams(window.location.search).get("urun");
  if (!slug || !Object.hasOwn(PRODUCTS, slug)) return;

  const product = PRODUCTS[slug];
  form.elements.hizmet.value = "urun";
  form.elements.mesaj.value = `${product.name} hakkında bilgi almak istiyorum.`;
  if (product.bike) form.elements.bisiklet.value = product.bike;
}

function getFieldError(field) {
  const value = field.value.trim();

  switch (field.name) {
    case "adsoyad":
      return value ? "" : "Adınızı ve soyadınızı yazın.";
    case "eposta":
      if (!value) return "E-posta adresinizi yazın.";
      return field.validity.valid ? "" : "E-posta adresini ornek@mail.com biçiminde yazın.";
    case "telefon": {
      if (!value) return "";
      const digits = value.replace(/[\s()-]/g, "");
      return /^\+?\d{10,14}$/.test(digits) ? "" : "Telefonu yalnızca rakamla yazın. Örn. 0532 123 45 67";
    }
    default:
      return "";
  }
}

function showFieldError(field, message) {
  const errorId = `${field.id}-hata`;
  let error = document.getElementById(errorId);

  if (!message) {
    error?.remove();
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    return;
  }

  if (!error) {
    error = document.createElement("p");
    error.id = errorId;
    error.className = "field-error";
    field.after(error);
  }
  error.textContent = message;
  field.setAttribute("aria-invalid", "true");
  field.setAttribute("aria-describedby", errorId);
}

// Yumuşak kaydırma yarıda kesilebildiği için burada anlık kaydırma kullanılır
function focusInView(element) {
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: "center", behavior: "instant" });
}

function setupForm() {
  const form = document.querySelector(".contact-form");
  const result = document.querySelector(".form-result");
  if (!form || !result) return;

  const fields = [form.elements.adsoyad, form.elements.eposta, form.elements.telefon];
  const check = (field) => {
    const message = getFieldError(field);
    showFieldError(field, message);
    return !message;
  };

  prefillProduct(form);

  // Tarayıcının kendi uyarıları yerine alanın altındaki mesajlar kullanılır
  form.noValidate = true;

  fields.forEach((field) => {
    field.addEventListener("change", () => check(field));
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) check(field);
    });
  });

  // Demo: form hiçbir sunucuya gönderilmez
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !check(field));
    if (invalid.length > 0) {
      focusInView(invalid[0]);
      return;
    }
    form.hidden = true;
    result.hidden = false;
    focusInView(result);
  });

  result.querySelector("button").addEventListener("click", () => {
    result.hidden = true;
    form.hidden = false;
    focusInView(fields[0]);
  });
}

setupMenu();
setupForm();
