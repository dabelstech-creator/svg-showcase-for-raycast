import { environment } from "@raycast/api";

const isDark = environment.appearance === "dark";

export const theme = {
  appearance: environment.appearance,
  isDark,
  text: isDark ? "#e8e8e8" : "#1a1a1a",
  muted: isDark ? "#8a8a8a" : "#767676",
  faint: isDark ? "#3a3a3a" : "#ececec",
  card: isDark ? "#242424" : "#f4f4f4",
  accent: "#ff6363",
  accent2: "#5b8def",
  accent3: "#3ecf8e",
  accent4: "#f5c542",
  accentSoft: isDark ? "rgba(255,99,99,0.16)" : "rgba(255,99,99,0.12)",
  track: isDark ? "#333333" : "#e4e4e4",
  cell: [
    isDark ? "#2a2a2a" : "#ebedf0",
    isDark ? "#4a2020" : "#ffd6d6",
    isDark ? "#8a3030" : "#ff9e9e",
    isDark ? "#c94848" : "#ff6363",
    "#ff3d3d",
  ],
};

export const FONT = `font-family="-apple-system, Helvetica, sans-serif"`;

export function svg(w: number, h: number, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
}

export function raster(href: string, extra: string): string {
  return `<image href="${href}" xlink:href="${href}" ${extra}/>`;
}

export function toUri(markup: string): string {
  return `data:image/svg+xml;base64,${Buffer.from(markup).toString("base64")}`;
}

export function mdImg(markup: string, alt: string, width: number): string {
  return `![${alt}](${toUri(markup)}?raycast-width=${width})`;
}
