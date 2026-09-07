import { avatars } from "./letters.js";
import { tokens } from "./colors.js";
import { frames } from "../lib/kit.js";
import meta from "../catalog-meta.json" with { type: "json" };

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export default {
  id: "how",
  wide: true,
  render() {
    const lead = meta.howLead.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const rows = meta.teach
      .map((row) => `<tr><td>${escapeHtml(row.title)}</td><td>${escapeHtml(row.body)}</td></tr>`)
      .join("");
    return `${lead}
    <pre class="snippet">![name](data:image/svg+xml;base64,...?raycast-width=520)</pre>
    <table class="map">
      <thead><tr><th>Section</th><th>What it shows</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div style="margin-top:12px">${frames([avatars(), tokens()])}</div>`;
  },
};
