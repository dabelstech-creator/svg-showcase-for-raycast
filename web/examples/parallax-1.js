import { stockPhoto, svg, theme, uidFor } from "../lib/kit.js";

function scroll(dur, span, body) {
  return `<g>${body}<g transform="translate(${span},0)">${body}</g>
    <animateTransform attributeName="transform" type="translate" from="0 0" to="${-span} 0" dur="${dur}" repeatCount="indefinite"/></g>`;
}

function ridge(y, amp, seed, color) {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const x = i * 48 - 40;
    const yy = y - (24 + amp * Math.abs(Math.sin(i * 0.7 + seed)));
    return `${x},${yy.toFixed(1)}`;
  }).join(" ");
  return `<polygon points="-40,280 ${pts} 720,280" fill="${color}"/>`;
}

export function parallax1(photo) {
  const sky = uidFor("sky");
  const stars = Array.from({ length: 28 }, (_, i) => {
    const x = (i * 97) % 640;
    const y = 14 + ((i * 53) % 96);
    return `<circle cx="${x}" cy="${y}" r="${0.7 + (i % 3) * 0.4}" fill="${theme.text}" opacity="${0.3 + (i % 4) * 0.12}"/>`;
  }).join("");
  const trees = Array.from({ length: 8 }, (_, i) => {
    const x = 20 + i * 80;
    const h = 34 + (i % 3) * 10;
    return `<polygon points="${x},264 ${x + 8},${264 - h} ${x + 16},264" fill="#0d1a14"/>`;
  }).join("");
  const photoBand = photo
    ? `<image href="${photo}" x="0" y="88" width="640" height="140" preserveAspectRatio="xMidYMid slice" opacity="0.38"/>
       <g>
         <rect width="88" height="54" rx="4" fill="${theme.card}" stroke="${theme.muted}" stroke-width="2"/>
         <image href="${photo}" x="4" y="4" width="80" height="46" preserveAspectRatio="xMidYMid slice"/>
         <animateTransform attributeName="transform" type="translate" values="640,158;-120,158" dur="9s" repeatCount="indefinite"/>
       </g>`
    : "";
  return svg(
    640,
    280,
    `<defs><linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#1b1530"/></linearGradient></defs>
     <rect width="640" height="280" fill="url(#${sky})"/>
     ${scroll("48s", 640, stars)}
     <g>
       <circle cx="520" cy="56" r="20" fill="#f0e6c8"/>
       <animateTransform attributeName="transform" type="translate" values="0,0;16,6;0,0" dur="14s" repeatCount="indefinite"/>
     </g>
     ${photoBand}
     ${scroll("28s", 640, ridge(200, 44, 1.2, "#1a2038"))}
     ${scroll("16s", 640, ridge(228, 28, 2.8, "#12182c"))}
     ${scroll("8s", 640, ridge(258, 14, 0.4, "#0a0e18") + trees)}
     <rect y="264" width="640" height="16" fill="#07090f"/>`,
  );
}

export default {
  id: "p1",
  render(state) {
    const photo = stockPhoto(state.photoIndex);
    return `<div class="frame">${parallax1(photo.url)}</div>
      <div class="controls">
        ${["Covadonga", "Cudillero", "Gulpiyuri"].map((label, i) => `<button type="button" data-photo="${i}"${state.photoIndex === i ? " disabled" : ""}>${label}</button>`).join("")}
      </div>`;
  },
};
