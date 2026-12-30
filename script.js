window.addEventListener("load", () => {
  requestAnimationFrame(() => {
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-loaded");
  });
});

// Accordion sottomenu sidebar + rotazione "+" di 45°
document.querySelectorAll('.hh-nav__btn[aria-controls]').forEach((btn) => {
  btn.addEventListener("click", () => {
    const submenuId = btn.getAttribute("aria-controls");
    const submenu = document.getElementById(submenuId);
    const isOpen = btn.getAttribute("aria-expanded") === "true";

    btn.setAttribute("aria-expanded", String(!isOpen));
    if (submenu) {
      submenu.hidden = isOpen;
    }
  });
});

// Off-canvas mobile
const burger = document.querySelector(".hh-burger");
const sidebar = document.getElementById("hh-sidebar");
const backdrop = document.querySelector(".hh-backdrop");

function setDrawerOpen(open) {
  if (!burger || !sidebar || !backdrop) return;
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
  sidebar.classList.toggle("is-open", open);
  backdrop.hidden = !open;
  backdrop.classList.toggle("is-open", open);
  document.body.style.overflow = open ? "hidden" : "";
}

burger?.addEventListener("click", () => {
  const isOpen = burger.getAttribute("aria-expanded") === "true";
  setDrawerOpen(!isOpen);
});

backdrop?.addEventListener("click", () => setDrawerOpen(false));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setDrawerOpen(false);
});