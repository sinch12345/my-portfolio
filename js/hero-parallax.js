// ===== Hero parallax: layers drift at different speeds =====
const heroVisualEl = document.querySelector(".hero-visual");
const parallaxOk =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (heroVisualEl && parallaxOk) {
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 to 1
    const y = (e.clientY / window.innerHeight - 0.5) * 2;  // -1 to 1
    heroVisualEl.style.setProperty("--px", x.toFixed(3));
    heroVisualEl.style.setProperty("--py", y.toFixed(3));
  });
}