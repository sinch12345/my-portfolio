// ===== GSAP effects: hero entrance and count-up numbers =====
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = Number(el.dataset.decimals || 0);
  const counter = { value: 0 };

  gsap.to(counter, {
    value: target,
    duration: 1.8,
    ease: "power2.out",
    onUpdate: () => { el.textContent = counter.value.toFixed(decimals); }
  });
}

document.addEventListener("pagechange", (e) => {
  if (reduceMotion || typeof gsap === "undefined") return;

  if (e.detail === "home") {
    gsap.from(".hero > *", {
      y: 36,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.1,
      clearProps: "all"
    });
    document.querySelectorAll("[data-count]").forEach(countUp);
  }
});