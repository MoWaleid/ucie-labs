"use strict";
/* The shared copy: concepts and simulators only. Built by Study_Hub_Share/build.js. */
const { signal, computed, effect, html, mount, router, route, each, when, Button, Toggle } = Motion;
const DATA = window.STUDY_HUB_DATA;

const THEME_KEY = "ucie_concept_labs_theme";
const load = (key, fallback) => { try { return localStorage.getItem(key) ?? fallback; } catch (_) { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };

const dark = signal(load(THEME_KEY, "light") === "dark");
const menuOpen = signal(false);
const query = signal("");

const themeName = () => (dark() ? "dark" : "light");
const sendTheme = frame => frame.contentWindow?.postMessage({ type: "studyhub-theme", theme: dark.peek() ? "dark" : "light" }, "*");
const labSrc = (c, theme) => (c.labForceLight ? c.labPath : c.labPath + (c.labPath.includes("?") ? "&" : "?") + "theme=" + theme);
const path = () => route().path.replace(/^\//, "") || "overview";

const linkButton = (href, label, primary) => html`<a class=${"mk-btn" + (primary ? " mk-btn-primary" : "")} href=${href}>${label}</a>`;
const section = (title, body, aside) => html`<section class="section">
  <div class="section-head"><h3>${title}</h3>${aside ?? null}</div>${body}</section>`;

/* ---- pages ---- */
function Overview() {
  return html`<div>
    <header>
      <h1>${DATA.meta.subtitle}</h1>
      <p class="lede">${DATA.meta.lede}</p>
    </header>
    <div class="actions">
      ${linkButton("#/concept/" + DATA.concepts[0].id, "Start at Lab 01", true)}<a href="#/glossary">Glossary</a>
    </div>
    ${section("What I have learned", html`<ol class="index">${DATA.concepts.map(c => html`<li>
        <a class="entry" href=${"#/concept/" + c.id}>
          <span class="entry-num">${c.num}</span>
          <span><h4>${c.shortTitle}</h4><p>${c.oneLiner}</p><div class="tags">${c.tags.join(" · ")}</div></span>
          <span class="entry-go" aria-hidden="true">→</span>
        </a></li>`)}</ol>`, html`<span class="small mk-muted">Notes and a simulator for each</span>`)}
  </div>`;
}

function Concept({ params }) {
  const i = DATA.concepts.findIndex(c => c.id === params.id);
  if (i < 0) return Overview();
  const c = DATA.concepts[i], prev = DATA.concepts[i - 1], next = DATA.concepts[i + 1];
  const open = signal(false);
  return html`<div>
    <header>
      <div class="eyebrow"><span><a href="#/">← Overview</a>  ·  Concept ${c.num} of ${DATA.concepts.length}</span></div>
      <h1>${c.title}</h1>
      <p class="standfirst">${c.oneLiner}</p>
      <div class="tags">${c.tags.join(" · ")}</div>
    </header>
    ${section("The idea in plain English", html`<ol class="steps">${c.mentalModel.map(m => html`<li>${m}</li>`)}</ol>`)}
    ${section("Try it yourself", html`<ol class="steps">${c.tryThis.map(t => html`<li>${t}</li>`)}</ol>
        <div class="figure"><iframe class="lab-frame" title=${c.shortTitle + " lab"} style=${"height:" + Number(c.labHeight) + "px"}
          src=${labSrc(c, dark.peek() ? "dark" : "light")} @load=${e => { if (!c.labForceLight) sendTheme(e.target); }}></iframe></div>`,
      html`<a class="small" target="_blank" rel="noopener" href=${() => labSrc(c, themeName())}>Open lab in new tab ↗</a>`)}
    <section class="section"><div class="cols">
      <div><h3>Key terms</h3><dl class="terms">${c.vocab.map(v => html`<dt>${v.term}</dt><dd>${v.meaning}</dd>`)}</dl></div>
      <div>
        <h3>Check yourself</h3><p style="margin:0 0 12px">${c.selfCheck.q}</p>
        ${Button({ label: () => (open() ? "Hide key idea" : "Show key idea"), onClick: () => open.set(!open()) })}
        ${when(open, () => html`<div class="answer">${c.selfCheck.a}</div>`)}
      </div>
    </div></section>
    <div class="pager">
      ${prev ? linkButton("#/concept/" + prev.id, "← " + prev.num + " " + prev.shortTitle) : html`<span></span>`}
      ${next ? linkButton("#/concept/" + next.id, next.num + " " + next.shortTitle + " →", true) : linkButton("#/glossary", "View Glossary →", true)}
    </div>
  </div>`;
}

function Glossary() {
  const items = computed(() => {
    const q = query().trim().toLowerCase();
    return DATA.glossary.filter(g => !q || g.term.toLowerCase().includes(q) || g.meaning.toLowerCase().includes(q));
  });
  return html`<div>
    <header><h1>Glossary</h1><p class="lede">The terms behind the six labs, in plain words.</p></header>
    <div class="search-row">
      <input class="mk-input" type="search" aria-label="Search terms" placeholder="Search a term, e.g. ISI, Vref, skew"
             .value=${query} @input=${e => query.set(e.target.value)}>
    </div>
    <div>${each(items, g => g.term, g => html`<article class="term-row"><h4>${g.term}</h4><p>${g.meaning}</p>
      <div class="term-side">${g.conceptId ? html`<div class="small"><a href=${"#/concept/" + g.conceptId}>Open lab →</a></div>` : null}</div></article>`)}</div>
    ${when(() => items().length === 0, () => html`<p class="mk-muted">No matching terms found.</p>`)}
  </div>`;
}

/* ---- shell ---- */
const app = router({ "/": Overview, "/glossary": Glossary, "/concept/:id": Concept, "*": Overview });
const navLink = (id, label, num) => html`<a href=${"#/" + (id === "overview" ? "" : id)}
  class=${() => "nav-item" + (path() === id ? " on" : "")} aria-current=${() => (path() === id ? "page" : "false")}>
  ${num ? html`<span class="nav-num">${num}</span>` : null}<span>${label}</span></a>`;

mount(() => html`
  <div class="mobile-bar"><strong>Concept Labs</strong>
    ${Button({ label: "Menu", onClick: () => menuOpen.set(!menuOpen()) })}</div>
  <div class="app-shell">
    <aside class=${() => "sidebar" + (menuOpen() ? " open" : "")}>
      <div class="brand"><h2>Concept Labs</h2><div class="small mk-muted">UCIe die-to-die links</div>${Toggle({ label: "Dark theme", value: dark })}</div>
      <nav><div class="nav-heading">Pages</div>${navLink("overview", "Overview")}${navLink("glossary", "Glossary")}</nav>
      <nav><div class="nav-heading">Concept labs</div>
        ${DATA.concepts.map(c => navLink("concept/" + c.id, c.shortTitle, c.num))}</nav>
    </aside>
    <main class="main"><div class="container">${app.view}</div></main>
  </div>`, "#app");

/* theme: applied to this page and to the open lab */
effect(() => {
  document.documentElement.dataset.theme = themeName();
  save(THEME_KEY, themeName());
  document.querySelectorAll("iframe.lab-frame").forEach(sendTheme);
});
/* a new page starts at the top, with the phone menu closed */
effect(() => { route(); menuOpen.set(false); window.scrollTo(0, 0); });
/* each lab reports its height, so the frame never needs its own scrollbar */
addEventListener("message", e => {
  if (e.data?.type !== "studyhub-height") return;
  const height = Number(e.data.height);
  document.querySelectorAll("iframe.lab-frame").forEach(frame => {
    if (e.source === frame.contentWindow && height > 100 && height < 4000) frame.style.height = height + "px";
  });
});
