const byId = id => document.getElementById(id);
const put = (id, value) => { byId(id).textContent = value; };
const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) { if (["p","h2","h3","strong","span"].includes(tag)) appendKeywords(node, text); else node.textContent = text; }
  return node;
};
const keywordCatalog = [
  ["DSA", "Data structures and algorithms practice on my LeetCode profile.", portfolio.leetcode.url],
  ["data structures and algorithms", "My LeetCode problem-solving profile.", portfolio.leetcode.url],
  ["problem solving", "Explore my LeetCode practice.", portfolio.leetcode.url],
  ["Java", "Java for DSA and problem solving.", "https://dev.java/"],
  ["Python", "Python for AI and machine learning.", "https://www.python.org/"],
  ["JavaScript", "Dynamic web logic and interactive interfaces.", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
  ["React", "Building component-based user interfaces.", "https://react.dev/"],
  ["Figma", "UI/UX design and interface prototyping.", "https://www.figma.com/"],
  ["HTML5", "Semantic web page structure.", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
  ["HTML", "Web page structure.", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
  ["CSS3", "Responsive layouts and visual styling.", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
  ["CSS", "Web layout and styling.", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
  ["Vite", "Development and production build tooling.", "https://vite.dev/"],
  ["Vercel", "Hosting and deployment platform.", "https://vercel.com/"],
  ["CRUD", "Create, read, update and delete operations.", "https://developer.mozilla.org/en-US/docs/Glossary/CRUD"],
  ["UI/UX", "User interface and user experience design.", "https://www.figma.com/"],
  ["machine learning", "Explore machine learning resources.", "https://www.python.org/"],
  ["AI", "Artificial intelligence resources.", "https://www.python.org/"]
];
const keywordMap = new Map(keywordCatalog.map(item => [item[0].toLowerCase(), item]));
const keywordPattern = new RegExp("\\b(" + keywordCatalog.map(item => item[0].replace(/[^\w ]/g, "\\$&")).sort((a,b) => b.length-a.length).join("|") + ")\\b", "gi");
function appendKeywords(parent, value) {
  let position = 0;
  for (const match of String(value).matchAll(keywordPattern)) {
    parent.append(document.createTextNode(value.slice(position, match.index)));
    const info = keywordMap.get(match[0].toLowerCase());
    const link = document.createElement("a");
    link.className = "keyword-link";
    link.textContent = match[0];
    link.href = info[2];
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.dataset.keyword = info[0].toLowerCase();
    parent.append(link);
    position = match.index + match[0].length;
  }
  parent.append(document.createTextNode(value.slice(position)));
}
function renderKeywords(node, value) {
  node.replaceChildren();
  appendKeywords(node, value);
}
document.title = portfolio.name + " | Portfolio";
put("brand-name", portfolio.name);
put("footer-name", portfolio.name);
put("art-name", '"' + portfolio.name + '"');
const featurePanel = document.querySelector(".feature-panel");
const reverseFace = featurePanel.querySelector(".front-face").cloneNode(true);
reverseFace.className = "panel-face back-face";
reverseFace.setAttribute("aria-hidden", "true");
reverseFace.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
featurePanel.append(reverseFace);
let lastPanelTouch = 0;
let touchPreviewUntil = 0;
featurePanel.addEventListener("pointerenter", event => {
  if (event.pointerType !== "touch" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    featurePanel.classList.add("is-spinning");
  }
});
featurePanel.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch") lastPanelTouch = Date.now();
});
featurePanel.addEventListener("click", event => {
  if (Date.now() - lastPanelTouch > 1000 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (Date.now() < touchPreviewUntil) {
    touchPreviewUntil = 0;
    featurePanel.classList.remove("touch-preview");
    return;
  }
  event.preventDefault();
  event.stopPropagation();
  touchPreviewUntil = Date.now() + 4000;
  featurePanel.classList.add("touch-preview", "is-spinning");
  setTimeout(() => {
    if (Date.now() >= touchPreviewUntil) featurePanel.classList.remove("touch-preview");
  }, 4100);
});
featurePanel.addEventListener("animationend", event => {
  if (event.animationName === "card-spin") featurePanel.classList.remove("is-spinning");
});
put("hero-label", portfolio.label);
put("hero-line", portfolio.headline);
put("hero-accent", portfolio.accent);
renderKeywords(byId("about-text"), portfolio.about);
if (portfolio.education) {
  byId("education-card").hidden = false;
  renderKeywords(byId("education-text"), portfolio.education);
}
if (portfolio.leetcode) {
  byId("leetcode-card").hidden = false;
  put("leetcode-title", portfolio.leetcode.problemsSolved + " problems solved");
  byId("leetcode-link").href = portfolio.leetcode.url;
}
byId("hero-description").replaceChildren(
  (() => { const intro = document.createElement("span"); appendKeywords(intro, portfolio.description + " "); return intro; })(),
  element("strong", "", portfolio.emphasis)
);
portfolio.story.forEach((item, index) => {
  const card = element("article", "story-card");
  card.append(element("span", "card-number", String(index + 1).padStart(2, "0")),
    element("h3", "", item.title), element("p", "", item.description));
  byId("story-grid").append(card);
});
const dialog = byId("project-dialog");
function showProject(project) {
  const content = byId("dialog-content");
  content.replaceChildren(element("p", "eyebrow", project.badge),
    element("h2", "", project.title), element("p", "", project.details));
  dialog.setAttribute("aria-label", project.title);
  if (project.features && project.features.length) {
    content.append(element("h3", "", "Key Features"));
    const list = element("ul", "project-features");
    project.features.forEach(([title, description]) => {
      const item = element("li");
      item.append(element("strong", "", title + ": "), (() => { const fragment = document.createDocumentFragment(); appendKeywords(fragment, description); return fragment; })());
      list.append(item);
    });
    content.append(list);
  }
  content.append(element("h3", "", "Tech Stack"));
  const stack = element("div", "project-stack");
  project.tools.forEach(tool => stack.append(element("span", "", tool)));
  content.append(stack);
  const links = element("div", "project-links");
  [["Live project ↗", project.live], ["GitHub ↗", project.github]].forEach(([label, url]) => {
    if (!url) return;
    const link = element("a", "pill dark", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    links.append(link);
  });
  content.append(links);
  dialog.showModal();
}
portfolio.projects.forEach(project => {
  const card = element("article", "project-card");
  const visual = element("div", "project-visual");
  visual.setAttribute("aria-hidden", "true");
  const mock = element("div", "mini-window");
  const bar = element("div", "mini-bar");
  for (let index = 0; index < 3; index++) bar.append(element("i"));
  const content = element("div", "mini-content");
  content.append(element("div", "mini-heading"), element("div", "mini-line"),
    element("div", "mini-line short"));
  const tiles = element("div", "mini-tiles");
  for (let index = 0; index < 3; index++) tiles.append(element("i"));
  content.append(tiles);
  mock.append(bar, content);
  visual.append(mock);
  const body = element("div", "project-body");
  const button = element("button", "text-button", "View project ↗");
  button.addEventListener("click", () => showProject(project));
  body.append(element("p", "card-number", project.badge), element("h3", "", project.title),
    element("p", "", project.description), button);
  card.append(visual, body);
  byId("project-grid").append(card);
});
document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
portfolio.skills.forEach(skill => {
  const card = element("article", "skill-card");
  card.append(element("h3", "", skill.name), element("p", "", skill.type));
  byId("skill-deck").append(card);
});
portfolio.contacts.forEach(contact => {
  const link = element("a", "pill dark", (contact.detail ? contact.label.toUpperCase() : contact.label) + " ↗");
  link.href = contact.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  byId("contact-links").append(link);
});
if (!portfolio.contacts.length) {
  byId("contact-links").append(element("p", "contact-placeholder", "Add your public contact links in portfolio-data.js."));
}
const menu = document.querySelector(".menu-wrap");
const toggle = document.querySelector(".menu-toggle");
const quickNav = byId("quick-nav");
let keyboardOpen = false;
function setMenuOpen(open) {
  quickNav.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  if (!open) keyboardOpen = false;
}
menu.addEventListener("pointerenter", event => {
  if (event.pointerType !== "touch") {
    keyboardOpen = false;
    setMenuOpen(true);
  }
});
menu.addEventListener("pointerleave", event => {
  if (event.pointerType !== "touch" && !keyboardOpen) setMenuOpen(false);
});
menu.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    setMenuOpen(false);
    toggle.focus();
    event.preventDefault();
  } else if (event.target === toggle && ["Enter", " ", "ArrowDown"].includes(event.key)) {
    event.preventDefault();
    keyboardOpen = true;
    setMenuOpen(true);
    quickNav.querySelector("a").focus();
  }
});
menu.addEventListener("focusout", event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget) && keyboardOpen) setMenuOpen(false);
});
// Touch screens have no hover. A touch opens the same menu until an item or the outside is touched.
toggle.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch") setMenuOpen(quickNav.hidden);
});
toggle.addEventListener("click", event => {
  if (event.pointerType !== "touch" && event.detail !== 0) setMenuOpen(true);
});
document.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch" && !menu.contains(event.target)) setMenuOpen(false);
});
quickNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenuOpen(false)));
const navLinks = [...document.querySelectorAll(".desktop-nav a")];
const sections = [...document.querySelectorAll("main section[id]")];
function updateNavigation() {
  const position = document.querySelector(".site-header").getBoundingClientRect().height + 40;
  let current = "home";
  sections.forEach(section => { if (section.getBoundingClientRect().top <= position) current = section.id; });
  navLinks.forEach(link => link.classList.toggle("active", link.hash === "#" + current));
  document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 12);
}
window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function goToSection(target, smooth) {
  const headerHeight = document.querySelector(".site-header").getBoundingClientRect().height;
  // Align the section heading below the sticky header, including responsive padding.
  const heading = target.querySelector(".section-heading");
  const inset = heading ? parseFloat(getComputedStyle(target).paddingTop) || 0 : 0;
  const gap = window.matchMedia("(max-width: 760px)").matches ? 24 : 36;
  const top = target.id === "home" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY + inset - headerHeight - gap);
  window.scrollTo({ top, behavior: smooth && !reducedMotion.matches ? "smooth" : "instant" });
}
document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = byId(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  setMenuOpen(false);
  if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  goToSection(target, true);
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
});
window.addEventListener("popstate", () => {
  const target = byId(location.hash.slice(1) || "home");
  if (target) requestAnimationFrame(() => goToSection(target, false));
});
window.addEventListener("load", () => {
  const target = location.hash && byId(location.hash.slice(1));
  if (target) requestAnimationFrame(() => goToSection(target, false));
});

const hero = document.querySelector(".hero");
const horizon = document.querySelector(".horizon");
const horizonStrokes = [...document.querySelectorAll(".horizon-stroke")];
const waveSteps = 120;
const offsets = new Float64Array(waveSteps + 1);
const velocities = new Float64Array(waveSteps + 1);
const waveEnergy = new Float64Array(waveSteps + 1);
let wavePointer = null;
let waveFrame = 0;
const baseline = x => 80 + 315 * Math.pow(2 * x / 1200 - 1, 2);
function animateHorizon(time) {
  waveFrame = 0;
  let moving = Boolean(wavePointer);
  const points = [];
  for (let i = 0; i <= waveSteps; i++) {
    const x = i * 1200 / waveSteps;
    let pull = 0;
    if (wavePointer) {
      const dx = x - wavePointer.x;
      const envelope = Math.exp(-dx * dx / (2 * 105 * 105));
      waveEnergy[i] = Math.max(waveEnergy[i], envelope);
      pull = envelope * wavePointer.pull;
    }
    waveEnergy[i] *= .95;
    const vibration = waveEnergy[i] * (22 * Math.sin(x * .075 - time * .009) + 5 * Math.sin(x * .12 + time * .007));
    const goal = pull + vibration;
    velocities[i] = (velocities[i] + (goal - offsets[i]) * .13) * .73;
    offsets[i] += velocities[i];
    if (Math.abs(offsets[i]) + Math.abs(velocities[i]) > .08 || waveEnergy[i] > .005) moving = true;
    points.push([x, baseline(x) + offsets[i]]);
  }
  let path = "M" + points[0][0] + " " + points[0][1].toFixed(2);
  for (let i = 1; i < waveSteps; i++) {
    const [x, y] = points[i], next = points[i + 1];
    path += " Q" + x + " " + y.toFixed(2) + " " + ((x + next[0]) / 2) + " " + ((y + next[1]) / 2).toFixed(2);
  }
  path += " L1200 " + points[waveSteps][1].toFixed(2);
  horizonStrokes.forEach(stroke => stroke.setAttribute("d", path));
  if (moving) waveFrame = requestAnimationFrame(animateHorizon);
}
function startWave() {
  if (!waveFrame && !reducedMotion.matches) waveFrame = requestAnimationFrame(animateHorizon);
}
let touchWaveId = null;
function updateWavePointer(event, pulse = false) {
  if (reducedMotion.matches) return;
  const rect = horizon.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * 1200;
  const y = (event.clientY - rect.top) / rect.height * 400;
  const distance = y - baseline(x);
  if (x >= 0 && x <= 1200 && Math.abs(distance) < 155) {
    wavePointer = { x, pull: Math.max(-40, Math.min(40, distance * .35)) };
    if (pulse) {
      for (let i = 0; i <= waveSteps; i++) {
        const dx = i * 1200 / waveSteps - x;
        waveEnergy[i] = Math.max(waveEnergy[i], Math.exp(-dx * dx / (2 * 105 * 105)));
      }
    }
    startWave();
  } else if (wavePointer) {
    releaseWave();
  }
}
function releaseWave() { wavePointer = null; startWave(); }
hero.addEventListener("pointermove", event => {
  if (event.pointerType === "touch" && event.pointerId !== touchWaveId) return;
  updateWavePointer(event);
}, { passive: true });
hero.addEventListener("pointerdown", event => {
  if (event.pointerType !== "touch" || event.target.closest("a,button")) return;
  const rect = horizon.getBoundingClientRect();
  if (event.clientY < rect.top - 20 || event.clientY > rect.bottom + 20) return;
  touchWaveId = event.pointerId;
  updateWavePointer(event, true);
}, { passive: true });
function endTouchWave(event) {
  if (event.pointerId !== touchWaveId) return;
  touchWaveId = null;
  releaseWave();
}
window.addEventListener("pointerup", endTouchWave, { passive: true });
window.addEventListener("pointercancel", endTouchWave, { passive: true });
hero.addEventListener("pointerleave", event => { if (event.pointerType !== "touch") releaseWave(); });
window.addEventListener("scroll", () => { if (wavePointer) releaseWave(); }, { passive: true });
let lightFrame = 0;
let pointer = null;
function paintLight() {
  lightFrame = 0;
  if (!pointer) return;
  document.body.style.setProperty("--ambient-x", pointer.x + "px");
  document.body.style.setProperty("--ambient-y", pointer.y + "px");
  if (pointer.card) {
    const rect = pointer.card.getBoundingClientRect();
    pointer.card.style.setProperty("--light-x", (pointer.x - rect.left) + "px");
    pointer.card.style.setProperty("--light-y", (pointer.y - rect.top) + "px");
  }
}
document.addEventListener("pointermove", event => {
  if (event.pointerType === "touch" || reducedMotion.matches) return;
  pointer = { x: event.clientX, y: event.clientY, card: event.target.closest(".story-card,.project-card,.skill-card,.education-card,.leetcode-card,.feature-panel") };
  if (!lightFrame) lightFrame = requestAnimationFrame(paintLight);
}, { passive: true });
document.addEventListener("click", event => {
  if (reducedMotion.matches) return;
  const surface = event.target.closest(".pill,.menu-toggle,.story-card,.project-card,.skill-card,.education-card,.leetcode-card,.feature-panel");
  if (!surface) return;
  const rect = surface.getBoundingClientRect();
  const ripple = element("span", "click-ripple");
  ripple.setAttribute("aria-hidden", "true");
  ripple.style.left = (event.detail ? event.clientX - rect.left : rect.width / 2) + "px";
  ripple.style.top = (event.detail ? event.clientY - rect.top : rect.height / 2) + "px";
  surface.append(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
});
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("light-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: .08 });
  document.querySelectorAll(".section-heading,.story-card,.project-card,.skill-card,.education-card,.leetcode-card").forEach(node => observer.observe(node));
}

const keywordTip = document.createElement("div");
keywordTip.className = "keyword-tip";
keywordTip.id = "keyword-tip";
keywordTip.setAttribute("role", "tooltip");
keywordTip.hidden = true;
document.body.append(keywordTip);
let activeKeyword = null;
let touchKeyword = null; let lastKeywordTouch = 0;
document.addEventListener("pointerdown", event => { if (event.pointerType === "touch" && event.target.closest(".keyword-link")) lastKeywordTouch = Date.now(); }, { passive: true });
function hideKeyword() {
  if (activeKeyword) activeKeyword.removeAttribute("aria-describedby");
  activeKeyword = null;
  keywordTip.hidden = true;
}
function showKeyword(link, touch = false) {
  const info = keywordMap.get(link.dataset.keyword);
  if (!info) return;
  if (activeKeyword && activeKeyword !== link) activeKeyword.removeAttribute("aria-describedby");
  activeKeyword = link;
  const host = link.closest("dialog[open]") || document.body;
  if (keywordTip.parentElement !== host) host.append(keywordTip);
  keywordTip.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = info[0];
  const description = document.createElement("span");
  description.textContent = info[1];
  const hint = document.createElement("small");
  hint.textContent = touch ? "Tap again to open ↗" : "Open link ↗";
  keywordTip.append(title, description, hint);
  keywordTip.hidden = false;
  link.setAttribute("aria-describedby", keywordTip.id);
  const rect = link.getBoundingClientRect();
  const tip = keywordTip.getBoundingClientRect();
  const left = Math.max(8, Math.min(window.innerWidth - tip.width - 8, rect.left + rect.width/2 - tip.width/2));
  const top = rect.top >= tip.height + 12 ? rect.top - tip.height - 8 : rect.bottom + 8;
  keywordTip.style.left = left + "px";
  keywordTip.style.top = Math.max(8, Math.min(window.innerHeight - tip.height - 8, top)) + "px";
}
document.addEventListener("pointerover", event => {
  if (event.pointerType === "touch") return;
  const link = event.target.closest(".keyword-link");
  if (link) showKeyword(link);
});
document.addEventListener("pointerout", event => {
  const link = event.target.closest(".keyword-link");
  if (link && !link.contains(event.relatedTarget) && activeKeyword === link) hideKeyword();
});
document.addEventListener("focusin", event => {
  if (event.target.matches(".keyword-link:focus-visible")) showKeyword(event.target);
});
document.addEventListener("focusout", event => {
  if (event.target === activeKeyword) hideKeyword();
});
document.addEventListener("click", event => {
  const link = event.target.closest(".keyword-link");
  if (!link) { touchKeyword = null; hideKeyword(); return; }
  if ((event.pointerType === "touch" || Date.now() - lastKeywordTouch < 1000) && touchKeyword !== link) {
    event.preventDefault();
    touchKeyword = link;
    showKeyword(link, true);
  } else {
    touchKeyword = null;
    hideKeyword();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { touchKeyword = null; hideKeyword(); }
});
window.addEventListener("scroll", hideKeyword, { passive: true });
window.addEventListener("resize", hideKeyword);