# XR Guild Hall for AltspaceVR

The V4 world (Evo's Arrival art, stained glass, benches, Library, garden) as a page-scripted AltspaceVR world. No Unity project is needed: Altspace runs `world/script.js`, which loads the GLBs in `models/`.

**Status: not yet run in AltspaceVR.** Tested only against `test/mock.html`, a small simulator of the parts of Altspace's `BS` API used here. Test in a Private world, on Quest and Windows, before opening it up.

| Folder | What |
|---|---|
| `world/` | `index.html` and `script.js`: add these on altvr.app (Edit world > Assets). Live in world 6443 since 2026-12-17 |
| `models/` | Zone GLBs, wall collision, four skies. Altspace won't host `.glb`, so they need a public https address, set as `CONFIG.models` at the top of `script.js` |
| `images/` | Card (16:9) and header (21:9), rendered from this build |
| `layout.json` | Spawn, seats, panels and screen, from the running V4 world |
| `test/` | `mock.html?qa=1` (with the dev server running) and `walk.mjs` (routes and walls) |

## First test
1. Make the world **Private**, starting from **No template**.
2. Put `models/` online, check `CONFIG.models`, upload the two files in `world/`.
3. Open `https://<address>.worldspace.host/?qa=1`. The log should show `[QA] PASS` for each model, then `[QA] DONE`.
4. Check: text on boards and panels reads the right way round; you can teleport on the floor, up the stage and down the colonnade; walls stop you; seats face the stage; brightness; frame rate on Quest.

If everything is mirrored or turned round, Altspace's glTF axes differ from the docs' description: `U()` in `script.js` is the one place that converts.

## Defaults
Teleport on. Grapple, flight, inventory spawning and browser streaming off. Megaphone for moderators only. Links ask before opening. The script collects and stores nothing. Microphone behaviour is Altspace's own, not set here.

## Differences from VIVERSE V4
Library search, timeline, news and the notice board are still pictures: the shelves open the website. No presets, screenshare, birds, seal hunt, grabbable devices or garden sound yet. The stage screen can play one `.mp4` or `.m3u8` (`CONFIG.stageVideo`). 100 of 200 bench seats are clickable (`CONFIG.hallSeats`), plus 15 in the Library and 33 on the furniture.

## Hosting
A first visit downloads the full set of models. raw.githubusercontent.com is fine for testing but rate-limited; use a proper host before an event.

## Rebuild
From `guild-hall-library/`:
```bash
npx vite --port 5199 &
CHROME=/path/to/chrome node tools/altspace-export.mjs altspace/raw     # if it stops on a Vite reload, run it again
npm i --no-save @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4 meshoptimizer sharp
node tools/altspace-optimize.mjs altspace/raw altspace/models
node altspace/test/walk.mjs altspace/models/walls.glb
```
Seat and panel positions are copied into `LAYOUT` in `script.js` from `layout.json`; update it if they move.

Art and design: Evo Heyning, XR Guild. MIT with attribution, see `NOTICE.md`.
