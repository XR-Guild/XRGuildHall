// Shrinks the raw zone GLBs from altspace-export.mjs to plain, uncompressed-geometry GLBs Altspace can load on a Quest.
// Usage: npm i --no-save @gltf-transform/{core,extensions,functions}@4 meshoptimizer sharp; node tools/altspace-optimize.mjs <raw> <out>
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, join, flatten, simplifyPrimitive, palette } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs';
const [raw, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
// name -> share of triangles kept. Buildings keep their shape; scattered and generated props carry the savings.
const KEEP = [[/^planter_/, .15], [/fcc23d39/, .12], [/0afe2972/, .12], [/9c011463/, .25], [/1d5636ee/, .4], [/2deaa81a/, .7],
  [/^(flower|bloom|leaf|petal|stem)/i, .5], [/Bark/, .4], [/guild-hall_MeshStandardMaterial$/, .6], [/colonnade_/, .5], [/^library/, .5]];
const CAP = { garden: .5, library: .75 }; // a further squeeze on every mesh over 1,000 triangles in these zones
const FALLBACK = t => t > 6000 ? .45 : t > 2000 ? .6 : 1;
const tris = d => d.getRoot().listNodes().reduce((s, n) => s + (n.getMesh()?.listPrimitives().reduce((a, p) => a + (p.getIndices()?.getCount() ?? p.getAttribute('POSITION').getCount()) / 3, 0) ?? 0), 0);
const report = [];
for (const f of fs.readdirSync(raw).filter(f => f.endsWith('.glb'))) {
  const doc = await io.read(`${raw}/${f}`), before = tris(doc), root = doc.getRoot();
  if (!/^(sky|walls)/.test(f)) {
    await doc.transform(dedup(), weld());
    const done = new Set();
    for (const n of root.listNodes()) { const m = n.getMesh(); if (!m || done.has(m)) continue; done.add(m);
      for (const p of m.listPrimitives()) { const t = p.getIndices().getCount() / 3; const k = KEEP.find(([re]) => re.test(n.getName())); const ratio = (k && t > 800 ? k[1] : FALLBACK(t)) * (t > 1000 && !(k && k[1] < .2) ? CAP[f.split('.')[0]] ?? 1 : 1);
        if (ratio < 1) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio, error: k && k[1] < .2 ? .02 : f.startsWith('garden') ? .015 : .006, lockBorder: false }); } }
    await doc.transform(flatten(), palette({ min: 2, blockSize: 4 }), dedup(), join({ keepNamed: false, keepMeshes: false }), prune({ keepAttributes: false }), dedup());
  }
  for (const t of root.listTextures()) {
    const im = sharp(Buffer.from(t.getImage())), md = await im.metadata(); const users = t.listParents().filter(p => p.propertyType === 'Material');
    const alpha = users.some(m => m.getAlphaMode() !== 'OPAQUE' && m.getBaseColorTexture() === t), normal = users.some(m => m.getNormalTexture() === t);
    const max = f.startsWith('sky') ? 2048 : normal ? 512 : 1024; const k = Math.min(1, max / Math.max(md.width, md.height));
    const pot = v => 2 ** Math.round(Math.log2(Math.max(4, v * k)));
    let s = im.resize(pot(md.width), pot(md.height), { fit: 'fill' });
    t.setImage(await (normal ? s.flatten({ background: '#8080ff' }).png({ compressionLevel: 9 }) : alpha ? s.png({ palette: true, quality: 90 }) : s.flatten({ background: '#000' }).jpeg({ quality: 84, mozjpeg: true })).toBuffer()).setMimeType(alpha || normal ? 'image/png' : 'image/jpeg');
  }
  await io.write(`${out}/${f}`, doc);
  let px = 0; for (const t of root.listTextures()) { const s = t.getSize(); px += s[0] * s[1]; }
  report.push({ file: f, MB: +(fs.statSync(`${out}/${f}`).size / 1e6).toFixed(2), trisBefore: Math.round(before), tris: Math.round(tris(doc)), drawCalls: root.listNodes().reduce((s, n) => s + (n.getMesh()?.listPrimitives().length ?? 0), 0), materials: root.listMaterials().length, textures: root.listTextures().length, gpuMB_rgba: Math.round(px * 4 * 1.33 / 1e6), ext: root.listExtensionsUsed().map(e => e.extensionName).join() });
}
console.table(report); fs.writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
