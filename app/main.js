// DEALPULSE router + boot. Hash routes, all local, no network:
//
//   #/              home: hero, search, countdown, stats, featured, categories
//   #/deals         all deals: search + category / store / discount filters + sort
//   #/deal/<id>     deal intelligence: prices, calculator, trust, evidence
//   #/top           top deals: the six ranked awards
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { byScore, discount, savings } from "./deals.js";
import { dealCard, dealPage, dealsPage, home, missing, topPage } from "./views.js";

const app = document.getElementById("app");
const CYBER_MONDAY = Date.UTC(2026, 10, 30, 0, 0, 0); // Nov 30, 2026 00:00 UTC

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart] = raw.split("?");
  const params = new URLSearchParams(queryPart ?? "");
  return { path: pathPart || "/", params };
}

function tickCountdown() {
  const dEl = document.getElementById("cd-d");
  if (!dEl) return;
  const diff = CYBER_MONDAY - Date.now();
  const box = document.getElementById("countdown");
  if (diff <= 0) {
    if (box) box.querySelector(".cd-label").textContent = "CYBER MONDAY IS HERE";
    dEl.textContent = "0";
    document.getElementById("cd-h").textContent = "00";
    document.getElementById("cd-m").textContent = "00";
    document.getElementById("cd-s").textContent = "00";
    return;
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  dEl.textContent = String(days);
  document.getElementById("cd-h").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-m").textContent = String(minutes).padStart(2, "0");
  document.getElementById("cd-s").textContent = String(seconds).padStart(2, "0");
}

function applyFilters() {
  const grid = document.getElementById("deal-grid");
  if (!grid) return;
  const q = document.getElementById("f-q").value.trim().toLowerCase();
  const cat = document.getElementById("f-cat").value;
  const store = document.getElementById("f-store").value;
  const min = Number(document.getElementById("f-min").value);
  const sort = document.getElementById("f-sort").value;
  let shown = deals.filter(
    (d) =>
      (q === "" || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) &&
      (cat === "" || d.category === cat) &&
      (store === "" || d.store === store) &&
      discount(d) >= min,
  );
  if (sort === "savings") shown.sort((a, b) => savings(b) - savings(a) || discount(b) - discount(a));
  else if (sort === "discount") shown.sort((a, b) => discount(b) - discount(a) || savings(b) - savings(a));
  else shown.sort(byScore);
  grid.innerHTML = shown.map(dealCard).join("");
  document.getElementById("result-count").textContent = `Showing ${shown.length} of ${deals.length} deals.`;
  document.getElementById("empty-state").hidden = shown.length !== 0;
}

function wireDealsPage() {
  const form = document.getElementById("filters");
  if (!form) return;
  ["f-q", "f-cat", "f-store", "f-min", "f-sort"].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener("input", applyFilters);
    el.addEventListener("change", applyFilters);
  });
  const reset = () => {
    document.getElementById("f-q").value = "";
    document.getElementById("f-cat").value = "";
    document.getElementById("f-store").value = "";
    document.getElementById("f-min").value = "0";
    document.getElementById("f-sort").value = "trust";
    applyFilters();
  };
  document.getElementById("f-reset").addEventListener("click", reset);
  document.getElementById("empty-reset").addEventListener("click", reset);
  form.addEventListener("submit", (e) => e.preventDefault());
  applyFilters();
}

function fitHomePlaceholder() {
  const input = document.getElementById("home-search");
  if (!input) return;
  input.placeholder =
    window.innerWidth < 640
      ? "Search 38 verified deals"
      : "Search 38 verified deals — try “TV”, “watch”, “vacuum”…";
}

function wireHome() {
  const form = document.getElementById("home-search-form");
  if (!form) return;
  fitHomePlaceholder();
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = document.getElementById("home-search").value.trim();
    const target = `#/deals${value ? `?q=${encodeURIComponent(value)}` : ""}`;
    if (location.hash === target) render();
    else location.hash = target;
  });
}

function markNav(path) {
  document.querySelectorAll("header nav a").forEach((a) => {
    const href = a.getAttribute("href");
    const active = (path === "/" && href === "#/") || (path !== "/" && href === `#${path.split("/")[1] === "deal" ? "/deals" : path}`);
    a.classList.toggle("active", Boolean(active));
  });
}

function render() {
  window.__shotReady = false;
  const { path, params } = parseHash();
  const match = path.match(/^\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DEALPULSE`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else if (path === "/deals") {
    document.title = "All Deals | DEALPULSE";
    app.innerHTML = dealsPage(deals, {
      q: params.get("q") ?? "",
      cat: params.get("cat") ?? "",
      store: params.get("store") ?? "",
      min: params.get("min") ?? "0",
      sort: params.get("sort") ?? "trust",
    });
    wireDealsPage();
  } else if (path === "/top") {
    document.title = "Top Deals | DEALPULSE";
    app.innerHTML = topPage(deals);
  } else {
    document.title = "DEALPULSE — Find the Deal. Trust the Price.";
    app.innerHTML = home(deals);
    wireHome();
  }
  markNav(path);
  tickCountdown();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
window.addEventListener("resize", fitHomePlaceholder);
setInterval(tickCountdown, 1000);
render();
