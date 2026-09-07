import { Detail } from "@raycast/api";
import { expect } from "../expect";
import { trippyTunnel } from "../scenes";
import { mdImg } from "../svg-kit";

export function TrippyStage() {
  const markdown = `# Trippy

SVG animation on stroke dashes and rotation. One image, no timer.

${expect(
  "Concentric dashed rings spinning (some clockwise, some not) while the dashes crawl around each ring. A gold square outline rotates in the middle.",
  "A still bullseye. Neither the dash animation nor the rotate is running.",
)}

${mdImg(trippyTunnel(), "trippy", 560)}
`;
  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="How it moves" text="SVG animation" />
        </Detail.Metadata>
      }
    />
  );
}
