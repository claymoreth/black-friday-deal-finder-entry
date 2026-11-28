// DEALPULSE page HTML — built from the deal data, every value escaped.
// No images anywhere: product art is the inline SVG from icons.js.

import { bestInCategory, bestOverall, bestValue, biggestVerified, byScore, checkedLabel, discount, escape, savings, totalSavings, trueDealCount, usd } from "./deals.js";
import { iconFor } from "./icons.js";

function trustBadge(d) {
  const cls = d.trust === "TRUE DEAL" ? "trust-true" : d.trust === "CHECK PRICE" ? "trust-check" : "trust-weak";
  return `<span class="badge ${cls}">${escape(d.trust)}</span>`;
}

function verifiedBadge(d) {
  return d.verification === "verified"
    ? `<span class="badge verify">READ ON STORE PAGE</span>`
    : `<span class="badge verify">SOURCE-CHECKED</span>`;
}

export function dealCard(d) {
  return `<a class="card" href="#/deal/${encodeURIComponent(d.id)}">
  <span class="card-top">
    <span class="card-icon">${iconFor(d)}</span>
    <span class="card-meta"><span class="card-cat">${escape(d.category)}</span><span class="card-store">${escape(d.store)}</span></span>
    <span class="card-off">-${discount(d)}%</span>
  </span>
  <span class="card-title">${escape(d.title)}</span>
  <span class="card-trust">${trustBadge(d)}${verifiedBadge(d)}</span>
  <span class="card-price"><span class="price-now">${usd(d.price)}</span><s class="price-was">${usd(d.was)}</s></span>
  <span class="card-save">Save ${usd(savings(d))}</span>
  <span class="card-checked">Checked ${checkedLabel(d.checked)}</span>
</a>`;
}

function cardRow(list) {
  return list.map(dealCard).join("");
}

export function home(deals) {
  const featured = [...deals].sort(byScore).slice(0, 3);
  const best = bestOverall(deals);
  const cats = [...new Set(deals.map((d) => d.category))];
  const recent = [...deals]
    .sort((a, b) => (b.checked < a.checked ? -1 : b.checked > a.checked ? 1 : 0))
    .slice(0, 6);
  return `<section class="hero">
  <p class="eyebrow">BLACK FRIDAY · CYBER MONDAY 2026 — STATIC SNAPSHOT</p>
  <h1>Find the Deal.<br><span class="lime">Trust the Price.</span></h1>
  <p class="lede">Every discount below was checked on a real store page or a named price roundup on Nov 28, 2026. No invented prices, no fake links — just the deals that are actually worth buying.</p>
  <form class="hero-search" id="home-search-form">
    <input type="search" id="home-search" placeholder="Search 38 verified deals — try “TV”, “watch”, “vacuum”…" aria-label="Search deals">
    <button type="submit">Search deals</button>
  </form>
  <div class="countdown" id="countdown" aria-label="Countdown to Cyber Monday">
    <span class="cd-label">CYBER MONDAY STARTS IN</span>
    <span class="cd-units"><span><b id="cd-d">–</b><i>days</i></span><span><b id="cd-h">–</b><i>hrs</i></span><span><b id="cd-m">–</b><i>min</i></span><span><b id="cd-s">–</b><i>sec</i></span></span>
    <span class="cd-note">Nov 30, 2026 · 00:00 UTC</span>
  </div>
  <dl class="stats">
    <div><dt>${deals.length}</dt><dd>verified deals</dd></div>
    <div><dt>${usd(totalSavings(deals))}</dt><dd>total savings</dd></div>
    <div><dt>${trueDealCount(deals)}</dt><dd>TRUE DEAL</dd></div>
    <div><dt>${[...new Set(deals.map((d) => d.store))].length}</dt><dd>stores</dd></div>
  </dl>
</section>
<section class="block">
  <h2>Best Overall Deal</h2>
  <p class="block-sub">Highest score: discount % × trust weight. Ties go to larger savings.</p>
  <div class="grid single">${best ? dealCard(best) : "<p>No deals yet.</p>"}</div>
</section>
<section class="block">
  <h2>Featured TRUE DEALs</h2>
  <p class="block-sub">The three highest-scoring verified deals on the board.</p>
  <div class="grid">${cardRow(featured)}</div>
</section>
<section class="block">
  <h2>Shop by category</h2>
  <div class="chips">${cats.map((c) => `<a class="chip" href="#/deals?cat=${encodeURIComponent(c)}">${escape(c)} · ${deals.filter((d) => d.category === c).length}</a>`).join("")}</div>
</section>
<section class="block">
  <h2>Recently checked</h2>
  <p class="block-sub">Latest price checks first — every deal carries its exact check time.</p>
  <ul class="recent">${recent.map((d) => `<li><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a><span>${escape(d.store)} · ${usd(d.price)} <s>${usd(d.was)}</s> · ${checkedLabel(d.checked)}</span></li>`).join("")}</ul>
  <p class="more"><a href="#/deals">See all ${deals.length} deals →</a></p>
</section>`;
}

export function dealsPage(deals, state) {
  const cats = [...new Set(deals.map((d) => d.category))];
  const stores = [...new Set(deals.map((d) => d.store))];
  const opt = (value, current, label) => `<option value="${escape(value)}"${value === current ? " selected" : ""}>${escape(label)}</option>`;
  return `<section class="page-head">
  <h1>All Deals</h1>
  <p class="block-sub">${deals.length} verified Black Friday &amp; Cyber Monday deals. Search, filter and sort — everything runs offline on the local data file.</p>
</section>
<form class="filters" id="filters">
  <label>Search <input type="search" id="f-q" value="${escape(state.q)}" placeholder="Product name…"></label>
  <label>Category <select id="f-cat">${opt("", state.cat, "All categories")}${cats.map((c) => opt(c, state.cat, c)).join("")}</select></label>
  <label>Store <select id="f-store">${opt("", state.store, "All stores")}${stores.map((s) => opt(s, state.store, s)).join("")}</select></label>
  <label>Min. discount <select id="f-min">${opt("0", state.min, "Any discount")}${opt("25", state.min, "25% or more")}${opt("40", state.min, "40% or more")}${opt("50", state.min, "50% or more")}</select></label>
  <label>Sort by <select id="f-sort">${opt("trust", state.sort, "Best trust")}${opt("savings", state.sort, "Highest savings")}${opt("discount", state.sort, "Highest discount")}</select></label>
  <button type="button" id="f-reset">Reset filters</button>
</form>
<p class="result-count" id="result-count"></p>
<div class="grid" id="deal-grid"></div>
<p class="empty" id="empty-state" hidden>No deal matches. <button type="button" id="empty-reset">Reset filters</button></p>`;
}

export function dealPage(d) {
  return `<p class="crumbs"><a href="#/">← Home</a> · <a href="#/deals">All deals</a> · <a href="#/top">Top deals</a></p>
<article class="detail">
  <div class="detail-icon">${iconFor(d)}</div>
  <div class="detail-head">
    <p class="detail-badges">${trustBadge(d)}${verifiedBadge(d)}</p>
    <h1>${escape(d.title)}</h1>
    <p class="detail-meta">${escape(d.store)} · ${escape(d.category)}</p>
    <p class="checked-line">PRICE CHECKED · ${checkedLabel(d.checked).toUpperCase()}</p>
  </div>
  <div class="detail-price">
    <p class="price-row"><span class="price-now big">${usd(d.price)}</span><s class="price-was big">${usd(d.was)}</s><span class="card-off big">-${discount(d)}%</span></p>
    <p class="save-line">You save <b>${usd(savings(d))}</b> — ${discount(d)}% off the usual price.</p>
  </div>
  <div class="calc">
    <h2>Real Savings Calculator</h2>
    <dl>
      <div><dt>Usual price</dt><dd>${usd(d.was)}</dd></div>
      <div><dt>Sale price</dt><dd>${usd(d.price)}</dd></div>
      <div><dt>You save</dt><dd class="lime-text">${usd(savings(d))}</dd></div>
      <div><dt>Discount</dt><dd class="lime-text">${discount(d)}%</dd></div>
    </dl>
    <p class="calc-note">Calculated automatically from the checked prices above — no hand-typed figures.</p>
  </div>
  <div class="trust-box">
    <h2>Why this deal earns ${escape(d.trust)}</h2>
    <p>${escape(d.trustReason)}</p>
    <p class="trust-note">${d.verification === "verified" ? "The sale price was read directly on the store's own product page." : "The price was read in a named price roundup and cross-checked against the store listing linked below."}</p>
  </div>
  <div class="evidence">
    <h2>Price evidence</h2>
    <p>Price read in: <a href="${escape(d.sourceUrl)}" target="_blank" rel="noopener">${escape(d.source)}</a></p>
    <p class="snapshot-note">Static snapshot — prices checked on the date shown, not live. The store may have changed its price since.</p>
  </div>
  <p class="cta"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} →</a></p>
</article>`;
}

export function topPage(deals) {
  const overall = bestOverall(deals);
  const biggest = biggestVerified(deals);
  const elec = bestInCategory(deals, "Electronics");
  const gaming = bestInCategory(deals, "Gaming");
  const home = bestInCategory(deals, "Home & Kitchen");
  const value = bestValue(deals);
  const slot = (label, d, why) =>
    `<section class="award">
    <h2>${escape(label)}</h2>
    <p class="block-sub">${escape(why)}</p>
    ${d ? dealCard(d) : `<p class="empty-note">No deals in this category yet.</p>`}
  </section>`;
  return `<section class="page-head">
  <h1>Top Deals</h1>
  <p class="block-sub">Ranked by discount × trust weight; ties go to larger savings. A big percentage alone never wins — the deal has to be trustworthy too.</p>
</section>
<div class="awards">
${slot("Best Overall Deal", overall, overall ? `Score ${discount(overall) * (overall.trust === "TRUE DEAL" ? 1 : overall.trust === "CHECK PRICE" ? 0.6 : 0.3)} — ${discount(overall)}% off × ${overall.trust} weight.` : "")}
${slot("Biggest Verified Discount", biggest, biggest ? `${discount(biggest)}% off, verified TRUE DEAL — the deepest genuine cut on the board.` : "")}
${slot("Best Electronics Deal", elec, "Highest score in Electronics.")}
${slot("Best Gaming Deal", gaming, "Highest score in Gaming.")}
${slot("Best Home Deal", home, "Highest score in Home & Kitchen.")}
${slot("Best Value Deal", value, value ? `Largest cash saving among TRUE DEALs: ${usd(savings(value))} off.` : "")}
</div>`;
}

export function missing() {
  return `<section class="page-head"><h1>Not found</h1>
<p class="block-sub">There is no deal at this address. <a href="#/deals">See all deals</a> or <a href="#/">go home</a>.</p></section>`;
}
