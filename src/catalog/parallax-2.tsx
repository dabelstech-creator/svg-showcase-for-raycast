import { Detail } from "@raycast/api";
import { expect } from "../expect";
import { parallaxBasic } from "../scenes";
import { mdImg } from "../svg-kit";

export function ParallaxTwoStage() {
  const markdown = `# Parallax 2

Same move trick, three labeled strips: **FAR 20s / MID 10s / NEAR 5s**. Near should lap mid.

${expect(
  "Three rows of colored blocks scrolling left. The bottom row (NEAR) is clearly fastest, the top (FAR) is slowest. Labels stay on their row as it tiles.",
  "Three still rows. Nothing slides. The move animation is not running.",
)}

${mdImg(parallaxBasic(), "parallax-2", 560)}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="How it moves" text="SVG animation" />
          <Detail.Metadata.Label title="Layers" text="3" />
        </Detail.Metadata>
      }
    />
  );
}
