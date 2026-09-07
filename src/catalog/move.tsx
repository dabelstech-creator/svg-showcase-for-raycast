import { Detail } from "@raycast/api";
import { expect } from "../expect";
import { anatomyBounce, anatomySlide, anatomySpin } from "../scenes";
import { mdImg } from "../svg-kit";

export function MoveStage() {
  const markdown = `# How Things Move

One shape, one SVG animation tag. If these move, every parallax layer is just this stacked.

The moving node is a group. The animation is a child:

\`\`\`
<g>
  <rect …/>
  <animateTransform
    attributeName="transform"
    type="translate"
    from="40 64" to="560 64"
    dur="4s"
    repeatCount="indefinite"/>
</g>
\`\`\`

## Slide

${expect(
  "A red tile marked **A** travels left to right along the track, then jumps back and repeats (about 4s).",
  "A sits still on the left. Move animation is ignored.",
)}

${mdImg(anatomySlide(), "slide", 560)}

## Spin

${expect(
  "The blue disc rotates around its center. The gold tab is the hand. It should go full circle every 6s or so.",
  "Disc and tab are frozen. Rotate animation is ignored.",
)}

${mdImg(anatomySpin(), "spin", 560)}

## Bounce

${expect(
  "A green **B** drops onto the pad and pops back up, looping (about 1.4s). The path is a list of positions, not a single from/to.",
  "B hangs in the air or on the pad and never moves. The values list is ignored.",
)}

${mdImg(anatomyBounce(), "bounce", 560)}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="How it moves" text="SVG animation" />
          <Detail.Metadata.TagList title="Types">
            <Detail.Metadata.TagList.Item text="translate" color="#ff6363" />
            <Detail.Metadata.TagList.Item text="rotate" color="#5b8def" />
            <Detail.Metadata.TagList.Item text="values" color="#3ecf8e" />
          </Detail.Metadata.TagList>
        </Detail.Metadata>
      }
    />
  );
}
