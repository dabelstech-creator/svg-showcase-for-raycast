import { Detail } from "@raycast/api";
import { expect } from "../expect";
import { raycastHero } from "../scenes";
import { mdImg } from "../svg-kit";

export function HeroStage() {
  const markdown = `# Raycast Home

The site's look: three diagonal red bands (bright coral to deep maroon) over a near-black canvas, sitting above a fake command bar. The stripes use SVG animation to drift a few pixels.

${expect(
  "A dark frame. At the top, three angled red ribbons that fade from bright coral to deep maroon, slowly sliding left and right. Below: a rounded search field and a list whose first row has a thin red tick (selected).",
  "Ribbons are a single flat red (no fade) means the gradient is ignored. Ribbons sit still means SVG move animation is ignored (the still frame can still look like the homepage). No red tick or no rounded bar means basic shapes failed. Blank means SVG images failed.",
)}

${mdImg(raycastHero(), "hero", 560)}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="Reference" text="raycast.com hero stripe" />
          <Detail.Metadata.TagList title="Paint">
            <Detail.Metadata.TagList.Item text="#ff5757" color="#ff5757" />
            <Detail.Metadata.TagList.Item text="#a1131a" color="#a1131a" />
          </Detail.Metadata.TagList>
        </Detail.Metadata>
      }
    />
  );
}
