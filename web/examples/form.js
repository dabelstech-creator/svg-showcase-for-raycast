import { FONT, svg, theme } from "../lib/kit.js";

export function fakeForm(form) {
  const ring = (fid, x, y, rw, rh) =>
    form.focus === fid ? `<rect x="${x - 4}" y="${y - 4}" width="${rw + 8}" height="${rh + 8}" rx="10" fill="none" stroke="${theme.accent}" stroke-width="2"/>` : "";
  const plans = ["Free", "Pro", "Team"];
  const radios = plans
    .map((label, i) => {
      const x = 132 + i * 120;
      return `<circle cx="${x}" cy="122" r="8" fill="none" stroke="${theme.muted}" stroke-width="2"/>
              ${form.plan === i ? `<circle cx="${x}" cy="122" r="4.5" fill="${theme.accent}"/>` : ""}
              <text x="${x + 16}" y="127" ${FONT} font-size="14" fill="${theme.text}">${label}</text>`;
    })
    .join("");
  const check = form.remember
    ? `<rect x="132" y="156" width="22" height="22" rx="5" fill="${theme.accent}"/><path d="M137 167 L141 171 L151 160" fill="none" stroke="white" stroke-width="2.2"/>`
    : `<rect x="132" y="156" width="22" height="22" rx="5" fill="${theme.card}" stroke="${theme.muted}" stroke-width="2"/>`;
  const vol = 140 + (form.volume / 100) * 280;
  return svg(
    560,
    300,
    `<rect width="560" height="300" rx="16" fill="${theme.card}"/>
     <text x="24" y="36" ${FONT} font-size="13" fill="${theme.muted}">browser: the HTML controls below do click</text>
     <text x="24" y="72" ${FONT} font-size="14" fill="${theme.muted}">Name</text>
     ${ring("name", 132, 50, 400, 36)}
     <rect x="132" y="50" width="400" height="36" rx="8" fill="#1a1a1a"/>
     <text x="146" y="74" ${FONT} font-size="15" fill="${theme.text}">${form.name}</text>
     <text x="24" y="127" ${FONT} font-size="14" fill="${theme.muted}">Plan</text>
     ${ring("plan", 116, 104, 400, 36)}${radios}
     <text x="24" y="174" ${FONT} font-size="14" fill="${theme.muted}">Save</text>
     ${ring("remember", 128, 152, 160, 30)}${check}
     <text x="164" y="173" ${FONT} font-size="14" fill="${theme.text}">Remember me</text>
     <text x="24" y="222" ${FONT} font-size="14" fill="${theme.muted}">Volume</text>
     ${ring("volume", 128, 206, 320, 24)}
     <rect x="132" y="212" width="300" height="8" rx="4" fill="${theme.track}"/>
     <rect x="132" y="212" width="${(form.volume / 100) * 300}" height="8" rx="4" fill="${theme.accent2}"/>
     <circle cx="${vol.toFixed(1)}" cy="216" r="8" fill="${theme.accent2}"/>
     <text x="448" y="222" ${FONT} font-size="13" fill="${theme.text}">${form.volume}%</text>
     <rect x="132" y="248" width="112" height="32" rx="8" fill="${theme.accent}"/>
     <text x="188" y="269" text-anchor="middle" ${FONT} font-size="14" font-weight="600" fill="white">Submit</text>`,
  );
}

export default {
  id: "form",
  title: "Fake Form",
  subtitle: "Painted controls · HTML under them is clickable here",
  group: "Controls",
  glyph: "form",
  tag: "clicks",
  tagColor: "#ff6363",
  note: "<strong>In the browser</strong> the HTML controls below are real click targets. The SVG is still just a painting, same as Raycast, but here you can drive it without the action panel.",
  render(state) {
    const form = state.form;
    return `<div class="frame" id="form-svg">${fakeForm(form)}</div>
      <div class="controls">
        <label>Name <input id="fname" type="text" value="${form.name}"/></label>
        <label>Plan
          <select id="fplan">
            ${["Free", "Pro", "Team"].map((label, i) => `<option value="${i}"${form.plan === i ? " selected" : ""}>${label}</option>`).join("")}
          </select>
        </label>
        <label><input id="frem" type="checkbox"${form.remember ? " checked" : ""}/> Remember</label>
        <label>Vol <input id="fvol" type="range" min="0" max="100" value="${form.volume}"/></label>
      </div>`;
  },
};
