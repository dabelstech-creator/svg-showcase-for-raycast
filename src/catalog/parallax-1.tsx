import { Detail, useNavigation } from "@raycast/api";
import { useState } from "react";
import { expect } from "../expect";
import { FALLBACK_PHOTO, photoActions, usePhoto } from "../hooks";
import { parallaxWorld, stockLabel } from "../scenes";
import { mdImg } from "../svg-kit";

export function ParallaxOneStage() {
  const { push } = useNavigation();
  const [index, setIndex] = useState(0);
  const [override, setOverride] = useState<string>();
  const { isLoading, photo, error } = usePhoto(index);
  const src = override ?? photo ?? FALLBACK_PHOTO;
  const usingFallback = !override && !photo;

  const markdown = `# Parallax 1

Full scene: stars, moon, optional photo, ridges, trees. Each layer is a tiled strip that slides at a different speed (48s down to 8s). One SVG, no timer.

${expect(
  "Stars crawl slowly, ridges and trees slide faster, a photo billboard crosses the mid-ground, the moon drifts a little. Layers must move at *different* speeds.",
  "The picture is a still landscape. SVG move animation is ignored. Use a 1s redraw (Watch or Graphs) if you need motion.",
)}

Photo: **${override ? "dropped file" : usingFallback ? `fallback badge${error ? ` (${error})` : ""}` : stockLabel(index)}**

${mdImg(parallaxWorld(src), "parallax-1", 560)}
`;

  return (
    <Detail
      isLoading={isLoading && !photo && !override}
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="How it moves" text="SVG animation" />
          <Detail.Metadata.Label title="Layers" text="5 speeds" />
          <Detail.Metadata.Label
            title="Photo"
            text={override ? "dropped" : usingFallback ? "fallback" : stockLabel(index)}
          />
        </Detail.Metadata>
      }
      actions={photoActions(index, setIndex, setOverride, push)}
    />
  );
}
