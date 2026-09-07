import { Action, ActionPanel, Detail, Keyboard } from "@raycast/api";
import { useEffect, useState } from "react";
import {
  barChartSvg,
  donutSvg,
  equalizerSvg,
  heatmapSvg,
  makeHeatmapData,
  makeSeries,
  randomWalkNext,
  ringsRowSvg,
  sparklineSvg,
} from "../art";
import { expect } from "../expect";
import { useSecond } from "../hooks";
import { mdImg, theme } from "../svg-kit";

export function GraphsStage() {
  const { tick } = useSecond();
  const [series, setSeries] = useState(() => makeSeries());
  const [heatmap, setHeatmap] = useState(makeHeatmapData);
  const [cpu, setCpu] = useState(42);
  const [mem, setMem] = useState(61);
  const [disk, setDisk] = useState(28);

  useEffect(() => {
    setSeries((prev) => [...prev.slice(1), randomWalkNext(prev[prev.length - 1])]);
    setCpu((v) => Math.max(8, Math.min(96, v + (Math.random() - 0.5) * 10)));
    setMem((v) => Math.max(20, Math.min(92, v + (Math.random() - 0.4) * 6)));
    setDisk((v) => Math.max(10, Math.min(80, v + (Math.random() - 0.55) * 3)));
  }, [tick]);

  const last = series[series.length - 1];
  const markdown = `# Graphs

Live numbers. Each chart is a new SVG every second (same trick as the watch).

## Rings and sparkline

Current sample **${last.toFixed(1)}**.

${expect(
  "Three rings whose arcs and % labels change every second. A sparkline that shifts left and gets a new point on the right, with a number on the tip.",
  "Rings stuck at one % while the side-panel numbers change means the image is cached. Full circles with no gap means the dash trick is ignored. No line, only dots or labels, means the polyline was dropped.",
)}

${mdImg(
  ringsRowSvg([
    { percent: cpu, label: "CPU", color: theme.accent },
    { percent: mem, label: "Memory", color: theme.accent2 },
    { percent: disk, label: "Disk", color: theme.accent3 },
  ]),
  "rings",
  420,
)}

${mdImg(sparklineSvg(series), "sparkline", 520)}

## Equalizer

${expect(
  "Sixteen vertical bars of mixed red, blue, and green whose heights change every second, like a music meter.",
  "Bars stay the same height forever. The redraw is cached, or bar height is baked and not updating.",
)}

${mdImg(equalizerSvg(tick), "eq", 520)}

## Heatmap

26 by 7. Refresh reshuffles.

${expect(
  "A GitHub-style grid of rounded squares in five reds. Press Refresh and the pattern must change.",
  "Grid does not change on Refresh means the markdown image was not replaced. All cells one color means fill values collapsed.",
)}

${mdImg(heatmapSvg(heatmap), "heatmap", 460)}

## Bar and donut

${expect(
  "Horizontal bars of different lengths with labels, and a donut of four colored arcs with a legend. Still is fine. These do not animate.",
  "Bars are empty tracks only means the filled rect is missing. Donut is one solid ring (or invisible) means dashed-circle arcs are unsupported.",
)}

${mdImg(
  barChartSvg([
    { label: "SVG", value: 92, color: theme.accent },
    { label: "PNG", value: 74, color: theme.accent2 },
    { label: "MD", value: 61, color: theme.accent3 },
    { label: "HTML", value: 12, color: theme.accent4 },
  ]),
  "bars",
  520,
)}

${mdImg(
  donutSvg([
    { label: "Draw", value: 40, color: theme.accent },
    { label: "Embed", value: 25, color: theme.accent2 },
    { label: "Theme", value: 20, color: theme.accent3 },
    { label: "Actions", value: 15, color: theme.accent4 },
  ]),
  "donut",
  320,
)}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="CPU" text={`${Math.round(cpu)}%`} />
          <Detail.Metadata.Label title="Memory" text={`${Math.round(mem)}%`} />
          <Detail.Metadata.Label title="Disk" text={`${Math.round(disk)}%`} />
        </Detail.Metadata>
      }
      actions={
        <ActionPanel>
          <Action
            title="Regenerate Heatmap"
            shortcut={Keyboard.Shortcut.Common.Refresh}
            onAction={() => setHeatmap(makeHeatmapData())}
          />
        </ActionPanel>
      }
    />
  );
}
