import { crc32, deflateSync } from "node:zlib";

function chunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([length, typeBuf, data, crc]);
}

// Tiny RGB PNG encoder. No canvas, no network, no dropped file.
// seed tweaks the hue so "Regenerate" produces a visibly different badge.
export function generateTestPng(seed = 0, size = 64): Buffer {
  const hue = ((seed * 47) % 360) / 360;
  const [fr, fg, fb] = hslToRgb(hue, 0.65, 0.42);
  const pixels = Buffer.alloc(size * (1 + size * 3));
  const cx = (size - 1) / 2;
  const innerR2 = (size * 0.28) ** 2;
  const ringR2 = (size * 0.42) ** 2;

  for (let y = 0; y < size; y++) {
    const row = y * (1 + size * 3);
    pixels[row] = 0;
    for (let x = 0; x < size; x++) {
      const dx = x - cx;
      const dy = y - cx;
      const d2 = dx * dx + dy * dy;
      const i = row + 1 + x * 3;
      if (d2 < innerR2) {
        pixels[i] = 255;
        pixels[i + 1] = 255;
        pixels[i + 2] = 255;
      } else if (d2 < ringR2) {
        pixels[i] = fr;
        pixels[i + 1] = fg;
        pixels[i + 2] = fb;
      } else {
        pixels[i] = 0x1e;
        pixels[i + 1] = 0x1e;
        pixels[i + 2] = 0x1e;
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(pixels)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  ];
}

export function mimeFromPath(filePath: string): string {
  const ext = filePath.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "gif":
      return "image/gif";
    case "webp":
      return "image/webp";
    case "svg":
      return "image/svg+xml";
    default:
      return "image/png";
  }
}
