import { FONT, svg, theme } from "../lib/kit.js";

export function clock(now) {
  const size = 220;
  const cx = 110;
  const cy = 110;
  const sec = now.getSeconds();
  const min = now.getMinutes() + sec / 60;
  const hr = (now.getHours() % 12) + min / 60;
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = ((i * 30 - 90) * Math.PI) / 180;
    return `<line x1="${cx + Math.cos(a) * 86}" y1="${cy + Math.sin(a) * 86}" x2="${cx + Math.cos(a) * 96}" y2="${cy + Math.sin(a) * 96}" stroke="${theme.muted}" stroke-width="2"/>`;
  }).join("");
  const hand = (f, len, width, color) => {
    const a = ((f * 360 - 90) * Math.PI) / 180;
    return `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a) * len}" y2="${cy + Math.sin(a) * len}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  };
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
     <text x="${cx}" y="${size + 20}" text-anchor="middle" ${FONT} font-size="14" fill="${theme.muted}">${now.toLocaleTimeString()}</text>`,
  );
}

export default {
  id: "watch",
  title: "Watch",
  subtitle: "Analog face, hands from the real clock",
  group: "Time & data",
  glyph: "watch",
  tag: "1s",
  tagColor: "#f5c542",
  note: "<strong>You should see:</strong> a live analog clock matching wall time.",
  render() {
    return `<div class="frame" id="watch">${clock(new Date())}</div>`;
  },
  tick() {
    const el = document.getElementById("watch");
    if (el) el.innerHTML = clock(new Date());
  },
};
