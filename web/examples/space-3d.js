import { FONT, frames, svg, theme } from "../lib/kit.js";

const V = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
];

const FACES = [
  { i: [0, 1, 2, 3], fill: theme.accent },
  { i: [4, 5, 6, 7], fill: theme.accent2 },
  { i: [0, 1, 5, 4], fill: theme.accent3 },
  { i: [2, 3, 7, 6], fill: theme.accent4 },
  { i: [0, 3, 7, 4], fill: "#9b59b6" },
  { i: [1, 2, 6, 5], fill: theme.text },
];

function rotX([x, y, z], a) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x, y * c - z * s, y * s + z * c];
}

function rotY([x, y, z], a) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x * c + z * s, y, -x * s + z * c];
}

function project([x, y, z], cx, cy, scale) {
  const w = 3.6 + z;
  return [cx + (x * scale) / w, cy + (y * scale) / w, z];
}

export function cubeSvg(t) {
  const pts = V.map((p) => project(rotX(rotY(p, t * 0.7), t * 0.45), 210, 130, 150));
  const faces = FACES.map((f) => {
    const quad = f.i.map((i) => pts[i]);
    const z = quad.reduce((s, p) => s + p[2], 0) / 4;
    const d = quad.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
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
     <text x="16" y="244" ${FONT} font-size="11" fill="${theme.muted}">projected cube · not WebGL</text>`,
  );
}

function iso(x, y, z, cx, cy) {
  return [cx + (x - y) * 22, cy + (x + y) * 11 - z * 18];
}

function isoBox(x, y, w, d, h, top, left, right) {
  const cx = 210;
  const cy = 168;
  const p = (X, Y, Z) => iso(X, Y, Z, cx, cy);
  const a = p(x, y, h);
  const b = p(x + w, y, h);
  const c = p(x + w, y + d, h);
  const e = p(x, y + d, h);
  const f = p(x, y, 0);
  const g = p(x + w, y, 0);
  const k = p(x + w, y + d, 0);
  const m = p(x, y + d, 0);
  const poly = (pts, fill) =>
    `<polygon points="${pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ")}" fill="${fill}" stroke="#07080a" stroke-width="1"/>`;
  return `${poly([a, b, c, e], top)}${poly([e, c, k, m], left)}${poly([b, c, k, g], right)}`;
}

export function isoCity() {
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

export function orbitSvg(t) {
  const dots = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + t * 0.9;
    const p = project(rotX(rotY([Math.cos(a) * 1.6, Math.sin(a * 1.4) * 0.35, Math.sin(a) * 1.6], t * 0.25), 0.4), 210, 130, 130);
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

let loopId = 0;

export default {
  id: "space",
  title: "Fake 3D",
  subtitle: "A cube, an isometric city, and an orbit",
  group: "Motion",
  glyph: "space",
  tag: "3D",
  tagColor: "#5b8def",
  note: "<strong>You should see:</strong> a tumbling cube, a bobbing isometric city, and dots orbiting in depth. This is math → 2D polygons. No WebGL, no CSS 3D. Raycast can show the same drawings, but the cube/orbit will step once a second instead of spinning smoothly.",
  render() {
    const t = performance.now() / 1000;
    return frames([{ id: "cube3d", svg: cubeSvg(t) }, isoCity(), { id: "orbit3d", svg: orbitSvg(t) }]);
  },
  start() {
    const id = ++loopId;
    const step = () => {
      if (id !== loopId) return;
      const cube = document.getElementById("cube3d");
      const orbit = document.getElementById("orbit3d");
      if (!cube && !orbit) return;
      const t = performance.now() / 1000;
      if (cube) cube.innerHTML = cubeSvg(t);
      if (orbit) orbit.innerHTML = orbitSvg(t);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },
};
