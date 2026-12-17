// XR Guild Hall for AltspaceVR. Art and design: Evo Heyning, XR Guild (MIT with attribution, see NOTICE.md).
// Generated layout comes from tools/altspace-export.mjs; positions are glTF metres and U() turns them into Altspace's axes.

// ---- settings to edit ----
const CONFIG = {
  // Folder that serves hall.glb, library.glb, garden.glb, grounds.glb, walls.glb and the sky-*.glb files. Must be https and end with "/".
  models: "https://raw.githubusercontent.com/XR-Guild/XRGuildHall/altspace/guild-hall-library/altspace/models/",
  sky: "aurora",          // aurora, blue, meteors or sunset: the sky each visitor starts with
  hallSeats: 100,         // clickable bench seats nearest the stage (the benches hold 200)
  stageVideo: "",         // optional https .mp4 or .m3u8 for the stage screen; empty shows the XR Guild slide
  arcadeUrl: "",          // optional https://<address>.worldspace.host for a portal to Evo's Arcade; empty leaves it out
};
const LINKS = {
  home: "https://www.xrguild.org", join: "https://www.xrguild.org/join", events: "https://www.xrguild.org/calendar",
  principles: "https://www.xrguild.org/principles", library: "https://library.xrguild.org",
};
const LAYOUT = {"spawn":{"pos":[8.09,0,5.878],"yaw":-149.76},"stage":{"pos":[0,0,-9.4],"r":3.2,"h":0.45},"library":[37.5,0,-6],"screen":{"pos":[0,4.95,-12.695],"w":9.12,"h":5.13},"panels":[{"in":"WelcomeDesk","pos":[1.115,0.6,11.452],"yaw":151.662,"pitch":0,"normal":[0.475,0,-0.88],"size":[1.18,0.29]},{"in":"WelcomeDesk","pos":[0.752,1.78,12.126],"yaw":151.662,"pitch":0,"normal":[0.475,0,-0.88],"size":[1.5,1.2]},{"in":"Library","pos":[42.722,1.65,-9.015],"yaw":-60,"pitch":0,"normal":[-0.866,0,0.5],"size":[1.25,1.66]},{"in":"Library","pos":[43.53,1.65,-6],"yaw":-90,"pitch":0,"normal":[-1,0,0],"size":[2.2,1.35]},{"in":"Library","pos":[42.722,1.65,-2.985],"yaw":-120,"pitch":0,"normal":[-0.866,0,-0.5],"size":[1.25,1.66]}],"seats":{"hall":[[-5.156,0.52,-7.215,112.963],[-1.542,0.52,-4.017,164.012],[4.498,0.52,-6.065,-126.556],[-5.497,0.52,-8.332,100.993],[-5.356,0.52,-7.765,106.978],[-4.9,0.52,-6.689,118.949],[-2.64,0.52,-4.461,151.871],[-2.103,0.52,-4.21,157.941],[2.175,0.52,-4.239,-157.15],[4.126,0.52,-5.614,-132.542],[4.822,0.52,-6.552,-120.571],[5.092,0.52,-7.07,-114.586],[1.041,0.52,-3.898,-169.291],[1.617,0.52,-4.038,-163.221],[-6.478,0.52,-7.024,110.144],[-5.041,0.52,-4.688,133.069],[-1.834,0.52,-2.748,164.584],[1.612,0.52,-2.691,-166.486],[2.721,0.52,-3.059,-156.77],[5.324,0.52,-5.011,-129.501],[5.677,0.52,-5.478,-124.643],[6.417,0.52,-6.863,-111.572],[-6.786,0.52,-8.151,100.429],[-6.253,0.52,-6.484,115.002],[-5.773,0.52,-5.62,123.216],[-5.427,0.52,-5.138,128.143],[1.039,0.52,-2.579,-171.343],[2.175,0.52,-2.852,-161.628],[6.611,0.52,-7.424,-106.645],[-6.656,0.52,-7.581,105.287],[-3.449,0.52,-3.424,150.011],[-2.93,0.52,-3.153,154.869],[-2.391,0.52,-2.927,159.726],[4.933,0.52,-4.576,-134.359],[5.988,0.52,-5.972,-119.785],[6.756,0.52,-7.999,-101.718],[2.186,0.52,-1.497,-164.541],[-8.074,0.52,-7.97,100.044],[-7.952,0.52,-7.398,104.131],[-7.789,0.52,-6.836,108.219],[-7.586,0.52,-6.288,112.306],[-7.159,0.52,-5.401,119.189],[-6.855,0.52,-4.901,123.277],[-6.517,0.52,-4.424,127.364],[-6.146,0.52,-3.972,131.452],[-4.251,0.52,-2.388,148.77],[-3.211,0.52,-1.855,156.945],[-2.665,0.52,-1.645,161.033],[1.04,0.52,-1.266,-172.716],[1.617,0.52,-1.361,-168.628],[2.744,0.52,-1.673,-160.453],[5.737,0.52,-3.541,-135.599],[6.14,0.52,-3.965,-131.512],[6.512,0.52,-4.417,-127.424],[6.851,0.52,-4.894,-123.337],[7.341,0.52,-5.747,-116.454],[7.583,0.52,-6.28,-112.367],[7.786,0.52,-6.828,-108.279],[7.95,0.52,-7.39,-104.191],[-3.741,0.52,-2.103,152.858],[-9.362,0.52,-7.789,99.764],[-9.245,0.52,-7.216,103.292],[-9.094,0.52,-6.651,106.821],[-8.907,0.52,-6.097,110.349],[-8.517,0.52,-5.192,116.289],[-8.242,0.52,-4.676,119.818],[-7.936,0.52,-4.178,123.346],[-7.6,0.52,-3.699,126.874],[-5.053,0.52,-1.355,147.869],[-4.548,0.52,-1.059,151.397],[-4.026,0.52,-0.795,154.926],[-3.489,0.52,-0.564,158.454],[-2.552,0.52,-0.249,164.42],[-1.392,0.52,-0.002,171.577],[1.04,0.52,0.043,-173.713],[1.62,0.52,-0.039,-170.184],[2.193,0.52,-0.156,-166.656],[2.757,0.52,-0.309,-163.128],[3.687,0.52,-0.645,-157.162],[4.226,0.52,-0.892,-153.584],[4.749,0.52,-1.172,-150.005],[6.539,0.52,-2.509,-136.5],[6.951,0.52,-2.924,-132.972],[7.336,0.52,-3.364,-129.444],[7.694,0.52,-3.827,-125.916],[8.229,0.52,-4.654,-119.975],[8.506,0.52,-5.169,-116.447],[8.75,0.52,-5.7,-112.919],[8.961,0.52,-6.246,-109.39],[-1.975,0.52,-0.108,167.998],[-5.853,0.52,-0.323,147.185],[-2.827,0.52,1.023,164.825],[9.67,0.52,-4.591,-116.441],[-10.386,0.52,-6.438,105.918],[-10.21,0.52,-5.88,109.021],[-10.005,0.52,-5.332,112.125],[-9.77,0.52,-4.797,115.229],[-9.31,0.52,-3.926,120.454],[-9,0.52,-3.43,123.558],[-8.664,0.52,-2.952,126.661],[-8.302,0.52,-2.492,129.765],[-5.353,0.52,-0.02,150.288],[-4.837,0.52,0.256,153.392],[-4.307,0.52,0.504,156.495],[-3.387,0.52,0.855,161.721],[-2.259,0.52,1.161,167.928],[-1.684,0.52,1.268,171.032],[1.041,0.52,1.35,-174.469],[1.621,0.52,1.278,-171.366],[2.197,0.52,1.174,-168.262],[2.766,0.52,1.04,-165.159],[3.706,0.52,0.744,-159.933],[4.249,0.52,0.529,-156.83],[4.781,0.52,0.284,-153.726],[5.298,0.52,0.011,-150.623],[7.34,0.52,-1.478,-137.185],[7.758,0.52,-1.887,-134.081],[8.154,0.52,-2.318,-130.978],[8.525,0.52,-2.77,-127.874],[9.094,0.52,-3.574,-122.649],[9.396,0.52,-4.074,-119.545],[9.916,0.52,-5.122,-113.338],[-11.205,0.52,-4.834,112.17],[-10.972,0.52,-4.298,114.94],[-2.53,0.52,2.433,167.932],[1.623,0.52,2.591,-172.293],[2.773,0.52,2.378,-166.753],[4.273,0.52,1.92,-159.319],[9.536,0.52,-1.952,-127.991],[10.42,0.52,-3.248,-120.557],[10.965,0.52,-4.283,-115.017],[-9.546,0.52,-1.965,127.915],[-9.176,0.52,-1.512,130.685],[-8.784,0.52,-1.078,133.455],[-6.652,0.52,0.707,146.648],[-6.156,0.52,1.017,149.418],[-5.122,0.52,1.563,154.958],[-4.213,0.52,1.943,159.622],[-3.66,0.52,2.133,162.392],[-3.099,0.52,2.297,165.162],[1.041,0.52,2.655,-175.064],[2.2,0.52,2.498,-169.523],[3.721,0.52,2.114,-162.089],[4.815,0.52,1.701,-156.549],[5.346,0.52,1.455,-153.779],[9.165,0.52,-1.5,-130.761],[10.705,0.52,-3.759,-117.787],[-10.712,0.52,-3.774,117.71],[-10.428,0.52,-3.262,120.48],[-9.894,0.52,-2.435,125.144],[-5.646,0.52,1.302,152.188],[8.359,0.52,-0.652,-136.301],[8.772,0.52,-1.066,-133.531],[10.11,0.52,-2.752,-123.327],[-11.487,0.52,-2.5,120.993],[-5.933,0.52,2.615,153.719],[-11.777,0.52,-3.008,118.492],[-11.175,0.52,-2.005,123.494],[-10.841,0.52,-1.524,125.996],[-10.234,0.52,-0.75,130.207],[-9.846,0.52,-0.311,132.709],[-9.44,0.52,0.11,135.21],[-9.016,0.52,0.513,137.712],[-7.451,0.52,1.737,146.215],[-6.958,0.52,2.052,148.716],[-6.452,0.52,2.344,151.217],[-5.035,0.52,3.018,157.93],[-3.933,0.52,3.41,162.933],[-3.37,0.52,3.569,165.434],[-2.404,0.52,3.783,169.664],[-1.818,0.52,3.876,172.201],[1.041,0.52,3.959,-175.542],[1.624,0.52,3.901,-173.041],[2.202,0.52,3.818,-170.54],[2.777,0.52,3.709,-168.038],[3.732,0.52,3.47,-163.827],[4.291,0.52,3.295,-161.325],[4.841,0.52,3.095,-158.824],[5.381,0.52,2.872,-156.323],[6.272,0.52,2.442,-152.093],[6.79,0.52,2.153,-149.556],[7.294,0.52,1.841,-147.019],[-4.488,0.52,3.226,160.432],[-1.229,0.52,3.944,174.738],[-4.762,0.52,4.507,161.098],[-12.061,0.52,-0.997,124.865],[-11.718,0.52,-0.524,127.145],[-11.355,0.52,-0.065,129.425],[-10.975,0.52,0.38,131.705],[-8.25,0.52,2.766,145.858],[-7.76,0.52,3.085,148.138],[-7.257,0.52,3.384,150.419],[-5.853,0.52,4.085,156.538],[-5.312,0.52,4.307,158.818],[-4.205,0.52,4.686,163.378],[-3.252,0.52,4.936,167.218],[-2.679,0.52,5.054,169.498],[-2.102,0.52,5.149,171.778],[-1.522,0.52,5.221,174.058],[-6.742,0.52,3.663,152.699]],"library":[[37.967,0.52,-8.303,-11.459],[38.863,0.52,-7.914,-35.459],[39.524,0.52,-7.194,-59.459],[39.835,0.52,-6.268,-83.459],[39.742,0.52,-5.295,-107.459],[39.261,0.52,-4.444,-131.459],[38.476,0.52,-3.862,-155.459],[37.522,0.52,-3.65,-179.459],[36.564,0.52,-3.844,156.541],[35.769,0.52,-4.411,132.541],[35.272,0.52,-5.253,108.541],[35.161,0.52,-6.224,84.541],[35.454,0.52,-7.156,60.541],[36.101,0.52,-7.888,36.541],[36.99,0.52,-8.294,12.541]],"furniture":[[-4.932,0.444,9.677,234.999],[-4.646,0.412,9.268,234.999],[-4.359,0.446,8.859,234.999],[3.485,0.444,10.882,139.607],[3.865,0.412,11.206,139.607],[4.246,0.446,11.53,139.607],[-1.902,0.815,-8.213,48],[-1.041,0.815,-8.839,24],[0,0.815,-9.06,0],[1.041,0.815,-8.839,-24],[1.902,0.815,-8.213,-48],[5.613,0.454,8.788,-62.37],[5.827,0.454,9.197,-62.37],[-6.389,0.454,9.527,144.999],[-6.767,0.454,9.262,144.999],[5.874,0.455,10.951,-144.999],[5.496,0.456,11.216,-144.999],[-7.238,0.455,8.014,54.993],[-6.972,0.456,7.636,54.993],[-12.5,0.284,-47.787,0],[-11.667,0.286,-47.787,0],[-12.5,0.284,-46.421,180],[-11.667,0.284,-46.421,180],[30.228,0.429,11.771,-48.952],[30.563,0.429,12.156,-48.952],[30.898,0.429,12.541,-48.952],[19.772,0.429,22.229,131.057],[19.437,0.429,21.844,131.057],[19.102,0.429,21.459,131.057],[-20.373,0.311,-48.285,0],[-19.54,0.313,-48.285,0],[-20.373,0.311,-46.919,180],[-19.54,0.311,-46.919,180]]}};

// ---- helpers ----
const V3 = (x, y, z) => new BS.Vector3(x, y, z);
const U = p => V3(-p[0], p[1], p[2]);
const yawTo = (from, to) => Math.atan2(-(to[0] - from[0]), to[2] - from[2]) * 180 / Math.PI;
const rgba = (hex, a = 1) => { const n = parseInt(hex.slice(1), 16); return new BS.Vector4((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, a); };
const INK = { panel: "#0d1f24", button: "#17414a", gold: "#e2bd6b", text: "#f4ead2" };
const QA = new URLSearchParams(location.search).has("qa");
const qa = (name, ok, detail = "") => { if (QA) console.log(`[QA] ${ok ? "PASS" : "FAIL"} ${name} ${detail}`); };
if (QA) {
  window.addEventListener("error", e => console.error(`[QA] ERROR ${e.message} (${e.lineno})`));
  window.addEventListener("unhandledrejection", e => console.error(`[QA] ERROR ${e.reason}`));
}
async function make(name, at, yaw = 0, extra = {}) {
  const o = new BS.GameObject({ name, localPosition: at, localEulerAngles: V3(0, yaw, 0), ...extra });
  await o.Async();
  return o;
}
const TIMEOUT = 60000;
async function model(name, opts = {}, layer = 0) {
  const o = await make(name, V3(0, 0, 0));
  const loaded = new Promise(r => { o.On("loaded", () => r(true)); setTimeout(() => r(false), TIMEOUT); });
  const g = await o.AddComponent(new BS.GLTF({ url: CONFIG.models + name + ".glb", childrenLayer: layer, ...opts }));
  if (g && g.On) await Promise.race([loaded, new Promise(r => g.On("loaded", () => r(true)))]); else await loaded;
  // a file that fails to load also reports loaded, so check that something is really there
  const b = opts.addColliders ? null : await o.GetBounds().catch(() => null);
  qa("model " + name, !b || b.size.x > 0.1);
  return o;
}

// ---- ground and stage: invisible shapes people can stand on and teleport to ----
async function floors() {
  const f = await make("Floor", V3(-12, -0.1, 2));
  await f.AddComponent(new BS.BoxCollider({ size: V3(220, 0.2, 220) }));
  const { pos, r, h } = LAYOUT.stage;
  for (const [i, extra] of [0.75, 0.375, 0].entries()) {
    const top = h * (i + 1) / 3, s = await make("Stage step " + (i + 1), V3(-pos[0], top / 2, pos[2]));
    await s.AddComponent(new BS.Cylinder({ radiusTop: r + extra, radiusBottom: r + extra, height: top, radialSegments: 24 }));
    await s.AddComponent(new BS.MeshCollider({ convex: true }));
  }
}

async function lights() {
  const sun = await make("Sun", V3(0, 30, 0), 0);
  await sun.SetLocalEulerAngles(V3(52, 35, 0));
  await sun.AddComponent(new BS.Light({ type: BS.LightType.Directional, color: rgba("#fff1d6"), intensity: 0.9, shadows: BS.LightShadows.None }));
  const spot = await make("Stage light", V3(0, 9, -5));
  await spot.SetLocalEulerAngles(V3(68, 180, 0));
  await spot.AddComponent(new BS.Light({ type: BS.LightType.Spot, color: rgba("#ffe2ad"), intensity: 3, range: 16, spotAngle: 60 }));
}

// ---- seats: click to sit, move or jump to stand ----
async function seats(list, label) {
  for (let i = 0; i < list.length; i += 10) await Promise.all(list.slice(i, i + 10).map(async ([x, y, z, yaw], k) => {
    const o = await make(`Seat ${label} ${i + k}`, V3(-x, y, z), -yaw, { layer: BS.L.UI });
    await o.AddComponent(new BS.BoxCollider({ isTrigger: true, size: V3(0.5, 0.2, 0.5) }));
    await o.AddComponent(new BS.Seat({ viewMode: BS.SeatViewMode.UprightFollowYaw, useExitPosition: true, exitPosition: V3(0, 0.1 - y, 0.55) }));
  }));
}

// ---- click targets over the panels that are part of the art ----
async function hotspot(name, panel, onClick) {
  const n = panel.normal, p = panel.pos;
  const o = await make(name, V3(-(p[0] + n[0] * 0.04), p[1], p[2] + n[2] * 0.04), -panel.yaw, { layer: BS.L.UI });
  await o.AddComponent(new BS.BoxCollider({ isTrigger: true, size: V3(panel.size[0], panel.size[1], 0.04) }));
  o.On("click", onClick);
}

// ---- sky: each visitor picks their own ----
const skies = {}; let skyNow = null, skyBusy = false;
async function setSky(id) {
  if (skyBusy || id === skyNow) return; skyBusy = true;
  try {
    if (!skies[id]) skies[id] = await model("sky-" + id); else await skies[id].SetActive(true);
    if (skyNow) await skies[skyNow].SetActive(false);
    skyNow = id;
  } finally { skyBusy = false; }
}

// ---- guide boards ----
const spots = {};
async function destination(id, pos, look) {
  const o = await make("Go " + id, U(pos), yawTo(pos, look));
  spots[id] = await o.AddComponent(new BS.Spawn({ radius: 0.4 }));
}
/** A board people read from `from`; its front is its back side (-Z) in Altspace, so it points away from the reader. */
async function board(name, pos, from, title, buttons) {
  const rows = Math.ceil(buttons.length / 2), H = 0.34 + rows * 0.21, W = 1.3;
  const b = await make(name, U(pos), yawTo(from, pos));
  const part = async (n, x, y, z, w, h, color, layer) => {
    const o = await make(n, V3(x, y, z), 0, { parent: b, layer: layer ?? 0 });
    await o.AddComponent(new BS.Box({ width: w, height: h, depth: 0.03 }));
    await o.AddComponent(new BS.Material({ shaderName: "Unlit/Diffuse", color: rgba(color) }));
    return o;
  };
  const label = async (t, x, y, size, color, w, h) => {
    const o = await make("Text " + t, V3(x, y, -0.045), 0, { parent: b });
    await o.AddComponent(new BS.Text({ text: t, fontSize: size, color: rgba(color), rectTransformSizeDelta: new BS.Vector2(w, h), enableWordWrapping: false }));
  };
  await part("Frame", 0, 0, 0.012, W + 0.05, H + 0.05, INK.gold);
  await part("Panel", 0, 0, 0, W, H, INK.panel);
  await part("Back", 0, 0, 0.024, W, H, INK.panel);
  await label(title, 0, H / 2 - 0.13, 0.9, INK.gold, W, 0.2);
  await Promise.all(buttons.map(async ([t, fn], i) => {
    const x = (i % 2 ? 1 : -1) * 0.315, y = H / 2 - 0.33 - Math.floor(i / 2) * 0.21;
    const k = await part("Button " + t, x, y, -0.018, 0.58, 0.16, INK.button, BS.L.UI);
    await k.AddComponent(new BS.BoxCollider({ isTrigger: true, size: V3(0.58, 0.16, 0.05) }));
    k.On("click", fn);
    await label(t, x, y, 0.62, INK.text, 0.56, 0.15);
  }));
}

async function stageVideo() {
  if (!CONFIG.stageVideo) return;
  const s = LAYOUT.screen, o = await make("Stage video", V3(-s.pos[0], s.pos[1], s.pos[2] + 0.06), 180);
  await o.AddComponent(new BS.Plane({ width: s.w, height: s.h }));
  await o.AddComponent(new BS.Material({ shaderName: "Unlit/Diffuse", color: rgba("#ffffff") }));
  await o.AddComponent(new BS.VideoPlayer({ url: CONFIG.stageVideo, volume: 0.6, loop: true, playOnAwake: true }));
}

window.addEventListener("bs-loaded", async () => {
  const scene = BS.Scene.GetInstance(), open = url => () => scene.OpenPage(url);
  const { pos, yaw } = LAYOUT.spawn;

  // Comfort and safety defaults: teleport on; grapple, flight, object spawning and browser streaming off; megaphones for moderators only.
  const s = new BS.SceneSettings();
  s.EnableTeleport = true; s.EnableSpiderMan = false; s.EnableBirdFlight = false; s.EnableObjectSpawning = false;
  s.EnableBrowserStreaming = false; s.EnableMegaphone = false; s.SafetyNetHeight = -20;
  s.SpawnPoint = new BS.Vector4(-pos[0], pos[1] + 0.05, pos[2], -yaw);
  await scene.SetSettings(s);
  // the floor first, so nobody falls while the art arrives
  await floors();
  await scene.WaitForUnityLoaded();
  await lights();

  const lib = LAYOUT.library, stage = LAYOUT.stage.pos;
  await Promise.all([
    destination("arrival", pos, [0, 0, -8]),
    destination("stage", [0, LAYOUT.stage.h + 0.02, stage[2] + 1], [0, 0, 6]),
    destination("join", [2.437, 0, 9.001], [1.013, 0, 11.642]),
    destination("library", [lib[0] + 2.6, 0, lib[2] + 1.9], [42.7, 0, -9]),
    destination("garden", [17.9, 0, 19.3], [25, 0, 17]),
  ]);
  const go = id => () => spots[id].Spawn();
  const walk = [["Arrival", go("arrival")], ["Stage", go("stage")], ["Join the Guild", go("join")], ["Library", go("library")], ["Garden", go("garden")], ["xrguild.org", open(LINKS.home)]];
  const sky = [["Aurora", () => setSky("aurora")], ["Blue sky", () => setSky("blue")], ["Meteors", () => setSky("meteors")], ["Sunset", () => setSky("sunset")]];

  await Promise.all([model("hall"), model("walls", { addColliders: true, nonConvexColliders: true }, BS.L.Invisible), setSky(CONFIG.sky)]);
  await board("Guide", [9.25, 1.45, 3.35], pos, "Walk to", walk);
  await board("Sky choice", [10.35, 1.45, 4.45], pos, "Your sky", sky);
  const [plaque, join, news, library, timeline] = LAYOUT.panels;
  await hotspot("Desk plaque", plaque, open(LINKS.home));
  await hotspot("Join panel", join, open(LINKS.join));
  await stageVideo();
  await seats(LAYOUT.seats.hall.slice(0, CONFIG.hallSeats), "hall");

  await model("grounds"); await model("library"); await model("garden");
  await hotspot("News shelf", news, open(LINKS.home));
  await hotspot("Library shelf", library, open(LINKS.library));
  await hotspot("Timeline shelf", timeline, open(LINKS.library));
  await board("Library guide", [38.1, 1.45, -1.6], [lib[0] + 2.6, 0, lib[2] + 1.9], "Walk to", walk);
  await seats(LAYOUT.seats.library, "library");
  await seats(LAYOUT.seats.furniture, "garden and lounge");
  if (CONFIG.arcadeUrl) { const p = await make("Portal to the arcade", V3(-20, 0, -29), 0); await p.AddComponent(new BS.Portal({ url: CONFIG.arcadeUrl })); }
  if (QA) console.log("[QA] DONE");
});
