const byId = id => document.getElementById(id);
const put = (id, value) => { byId(id).textContent = value; };
const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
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
featurePanel.addEventListener("pointerenter", event => {
  if (event.pointerType !== "touch" && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    featurePanel.classList.add("is-spinning");
  }
});
featurePanel.addEventListener("animationend", event => {
  if (event.animationName === "card-spin") featurePanel.classList.remove("is-spinning");
});
put("hero-label", portfolio.label);
put("hero-line", portfolio.headline);
put("hero-accent", portfolio.accent);
put("about-text", portfolio.about);
if (portfolio.education) {
  byId("education-card").hidden = false;
  put("education-text", portfolio.education);
}
if (portfolio.leetcode) {
  byId("leetcode-card").hidden = false;
  put("leetcode-title", portfolio.leetcode.problemsSolved + " problems solved");
  byId("leetcode-link").href = portfolio.leetcode.url;
}
byId("hero-description").replaceChildren(
  document.createTextNode(portfolio.description + " "),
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
      item.append(element("strong", "", title + ": "), document.createTextNode(description));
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
hero.addEventListener("pointermove", event => {
  if (event.pointerType === "touch" || reducedMotion.matches) return;
  const rect = horizon.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * 1200;
  const y = (event.clientY - rect.top) / rect.height * 400;
  const distance = y - baseline(x);
  if (x >= 0 && x <= 1200 && Math.abs(distance) < 155) {
    wavePointer = { x, pull: Math.max(-40, Math.min(40, distance * .35)) };
  } else {
    wavePointer = null;
  }
  startWave();
});
function releaseWave() { wavePointer = null; startWave(); }
hero.addEventListener("pointerleave", releaseWave);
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
