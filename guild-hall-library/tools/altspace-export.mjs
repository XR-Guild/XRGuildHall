// World -> AltspaceVR files. Usage (from guild-hall-library/): npx vite --port 5199 & then
//   CHROME=/path/to/chrome node tools/altspace-export.mjs [raw output folder]
import { chromium } from 'playwright';
import fs from 'node:fs';
const out = process.argv[2] ?? 'altspace/raw', url = process.env.URL_ ?? 'http://localhost:5199/';
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 480, height: 270 } });
p.on('pageerror', e => console.log('page error', e.message));
await p.goto(url, { waitUntil: 'commit' });
await p.waitForFunction(() => window.__xrgh, null, { timeout: 600000, polling: 500 });
await p.waitForTimeout(5000);
await p.evaluate(async () => { window.__xrgh.world.renderer.setAnimationLoop(null); window.__ax = await import('/src/altspace-export.ts'); });
const save = (n, s) => { fs.writeFileSync(`${out}/${n}`, Buffer.from(s, 'base64')); console.log(n, (fs.statSync(`${out}/${n}`).size / 1e6).toFixed(1) + ' MB'); };
fs.writeFileSync(`${out}/layout.json`, JSON.stringify(await p.evaluate(() => window.__ax.layout())));
const w = await p.evaluate(async () => { const x = window.__ax.exportWalls(); return { log: x.log, tri: x.triangles, d: await window.__ax.toB64(await window.__ax.glb(x.root)) }; });
console.log(w.log.join('\n'), 'wall triangles', w.tri); save('walls.glb', w.d);
console.log('not exported:', await p.evaluate(async () => { const z = await window.__ax.exportZones(); window.__z = z.zones; return [...new Set(z.skipped)]; }));
for (const z of ['hall', 'library', 'garden', 'grounds']) save(z + '.glb', await p.evaluate(async z => window.__ax.toB64(await window.__ax.glb(window.__z[z])), z));
for (const s of ['aurora', 'blue', 'meteors', 'sunset']) { const j = await p.evaluate(s => window.__ax.skyImage(s), s); save(`sky-${s}.jpg`, j); save(`sky-${s}.glb`, await p.evaluate(async j => window.__ax.toB64(await window.__ax.skyGlb(j)), j)); }
await b.close();
