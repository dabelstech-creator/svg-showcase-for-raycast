import { Detail } from "@raycast/api";
import { expect } from "../expect";
import { keycapsSvg } from "../scenes";
import { mdImg } from "../svg-kit";

export function KeysStage() {
  const markdown = `# Keycaps

Raycast is keyboard-first. These are fake keys: dark well, faded cap, label. The **K** key should press.

${expect(
  "Four keys on a black tray: Command, K, esc, return. K bobs down and up every 1.6s or so like a physical press. Caps have a slight top-to-bottom fade.",
  "K never moves means the key animation is ignored. All caps are one flat gray means the fade is ignored. Labels missing means text on rounded rects failed.",
)}

${mdImg(keycapsSvg(), "keys", 560)}
`;

  return <Detail markdown={markdown} />;
}
