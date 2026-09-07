import {
  Action,
  ActionPanel,
  Detail,
  Form,
  Icon,
  Keyboard,
  environment,
  showHUD,
  showInFinder,
  useNavigation,
} from "@raycast/api";
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { useMemo, useState } from "react";
import { generateTestPng, mimeFromPath } from "./generate-png";
import { FONT, svg } from "./svg-kit";

const PASS = "#27ae60";
const FAIL = "#c0392b";
const label = environment.appearance === "dark" ? "#aaaaaa" : "#666666";

interface Probe {
  title: string;
  expectation: string;
  svg: string;
  width: number;
}

export interface EmbeddedImage {
  b64: string;
  mime: string;
  label: string;
}

const buildProbes = (embedded?: EmbeddedImage): Probe[] => [
  {
    title: "HTML inside SVG (foreignObject)",
    expectation:
      "Green bar with text means HTML inside the SVG is drawn. Red bar means it is not. Blank bar means the tag is parsed but its HTML is dropped.",
    width: 520,
    svg: svg(
      520,
      56,
      `<rect width="520" height="56" rx="8" fill="${FAIL}"/>
       <text x="260" y="34" text-anchor="middle" fill="white" font-size="15" ${FONT}>foreignObject NOT rendered</text>
       <foreignObject x="0" y="0" width="520" height="56">
         <div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;background:${PASS};border-radius:8px;color:white;font:15px -apple-system,Helvetica;text-align:center;line-height:56px;">foreignObject + HTML/CSS rendered</div>
       </foreignObject>`,
    ),
  },
  {
    title: "CSS style tag inside the SVG",
    expectation: "Green means the CSS class overrode the red fill. Red means the style tag is ignored.",
    width: 520,
    svg: svg(
      520,
      40,
      `<style>.probe { fill: ${PASS}; }</style>
       <rect class="probe" width="520" height="40" rx="8" fill="${FAIL}"/>
       <text x="260" y="26" text-anchor="middle" fill="white" font-size="14" ${FONT}>green = CSS applied, red = ignored</text>`,
    ),
  },
  {
    title: "Color fades (gradients)",
    expectation: "A smooth red-to-green sweep means fades work. Solid red means only the fallback color was used.",
    width: 520,
    svg: svg(
      520,
      32,
      `<defs><linearGradient id="g"><stop offset="0" stop-color="${FAIL}"/><stop offset="1" stop-color="${PASS}"/></linearGradient></defs>
       <rect width="520" height="32" rx="8" fill="url(#g) ${FAIL}"/>`,
    ),
  },
  {
    title: "SVG animation (animate tag)",
    expectation: "A moving dot means animation runs. A still dot on the left means the image was frozen once.",
    width: 520,
    svg: svg(
      520,
      40,
      `<line x1="10" y1="20" x2="510" y2="20" stroke="${label}" stroke-width="2" stroke-dasharray="4 4"/>
       <circle cy="20" r="9" fill="${PASS}"><animate attributeName="cx" from="15" to="505" dur="2s" repeatCount="indefinite"/></circle>`,
    ),
  },
  {
    title: "Remote image vs generated or dropped bytes",
    expectation:
      "Left stays red: Raycast never fetches a https image from inside the SVG. Right is a PNG made in TypeScript (or one you picked) and embedded in the file. Generate writes a PNG to your Desktop.",
    width: 420,
    svg: svg(
      420,
      72,
      `<rect width="200" height="72" rx="8" fill="${FAIL}"/>
       <image href="https://github.githubassets.com/favicons/favicon.png" x="68" y="4" width="64" height="64"/>
       <text x="100" y="66" text-anchor="middle" fill="white" font-size="10" ${FONT}>remote href</text>
       <rect x="220" width="200" height="72" rx="8" fill="${embedded ? PASS : FAIL}"/>
       ${
         embedded
           ? `<image href="data:${embedded.mime};base64,${embedded.b64}" x="288" y="4" width="64" height="64"/>
              <text x="320" y="66" text-anchor="middle" fill="white" font-size="10" ${FONT}>${embedded.label}</text>`
           : `<text x="320" y="40" text-anchor="middle" fill="white" font-size="11" ${FONT}>no image yet</text>`
       }`,
    ),
  },
  {
    title: "Crop and rotate a photo inside SVG",
    expectation:
      "If the embedded photo appears as a cropped hex or circle, crop and rotate on images work. A raw unclipped bitmap means those transforms on images are ignored.",
    width: 220,
    svg: embedded
      ? svg(
          220,
          140,
          `<defs><clipPath id="hexp"><polygon points="110,8 200,48 200,100 110,132 20,100 20,48"/></clipPath></defs>
           <rect width="220" height="140" fill="#111"/>
           <g clip-path="url(#hexp)">
             <image href="data:${embedded.mime};base64,${embedded.b64}" x="10" y="10" width="200" height="120" transform="rotate(-12 110 70)"/>
           </g>`,
        )
      : svg(220, 40, `<text x="10" y="24" ${FONT} fill="${label}">generate a PNG first</text>`),
  },
  {
    title: "Color filter on an embedded photo",
    expectation:
      "A hue-shifted, more saturated version of the PNG means filters apply to photos. The original colors mean filters do not touch rasters.",
    width: 200,
    svg: embedded
      ? svg(
          200,
          120,
          `<defs><filter id="hue"><feColorMatrix type="hueRotate" values="140"/><feColorMatrix type="saturate" values="1.8"/></filter></defs>
           <image href="data:${embedded.mime};base64,${embedded.b64}" x="0" y="0" width="200" height="120" filter="url(#hue)"/>`,
        )
      : svg(200, 40, `<text x="10" y="24" ${FONT} fill="${label}">generate a PNG first</text>`),
  },
  {
    title: "SVG inside SVG (nested image link)",
    expectation: "Green means one SVG can load another encoded SVG. Red means nested image links are blocked.",
    width: 200,
    svg: (() => {
      const inner = svg(100, 40, `<rect width="100" height="40" rx="6" fill="${PASS}"/>`);
      const uri = `data:image/svg+xml;base64,${Buffer.from(inner).toString("base64")}`;
      return svg(
        200,
        48,
        `<rect width="200" height="48" rx="8" fill="${FAIL}"/>
         <image href="${uri}" x="50" y="4" width="100" height="40"/>`,
      );
    })(),
  },
  {
    title: "Blur and drop shadow",
    expectation: "Sharp, blurred, and shadowed means filters work. Three identical dots means they were skipped.",
    width: 260,
    svg: svg(
      260,
      72,
      `<defs>
         <filter id="b"><feGaussianBlur stdDeviation="4"/></filter>
         <filter id="s" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="3" dy="3" stdDeviation="3" flood-color="black" flood-opacity="0.6"/></filter>
       </defs>
       <circle cx="40" cy="36" r="20" fill="${PASS}"/>
       <circle cx="130" cy="36" r="20" fill="${PASS}" filter="url(#b)"/>
       <circle cx="220" cy="36" r="20" fill="${PASS}" filter="url(#s)"/>`,
    ),
  },
  {
    title: "Crop to a shape",
    expectation: "A green circle means the square was cropped. A full square means crop is ignored.",
    width: 80,
    svg: svg(
      80,
      80,
      `<defs><clipPath id="c"><circle cx="40" cy="40" r="36"/></clipPath></defs>
       <rect width="80" height="80" fill="${PASS}" clip-path="url(#c)"/>`,
    ),
  },
  {
    title: "Type: weights, italics, spacing, emoji, text on a curve",
    expectation: "Check bold, italic, letter spacing, emoji, and text along an arc.",
    width: 520,
    svg: svg(
      520,
      100,
      `<text x="10" y="24" font-size="16" ${FONT} fill="${label}">
         <tspan font-weight="700">bold</tspan>
         <tspan dx="12" font-style="italic">italic</tspan>
         <tspan dx="12" letter-spacing="6">s p a c e d</tspan>
         <tspan dx="12">emoji: 🚀</tspan>
       </text>
       <defs><path id="arc" d="M 20 90 Q 260 30 500 90"/></defs>
       <text font-size="15" ${FONT} fill="${PASS}"><textPath href="#arc">this text should follow a curved path across the width of the image</textPath></text>`,
    ),
  },
  {
    title: "Reuse a defined shape",
    expectation: "Five green stars means referencing a defined shape works.",
    width: 240,
    svg: svg(
      240,
      40,
      `<defs><path id="star" d="M20 2 L25 15 L38 15 L28 24 L32 37 L20 29 L8 37 L12 24 L2 15 L15 15 Z" fill="${PASS}"/></defs>
       ${[0, 1, 2, 3, 4].map((i) => `<use href="#star" x="${i * 44}" y="0"/>`).join("")}`,
    ),
  },
  {
    title: "Dark mode CSS query",
    expectation: `Theme is "${environment.appearance}". Green means dark was detected. Red means light, or the query is ignored.`,
    width: 520,
    svg: svg(
      520,
      32,
      `<style>@media (prefers-color-scheme: dark) { .dm { fill: ${PASS}; } }</style>
       <rect class="dm" width="520" height="32" rx="8" fill="${FAIL}"/>
       <text x="260" y="21" text-anchor="middle" fill="white" font-size="13" ${FONT}>green = dark detected, red = light or query ignored</text>`,
    ),
  },
  {
    title: "Blend modes",
    expectation: "New colors where circles overlap means blend modes work. Flat overlaps means they are ignored.",
    width: 200,
    svg: svg(
      200,
      80,
      `<g style="isolation:isolate">
         <circle cx="70" cy="40" r="34" fill="#e74c3c" style="mix-blend-mode:screen"/>
         <circle cx="100" cy="40" r="34" fill="#27ae60" style="mix-blend-mode:screen"/>
         <circle cx="130" cy="40" r="34" fill="#2980b9" style="mix-blend-mode:screen"/>
       </g>`,
    ),
  },
];

function probeToMarkdown(probe: Probe, index: number): string {
  const uri = `data:image/svg+xml;base64,${Buffer.from(probe.svg).toString("base64")}`;
  return `## ${index + 1}. ${probe.title}

**Look for:** ${probe.expectation}

![probe-${index}-${probe.title}](${uri}?raycast-width=${probe.width})`;
}

function writePngToDesktop(png: Buffer): string {
  const file = join(homedir(), "Desktop", `raycast-svg-probe-${Date.now()}.png`);
  writeFileSync(file, png);
  return file;
}

export function LimitsLab() {
  const { push } = useNavigation();
  const [seed, setSeed] = useState(0);
  const [embedded, setEmbedded] = useState<EmbeddedImage>(() => ({
    b64: generateTestPng(0).toString("base64"),
    mime: "image/png",
    label: "generated PNG",
  }));

  const probes = useMemo(() => buildProbes(embedded), [embedded]);

  const markdown = `# What Raycast Can Draw

${probes.length} tests. Each image is the verdict: **green means that feature works, red means Raycast ignored it.**

**You should see:** a mix of green and red, matching the sentence under each heading.

**If this is missing:** a test that claims "green means X" is red. Do not rely on that feature in an extension. If every test is blank, SVG images in markdown are blocked and the rest of the catalog cannot work.

${probes.map(probeToMarkdown).join("\n\n")}`;

  return (
    <Detail
      markdown={markdown}
      actions={
        <ActionPanel>
          <Action
            title="Generate Test PNG"
            icon={Icon.Image}
            shortcut={{
              macOS: { modifiers: ["cmd"], key: "g" },
              Windows: { modifiers: ["ctrl"], key: "g" },
            }}
            onAction={async () => {
              const next = seed + 1;
              const png = generateTestPng(next);
              setSeed(next);
              setEmbedded({
                b64: png.toString("base64"),
                mime: "image/png",
                label: `generated #${next}`,
              });
              const file = writePngToDesktop(png);
              await showInFinder(file);
              await showHUD("Saved to Desktop");
            }}
          />
          <Action
            title="Embed Dropped Image"
            icon={Icon.Folder}
            shortcut={Keyboard.Shortcut.Common.Open}
            onAction={() => push(<PickImageForm onPick={setEmbedded} />)}
          />
          <Action
            title="Save Generated PNG"
            icon={Icon.Download}
            onAction={async () => {
              const file = writePngToDesktop(generateTestPng(seed));
              await showInFinder(file);
              await showHUD("Saved to Desktop");
            }}
          />
          <Action.CopyToClipboard title="Copy Raw Markdown" content={markdown} />
        </ActionPanel>
      }
    />
  );
}

export function PickImageForm({ onPick }: { onPick: (image: EmbeddedImage) => void }) {
  const { pop } = useNavigation();

  return (
    <Form
      actions={
        <ActionPanel>
          <Action.SubmitForm
            title="Embed Image"
            icon={Icon.Image}
            onSubmit={(values: { files: string[] }) => {
              const file = values.files?.[0];
              if (!file) return;
              onPick({
                b64: readFileSync(file).toString("base64"),
                mime: mimeFromPath(file),
                label: "dropped file",
              });
              pop();
            }}
          />
        </ActionPanel>
      }
    >
      <Form.FilePicker
        id="files"
        title="Image"
        allowMultipleSelection={false}
        canChooseDirectories={false}
        info="Pick or drop a PNG, JPEG, GIF, WebP, or SVG. The file bytes are embedded in the picture."
      />
    </Form>
  );
}
