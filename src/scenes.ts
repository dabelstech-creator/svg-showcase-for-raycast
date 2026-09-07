import { FONT, raster, svg, theme } from "./svg-kit";

const W = 640;
const H = 280;

function ridge(y: number, amp: number, seed: number, color: string): string {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const x = i * 48 - 40;
    const yy = y - (24 + amp * Math.abs(Math.sin(i * 0.7 + seed)));
    return `${x},${yy.toFixed(1)}`;
  }).join(" ");
  return `<polygon points="-40,${H} ${pts} ${W + 80},${H}" fill="${color}"/>`;
}

function scroll(dur: string, span: number, body: string): string {
  return `<g>
    ${body}
    <g transform="translate(${span},0)">${body}</g>
    <animateTransform attributeName="transform" type="translate" from="0 0" to="${-span} 0" dur="${dur}" repeatCount="indefinite"/>
  </g>`;
}

export function parallaxWorld(photo?: string): string {
  const farColor = theme.isDark ? "#1a2038" : "#6a7b9a";
  const midColor = theme.isDark ? "#12182c" : "#4d5e4a";
  const nearColor = theme.isDark ? "#0a0e18" : "#2f4a32";
  const treeFill = theme.isDark ? "#0d1a14" : "#1d3d2c";

  const stars = Array.from({ length: 28 }, (_, i) => {
    const x = (i * 97) % W;
    const y = 14 + ((i * 53) % 96);
    return `<circle cx="${x}" cy="${y}" r="${0.7 + (i % 3) * 0.4}" fill="${theme.text}" opacity="${0.3 + (i % 4) * 0.12}"/>`;
  }).join("");

  const trees = Array.from({ length: 8 }, (_, i) => {
    const x = 20 + i * 80;
    const h = 34 + (i % 3) * 10;
    return `<polygon points="${x},${H - 16} ${x + 8},${H - 16 - h} ${x + 16},${H - 16}" fill="${treeFill}"/>`;
  }).join("");

  const photoBand = photo
    ? `${raster(photo, `x="0" y="88" width="${W}" height="140" preserveAspectRatio="xMidYMid slice" opacity="0.38"`)}
       <g transform="translate(80,158)">
         <rect width="88" height="54" rx="4" fill="${theme.card}" stroke="${theme.muted}" stroke-width="2"/>
         ${raster(photo, `x="4" y="4" width="80" height="46" preserveAspectRatio="xMidYMid slice"`)}
         <animateTransform attributeName="transform" type="translate" values="640,158;-120,158" dur="9s" repeatCount="indefinite"/>
       </g>`
    : "";

  return svg(
    W,
    H,
    `<defs>
       <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
         <stop offset="0" stop-color="${theme.isDark ? "#0b1020" : "#7eb6ff"}"/>
         <stop offset="1" stop-color="${theme.isDark ? "#1b1530" : "#f3d2a5"}"/>
       </linearGradient>
     </defs>
     <rect width="${W}" height="${H}" fill="url(#sky)"/>
     ${scroll("48s", W, stars)}
     <g>
       <circle cx="520" cy="56" r="20" fill="${theme.isDark ? "#f0e6c8" : "#fff4c2"}"/>
       <animateTransform attributeName="transform" type="translate" values="0,0;16,6;0,0" dur="14s" repeatCount="indefinite"/>
     </g>
     ${photoBand}
     ${scroll("28s", W, ridge(200, 44, 1.2, farColor))}
     ${scroll("16s", W, ridge(228, 28, 2.8, midColor))}
     ${scroll("8s", W, ridge(258, 14, 0.4, nearColor) + trees)}
     <rect y="${H - 16}" width="${W}" height="16" fill="${theme.isDark ? "#07090f" : "#1a2e1c"}"/>
     <text x="16" y="22" ${FONT} font-size="12" fill="${theme.text}" opacity="0.65">layers move at 48s / 28s / 16s / 9s / 8s</text>`,
  );
}

export function parallaxBasic(): string {
  const strip = (y: number, h: number, color: string, count: number, gap: number) =>
    Array.from({ length: count }, (_, i) => {
      const x = 16 + i * gap;
      return `<rect x="${x}" y="${y}" width="${gap - 12}" height="${h}" rx="8" fill="${color}"/>`;
    }).join("");

  return svg(
    W,
    H,
    `<rect width="${W}" height="${H}" fill="${theme.card}"/>
     <text x="16" y="28" ${FONT} font-size="13" fill="${theme.muted}">basic: three layers, three speeds</text>
     ${scroll("20s", W, `${strip(48, 48, theme.accent2, 6, 110)}<text x="24" y="78" ${FONT} font-size="12" fill="white">FAR 20s</text>`)}
     ${scroll("10s", W, `${strip(118, 56, theme.accent3, 5, 130)}<text x="24" y="152" ${FONT} font-size="12" fill="white">MID 10s</text>`)}
     ${scroll("5s", W, `${strip(196, 64, theme.accent, 4, 160)}<text x="24" y="234" ${FONT} font-size="12" fill="white">NEAR 5s</text>`)}`,
  );
}

export function raycastHero(): string {
  const stripe = (x: number, opacity: number) =>
    `<rect x="${x}" y="-80" width="72" height="420" rx="4" fill="url(#heroRed)" opacity="${opacity}" transform="rotate(-22 320 40)"/>`;

  return svg(
    640,
    360,
    `<defs>
       <linearGradient id="heroRed" x1="0" y1="0" x2="0" y2="1">
         <stop offset="0" stop-color="#ff5757"/>
         <stop offset="1" stop-color="#a1131a"/>
       </linearGradient>
     </defs>
     <rect width="640" height="360" fill="#07080a"/>
     <g>
       ${stripe(188, 0.55)}
       ${stripe(268, 0.85)}
       ${stripe(348, 1)}
       <animateTransform attributeName="transform" type="translate" values="-18,0; 18,0; -18,0" dur="10s" repeatCount="indefinite"/>
     </g>
     <rect x="70" y="168" width="500" height="168" rx="12" fill="#101111" stroke="#242728" stroke-width="1"/>
     <rect x="86" y="184" width="468" height="36" rx="8" fill="#18191b"/>
     <circle cx="106" cy="202" r="7" fill="none" stroke="#6b6e73" stroke-width="2"/>
     <line x1="111" y1="207" x2="118" y2="214" stroke="#6b6e73" stroke-width="2" stroke-linecap="round"/>
     <text x="128" y="207" ${FONT} font-size="13" fill="#6b6e73">Search for apps and commands…</text>
     <rect x="86" y="232" width="4" height="28" rx="2" fill="#ff5757"/>
     <text x="102" y="252" ${FONT} font-size="13" fill="#e8e8e8">Store</text>
     <text x="102" y="284" ${FONT} font-size="13" fill="#8a8a8a">Clipboard History</text>
     <text x="102" y="316" ${FONT} font-size="13" fill="#8a8a8a">Window Management</text>
     <text x="24" y="28" ${FONT} font-size="12" fill="#6b6e73">raycast.com hero · #ff5757 → #a1131a</text>`,
  );
}

export function anatomySlide(): string {
  return svg(
    W,
    160,
    `<rect width="${W}" height="160" rx="12" fill="${theme.card}"/>
     <line x1="40" y1="88" x2="600" y2="88" stroke="${theme.faint}" stroke-width="4" stroke-linecap="round"/>
     <text x="40" y="36" ${FONT} font-size="12" fill="${theme.muted}">translate · from="40 68" to="560 68" dur="4s"</text>
     <g>
       <rect x="0" y="0" width="48" height="48" rx="12" fill="${theme.accent}"/>
       <text x="24" y="31" text-anchor="middle" ${FONT} font-size="16" font-weight="700" fill="white">A</text>
       <animateTransform attributeName="transform" type="translate" from="40 64" to="560 64" dur="4s" repeatCount="indefinite"/>
     </g>`,
  );
}

export function anatomySpin(): string {
  return svg(
    W,
    160,
    `<rect width="${W}" height="160" rx="12" fill="${theme.card}"/>
     <text x="40" y="36" ${FONT} font-size="12" fill="${theme.muted}">rotate · from="0 320 88" to="360 320 88" dur="6s"</text>
     <line x1="320" y1="88" x2="400" y2="88" stroke="${theme.faint}" stroke-width="2"/>
     <g>
       <circle cx="320" cy="88" r="28" fill="${theme.accent2}"/>
       <rect x="308" y="48" width="24" height="12" rx="3" fill="${theme.accent4}"/>
       <animateTransform attributeName="transform" type="rotate" from="0 320 88" to="360 320 88" dur="6s" repeatCount="indefinite"/>
     </g>`,
  );
}

export function anatomyBounce(): string {
  return svg(
    W,
    160,
    `<rect width="${W}" height="160" rx="12" fill="${theme.card}"/>
     <text x="40" y="36" ${FONT} font-size="12" fill="${theme.muted}">values="80,40; 80,100; 80,40" · keyTimes bounce</text>
     <rect x="36" y="120" width="88" height="8" rx="4" fill="${theme.faint}"/>
     <g>
       <circle cx="0" cy="0" r="22" fill="${theme.accent3}"/>
       <text x="0" y="6" text-anchor="middle" ${FONT} font-size="14" font-weight="700" fill="white">B</text>
       <animateTransform attributeName="transform" type="translate" values="80,48; 80,98; 80,48" keyTimes="0;0.55;1" dur="1.4s" repeatCount="indefinite"/>
     </g>`,
  );
}

export function strokeDraw(): string {
  const d = "M 40 90 C 120 20, 200 160, 280 70 S 440 20, 520 100 S 580 140, 600 80";
  const len = 720;
  return svg(
    W,
    160,
    `<rect width="${W}" height="160" rx="12" fill="${theme.card}"/>
     <text x="40" y="32" ${FONT} font-size="12" fill="${theme.muted}">stroke-dashoffset 720 → 0 · the line draws itself</text>
     <path d="${d}" fill="none" stroke="${theme.track}" stroke-width="10" stroke-linecap="round"/>
     <path d="${d}" fill="none" stroke="${theme.accent}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${len}" stroke-dashoffset="${len}">
       <animate attributeName="stroke-dashoffset" from="${len}" to="0" dur="3.2s" repeatCount="indefinite"/>
     </path>`,
  );
}

export function strokeCaps(): string {
  const y = (i: number) => 40 + i * 40;
  const caps = ["butt", "round", "square"] as const;
  const rows = caps
    .map((cap, i) => {
      const yy = y(i);
      return `<text x="24" y="${yy + 5}" ${FONT} font-size="12" fill="${theme.muted}">${cap}</text>
              <line x1="100" y1="${yy}" x2="280" y2="${yy}" stroke="${theme.accent2}" stroke-width="14" stroke-linecap="${cap}"/>
              <line x1="320" y1="${yy}" x2="560" y2="${yy}" stroke="${theme.accent}" stroke-width="8" stroke-dasharray="18 14" stroke-linecap="${cap}"/>`;
    })
    .join("");
  return svg(W, 150, `<rect width="${W}" height="150" rx="12" fill="${theme.card}"/>${rows}`);
}

export function keycapsSvg(): string {
  const keys = [
    { x: 40, w: 72, label: "⌘" },
    { x: 122, w: 72, label: "K" },
    { x: 220, w: 88, label: "esc" },
    { x: 318, w: 100, label: "return" },
  ];
  const caps = keys
    .map((k, i) => {
      const press =
        i === 1
          ? `<animateTransform attributeName="transform" type="translate" values="0,0; 0,3; 0,0" dur="1.6s" repeatCount="indefinite"/>`
          : "";
      return `<g transform="translate(${k.x},48)">
         <rect y="4" width="${k.w}" height="56" rx="8" fill="#0a0a0c"/>
         <g>
           <rect width="${k.w}" height="54" rx="8" fill="url(#key)"/>
           <text x="${k.w / 2}" y="34" text-anchor="middle" ${FONT} font-size="${k.label.length > 1 ? 13 : 20}" fill="#e8e8e8">${k.label}</text>
           ${press}
         </g>
       </g>`;
    })
    .join("");
  return svg(
    W,
    160,
    `<defs>
       <linearGradient id="key" x1="0" y1="0" x2="0" y2="1">
         <stop offset="0" stop-color="#3a3a3e"/>
         <stop offset="1" stop-color="#2a2a2e"/>
       </linearGradient>
     </defs>
     <rect width="${W}" height="160" rx="12" fill="#07080a"/>
     <text x="40" y="32" ${FONT} font-size="12" fill="#6b6e73">Raycast-style keycaps · K presses</text>
     ${caps}`,
  );
}

export function colorOrbs(): string {
  const palette = ["#ff6363", "#f5c542", "#3ecf8e", "#5b8def", "#9b59b6", "#ff6363"];
  const values = palette.join(";");
  const orbs = Array.from({ length: 7 }, (_, i) => {
    const x = 56 + i * 88;
    const r = 28 + (i % 3) * 4;
    const dur = 3 + (i % 4) * 0.7;
    return `<circle cx="${x}" cy="88" r="${r}" fill="${palette[i % (palette.length - 1)]}">
              <animate attributeName="fill" values="${values}" dur="${dur}s" begin="${(i * 0.25).toFixed(2)}s" repeatCount="indefinite"/>
            </circle>`;
  }).join("");
  return svg(
    W,
    176,
    `<rect width="${W}" height="176" rx="12" fill="${theme.isDark ? "#0a0a0f" : "#111"}"/>
     <text x="24" y="28" ${FONT} font-size="12" fill="${theme.muted}">each circle changes color on its own clock</text>
     ${orbs}`,
  );
}

export function colorField(tick: number): string {
  const cols = 20;
  const rows = 10;
  const cw = W / cols;
  const rh = 200 / rows;
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const x = i % cols;
    const y = Math.floor(i / cols);
    const v =
      0.5 +
      0.5 * Math.sin(x * 0.4 + tick * 0.35) * Math.cos(y * 0.45 - tick * 0.28) * Math.sin((x + y) * 0.2 + tick * 0.15);
    const hue = (tick * 14 + v * 200 + x * 8) % 360;
    return `<rect x="${(x * cw).toFixed(1)}" y="${(y * rh).toFixed(1)}" width="${cw + 0.5}" height="${rh + 0.5}" fill="hsl(${hue.toFixed(0)},82%,${(32 + v * 36).toFixed(0)}%)"/>`;
  }).join("");
  return svg(W, 200, cells);
}

export function trippyTunnel(): string {
  const colors = [theme.accent, theme.accent2, theme.accent3, theme.accent4];
  const rings = Array.from({ length: 10 }, (_, i) => {
    const r = 24 + i * 26;
    const color = colors[i % colors.length];
    const dash = 16 + (i % 3) * 8;
    return `<circle cx="320" cy="140" r="${r}" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="${dash} ${dash}" opacity="0.7">
              <animate attributeName="stroke-dashoffset" from="0" to="${-dash * 2}" dur="${4 + i * 0.35}s" repeatCount="indefinite"/>
              <animateTransform attributeName="transform" type="rotate" from="0 320 140" to="${i % 2 ? -360 : 360} 320 140" dur="${18 + i}s" repeatCount="indefinite"/>
            </circle>`;
  }).join("");
  const square = `<rect x="260" y="80" width="120" height="120" fill="none" stroke="${theme.accent4}" stroke-width="1.5" opacity="0.5">
    <animateTransform attributeName="transform" type="rotate" from="0 320 140" to="360 320 140" dur="10s" repeatCount="indefinite"/>
  </rect>`;
  return svg(
    W,
    H,
    `<rect width="${W}" height="${H}" fill="${theme.isDark ? "#05060c" : "#140816"}"/>
     ${rings}
     ${square}`,
  );
}

export function imagePortrait(photo: string): string {
  return svg(
    420,
    240,
    `<rect width="420" height="240" rx="12" fill="${theme.card}"/>
     ${raster(photo, `x="12" y="12" width="180" height="216" preserveAspectRatio="xMidYMid slice" opacity="0.35"`)}
     <defs><clipPath id="face"><circle cx="300" cy="120" r="86"/></clipPath></defs>
     <g clip-path="url(#face)">
       <g>
         ${raster(photo, `x="200" y="20" width="200" height="200" preserveAspectRatio="xMidYMid slice"`)}
         <animateTransform attributeName="transform" type="rotate" from="0 300 120" to="360 300 120" dur="16s" repeatCount="indefinite"/>
       </g>
     </g>
     <circle cx="300" cy="120" r="88" fill="none" stroke="${theme.accent}" stroke-width="3"/>
     <text x="16" y="228" ${FONT} font-size="11" fill="${theme.muted}">raw left, cropped and spinning right</text>`,
  );
}

const STOCK = [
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

export function stockPhotoUrl(index: number): string {
  return STOCK[((index % STOCK.length) + STOCK.length) % STOCK.length].url;
}

export function stockLabel(index: number): string {
  return STOCK[((index % STOCK.length) + STOCK.length) % STOCK.length].label;
}

const CUBE_V: [number, number, number][] = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
];

const CUBE_FACES = [
  { i: [0, 1, 2, 3], fill: theme.accent },
  { i: [4, 5, 6, 7], fill: theme.accent2 },
  { i: [0, 1, 5, 4], fill: theme.accent3 },
  { i: [2, 3, 7, 6], fill: theme.accent4 },
  { i: [0, 3, 7, 4], fill: "#9b59b6" },
  { i: [1, 2, 6, 5], fill: theme.text },
];

function rotX(p: [number, number, number], a: number): [number, number, number] {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
}

function rotY(p: [number, number, number], a: number): [number, number, number] {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
}

function project3(p: [number, number, number], cx: number, cy: number, scale: number): [number, number, number] {
  const w = 3.6 + p[2];
  return [cx + (p[0] * scale) / w, cy + (p[1] * scale) / w, p[2]];
}

export function cube3dSvg(t: number): string {
  const pts = CUBE_V.map((p) => project3(rotX(rotY(p, t * 0.7), t * 0.45), 210, 130, 150));
  const faces = CUBE_FACES.map((f) => {
    const quad = f.i.map((i) => pts[i]);
    const z = quad.reduce((s, q) => s + q[2], 0) / 4;
    const d = quad.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
    return { z, d, fill: f.fill };
  }).sort((a, b) => a.z - b.z);
  const polys = faces
    .map((f) => `<polygon points="${f.d}" fill="${f.fill}" fill-opacity="0.82" stroke="#07080a" stroke-width="1.5"/>`)
    .join("");
  return svg(
    420,
    260,
    `<rect width="420" height="260" rx="12" fill="#0a0b10"/>
     ${polys}
     <text x="16" y="244" ${FONT} font-size="11" fill="${theme.muted}">projected cube · 1s rebuild</text>`,
  );
}

function iso(x: number, y: number, z: number, cx: number, cy: number): [number, number] {
  return [cx + (x - y) * 22, cy + (x + y) * 11 - z * 18];
}

function isoBox(x: number, y: number, w: number, d: number, h: number, top: string, left: string, right: string): string {
  const cx = 210;
  const cy = 168;
  const p = (X: number, Y: number, Z: number) => iso(X, Y, Z, cx, cy);
  const a = p(x, y, h);
  const b = p(x + w, y, h);
  const c = p(x + w, y + d, h);
  const e = p(x, y + d, h);
  const g = p(x + w, y, 0);
  const k = p(x + w, y + d, 0);
  const m = p(x, y + d, 0);
  const poly = (pts: [number, number][], fill: string) =>
    `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ")}" fill="${fill}" stroke="#07080a" stroke-width="1"/>`;
  return `${poly([a, b, c, e], top)}${poly([e, c, k, m], left)}${poly([b, c, k, g], right)}`;
}

export function isoCitySvg(): string {
  const blocks = [
    isoBox(0, 0, 1.2, 1.2, 1.1, "#5b8def", "#3d6bb8", "#7aa4f5"),
    isoBox(1.5, 0.1, 1, 1.4, 2.2, "#ff6363", "#c44848", "#ff8a8a"),
    isoBox(-0.2, 1.5, 1.4, 1, 1.6, "#3ecf8e", "#2a9a68", "#6ee0ad"),
    isoBox(1.6, 1.6, 0.9, 0.9, 0.8, "#f5c542", "#c49a2a", "#ffe08a"),
    isoBox(2.8, 0.4, 0.8, 1.1, 2.8, "#9b59b6", "#6e3d82", "#c39bdc"),
  ].join("");
  return svg(
    420,
    260,
    `<rect width="420" height="260" rx="12" fill="#0a0b10"/>
     <g>
       ${blocks}
       <animateTransform attributeName="transform" type="translate" values="0,6; 0,-4; 0,6" dur="5s" repeatCount="indefinite"/>
     </g>
     <text x="16" y="244" ${FONT} font-size="11" fill="${theme.muted}">isometric boxes, SVG bob</text>`,
  );
}

export function orbit3dSvg(t: number): string {
  const dots = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + t * 0.9;
    const p = project3(rotX(rotY([Math.cos(a) * 1.6, Math.sin(a * 1.4) * 0.35, Math.sin(a) * 1.6], t * 0.25), 0.4), 210, 130, 130);
    const r = 4.5 + p[2] * 1.4;
    const col = i % 3 === 0 ? theme.accent : i % 3 === 1 ? theme.accent2 : theme.accent4;
    return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${Math.max(1.6, r).toFixed(1)}" fill="${col}" opacity="${(0.4 + (p[2] + 2) / 6).toFixed(2)}"/>`;
  }).join("");
  return svg(
    420,
    260,
    `<rect width="420" height="260" rx="12" fill="#0a0b10"/>
     ${dots}
     <text x="16" y="244" ${FONT} font-size="11" fill="${theme.muted}">orbit · size from depth</text>`,
  );
}
