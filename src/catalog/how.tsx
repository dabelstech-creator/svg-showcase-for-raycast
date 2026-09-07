import { Detail } from "@raycast/api";
import { colorTokensSvg, letterAvatarsSvg } from "../art";
import { expect } from "../expect";
import { mdImg, theme } from "../svg-kit";
import meta from "../../web/catalog-meta.json";

const teach = meta.teach;

export function HowStage() {
  const rows = teach
    .map((row) => `| **${row.title}** | ${row.body.replace(/\|/g, "\\|")} |`)
    .join("\n");

  const lead = meta.howLead.join("\n\n");

  const markdown = `# ${meta.howTitle}

${lead}

\`\`\`
![name](data:image/svg+xml;base64,...?raycast-width=520)
\`\`\`

This page follows your Raycast theme (**${theme.appearance}**). CSS color-scheme queries inside the SVG are ignored. Colors are set in code from Raycast's appearance setting.

| Section | What it shows |
| --- | --- |
${rows}

${expect(
  "Two preview strips below: colored letter tiles A-H, then named color chips with a letter on each.",
  "Blank page under the table means SVG images in markdown are blocked. Stop here and open What Raycast Can Draw.",
)}

${mdImg(letterAvatarsSvg(), "preview-letters", 480)}

${mdImg(colorTokensSvg(), "preview-colors", 480)}
`;

  return <Detail markdown={markdown} />;
}
