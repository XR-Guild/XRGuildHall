// AltspaceVR export: takes the running, fully assembled world (window.__xrgh) and writes world-space GLBs by zone,
// one wall-collision GLB, four sky images and a layout file (spawn, seats, panels). Run by tools/altspace-export.mjs.
// Altspace loads these at run time with BS.GLTF, so materials are reduced to plain metal-rough or unlit.
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { arrivalSeats } from './arrival';
import { HALL, LIB, STAGE, SPAWN, DESK } from './site';
import { SEAT_TOP } from './seating';

type Any = any;
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const arr = (v: THREE.Vector3) => v.toArray().map(r3);
/** Share of the base colour that glows, so the Hall stays readable whatever ambient light the app gives a page-only world. */
const SELF_LIGHT = 0.32;

const SKIP = /^(Sky|Avatars|arrivalSeats|ArrivalColliders|Walkable|Seating\/hallSeats|ArrivalAdds)/;
const mats = new Map<string, THREE.Material>();

function flat(src: Any, glass: boolean, geo: THREE.BufferGeometry): THREE.Material | null {
  if (src.isShaderMaterial || src.isLineMaterial || src.isSpriteMaterial) return null;
  if (src.visible === false || src.colorWrite === false || (src.transparent && src.opacity < 0.02)) return null; // click targets
  const tinted = src.vertexColors && geo.getAttribute('color'), key = src.uuid + (tinted ? geo.uuid : '');
  const hit = mats.get(key); if (hit) return hit;
  const map = src.map ?? null;
  const common = { map, side: src.side === THREE.BackSide ? THREE.FrontSide : src.side, vertexColors: src.vertexColors, alphaTest: src.alphaTest, transparent: src.transparent && !src.alphaTest, opacity: src.opacity };
  const color = src.color.clone(); color.r = Math.min(1, color.r); color.g = Math.min(1, color.g); color.b = Math.min(1, color.b);
  let m: Any;
  if (src.isMeshBasicMaterial) m = new THREE.MeshBasicMaterial({ ...common, color });
  else {
    m = new THREE.MeshStandardMaterial({ ...common, color, normalMap: src.normalMap ?? null, roughness: Math.max(0.25, src.roughness), metalness: Math.min(0.35, src.metalness) });
    if (src.normalScale) m.normalScale.copy(src.normalScale);
    const lit = src.emissive && src.emissiveIntensity > 0 && src.emissive.r + src.emissive.g + src.emissive.b > 0.02;
    if (lit) { m.emissive.copy(src.emissive).multiplyScalar(Math.min(1, src.emissiveIntensity)); m.emissiveMap = src.emissiveMap ?? null; }
    else {
      // glow can't follow vertex colours, so it takes their average
      const avg = new THREE.Color(1, 1, 1);
      if (tinted) { avg.setRGB(0, 0, 0); for (let i = 0; i < tinted.count; i++) { avg.r += tinted.getX(i); avg.g += tinted.getY(i); avg.b += tinted.getZ(i); } avg.multiplyScalar(1 / tinted.count); }
      m.emissive.copy(color).multiply(avg).multiplyScalar(SELF_LIGHT * (tinted && !map ? 0.5 : 1)); m.emissiveMap = map;
    }
    if (glass) { m.transparent = true; m.opacity = Math.min(m.opacity, 0.4); }
  }
  m.name = src.name || `${src.type.replace('Mesh', '').replace('Material', '')}-${mats.size}`;
  mats.set(key, m); return m;
}

const geos = new Map<string, THREE.BufferGeometry>();
/** Plain float attributes only, with the texture's tiling baked into the UVs. */
function plain(g: THREE.BufferGeometry, map: THREE.Texture | null): THREE.BufferGeometry {
  if (map) map.updateMatrix();
  const id = map && !map.matrix.equals(new THREE.Matrix3()) ? map.matrix.elements.map(r3).join() : '';
  const uvName = map && map.channel === 1 ? 'uv1' : 'uv';
  const key = g.uuid + id + uvName, hit = geos.get(key); if (hit) return hit;
  const out = new THREE.BufferGeometry();
  const copy = (name: string, size: number, to = name) => {
    const a = g.getAttribute(name) as THREE.BufferAttribute; if (!a) return;
    const f = new Float32Array(a.count * size);
    for (let i = 0; i < a.count; i++) for (let k = 0; k < size; k++) f[i * size + k] = k < a.itemSize ? a.getComponent(i, k) : 1;
    out.setAttribute(to, new THREE.BufferAttribute(f, size));
  };
  copy('position', 3); copy('normal', 3); copy(uvName, 2, 'uv'); copy('color', 4);
  if (!out.getAttribute('normal')) out.computeVertexNormals();
  if (id && out.getAttribute('uv')) {
    const uv = out.getAttribute('uv'), v = new THREE.Vector2();
    for (let i = 0; i < uv.count; i++) { v.fromBufferAttribute(uv as Any, i).applyMatrix3(map!.matrix); uv.setXY(i, v.x, v.y); }
  }
  if (g.index) out.setIndex(Array.from(g.index.array));
  if (g.drawRange.count !== Infinity && out.index) out.setIndex(Array.from(g.index!.array).slice(g.drawRange.start, g.drawRange.start + g.drawRange.count));
  geos.set(key, out); return out;
}

/** The exporter would also write KHR_texture_transform; the tiling is in the UVs already. */
const texs = new Map<string, THREE.Texture>();
function untiled(t: THREE.Texture | null) {
  if (!t) return null;
  if (!texs.has(t.uuid)) { const c = t.clone(); c.offset.set(0, 0); c.repeat.set(1, 1); c.rotation = 0; c.center.set(0, 0); c.channel = 0; c.matrix.identity(); texs.set(t.uuid, c); }
  return texs.get(t.uuid)!;
}

export type Zone = 'hall' | 'library' | 'garden' | 'grounds';
function zoneFor(path: string, c: THREE.Vector3): Zone {
  if (/ArrivalArt\/(lawn|backdrop|blueridge|redwood|trees-merged)/.test(path)) return 'grounds';
  if (/hall-stone|GuildHall/.test(path) || Math.hypot(c.x - HALL.center.x, c.z - HALL.center.z) < 14.6) return 'hall';
  if (/library-fresco/.test(path) || Math.hypot(c.x - LIB.center.x, c.z - LIB.center.z) < 7.2) return 'library';
  return 'garden';
}

async function glb(root: THREE.Object3D) {
  const buf = await new GLTFExporter().parseAsync(root, { binary: true, onlyVisible: false, maxTextureSize: 1024 }) as ArrayBuffer;
  return buf;
}
export const toB64 = (buf: ArrayBuffer) => new Promise<string>(res => { const f = new FileReader(); f.onload = () => res((f.result as string).split(',')[1]); f.readAsDataURL(new Blob([buf])); });

export async function exportZones() {
  const { world } = (window as Any).__xrgh; const scene: THREE.Scene = world.scene;
  scene.updateMatrixWorld(true);
  const zones: Record<Zone, THREE.Group> = { hall: new THREE.Group(), library: new THREE.Group(), garden: new THREE.Group(), grounds: new THREE.Group() };
  const skipped: string[] = [];
  const shown = (o: THREE.Object3D | null) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const pathOf = (o: THREE.Object3D) => { const a: string[] = []; for (let p: THREE.Object3D | null = o; p && p !== scene; p = p.parent) a.unshift(p.name || p.type); return a.join('/'); };
  const cam = world.camera as THREE.Object3D;
  scene.traverse(o => {
    const m = o as Any; if (!m.isMesh || !shown(m)) return;
    let p: THREE.Object3D | null = m; while (p) { if (p === cam) return; p = p.parent; }
    const path = pathOf(m); if (SKIP.test(path) || !m.geometry?.attributes.position?.count) return;
    const glass = /LotusHeart/.test(m.name) || (m.material as Any).transmission > 0;
    const groups: { mat: Any; range?: [number, number] }[] = Array.isArray(m.material)
      ? m.geometry.groups.map((g: Any) => ({ mat: m.material[g.materialIndex], range: [g.start, g.count] })) : [{ mat: m.material }];
    for (const { mat, range } of groups) {
      const out = flat(mat, glass, m.geometry) as Any; if (!out) { skipped.push(path + ' ' + mat.type); continue; }
      let src: THREE.BufferGeometry = m.geometry;
      if (range && src.index) { src = src.clone(); src.setIndex(Array.from(m.geometry.index.array as ArrayLike<number>).slice(range[0], range[0] + range[1])); }
      const g = plain(src, mat.map ?? mat.normalMap ?? mat.emissiveMap ?? null);
      for (const k of ['map', 'normalMap', 'emissiveMap']) if (out[k]) out[k] = untiled(out[k]);
      const put = (mx: THREE.Matrix4, i = '') => {
        const n = new THREE.Mesh(g, out); n.name = (m.name || path.split('/').slice(-2)[0] || 'mesh') + i;
        n.matrixAutoUpdate = false; n.matrix.copy(mx); n.matrix.decompose(n.position, n.quaternion, n.scale);
        g.computeBoundingBox(); const c = g.boundingBox!.getCenter(new THREE.Vector3()).applyMatrix4(mx);
        // coplanar layers were split with polygon offsets, which glTF can't carry: move them a few millimetres instead
        if (/^ArrivalArt\/lawn/.test(path)) n.position.y -= 0.012;
        if (/guild-hall_Labradorite/.test(path)) n.position.y += 0.004;
        n.updateMatrix(); zones[zoneFor(path, c)].add(n);
      };
      if (m.isInstancedMesh) { const mx = new THREE.Matrix4(); for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, mx); if (Math.abs(mx.determinant()) > 1e-9) put(mx.clone().premultiply(m.matrixWorld), `-${i}`); } }
      else put(m.matrixWorld.clone());
    }
  });
  return { zones, skipped };
}

/** Walls, furniture and pool edge, merged. Floors are left out: the page lays a teleportable floor instead. */
export function exportWalls() {
  const { world } = (window as Any).__xrgh; const scene: THREE.Scene = world.scene;
  const pos: number[] = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
  const seen = new Set<string>(); const log: string[] = [];
  for (const rootName of ['ArrivalColliders', 'Walkable']) scene.getObjectByName(rootName)?.traverse(o => {
    const m = o as Any; if (!m.isMesh) return; let path = ''; for (let p: Any = m; p && p !== scene; p = p.parent) path = p.name + '/' + path;
    if (/lawn|hall-stage/.test(path)) return;
    const box = new THREE.Box3().setFromObject(m);
    const size = box.getSize(new THREE.Vector3());
    if (box.max.y < 0.3) { log.push(`floor skipped ${path} ${arr(size)}`); return; }
    // the round stage has its own steps in the page
    if (Math.hypot((box.min.x + box.max.x) / 2 - STAGE.center.x, (box.min.z + box.max.z) / 2 - STAGE.center.z) < 0.5 && box.max.y < 0.6) { log.push(`stage skipped ${path}`); return; }
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, P = g.getAttribute('position');
    for (let i = 0; i < P.count; i += 3) {
      a.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); b.fromBufferAttribute(P, i + 1).applyMatrix4(m.matrixWorld); c.fromBufferAttribute(P, i + 2).applyMatrix4(m.matrixWorld);
      if (Math.max(a.y, b.y, c.y) < 0.12) continue; // floor and base faces
      n.copy(b).sub(a).cross(c.clone().sub(a)); if (n.length() < 1e-7) continue;
      const key = [a, b, c].map(v => arr(v).join()).sort().join('|'); if (seen.has(key)) continue; seen.add(key);
      pos.push(...a.toArray(), ...b.toArray(), ...c.toArray());
    }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ name: 'collision', color: 0x888888, side: THREE.DoubleSide })); mesh.name = 'walls-sq-nonconvexcollider';
  const root = new THREE.Group(); root.name = 'guild-hall-walls'; root.add(mesh);
  return { root, log, triangles: pos.length / 9 };
}

export function layout() {
  const { world, seating } = (window as Any).__xrgh; const scene: THREE.Scene = world.scene;
  const seat = (s: Any) => [...arr(s.pos.clone().setY(s.pos.y + (s.top ?? SEAT_TOP))), r3(THREE.MathUtils.radToDeg(s.rotY))];
  const d = (from: THREE.Vector3, to: THREE.Vector3) => r3(THREE.MathUtils.radToDeg(Math.atan2(to.x - from.x, to.z - from.z)));
  const hall = [...seating.seats('hall')].sort((x: Any, y: Any) => x.pos.distanceTo(STAGE.center) - y.pos.distanceTo(STAGE.center));
  const panels: Any[] = [];
  for (const name of ['WelcomeDesk', 'Library']) scene.getObjectByName(name)?.traverse(o => {
    const m = o as Any; if (!m.isMesh || m.geometry.type !== 'PlaneGeometry') return;
    const q = m.getWorldQuaternion(new THREE.Quaternion()), p = m.getWorldPosition(new THREE.Vector3()), z = new THREE.Vector3(0, 0, 1).applyQuaternion(q), e = new THREE.Euler().setFromQuaternion(q, 'YXZ');
    panels.push({ in: name, pos: arr(p), yaw: r3(THREE.MathUtils.radToDeg(e.y)), pitch: r3(THREE.MathUtils.radToDeg(e.x)), normal: arr(z), size: [m.geometry.parameters.width, m.geometry.parameters.height] });
  });
  const st = (window as Any).__xrgh.media.screens.get('stage'); const sp = st.mesh.getWorldPosition(new THREE.Vector3());
  return {
    units: 'metres, glTF axes (+x east, +y up, -z north). In Altspace x is mirrored and yaw changes sign.',
    spawn: { pos: arr(SPAWN.pos), yaw: d(SPAWN.pos, SPAWN.look) }, stage: { pos: arr(STAGE.center), r: STAGE.r, h: STAGE.h }, desk: { pos: arr(DESK.pos) },
    library: arr(LIB.center), screen: { pos: arr(sp), w: r3(st.w), h: r3(st.h) }, panels,
    seats: { hall: hall.map(seat), library: seating.seats('library').map(seat), furniture: arrivalSeats(scene.getObjectByName('ArrivalArt')!).map(seat) },
  };
}

/** Equirectangular picture of one sky, seen from the middle of the world. */
export async function skyImage(id: string, w = 2048) {
  const { world, skies } = (window as Any).__xrgh; const r: THREE.WebGLRenderer = world.renderer, scene: THREE.Scene = world.scene;
  await skies.set(id);
  const hidden: THREE.Object3D[] = []; for (const o of scene.children) if (o.visible && o.name !== 'Sky') { hidden.push(o); o.visible = false; }
  const fog = scene.fog; scene.fog = null; const tm = r.toneMapping; r.toneMapping = THREE.NoToneMapping;
  const rt = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType }); const cc = new THREE.CubeCamera(0.05, 2000, rt); cc.position.set(12, 2, 0); scene.add(cc); cc.update(r, scene); cc.removeFromParent();
  for (const o of hidden) o.visible = true; scene.fog = fog;
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { c: { value: rt.texture } }, depthTest: false,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: 'varying vec2 v;uniform samplerCube c;void main(){float a=(v.x-.5)*6.2831853,b=(v.y-.5)*3.14159265;vec3 d=vec3(cos(a)*cos(b),sin(b),sin(a)*cos(b));vec3 k=textureCube(c,vec3(-d.x,d.yz)).rgb;gl_FragColor=vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),1.);}' }));
  const out = new THREE.WebGLRenderTarget(w, w / 2), s = new THREE.Scene(); s.add(q);
  const prev = r.getRenderTarget(); r.setRenderTarget(out); r.render(s, new THREE.Camera()); const px = new Uint8Array(w * w / 2 * 4); r.readRenderTargetPixels(out, 0, 0, w, w / 2, px); r.setRenderTarget(prev); r.toneMapping = tm;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = w / 2; const g = cv.getContext('2d')!, im = g.createImageData(w, w / 2);
  for (let y = 0; y < w / 2; y++) im.data.set(px.subarray((w / 2 - 1 - y) * w * 4, (w / 2 - y) * w * 4), y * w * 4);
  g.putImageData(im, 0, 0); rt.dispose(); out.dispose();
  return cv.toDataURL('image/jpeg', 0.9).split(',')[1];
}
/** Inward-facing sky sphere; u runs the same way as skyImage above. */
export async function skyGlb(b64: string) {
  const img = new Image(); img.src = 'data:image/jpeg;base64,' + b64; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d')!.drawImage(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const P: number[] = [], U: number[] = [], I: number[] = [], W = 48, H = 24, R = 650;
  for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) { const a = (x / W - 0.5) * 2 * Math.PI, b = (y / H - 0.5) * Math.PI; P.push(Math.cos(a) * Math.cos(b) * R, Math.sin(b) * R, Math.sin(a) * Math.cos(b) * R); U.push(x / W, y / H); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * (W + 1) + x; I.push(i, i + 1, i + W + 1, i + 1, i + W + 2, i + W + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
  // both sides, so the sky shows whichever way the app winds it
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ name: 'sky', map: t, side: THREE.DoubleSide })); m.name = 'sky'; const root = new THREE.Group(); root.name = 'sky'; root.add(m);
  return glb(root);
}
export { glb };
