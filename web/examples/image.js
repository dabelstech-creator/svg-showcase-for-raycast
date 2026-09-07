import { stockPhoto, svg, theme, uidFor } from "../lib/kit.js";

export function portrait(photo) {
  const clip = uidFor("face");
  return svg(
    420,
    240,
    `<rect width="420" height="240" rx="12" fill="${theme.card}"/>
     <image href="${photo}" x="12" y="12" width="180" height="216" preserveAspectRatio="xMidYMid slice" opacity="0.35"/>
     <defs><clipPath id="${clip}"><circle cx="300" cy="120" r="86"/></clipPath></defs>
     <g clip-path="url(#${clip})">
       <g>
         <image href="${photo}" x="200" y="20" width="200" height="200" preserveAspectRatio="xMidYMid slice"/>
         <animateTransform attributeName="transform" type="rotate" from="0 300 120" to="360 300 120" dur="16s" repeatCount="indefinite"/>
       </g>
     </g>
     <circle cx="300" cy="120" r="88" fill="none" stroke="${theme.accent}" stroke-width="3"/>`,
  );
}

export default {
  id: "image",
  render(state) {
    const photo = stockPhoto(state.photoIndex);
    return `<div class="frame"><img src="${photo.url}" alt="${photo.label}" style="display:block;width:240px;height:auto;border-radius:8px"/></div>
      <div class="frame" style="margin-top:10px">${portrait(photo.url)}</div>
      <div class="controls">
        ${["Covadonga", "Cudillero", "Gulpiyuri"].map((label, i) => `<button type="button" data-photo="${i}"${state.photoIndex === i ? " disabled" : ""}>${label}</button>`).join("")}
      </div>`;
  },
};
