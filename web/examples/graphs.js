import { FONT, frames, svg, theme } from "../lib/kit.js";

export function walk(prev) {
  return Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 14));
}

export function series(len = 40) {
  const s = [50];
  while (s.length < len) s.push(walk(s[s.length - 1]));
  return s;
}

export function heatmapData() {
  return Array.from({ length: 26 }, () => Array.from({ length: 7 }, () => Math.floor(Math.random() ** 1.6 * 5)));
}

export function sparkline(values) {
  const w = 600;
  const h = 140;
  const pad = 12;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const pts = values.map((v, i) => [
    pad + (i / (values.length - 1)) * (w - pad * 2 - 70),
    h - pad - ((v - min) / range) * (h - pad * 2),
  ]);
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const [lx, ly] = pts[pts.length - 1];
  const last = values[values.length - 1];
  return svg(
    w,
    h,
    `<polygon points="${pad},${h - pad} ${line} ${lx.toFixed(1)},${h - pad}" fill="${theme.accentSoft}"/>
     <polyline points="${line}" fill="none" stroke="${theme.accent}" stroke-width="2.5" stroke-linejoin="round"/>
     <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4" fill="${theme.accent}"/>
     <text x="${(lx + 12).toFixed(1)}" y="${(ly + 5).toFixed(1)}" ${FONT} font-size="16" font-weight="600" fill="${theme.text}">${last.toFixed(1)}</text>`,
  );
}

export function heatmap(weeks) {
  const cell = 14;
  const gap = 3;
  const labelH = 18;
  const w = weeks.length * (cell + gap) + gap;
  const h = 7 * (cell + gap) + gap + labelH;
  const rects = weeks
    .flatMap((week, wi) =>
      week.map((level, di) => {
        const x = gap + wi * (cell + gap);
        const y = labelH + gap + di * (cell + gap);
        return `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="${theme.cell[level]}"/>`;
      }),
    )
    .join("");
  const months = weeks
    .map((_, wi) =>
      wi % 4 === 0 ? `<text x="${gap + wi * (cell + gap)}" y="12" ${FONT} font-size="11" fill="${theme.muted}">W${wi + 1}</text>` : "",
    )
    .join("");
  return svg(w, h, months + rects);
}

export function ringsRow(items) {
  const size = 140;
  const gap = 20;
  const stroke = 12;
  const w = items.length * size + (items.length - 1) * gap;
  const parts = items
    .map((item, i) => {
      const r = (size - stroke) / 2;
      const c = 2 * Math.PI * r;
      const off = c * (1 - item.percent / 100);
      const cx = size / 2;
      return `<g transform="translate(${i * (size + gap)},0)">
        <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${theme.track}" stroke-width="${stroke}"/>
        <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${item.color}" stroke-width="${stroke}" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${cx} ${cx})"/>
        <text x="${cx}" y="${cx - 2}" text-anchor="middle" ${FONT} font-size="22" font-weight="700" fill="${theme.text}">${Math.round(item.percent)}%</text>
        <text x="${cx}" y="${cx + 16}" text-anchor="middle" ${FONT} font-size="11" fill="${theme.muted}">${item.label}</text>
      </g>`;
    })
    .join("");
  return svg(w, size, parts);
}

export function equalizer(tick) {
  const count = 16;
  const w = 600;
  const h = 120;
  const gap = 6;
  const bw = (w - gap * (count + 1)) / count;
  const rects = Array.from({ length: count }, (_, i) => {
    const wave = 0.35 + 0.65 * Math.abs(Math.sin((tick / 4 + i) * 0.55) * Math.cos((tick / 6 + i * 0.3) * 0.4));
    const bh = 16 + wave * (h - 28);
    const x = gap + i * (bw + gap);
    const color = i % 3 === 0 ? theme.accent : i % 3 === 1 ? theme.accent2 : theme.accent3;
    return `<rect x="${x.toFixed(1)}" y="${(h - 8 - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"/>`;
  }).join("");
  return svg(w, h, rects);
}

export function bars() {
  const rows = [
    { label: "SVG", value: 92, color: theme.accent },
    { label: "PNG", value: 74, color: theme.accent2 },
    { label: "MD", value: 61, color: theme.accent3 },
    { label: "HTML", value: 12, color: theme.accent4 },
  ];
  const h = rows.length * 36 + 8;
  const body = rows
    .map((row, i) => {
      const y = 8 + i * 36;
      return `<text x="8" y="${y + 18}" ${FONT} font-size="13" fill="${theme.muted}">${row.label}</text>
              <rect x="90" y="${y + 4}" width="430" height="22" rx="6" fill="${theme.faint}"/>
              <rect x="90" y="${y + 4}" width="${(row.value / 92) * 420}" height="22" rx="6" fill="${row.color}"/>
              <text x="530" y="${y + 19}" ${FONT} font-size="13" font-weight="600" fill="${theme.text}">${row.value}</text>`;
    })
    .join("");
  return svg(600, h, body);
}

export function donut() {
  const slices = [
    { label: "Draw", value: 40, color: theme.accent },
    { label: "Embed", value: 25, color: theme.accent2 },
    { label: "Theme", value: 20, color: theme.accent3 },
    { label: "Actions", value: 15, color: theme.accent4 },
  ];
  const cx = 80;
  const cy = 110;
  const r = 58;
  const stroke = 22;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs = slices
    .map((s) => {
      const len = (s.value / 100) * c;
      const node = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${stroke}"
        stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"
        transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += len;
      return node;
    })
    .join("");
  const legend = slices
    .map(
      (s, i) =>
        `<rect x="168" y="${36 + i * 28}" width="12" height="12" rx="3" fill="${s.color}"/><text x="188" y="${47 + i * 28}" ${FONT} font-size="13" fill="${theme.text}">${s.label}  ${s.value}%</text>`,
    )
    .join("");
  return svg(380, 220, arcs + legend);
}

function liveRings(state) {
  return ringsRow([
    { percent: state.cpu, label: "CPU", color: theme.accent },
    { percent: state.mem, label: "Memory", color: theme.accent2 },
    { percent: state.disk, label: "Disk", color: theme.accent3 },
  ]);
}

export default {
  id: "graphs",
  title: "Graphs",
  subtitle: "Sparkline, rings, equalizer, heatmap, bar, donut",
  group: "Time & data",
  glyph: "graphs",
  tag: "live",
  tagColor: "#3ecf8e",
  wide: true,
  note: "<strong>You should see:</strong> rings and sparkline and EQ updating every second; heatmap / bars / donut static unless you reload.",
  render(state) {
    return frames([
      { id: "rings", svg: "" },
      { id: "spark", svg: "" },
      { id: "eq", svg: "" },
      heatmap(state.heat),
      bars(),
      donut(),
    ]);
  },
  tick(state) {
    const rings = document.getElementById("rings");
    const spark = document.getElementById("spark");
    const eq = document.getElementById("eq");
    if (rings) rings.innerHTML = liveRings(state);
    if (spark) spark.innerHTML = sparkline(state.series);
    if (eq) eq.innerHTML = equalizer(state.tick);
  },
};
