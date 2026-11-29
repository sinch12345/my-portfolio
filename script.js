
// ===== Scroll Reveal =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Page Router =====
const pages = document.querySelectorAll(".page");
const navLinkEls = document.querySelectorAll(".nav-links a");

function showPage(id) {
  const target = document.getElementById(id);
  if (!target || !target.classList.contains("page")) return false;

  pages.forEach((p) => p.classList.toggle("active", p === target));
  navLinkEls.forEach((link) =>
    link.classList.toggle("active", link.getAttribute("href") === `#${id}`)
  );

  window.scrollTo({ top: 0, behavior: "instant" });
    document.dispatchEvent(new CustomEvent("pagechange", { detail: id }));
  return true;
}

// any link that points to #something switches the page
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  e.preventDefault();

  const id = link.getAttribute("href").slice(1);
  if (showPage(id)) history.pushState(null, "", `#${id}`);
});

// back / forward buttons
window.addEventListener("popstate", () => {
  showPage(location.hash.slice(1) || "home");
});

// on first load, open the page from the URL (or Home)
showPage(location.hash.slice(1)) || showPage("home");
// ===== Project Row Spotlight =====
document.querySelectorAll(".project-row").forEach((row) => {
  row.addEventListener("mousemove", (e) => {
    const rect = row.getBoundingClientRect();
    row.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  });
});

// ===== Project Detail Panel =====
const panel = document.getElementById("project-panel");
const panelContent = document.getElementById("panel-content");
const panelClose = document.getElementById("panel-close");
const panelOverlay = document.getElementById("panel-overlay");
let lastFocused = null;

function renderProject(p) {
  const list = (items) => items.map((i) => `<li>${i}</li>`).join("");

  const impact = p.impact.length
    ? `<div class="panel-block">
         <h4>Impact</h4>
         <div class="stat-grid">
           ${p.impact.map((s) => `<div class="stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join("")}
         </div>
       </div>`
    : "";

  const links = p.links
    .map((l) => `<a class="btn ${l.primary ? "" : "btn-outline"}" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`)
    .join("");

  return `
    <p class="panel-label">${p.label}</p>
    <h3 class="panel-title">${p.title}</h3>
    <p class="panel-tagline">${p.tagline}</p>
    <div class="panel-links">${links}</div>
    <div class="panel-block"><h4>The Problem</h4><p>${p.problem}</p></div>
    <div class="panel-block"><h4>The Solution</h4><p>${p.solution}</p></div>
    <div class="panel-block"><h4>Key Features</h4><ul class="panel-features">${list(p.features)}</ul></div>
    ${impact}
    <div class="panel-block"><h4>Tech Stack</h4><div class="panel-stack">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div></div>
  `;
}

function openProject(key) {
  const project = PROJECTS[key];
  if (!project) return;
  lastFocused = document.activeElement;
  panelContent.innerHTML = renderProject(project);
  panel.scrollTop = 0;
  panel.setAttribute("aria-hidden", "false");
  document.body.classList.add("panel-open");
  panelClose.focus();
}

function closeProject() {
  document.body.classList.remove("panel-open");
  panel.setAttribute("aria-hidden", "true");
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".project-row").forEach((row) => {
  row.addEventListener("click", () => openProject(row.dataset.project));
});

panelClose.addEventListener("click", closeProject);
panelOverlay.addEventListener("click", closeProject);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.body.classList.contains("panel-open")) closeProject();
});

// ===== Contact Form =====
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "Sending...";

    try {
      const res = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });
      if (!res.ok) throw new Error("Request failed");
      contactForm.reset();
      formStatus.classList.add("ok");
      formStatus.textContent = "Thanks! I’ll reply soon.";
    } catch (err) {
      formStatus.classList.add("error");
      formStatus.textContent = "Something went wrong. Please email me directly.";
    }
  });
}