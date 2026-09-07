import { Detail, useNavigation } from "@raycast/api";
import { useState } from "react";
import { expect } from "../expect";
import { FALLBACK_PHOTO, photoActions, usePhoto } from "../hooks";
import { imagePortrait, stockLabel, stockPhotoUrl } from "../scenes";
import { mdImg } from "../svg-kit";

export function ImageStage() {
  const { push } = useNavigation();
  const [index, setIndex] = useState(0);
  const [override, setOverride] = useState<string>();
  const { isLoading, photo, error } = usePhoto(index);
  const src = override ?? photo ?? FALLBACK_PHOTO;
  const usingFallback = !override && !photo;

  const markdown = `# Image Lab

One photo, two views. Top is a normal markdown image (bytes loaded). Bottom is that same image *inside* SVG.

**${override ? "Your file" : usingFallback ? "Fallback badge" : stockLabel(index)}**${error && usingFallback ? ` (fetch failed: ${error})` : ""}

${expect(
  "Top: the photo (or the generated badge if fetch failed). Bottom: a faded copy on the left, and a **circle-cropped** copy on the right that slowly rotates.",
  "Top missing means fetch or drop failed. Bottom missing the photo but showing the frame means an image inside SVG is blocked. Photo shows as a rectangle (no circle) means crop is ignored. Photo is a still circle means rotate on the image is ignored.",
)}

![raw](${src}?raycast-width=240)

${mdImg(imagePortrait(src), "portrait", 380)}
`;

  return (
    <Detail
      isLoading={isLoading && !photo && !override}
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label
            title="Photo"
            text={override ? "dropped" : usingFallback ? "fallback" : stockLabel(index)}
          />
          <Detail.Metadata.Link title="Source" text={stockLabel(index)} target={stockPhotoUrl(index)} />
        </Detail.Metadata>
      }
      actions={photoActions(index, setIndex, setOverride, push)}
    />
  );
}
