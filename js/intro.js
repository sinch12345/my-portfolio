// ===== Intro: name reveal, counter, curtain lift =====
const rootEl = document.documentElement;
const introEl = document.getElementById("intro");

function endIntro() {
  rootEl.classList.remove("show-intro");
  try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}

  // replay the hero entrance now that the curtain is gone
  const home = document.getElementById("home");
  if (home && home.classList.contains("active")) {
    document.dispatchEvent(new CustomEvent("pagechange", { detail: "home" }));
  }
}

if (introEl && rootEl.classList.contains("show-intro") && typeof gsap !== "undefined") {
  const count = document.getElementById("intro-count");
  const counter = { value: 0 };

  const tl = gsap.timeline({ onComplete: endIntro });

  tl.from(".intro-word", { yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.12 })
    .from(".intro-role", { opacity: 0, y: 12, duration: 0.6 }, 0.6)
    .to(counter, {
      value: 100,
      duration: 1.7,
      ease: "power2.inOut",
      onUpdate: () => { count.textContent = Math.round(counter.value); }
    }, 0)
    .to(".intro-bar-fill", { scaleX: 1, duration: 1.7, ease: "power2.inOut" }, 0)
    .to(".intro-word", { yPercent: -115, duration: 0.7, ease: "power3.in", stagger: 0.08 }, ">0.25")
    .to(introEl, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, ">-0.1");

  // safety net: never trap a visitor behind the intro
  setTimeout(() => rootEl.classList.remove("show-intro"), 8000);
} else {
  rootEl.classList.remove("show-intro");
}