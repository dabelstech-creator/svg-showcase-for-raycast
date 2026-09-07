export const FONT = `font-family="-apple-system, Helvetica, sans-serif"`;

export const theme = {
  text: "#e8e8e8",
  muted: "#8a8a8a",
  faint: "#3a3a3a",
  card: "#242424",
  accent: "#ff6363",
  accent2: "#5b8def",
  accent3: "#3ecf8e",
  accent4: "#f5c542",
  accentSoft: "rgba(255,99,99,0.16)",
  track: "#333",
  cell: ["#2a2a2a", "#4a2020", "#8a3030", "#c94848", "#ff3d3d"],
  isDark: true,
};

export const STOCK = [
  {
    label: "Covadonga",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Lagos_de_Covadonga.jpg/330px-Lagos_de_Covadonga.jpg",
  },
  {
    label: "Cudillero",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Cudillero.jpg/330px-Cudillero.jpg",
  },
  {
    label: "Gulpiyuri",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Playa_de_Gulpiyuri.jpg/330px-Playa_de_Gulpiyuri.jpg",
  },
];

export const PHOTO = STOCK[0].url;

export function stockPhoto(index = 0) {
  const i = ((index % STOCK.length) + STOCK.length) % STOCK.length;
  return STOCK[i];
}

let uid = 0;
export const uidFor = (name) => `${name}-${++uid}`;

export function svg(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
}

export function frames(svgs) {
  return svgs
    .map((markup, i) => `<div class="frame"${i ? ' style="margin-top:10px"' : ""}${markup.id ? ` id="${markup.id}"` : ""}>${markup.svg ?? markup}</div>`)
    .join("");
}

export function section(example, html) {
  return `<section id="${example.id}" class="${example.wide ? "wide" : ""}">
    <h2>${example.title}</h2>
    <p class="note">${example.note}</p>
    ${html}
  </section>`;
}

export function contrastInk(hex) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? "#1a1a1a" : "#fff";
}
