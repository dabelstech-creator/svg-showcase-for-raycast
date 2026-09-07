import { Detail } from "@raycast/api";
import { expect } from "../expect";
import { strokeCaps, strokeDraw } from "../scenes";
import { mdImg } from "../svg-kit";

export function StrokesStage() {
  const markdown = `# Strokes

A path can be a line that appears over time, not just a shape that sits there. Same dash trick as the rings, pointed at a curve.

${expect(
  "A faint gray signature, with a red stroke that traces it from left to right every 3s or so, then starts over.",
  "Only the gray line (or only a full red line that never grows). The draw-on animation is ignored. You can still draw still strokes.",
)}

${mdImg(strokeDraw(), "draw", 560)}

## Caps and dashes

${expect(
  "Three rows: butt, round, square. Left: fat solid strokes whose ends look different (round is pill-shaped, square sticks out, butt is flush). Right: dashed versions of the same.",
  "All three left lines look identical means line ends are ignored. Right side is solid means dashes are ignored.",
)}

${mdImg(strokeCaps(), "caps", 560)}
`;

  return <Detail markdown={markdown} />;
}
