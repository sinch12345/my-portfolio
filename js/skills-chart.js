// ===== Skills radar chart (Chart.js) =====
const SKILLS_DATA = {
  labels: [
    "Python",
    "JavaScript & React",
    "GenAI & RAG",
    "Backend & APIs",
    "Cloud & DevOps",
    "Databases",
    "Product Thinking"
  ],
  values: [85, 80, 80, 70, 65, 70, 75]   // 0 to 100, edit these
};

let skillsChart = null;

function drawSkillsChart() {
  const canvas = document.getElementById("skills-chart");
  if (!canvas || typeof Chart === "undefined") return;

  const css = getComputedStyle(document.documentElement);
  const rose = css.getPropertyValue("--rose").trim();
  const teal = css.getPropertyValue("--teal").trim();
  const ink = css.getPropertyValue("--ink").trim();
  const border = css.getPropertyValue("--border").trim();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (skillsChart) skillsChart.destroy();

  skillsChart = new Chart(canvas, {
    type: "radar",
    data: {
      labels: SKILLS_DATA.labels,
      datasets: [{
        label: "Level",
        data: SKILLS_DATA.values,
        backgroundColor: "rgba(207, 69, 32, 0.18)",
        borderColor: rose,
        borderWidth: 2,
        pointBackgroundColor: teal,
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 8
      }]
    },
    options: {
      maintainAspectRatio: false,
      animation: { duration: reduce ? 0 : 1400, easing: "easeOutQuart" },
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { display: false, stepSize: 20 },
          grid: { color: border },
          angleLines: { color: border },
          pointLabels: { color: ink, font: { family: "Inter", size: 13, weight: "500" } }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (ctx) => ` ${ctx.raw} / 100` } }
      }
    }
  });
}

// redraw every time the Skills page opens, so the animation replays
document.addEventListener("pagechange", (e) => {
  if (e.detail === "skills") drawSkillsChart();
});