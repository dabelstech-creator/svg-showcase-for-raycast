import { Detail } from "@raycast/api";
import { colorTokensSvg, contrastPairsSvg, heatmapRampSvg } from "../art";
import { expect } from "../expect";
import { mdImg } from "../svg-kit";

export function ColorsStage() {
  const markdown = `# Colors

Hex values are chosen in TypeScript. The letter on each chip is picked so it stays readable (light ink on dark paint).

## Named colors

${expect(
  "Seven chips: a big letter on the paint, the hex caption under each. Letters should be readable (white on dark, dark on light).",
  "All chips the same color means fills collapsed. Letters missing means text-on-shape failed. Unreadable letters means the contrast helper was skipped, not a Raycast limit.",
)}

${mdImg(colorTokensSvg(), "tokens", 520)}

## Heatmap ramp

${expect(
  "Five squares, pale to deep red, labeled 0-4. Same scale as Graphs, Heatmap.",
  "One flat color, or numbers missing.",
)}

${mdImg(heatmapRampSvg(), "ramp", 360)}

## Contrast board

${expect(
  'Six full-width bands. Each has "The quick brown fox" and **Aa** in a contrasting ink.',
  "Bands without text, or text always black or white regardless of background (still OK if readable). Empty image means fills failed.",
)}

${mdImg(contrastPairsSvg(), "contrast", 520)}
`;

  return <Detail markdown={markdown} />;
}
