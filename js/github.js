// ===== Live GitHub activity =====
const GH_USER = "sinch12345";

function timeAgo(dateString) {
  const days = Math.floor((Date.now() - new Date(dateString)) / 86400000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}

function makeStat(value, label) {
  const box = document.createElement("div");
  box.className = "gh-stat";
  const num = document.createElement("strong");
  num.textContent = value;
  const text = document.createElement("span");
  text.textContent = label;
  box.append(num, text);
  return box;
}

function makeRepo(repo) {
  const card = document.createElement("a");
  card.className = "gh-repo";
  card.href = repo.html_url;
  card.target = "_blank";
  card.rel = "noopener";

  const name = document.createElement("span");
  name.className = "gh-repo-name";
  name.textContent = repo.name;

  const desc = document.createElement("span");
  desc.className = "gh-repo-desc";
  desc.textContent = repo.description || "No description yet";

  const meta = document.createElement("span");
  meta.className = "gh-repo-meta";
  meta.textContent = `${repo.language || "Code"} · updated ${timeAgo(repo.pushed_at)}`;

  card.append(name, desc, meta);
  return card;
}

async function loadGitHub() {
  const statsEl = document.getElementById("gh-stats");
  const reposEl = document.getElementById("gh-repos");
  if (!statsEl || !reposEl) return;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GH_USER}`),
      fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=100`)
    ]);
    if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API error");

    const user = await userRes.json();
    const repos = (await reposRes.json()).filter((r) => !r.fork);
    const stars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);

    statsEl.replaceChildren(
      makeStat(user.public_repos, "Public repos"),
      makeStat(stars, "Total stars"),
      makeStat(user.followers, "Followers")
    );
    reposEl.replaceChildren(...repos.slice(0, 4).map(makeRepo));
  } catch (err) {
    statsEl.replaceChildren();
    reposEl.innerHTML =
      `<p class="gh-error">Couldn’t load GitHub data right now. ` +
      `<a href="https://github.com/${GH_USER}" target="_blank" rel="noopener">View my profile ↗</a></p>`;
  }
}

loadGitHub();