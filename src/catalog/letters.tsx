import { Detail } from "@raycast/api";
import { alphabetSvg, curvedTypeSvg, letterAvatarsSvg, typeSpecimenSvg } from "../art";
import { expect } from "../expect";
import { mdImg } from "../svg-kit";

export function LettersStage() {
  const markdown = `# Letters

SVG text is how you style letters in ways markdown cannot. The font is the system UI font.

## Specimen

${expect(
  "A huge **Aa**, then Regular / **Bold** / *Italic* looking different, then wide-spaced S P A C E D, then four colored words on the right.",
  "Bold looks like regular (font-weight ignored). Italic looks upright (font-style ignored). SPACED is tight (letter-spacing ignored). Words are all the same gray (text fill dropped).",
)}

${mdImg(typeSpecimenSvg(), "specimen", 520)}

## Letter avatars

${expect(
  "Eight rounded squares, A-H, each a different fill, white letter centered.",
  "Letters missing but squares present means text inside SVG failed. Squares missing means basic shapes failed (everything else will too).",
)}

${mdImg(letterAvatarsSvg(), "avatars", 480)}

## Alphabet

${expect(
  "A-Z in one centered row on a card.",
  "Empty card, or the letters as markdown text above the image instead of inside it.",
)}

${mdImg(alphabetSvg(), "alpha", 520)}

## Text on a curve

${expect(
  "A sentence of letters sitting on an upward curve, in accent red.",
  "The sentence is a straight line, or the card is blank. Text on a path is not supported. Keep type on a baseline.",
)}

${mdImg(curvedTypeSvg(), "curve", 520)}
`;

  return <Detail markdown={markdown} />;
}
