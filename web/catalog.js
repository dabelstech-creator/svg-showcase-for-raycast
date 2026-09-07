import { section } from "./lib/kit.js";
import { glyph } from "./lib/glyphs.js";
import { examples as rawExamples } from "./examples/index.js";
import { heatmapData, series, walk } from "./examples/graphs.js";
import { fakeForm } from "./examples/form.js";
import meta from "./catalog-meta.json" with { type: "json" };

const ALL = {
  id: "all",
  title: "All demos at once",
  subtitle: "Every demo on one page",
  group: "Catalog",
  glyph: "grid",
  tag: "grid",
};

function applyMeta(example) {
  const row = meta.items.find((item) => item.id === example.id);
  if (!row) return example;
  const extra = row.webExtra ? ` ${row.webExtra}` : "";
  return {
    ...example,
    title: row.title,
    subtitle: row.subtitle,
    group: row.section,
    glyph: row.glyph,
    tag: row.tag,
    tagColor: row.tagColor,
    note: row.see ? `<strong>You should see:</strong> ${row.see}${extra}` : example.note,
  };
}

const examples = rawExamples.map(applyMeta);

const state = {
  series: series(),
  heat: heatmapData(),
  cpu: 42,
  mem: 61,
  disk: 28,
  tick: 0,
  photoIndex: 0,
  form: { name: "Ada Example", plan: 1, remember: true, volume: 64, focus: "name" },
};

const menuItems = [ALL, ...examples];
const groups = [...new Set(menuItems.map((item) => item.group))].map((group) => ({
  group,
  items: menuItems.filter((item) => item.group === group),
}));

const root = document.getElementById("root");
const menuEl = document.getElementById("menu");
const searchEl = document.getElementById("q");

let query = "";
let selected = (location.hash || "#how").slice(1);
if (!menuItems.some((item) => item.id === selected)) selected = "how";

function visibleItems() {
  const q = query.trim().toLowerCase();
  if (!q) return menuItems;
  return menuItems.filter((item) => `${item.title} ${item.subtitle} ${item.tag || ""} ${item.id}`.toLowerCase().includes(q));
}

function renderMenu() {
  const shown = new Set(visibleItems().map((item) => item.id));
  const html = groups
    .map((group) => {
      const items = group.items.filter((item) => shown.has(item.id));
      if (!items.length) return "";
      return `<div class="group">
        <div class="group-title">${group.group}</div>
        ${items
          .map(
            (item) => `<button type="button" class="row${item.id === selected ? " active" : ""}" data-id="${item.id}">
              <span class="glyph">${glyph(item.glyph)}</span>
              <span class="copy"><span class="title">${item.title}</span><span class="sub">${item.subtitle}</span></span>
              ${item.tag ? `<span class="tag" style="color:${item.tagColor || "#8a8a8a"}">${item.tag}</span>` : ""}
            </button>`,
          )
          .join("")}
      </div>`;
    })
    .join("");
  menuEl.innerHTML = html || `<p class="menu-empty">No matching commands</p>`;
  menuEl.querySelector(".row.active")?.scrollIntoView({ block: "nearest" });
}

function paintLive() {
  for (const example of examples) {
    example.tick?.(state);
  }
}

function mountCatalog() {
  root.classList.add("catalog");
  root.classList.toggle("all", selected === "all");
  root.innerHTML = examples.map((example) => section(example, example.render(state))).join("");
  root.querySelectorAll("section").forEach((node) => node.classList.toggle("on", node.id === selected));
  paintLive();
  for (const example of examples) example.start?.();
  root.scrollTop = 0;
}

function openItem(id) {
  const shown = visibleItems();
  if (!shown.some((item) => item.id === id)) id = shown[0]?.id || "how";
  selected = id;
  history.replaceState(null, "", `#${id}`);
  mountCatalog();
  renderMenu();
}

function move(delta) {
  const shown = visibleItems();
  if (!shown.length) return;
  const i = Math.max(0, shown.findIndex((item) => item.id === selected));
  openItem(shown[(i + delta + shown.length) % shown.length].id);
}

function bindMenu() {
  openItem(selected);

  menuEl.addEventListener("click", (e) => {
    const row = e.target.closest("[data-id]");
    if (row) openItem(row.dataset.id);
  });

  searchEl.addEventListener("input", () => {
    query = searchEl.value;
    const shown = visibleItems();
    if (shown.length && !shown.some((item) => item.id === selected)) openItem(shown[0].id);
    else renderMenu();
  });

  document.addEventListener("keydown", (e) => {
    const typing = e.target === searchEl || e.target.closest("input, select, textarea");
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchEl.focus();
      searchEl.select();
      return;
    }
    if (e.key === "Escape") {
      if (query) {
        query = "";
        searchEl.value = "";
        renderMenu();
      } else {
        searchEl.blur();
      }
      return;
    }
    if (e.key === "ArrowDown" && (!typing || e.target === searchEl)) {
      e.preventDefault();
      move(1);
    }
    if (e.key === "ArrowUp" && (!typing || e.target === searchEl)) {
      e.preventDefault();
      move(-1);
    }
    if (e.key === "Enter" && e.target === searchEl) {
      e.preventDefault();
      openItem(selected);
    }
  });
}

bindMenu();

root.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-photo]");
  if (!btn) return;
  state.photoIndex = Number(btn.dataset.photo);
  mountCatalog();
});

root.addEventListener("input", (e) => {
  const el = e.target;
  if (el.id === "fname") {
    state.form.name = el.value;
    state.form.focus = "name";
  } else if (el.id === "fvol") {
    state.form.volume = Number(el.value);
    state.form.focus = "volume";
  } else {
    return;
  }
  const svg = document.getElementById("form-svg");
  if (svg) svg.innerHTML = fakeForm(state.form);
});

root.addEventListener("change", (e) => {
  const el = e.target;
  if (el.id === "fplan") {
    state.form.plan = Number(el.value);
    state.form.focus = "plan";
  } else if (el.id === "frem") {
    state.form.remember = el.checked;
    state.form.focus = "remember";
  } else {
    return;
  }
  const svg = document.getElementById("form-svg");
  if (svg) svg.innerHTML = fakeForm(state.form);
});

setInterval(() => {
  state.tick += 1;
  state.series = [...state.series.slice(1), walk(state.series[state.series.length - 1])];
  state.cpu = Math.max(8, Math.min(96, state.cpu + (Math.random() - 0.5) * 10));
  state.mem = Math.max(20, Math.min(92, state.mem + (Math.random() - 0.4) * 6));
  state.disk = Math.max(10, Math.min(80, state.disk + (Math.random() - 0.55) * 3));
  paintLive();
}, 1000);
