# SVG Showcase for Raycast

A Raycast extension that shows what you can do with generated SVG inside a markdown Detail view. There is also a browser catalog that runs the same demos.

**Live catalog:** [luarmr.github.io/svg-showcase-for-raycast](https://luarmr.github.io/svg-showcase-for-raycast/)

Raycast 2 makes SVG images much easier to show than older versions. You write an SVG as text, encode it, and drop it into a markdown image. Older Raycast was pickier about these pictures. In version 2 they usually just work.

Use the web page as the "this should work" reference. If Raycast looks different, that feature is limited there, not a bug in the generators.

## What's inside

| Path | Role |
| --- | --- |
| `src/` | Raycast command (`SVG Showcase`). List plus one component per demo |
| `web/` | Browser catalog (GitHub Pages). Same menu, same drawings |
| `web/catalog-meta.json` | Shared titles, subtitles, tags, and How-page copy |

Demos include letters, colors, live graphs, a watch, SVG animation, parallax, fake 3D, a painted form, photo crop and spin, and tests of what the viewer can draw.

## Raycast

Needs [Node 22+](https://nodejs.org/) (see `.nvmrc`).

```bash
npm install
npm run dev
```

Then open **SVG Showcase** in Raycast.

```bash
npm run build   # package the extension
npm run lint
```

## Browser catalog

Served from `web/` (plain JS modules, no build step).

```bash
python3 -m http.server 8765 --directory web
```

Open http://127.0.0.1:8765/

GitHub Pages publishes that folder on every push to `main`.
