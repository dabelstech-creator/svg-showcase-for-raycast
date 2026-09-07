import { Detail } from "@raycast/api";
import { expect } from "../expect";
import { useSecond } from "../hooks";
import { colorField, colorOrbs } from "../scenes";
import { mdImg } from "../svg-kit";

export function ColorMotionStage() {
  const { tick } = useSecond();
  const markdown = `# Color Motion

Two ways to change color. **Orbs** use an SVG animation tag on fill. One picture, no timer. **Field** is a grid of colors redrawn once a second.

## Orbs

${expect(
  "Seven circles cycling red to gold to green to blue to purple, each on its own clock so they fall out of sync.",
  "Seven circles stuck on their first color. SVG fill animation is ignored. Use the field below (redraw) if you need shifting color.",
)}

${mdImg(colorOrbs(), "orbs", 560)}

## Field

${expect(
  "A grid of many hues that ripples, and the whole palette slides every second.",
  "A frozen mosaic. Detail is not swapping the image each second (same cache issue as Watch). Still colors, just not moving.",
)}

${mdImg(colorField(tick), `field-${tick}`, 560)}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="Tick" text={String(tick)} />
          <Detail.Metadata.TagList title="How it moves">
            <Detail.Metadata.TagList.Item text="SVG fill animation" color="#9b59b6" />
            <Detail.Metadata.TagList.Item text="Redraw each second" color="#ff6363" />
          </Detail.Metadata.TagList>
        </Detail.Metadata>
      }
    />
  );
}
