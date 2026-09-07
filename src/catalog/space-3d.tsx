import { Detail } from "@raycast/api";
import { expect } from "../expect";
import { useSecond } from "../hooks";
import { cube3dSvg, isoCitySvg, orbit3dSvg } from "../scenes";
import { mdImg } from "../svg-kit";

export function SpaceStage() {
  const { now } = useSecond();
  const t = now.getTime() / 1000;
  const markdown = `# Fake 3D

SVG has no camera. We rotate points in TypeScript, flatten them to 2D, and draw polygons. Same trick as a clock: the picture is rebuilt (here every second).

${expect(
  "A colored cube that changes pose each second, a bobbing isometric city (SVG animation), and an orbit of dots whose size comes from depth.",
  "Cube and orbit frozen on one pose means the 1s redraw is cached (same as Watch). City still, cube moving means SVG move animation is ignored. Flat rectangles with no overlap order means the draw order failed, not Raycast.",
)}

${mdImg(cube3dSvg(t), `cube-${now.getSeconds()}`, 420)}

${mdImg(isoCitySvg(), "iso", 420)}

${mdImg(orbit3dSvg(t), `orbit-${now.getSeconds()}`, 420)}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="How it moves" text="project + redraw each second, city uses SVG animation" />
        </Detail.Metadata>
      }
    />
  );
}
