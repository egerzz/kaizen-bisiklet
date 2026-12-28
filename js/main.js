/* =========================================================
   KAIZEN BİSİKLET - ANA BETİK
   Bölümler: Mobil menü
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

setupMenu();
