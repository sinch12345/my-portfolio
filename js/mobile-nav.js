// ===== Mobile menu =====
const navToggle = document.getElementById("nav-toggle");
const navLinksList = document.getElementById("nav-links");

function setMenu(open) {
  navLinksList.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
}

if (navToggle && navLinksList) {
  navToggle.addEventListener("click", () => {
    setMenu(!navLinksList.classList.contains("open"));
  });

  // picking a link, or the logo, closes the menu
  navLinksList.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.querySelector(".logo").addEventListener("click", () => setMenu(false));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  // if the window grows past mobile size, reset everything
  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) setMenu(false);
  });
}