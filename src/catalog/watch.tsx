import { Detail } from "@raycast/api";
import { clockSvg } from "../art";
import { expect } from "../expect";
import { useSecond } from "../hooks";
import { mdImg } from "../svg-kit";

export function WatchStage() {
  const { now } = useSecond();
  const markdown = `# Watch

An analog face from the current time. Hands are lines at hour, minute, and second angles. The picture is rebuilt once a second. This is not SVG animation.

${expect(
  "A clock face whose second hand jumps every second, matching the time in the side panel. Hour and minute hands sit at the correct angles.",
  "No clock image at all means SVG images in markdown failed. Hands frozen while the side-panel time still ticks means Detail is not redrawing the image (cache). Hands in the wrong place is angle math, not a Raycast limit.",
)}

${mdImg(clockSvg(now), "watch", 220)}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="Time" text={now.toLocaleTimeString()} />
          <Detail.Metadata.Label
            title="Date"
            text={now.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}
          />
        </Detail.Metadata>
      }
    />
  );
}
