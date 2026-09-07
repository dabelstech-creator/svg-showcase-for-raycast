import { FONT, svg, theme } from "./svg-kit";

export function randomWalkNext(prev: number): number {
  return Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 14));
}

export function makeHeatmapData(): number[][] {
  return Array.from({ length: 26 }, () => Array.from({ length: 7 }, () => Math.floor(Math.random() ** 1.6 * 5)));
}

export function makeSeries(len = 40, start = 50): number[] {
  const s = [start];
  while (s.length < len) s.push(randomWalkNext(s[s.length - 1]));
  return s;
}

export function sparklineSvg(values: number[]): string {
  const w = 600;
  const h = 140;
  const pad = 12;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const points = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2 - 70);
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    return [x, y] as const;
  });
  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const [lastX, lastY] = points[points.length - 1];
  const last = values[values.length - 1];
  return svg(
    w,
    h,
    `<polygon points="${pad},${h - pad} ${line} ${lastX.toFixed(1)},${h - pad}" fill="${theme.accentSoft}"/>
     <polyline points="${line}" fill="none" stroke="${theme.accent}" stroke-width="2.5" stroke-linejoin="round"/>
     <circle cx="${lastX.toFixed(1)}" cy="${lastY.toFixed(1)}" r="4" fill="${theme.accent}"/>
     <text x="${(lastX + 12).toFixed(1)}" y="${(lastY + 5).toFixed(1)}" ${FONT} font-size="16" font-weight="600" fill="${theme.text}">${last.toFixed(1)}</text>`,
  );
}

export function heatmapSvg(weeks: number[][]): string {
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
      wi % 4 === 0
        ? `<text x="${gap + wi * (cell + gap)}" y="12" ${FONT} font-size="11" fill="${theme.muted}">W${wi + 1}</text>`
        : "",
    )
    .join("");
  return svg(w, h, `${months}${rects}`);
}

export function progressRingSvg(percent: number, label: string, color = theme.accent, size = 150): string {
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - percent / 100);
  const center = size / 2;
  return svg(
    size,
    size,
    `<circle cx="${center}" cy="${center}" r="${r}" fill="none" stroke="${theme.track}" stroke-width="${stroke}"/>
     <circle cx="${center}" cy="${center}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"
       stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 ${center} ${center})"/>
     <text x="${center}" y="${center - 2}" text-anchor="middle" ${FONT} font-size="26" font-weight="700" fill="${theme.text}">${Math.round(percent)}%</text>
     <text x="${center}" y="${center + 18}" text-anchor="middle" ${FONT} font-size="11" fill="${theme.muted}">${label}</text>`,
  );
}

export function ringsRowSvg(items: { percent: number; label: string; color: string }[]): string {
  const size = 150;
  const gap = 24;
  const w = items.length * size + (items.length - 1) * gap;
  const parts = items
    .map((item, i) => {
      const inner = progressRingSvg(item.percent, item.label, item.color, size)
        .replace(/<svg[^>]*>/, "")
        .replace("</svg>", "");
      return `<g transform="translate(${i * (size + gap)},0)">${inner}</g>`;
    })
    .join("");
  return svg(w, size, parts);
}

export function clockSvg(now: Date): string {
  const size = 220;
  const cx = 110;
  const cy = 110;
  const sec = now.getSeconds();
  const min = now.getMinutes() + sec / 60;
  const hr = (now.getHours() % 12) + min / 60;
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = ((i * 30 - 90) * Math.PI) / 180;
    const x1 = cx + Math.cos(a) * 86;
    const y1 = cy + Math.sin(a) * 86;
    const x2 = cx + Math.cos(a) * 96;
    const y2 = cy + Math.sin(a) * 96;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${theme.muted}" stroke-width="2"/>`;
  }).join("");
  const hand = (fraction: number, length: number, width: number, color: string) => {
    const a = ((fraction * 360 - 90) * Math.PI) / 180;
    return `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * length).toFixed(1)}" y2="${(cy + Math.sin(a) * length).toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  };
  const label = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  return svg(
    size,
    size + 28,
    `<circle cx="${cx}" cy="${cy}" r="104" fill="${theme.card}"/>
     <circle cx="${cx}" cy="${cy}" r="100" fill="none" stroke="${theme.faint}" stroke-width="2"/>
     ${ticks}
     ${hand(hr / 12, 52, 5, theme.text)}
     ${hand(min / 60, 72, 3.5, theme.accent2)}
     ${hand(sec / 60, 80, 1.5, theme.accent)}
     <circle cx="${cx}" cy="${cy}" r="5" fill="${theme.accent}"/>
     <text x="${cx}" y="${size + 20}" text-anchor="middle" ${FONT} font-size="14" fill="${theme.muted}">${label}</text>`,
  );
}

export function equalizerSvg(tick: number): string {
  const bars = 16;
  const w = 600;
  const h = 120;
  const gap = 6;
  const bw = (w - gap * (bars + 1)) / bars;
  const rects = Array.from({ length: bars }, (_, i) => {
    const wave = 0.35 + 0.65 * Math.abs(Math.sin((tick / 4 + i) * 0.55) * Math.cos((tick / 6 + i * 0.3) * 0.4));
    const bh = 16 + wave * (h - 28);
    const x = gap + i * (bw + gap);
    const y = h - 8 - bh;
    const color = i % 3 === 0 ? theme.accent : i % 3 === 1 ? theme.accent2 : theme.accent3;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"/>`;
  }).join("");
  return svg(w, h, rects);
}

export function barChartSvg(rows: { label: string; value: number; color: string }[]): string {
  const w = 600;
  const rowH = 36;
  const h = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value), 1);
  const body = rows
    .map((row, i) => {
      const y = 8 + i * rowH;
      const bw = (row.value / max) * 420;
      return `<text x="8" y="${y + 18}" ${FONT} font-size="13" fill="${theme.muted}">${row.label}</text>
              <rect x="90" y="${y + 4}" width="430" height="22" rx="6" fill="${theme.faint}"/>
              <rect x="90" y="${y + 4}" width="${bw.toFixed(1)}" height="22" rx="6" fill="${row.color}"/>
              <text x="530" y="${y + 19}" ${FONT} font-size="13" font-weight="600" fill="${theme.text}">${row.value}</text>`;
    })
    .join("");
  return svg(w, h, body);
}

export function donutSvg(slices: { label: string; value: number; color: string }[]): string {
  const size = 220;
  const cx = 80;
  const cy = 110;
  const r = 58;
  const stroke = 22;
  const c = 2 * Math.PI * r;
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  let offset = 0;
  const arcs = slices
    .map((slice) => {
      const len = (slice.value / total) * c;
      const node = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${slice.color}" stroke-width="${stroke}"
        stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"
        transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += len;
      return node;
    })
    .join("");
  const legend = slices
    .map((slice, i) => {
      const y = 36 + i * 28;
      const pct = Math.round((slice.value / total) * 100);
      return `<rect x="168" y="${y}" width="12" height="12" rx="3" fill="${slice.color}"/>
              <text x="188" y="${y + 11}" ${FONT} font-size="13" fill="${theme.text}">${slice.label}  ${pct}%</text>`;
    })
    .join("");
  return svg(size + 160, size, `${arcs}${legend}`);
}

export function paletteSvg(hexes: string[]): string {
  const sw = 88;
  const h = 110;
  const w = hexes.length * sw;
  const body = hexes
    .map((hex, i) => {
      const x = i * sw;
      return `<rect x="${x}" y="0" width="${sw}" height="78" fill="${hex}"/>
              <text x="${x + sw / 2}" y="100" text-anchor="middle" ${FONT} font-size="11" fill="${theme.muted}">${hex}</text>`;
    })
    .join("");
  return svg(w, h, body);
}

export function weatherSvg(temp: number, tick: number): string {
  const w = 420;
  const h = 160;
  const sunX = 80 + Math.sin(tick / 8) * 6;
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = ((i * 45 + tick * 4) * Math.PI) / 180;
    const x1 = sunX + Math.cos(a) * 34;
    const y1 = 70 + Math.sin(a) * 34;
    const x2 = sunX + Math.cos(a) * 46;
    const y2 = 70 + Math.sin(a) * 46;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${theme.accent4}" stroke-width="3" stroke-linecap="round"/>`;
  }).join("");
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" rx="16" fill="${theme.card}"/>
     ${rays}
     <circle cx="${sunX.toFixed(1)}" cy="70" r="26" fill="${theme.accent4}"/>
     <ellipse cx="118" cy="96" rx="28" ry="16" fill="${theme.faint}"/>
     <ellipse cx="142" cy="90" rx="22" ry="14" fill="${theme.faint}"/>
     <text x="210" y="78" ${FONT} font-size="42" font-weight="700" fill="${theme.text}">${temp}°</text>
     <text x="210" y="108" ${FONT} font-size="16" fill="${theme.muted}">Partly cloudy · generated, not fetched</text>`,
  );
}

export function profileCardSvg(avatarDataUri: string, name: string, role: string, score: number): string {
  const w = 520;
  const h = 132;
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" rx="16" fill="${theme.card}"/>
     <image href="${avatarDataUri}" x="18" y="18" width="96" height="96"/>
     <text x="136" y="52" ${FONT} font-size="22" font-weight="700" fill="${theme.text}">${name}</text>
     <text x="136" y="76" ${FONT} font-size="13" fill="${theme.muted}">${role}</text>
     <rect x="136" y="92" width="280" height="10" rx="5" fill="${theme.track}"/>
     <rect x="136" y="92" width="${(score / 100) * 280}" height="10" rx="5" fill="${theme.accent3}"/>
     <text x="430" y="102" ${FONT} font-size="13" font-weight="600" fill="${theme.text}">${score}</text>`,
  );
}

export function timelineSvg(events: { t: string; title: string }[]): string {
  const w = 560;
  const rowH = 44;
  const h = events.length * rowH + 16;
  const body = events
    .map((e, i) => {
      const y = 20 + i * rowH;
      const last = i === events.length - 1;
      return `${last ? "" : `<line x1="24" y1="${y}" x2="24" y2="${y + rowH}" stroke="${theme.faint}" stroke-width="2"/>`}
              <circle cx="24" cy="${y}" r="6" fill="${i === 0 ? theme.accent : theme.accent2}"/>
              <text x="48" y="${y + 4}" ${FONT} font-size="12" fill="${theme.muted}">${e.t}</text>
              <text x="110" y="${y + 4}" ${FONT} font-size="14" fill="${theme.text}">${e.title}</text>`;
    })
    .join("");
  return svg(w, h, body);
}

export function networkSvg(tick: number): string {
  const w = 560;
  const h = 200;
  const nodes = [
    [80, 100],
    [180, 46],
    [190, 154],
    [300, 80],
    [320, 160],
    [430, 50],
    [460, 140],
    [520, 96],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [2, 4],
    [3, 5],
    [3, 6],
    [4, 6],
    [5, 7],
    [6, 7],
  ];
  const pulse = 0.5 + 0.5 * Math.sin(tick / 3);
  const lines = edges
    .map(([a, b]) => {
      const [x1, y1] = nodes[a];
      const [x2, y2] = nodes[b];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${theme.faint}" stroke-width="2"/>`;
    })
    .join("");
  const dots = nodes
    .map(([x, y], i) => {
      const r = 6 + ((i + tick) % 3);
      const color = i === Math.floor(tick) % nodes.length ? theme.accent : theme.accent2;
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${0.7 + pulse * 0.3}"/>`;
    })
    .join("");
  return svg(w, h, `${lines}${dots}`);
}

export function qrSvg(seed: number): string {
  const n = 21;
  const cell = 10;
  const pad = 8;
  const w = n * cell + pad * 2;
  const bit = (x: number, y: number) => {
    const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    if (finder) {
      const ix = x > 13 ? x - 14 : x;
      const iy = y > 13 ? y - 14 : y;
      return ix === 0 || iy === 0 || ix === 6 || iy === 6 || (ix > 1 && ix < 5 && iy > 1 && iy < 5);
    }
    const v = Math.sin(x * 12.9898 + y * 78.233 + seed * 43.12) * 43758.5453;
    return v - Math.floor(v) > 0.46;
  };
  const rects = Array.from({ length: n * n }, (_, i) => {
    const x = i % n;
    const y = Math.floor(i / n);
    if (!bit(x, y)) return "";
    return `<rect x="${pad + x * cell}" y="${pad + y * cell}" width="${cell}" height="${cell}" fill="${theme.text}"/>`;
  }).join("");
  return svg(w, w, `<rect width="${w}" height="${w}" rx="8" fill="${theme.card}"/>${rects}`);
}

export function kanbanSvg(): string {
  const cols = [
    { title: "Backlog", color: theme.muted, cards: ["Probe foreignObject", "PNG encoder"] },
    { title: "Doing", color: theme.accent4, cards: ["Live dashboard"] },
    { title: "Shipped", color: theme.accent3, cards: ["Sparkline", "Heatmap", "Reader"] },
  ];
  const colW = 170;
  const gap = 12;
  const w = cols.length * colW + (cols.length + 1) * gap;
  const h = 210;
  const body = cols
    .map((col, i) => {
      const x = gap + i * (colW + gap);
      const cards = col.cards
        .map(
          (c, j) =>
            `<rect x="${x + 8}" y="${48 + j * 48}" width="${colW - 16}" height="40" rx="8" fill="${theme.faint}"/>
             <text x="${x + 18}" y="${73 + j * 48}" ${FONT} font-size="12" fill="${theme.text}">${c}</text>`,
        )
        .join("");
      return `<rect x="${x}" y="8" width="${colW}" height="${h - 16}" rx="12" fill="${theme.card}"/>
              <rect x="${x + 10}" y="20" width="8" height="8" rx="2" fill="${col.color}"/>
              <text x="${x + 24}" y="28" ${FONT} font-size="12" font-weight="600" fill="${theme.muted}">${col.title}</text>
              ${cards}`;
    })
    .join("");
  return svg(w, h, body);
}

export function patternTile(seed: number, size = 48): string {
  const hues = [theme.accent, theme.accent2, theme.accent3, theme.accent4, theme.text];
  const kind = seed % 5;
  const c = size / 2;
  let art = "";
  if (kind === 0) {
    art = [16, 11, 6]
      .map((r, i) => `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${hues[i]}" stroke-width="2"/>`)
      .join("");
  } else if (kind === 1) {
    art = Array.from({ length: 5 }, (_, i) => {
      const h = 10 + ((seed * 7 + i * 13) % 22);
      return `<rect x="${8 + i * 7}" y="${size - 8 - h}" width="5" height="${h}" rx="1" fill="${hues[i % hues.length]}"/>`;
    }).join("");
  } else if (kind === 2) {
    art = `<polygon points="${c},8 ${size - 8},${size - 10} 8,${size - 10}" fill="${hues[seed % hues.length]}"/>`;
  } else if (kind === 3) {
    art = `<circle cx="${c - 6}" cy="${c - 4}" r="8" fill="${theme.accent}" opacity="0.85"/>
           <circle cx="${c + 6}" cy="${c - 4}" r="8" fill="${theme.accent2}" opacity="0.85"/>
           <circle cx="${c}" cy="${c + 6}" r="8" fill="${theme.accent3}" opacity="0.85"/>`;
  } else {
    art = Array.from({ length: 9 }, (_, i) => {
      const x = 8 + (i % 3) * 12;
      const y = 8 + Math.floor(i / 3) * 12;
      return (i + seed) % 3 !== 0
        ? `<rect x="${x}" y="${y}" width="9" height="9" rx="2" fill="${hues[(i + seed) % hues.length]}"/>`
        : "";
    }).join("");
  }
  return svg(size, size, `<rect width="${size}" height="${size}" rx="10" fill="${theme.card}"/>${art}`);
}

export function typeSpecimenSvg(): string {
  const w = 600;
  const h = 220;
  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" rx="16" fill="${theme.card}"/>
     <text x="28" y="118" ${FONT} font-size="96" font-weight="700" fill="${theme.text}">Aa</text>
     <text x="200" y="52" ${FONT} font-size="13" fill="${theme.muted}">weights · styles · tracking</text>
     <text x="200" y="84" ${FONT} font-size="22" font-weight="400" fill="${theme.text}">Regular 22</text>
     <text x="200" y="116" ${FONT} font-size="22" font-weight="700" fill="${theme.text}">Bold 22</text>
     <text x="200" y="148" ${FONT} font-size="22" font-style="italic" fill="${theme.text}">Italic 22</text>
     <text x="200" y="186" ${FONT} font-size="16" letter-spacing="5" fill="${theme.muted}">S P A C E D</text>
     <text x="430" y="100" ${FONT} font-size="14" fill="${theme.accent}">accent</text>
     <text x="430" y="128" ${FONT} font-size="14" fill="${theme.accent2}">accent 2</text>
     <text x="430" y="156" ${FONT} font-size="14" fill="${theme.accent3}">accent 3</text>
     <text x="430" y="184" ${FONT} font-size="14" fill="${theme.accent4}">accent 4</text>`,
  );
}

export function letterAvatarsSvg(): string {
  const letters = "ABCDEFGH".split("");
  const colors = [
    theme.accent,
    theme.accent2,
    theme.accent3,
    theme.accent4,
    "#9b59b6",
    "#1abc9c",
    "#e67e22",
    "#3498db",
  ];
  const size = 64;
  const gap = 10;
  const w = letters.length * (size + gap) - gap;
  const marks = letters
    .map((letter, i) => {
      const x = i * (size + gap);
      return `<rect x="${x}" y="0" width="${size}" height="${size}" rx="16" fill="${colors[i]}"/>
              <text x="${x + size / 2}" y="${size / 2 + 10}" text-anchor="middle" ${FONT} font-size="28" font-weight="700" fill="white">${letter}</text>`;
    })
    .join("");
  return svg(w, size, marks);
}

export function alphabetSvg(): string {
  return svg(
    600,
    56,
    `<rect width="600" height="56" rx="10" fill="${theme.card}"/>
     <text x="300" y="36" text-anchor="middle" ${FONT} font-size="18" fill="${theme.text}">ABCDEFGHIJKLMNOPQRSTUVWXYZ</text>`,
  );
}

export function curvedTypeSvg(): string {
  return svg(
    600,
    90,
    `<rect width="600" height="90" rx="10" fill="${theme.card}"/>
     <defs><path id="arcType" d="M 40 70 Q 300 10 560 70"/></defs>
     <text font-size="16" ${FONT} fill="${theme.accent}"><textPath href="#arcType">letters following a curve (if this Raycast can draw it)</textPath></text>`,
  );
}

export function colorTokensSvg(): string {
  const tokens: { name: string; hex: string }[] = [
    { name: "text", hex: theme.text },
    { name: "muted", hex: theme.muted },
    { name: "card", hex: theme.card },
    { name: "accent", hex: theme.accent },
    { name: "blue", hex: theme.accent2 },
    { name: "green", hex: theme.accent3 },
    { name: "gold", hex: theme.accent4 },
  ];
  return paletteRow(tokens);
}

function paletteRow(tokens: { name: string; hex: string }[]): string {
  const sw = 82;
  const h = 118;
  const w = tokens.length * sw;
  const body = tokens
    .map((t, i) => {
      const x = i * sw;
      const ink = contrastInk(t.hex);
      return `<rect x="${x}" y="0" width="${sw}" height="78" fill="${t.hex}"/>
              <text x="${x + sw / 2}" y="44" text-anchor="middle" ${FONT} font-size="13" font-weight="700" fill="${ink}">${t.name.slice(0, 1).toUpperCase()}</text>
              <text x="${x + sw / 2}" y="98" text-anchor="middle" ${FONT} font-size="10" fill="${theme.muted}">${t.hex}</text>`;
    })
    .join("");
  return svg(w, h, body);
}

export function heatmapRampSvg(): string {
  const labels = ["0", "1", "2", "3", "4"];
  const sw = 72;
  const body = theme.cell
    .map((hex, i) => {
      const x = i * sw;
      const ink = contrastInk(hex);
      return `<rect x="${x}" y="0" width="${sw}" height="64" rx="0" fill="${hex}"/>
              <text x="${x + sw / 2}" y="38" text-anchor="middle" ${FONT} font-size="16" font-weight="700" fill="${ink}">${labels[i]}</text>`;
    })
    .join("");
  return svg(theme.cell.length * sw, 64, body);
}

export function contrastPairsSvg(): string {
  const grounds = [theme.accent, theme.accent2, theme.accent3, theme.accent4, theme.text, theme.card];
  const w = 600;
  const rowH = 36;
  const h = grounds.length * rowH;
  const rows = grounds
    .map((bg, i) => {
      const y = i * rowH;
      const ink = contrastInk(bg);
      return `<rect x="0" y="${y}" width="${w}" height="${rowH}" fill="${bg}"/>
              <text x="16" y="${y + 24}" ${FONT} font-size="14" font-weight="600" fill="${ink}">${bg}  ·  The quick brown fox</text>
              <text x="${w - 16}" y="${y + 24}" text-anchor="end" ${FONT} font-size="14" fill="${ink}">Aa</text>`;
    })
    .join("");
  return svg(w, h, rows);
}

function contrastInk(hex: string): string {
  const n = hex.replace("#", "");
  if (n.length < 6) return "#fff";
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.62 ? "#1a1a1a" : "#ffffff";
}

export const PLANS = ["Free", "Pro", "Team"] as const;
export type FakeFocus = "name" | "plan" | "remember" | "volume" | "submit";

export interface FakeFormState {
  name: string;
  plan: number;
  remember: boolean;
  volume: number;
  focus: FakeFocus;
}

function xml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function fakeFormSvg(state: FakeFormState): string {
  const w = 560;
  const h = 300;
  const ring = (id: FakeFocus, x: number, y: number, rw: number, rh: number) =>
    state.focus === id
      ? `<rect x="${x - 4}" y="${y - 4}" width="${rw + 8}" height="${rh + 8}" rx="10" fill="none" stroke="${theme.accent}" stroke-width="2"/>`
      : "";

  const radios = PLANS.map((label, i) => {
    const x = 132 + i * 120;
    const on = state.plan === i;
    return `<circle cx="${x}" cy="122" r="8" fill="none" stroke="${theme.muted}" stroke-width="2"/>
            ${on ? `<circle cx="${x}" cy="122" r="4.5" fill="${theme.accent}"/>` : ""}
            <text x="${x + 16}" y="127" ${FONT} font-size="14" fill="${theme.text}">${label}</text>`;
  }).join("");

  const vol = 140 + (state.volume / 100) * 280;
  const check = state.remember
    ? `<rect x="132" y="156" width="22" height="22" rx="5" fill="${theme.accent}"/>
       <path d="M137 167 L141 171 L151 160" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<rect x="132" y="156" width="22" height="22" rx="5" fill="${theme.card}" stroke="${theme.muted}" stroke-width="2"/>`;

  return svg(
    w,
    h,
    `<rect width="${w}" height="${h}" rx="16" fill="${theme.card}"/>
     <text x="24" y="36" ${FONT} font-size="13" fill="${theme.muted}">painted form, not clickable</text>
     <text x="24" y="72" ${FONT} font-size="14" fill="${theme.muted}">Name</text>
     ${ring("name", 132, 50, 400, 36)}
     <rect x="132" y="50" width="400" height="36" rx="8" fill="${theme.isDark ? "#1a1a1a" : "#fff"}" stroke="${theme.faint}"/>
     <text x="146" y="74" ${FONT} font-size="15" fill="${theme.text}">${xml(state.name) || "…"}</text>
     <text x="24" y="127" ${FONT} font-size="14" fill="${theme.muted}">Plan</text>
     ${ring("plan", 116, 104, 400, 36)}
     ${radios}
     <text x="24" y="174" ${FONT} font-size="14" fill="${theme.muted}">Save</text>
     ${ring("remember", 128, 152, 160, 30)}
     ${check}
     <text x="164" y="173" ${FONT} font-size="14" fill="${theme.text}">Remember me</text>
     <text x="24" y="222" ${FONT} font-size="14" fill="${theme.muted}">Volume</text>
     ${ring("volume", 128, 206, 320, 24)}
     <rect x="132" y="212" width="300" height="8" rx="4" fill="${theme.track}"/>
     <rect x="132" y="212" width="${(state.volume / 100) * 300}" height="8" rx="4" fill="${theme.accent2}"/>
     <circle cx="${vol.toFixed(1)}" cy="216" r="8" fill="${theme.accent2}"/>
     <text x="448" y="222" ${FONT} font-size="13" fill="${theme.text}">${state.volume}%</text>
     ${ring("submit", 128, 244, 120, 36)}
     <rect x="132" y="248" width="112" height="32" rx="8" fill="${theme.accent}"/>
     <text x="188" y="269" text-anchor="middle" ${FONT} font-size="14" font-weight="600" fill="white">Submit</text>`,
  );
}

export function listGlyph(
  kind:
    | "parallax"
    | "trippy"
    | "image"
    | "grid"
    | "limits"
    | "watch"
    | "graphs"
    | "type"
    | "color"
    | "intro"
    | "anatomy"
    | "hero"
    | "stroke"
    | "keys"
    | "colorMotion"
    | "form"
    | "space",
): string {
  const marks: Record<typeof kind, string> = {
    parallax: `<rect x="3" y="8" width="26" height="16" rx="3" fill="${theme.accent2}" opacity="0.35"/>
               <polygon points="4,22 12,12 18,16 28,8 28,22" fill="${theme.accent3}"/>`,
    trippy: `<circle cx="16" cy="16" r="11" fill="none" stroke="${theme.accent}" stroke-width="2" stroke-dasharray="4 3"/>
             <circle cx="16" cy="16" r="5" fill="${theme.accent4}"/>`,
    image: `<rect x="5" y="7" width="22" height="18" rx="3" fill="${theme.card}" stroke="${theme.accent2}" stroke-width="2"/>
            <circle cx="12" cy="14" r="3" fill="${theme.accent}"/>`,
    grid: `<rect x="6" y="6" width="8" height="8" rx="2" fill="${theme.accent2}"/>
           <rect x="18" y="6" width="8" height="8" rx="2" fill="${theme.accent3}"/>
           <rect x="6" y="18" width="8" height="8" rx="2" fill="${theme.accent4}"/>
           <rect x="18" y="18" width="8" height="8" rx="2" fill="${theme.accent}"/>`,
    limits: `<rect x="5" y="14" width="22" height="6" rx="3" fill="#c0392b"/>
             <rect x="5" y="14" width="11" height="6" rx="3" fill="#27ae60"/>`,
    watch: `<circle cx="16" cy="16" r="11" fill="none" stroke="${theme.text}" stroke-width="2"/>
            <line x1="16" y1="16" x2="16" y2="9" stroke="${theme.accent}" stroke-width="2" stroke-linecap="round"/>
            <line x1="16" y1="16" x2="22" y2="16" stroke="${theme.accent2}" stroke-width="1.5" stroke-linecap="round"/>`,
    graphs: `<rect x="6" y="16" width="5" height="10" fill="${theme.accent2}"/>
             <rect x="14" y="10" width="5" height="16" fill="${theme.accent3}"/>
             <rect x="22" y="6" width="5" height="20" fill="${theme.accent}"/>`,
    type: `<text x="16" y="22" text-anchor="middle" ${FONT} font-size="18" font-weight="700" fill="${theme.text}">A</text>`,
    color: `<rect x="5" y="8" width="8" height="16" fill="${theme.accent}"/>
            <rect x="13" y="8" width="8" height="16" fill="${theme.accent2}"/>
            <rect x="21" y="8" width="6" height="16" fill="${theme.accent3}"/>`,
    intro: `<circle cx="16" cy="16" r="10" fill="none" stroke="${theme.accent}" stroke-width="2"/>
            <text x="16" y="20" text-anchor="middle" ${FONT} font-size="12" font-weight="700" fill="${theme.accent}">?</text>`,
    anatomy: `<rect x="6" y="14" width="20" height="6" rx="3" fill="${theme.faint}"/>
              <circle cx="10" cy="17" r="5" fill="${theme.accent}"/>`,
    hero: `<rect x="8" y="4" width="5" height="24" fill="#ff5757" transform="rotate(-20 10 16)"/>
           <rect x="15" y="4" width="5" height="24" fill="#e23a3a" transform="rotate(-20 17 16)"/>
           <rect x="22" y="4" width="5" height="24" fill="#a1131a" transform="rotate(-20 24 16)"/>`,
    stroke: `<path d="M6 22 C12 6, 20 26, 26 10" fill="none" stroke="${theme.accent}" stroke-width="2.5" stroke-linecap="round"/>`,
    keys: `<rect x="5" y="10" width="10" height="12" rx="2" fill="${theme.faint}"/>
           <rect x="17" y="10" width="10" height="12" rx="2" fill="${theme.card}" stroke="${theme.muted}"/>`,
    colorMotion: `<circle cx="9" cy="16" r="6" fill="${theme.accent}"/>
                  <circle cx="16" cy="16" r="6" fill="${theme.accent4}"/>
                  <circle cx="23" cy="16" r="6" fill="${theme.accent2}"/>`,
    form: `<rect x="6" y="8" width="20" height="6" rx="2" fill="${theme.faint}"/>
           <rect x="6" y="16" width="14" height="6" rx="2" fill="${theme.accent}"/>
           <rect x="22" y="16" width="4" height="6" rx="1" fill="${theme.accent2}"/>`,
    space: `<polygon points="16,6 26,12 26,22 16,28 6,22 6,12" fill="none" stroke="${theme.accent2}" stroke-width="1.6"/>
            <polygon points="16,10 22,14 16,18 10,14" fill="${theme.accent}"/>`,
  };
  return svg(32, 32, marks[kind]);
}
