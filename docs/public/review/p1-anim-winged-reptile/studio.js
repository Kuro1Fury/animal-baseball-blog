"use strict";
const $ = (s) => document.getElementById(s),
  T = THREE,
  V = (...a) => new T.Vector3(...a),
  Q = () => new T.Quaternion(),
  X = V(1, 0, 0),
  Y = V(0, 1, 0),
  Z = V(0, 0, 1);
const stage = $("stage"),
  gl = new T.WebGLRenderer({
    canvas: stage,
    antialias: true,
    preserveDrawingBuffer: true,
    context: stage.getContext("webgl2", { antialias: true, preserveDrawingBuffer: true }),
  });
const scene = new T.Scene(),
  cam = new T.OrthographicCamera(-3, 3, 2, -2, 0.1, 100);
const studio = location.hash === "#film";
scene.background = new T.Color(0x102c41);
scene.fog = new T.FogExp2(0x163247, 0.037);
const light = (c, v, x, y, z) => {
  let l = new T.DirectionalLight(c, v);
  l.position.set(x, y, z);
  scene.add(l);
};
scene.add(new T.HemisphereLight(0xfff9ed, 0xb5d8ee, 1.57));
light(0xffedd3, 2.07, 4, 7, 2);
light(0x93eaff, 2.84, -3, 4, -5);
const ink = 0x0c1a32,
  blue = 0x1645a2,
  sky = 0x00add7,
  mint = 0x71ecde,
  ivory = 0xfff2cf,
  gold = 0xffab19,
  verm = 0xff5326,
  ruby = 0xac2334,
  clay = 0xe94323,
  leaf = 0x005d66;
const mat = new T.MeshStandardMaterial({ roughness: 0.49 });
function batch(geo, limit = 600) {
  const b = new T.InstancedMesh(geo, mat, limit);
  b.frustumCulled = false;
  b.count = 0;
  scene.add(b);
  return b;
}
const orb = batch(new T.SphereGeometry(1, 24, 16)),
  rod = batch(new T.CylinderGeometry(1, 1, 1, 18)),
  tip = batch(new T.CylinderGeometry(0.04, 1, 1, 18)),
  box = batch(new T.BoxGeometry());
const pools = [orb, rod, tip, box],
  m = new T.Matrix4(),
  color = new T.Color();
function shape(b, c, v, d, q = Q()) {
  const i = b.count++;
  b.setMatrixAt(i, m.compose(v, q, d));
  b.setColorAt(i, color.setHex(c));
}
const ell = (c, v, x, y = x, z = x, q) => shape(orb, c, v, V(x, y, z), q);
const turn = (axis, theta) => Q().setFromAxisAngle(axis, theta);
const mix = (a, b, u) => a.clone().lerp(b, u);
function link(c, a, b, r, batch = orb, width = r) {
  const v = b.clone().sub(a),
    length = v.length();
  shape(
    batch,
    c,
    mix(a, b, 0.5),
    V(r, length * (batch === orb ? 0.62 : 1), width),
    Q().setFromUnitVectors(Y, v.normalize()),
  );
}
function fixed(g, c, x, y, z) {
  let obj = new T.Mesh(g, new T.MeshBasicMaterial({ color: c }));
  obj.rotation.x = -Math.PI / 2;
  obj.position.set(x, y, z);
  scene.add(obj);
  return obj;
}
fixed(new T.PlaneGeometry(200, 200), 0x132f42, 0, -0.04, 0);
for (const [r, c, h] of [
  [5.5, 0x194155, -0.03],
  [4.2, 0x1c505d, -0.02],
  [3.2, 0x22616a, -0.01],
  [2.88, 0x215866, -0.005],
  [2.35, 0x25606a, 0],
]) {
  fixed(new T.CircleGeometry(r, 160), c, 0, h, 0);
}
for (const r of [2.34, 3.2, 4.2]) fixed(new T.RingGeometry(r, r + 0.012, 160), 0x509492, 0, 0.001, 0);
for (let i = 0; i < 72; i++) {
  let a = (i * Math.PI) / 36;
  fixed(new T.RingGeometry(2.24, i % 6 ? 2.28 : 2.33, 2, 1, a, 0.007), 0x80b8ac, 0, 0.002, 0);
}
for (const s of [-1, 1]) fixed(new T.PlaneGeometry(9, 0.018), 0x649998, 0, 0.003, s * 1.34);
const sc = document.createElement("canvas");
sc.width = sc.height = 128;
const ctx = sc.getContext("2d"),
  grad = ctx.createRadialGradient(64, 64, 1, 64, 64, 64);
grad.addColorStop(0, "#001122ed");
grad.addColorStop(0.5, "#00112288");
grad.addColorStop(1, "#00112200");
ctx.fillStyle = grad;
ctx.fillRect(0, 0, 128, 128);
const shade = new T.CanvasTexture(sc),
  shadows = [];
let nShadow = 0;
function shadow(v, w, d, opacity) {
  let o = shadows[nShadow++];
  if (!o) {
    o = fixed(new T.PlaneGeometry(1, 1), 0xffffff, 0, 0, 0);
    o.material.map = shade;
    o.material.transparent = true;
    o.material.depthWrite = false;
    shadows.push(o);
  }
  o.visible = true;
  o.position.set(v.x, 0.008, v.z);
  o.scale.set(w, d, 1);
  o.material.opacity = opacity;
}
function sample(id, f) {
  const a = motion[id];
  if (!a.data) {
    a.data = new Float32Array(Uint8Array.from(atob(a.raw), (v) => v.charCodeAt(0)).buffer);
    delete a.raw;
  }
  const n = a.data.length / a.frames;
  f = Math.max(0, Math.min(f, a.frames - 1));
  let k = Math.floor(f) * n,
    l = Math.min(k + n, a.data.length - n),
    w = f % 1,
    p = {};
  for (const key of a.keys) {
    if (["mitt", "ball", "bat", "bird"].includes(key)) {
      p[key] = a.data[k++] * (1 - w) + w * a.data[l++];
      continue;
    }
    const v = V().fromArray(a.data, k).lerp(V().fromArray(a.data, l), w);
    const q = Q()
      .fromArray(a.data, k + 3)
      .slerp(Q().fromArray(a.data, l + 3), w);
    p[key] = v;
    v.q = q;
    v.at = (x, y, z) => V(x, y, z).applyQuaternion(q).add(v);
    k += 7;
    l += 7;
  }
  return p;
}
function mascot(p, t, clip, phase) {
  const bird = p.bird > 0.5,
    main = bird ? blue : verm,
    trim = bird ? sky : gold,
    dark = bird ? ink : ruby;
  const h = p.Head,
    b = p.Chest,
    hip = p.Hips;
  shadow(hip, 2.2, 1.14, 0.73 / (1 + p.Root.y));
  shadow(b, 1.23, 0.9, 0.49 / (1 + p.Root.y));
  if (bird) {
    ell(blue, p.Spine, 0.326, 0.414, 0.346, p.Spine.q);
    ell(ivory, p.Spine.at(0.131, -0.008, 0), 0.244, 0.342, 0.29, p.Spine.q);
    for (let j = -2; j <= 2; j++) {
      const a = p.Tail0;
      link(
        j % 2 ? sky : blue,
        a.at(-0.07, 0.04, 0.049 * j),
        a.at(-0.87 + 0.051 * Math.abs(j), 0.01, 0.168 * j),
        0.089,
        orb,
        0.1,
      );
    }
    for (const side of ["L", "R"]) {
      const s = side === "L" ? -1 : 1;
      const knots = ["_Root", "_Mid", "_Tip", "_End"].map((k) => p["Wing" + side + k]);
      for (let i = 0; i < 3; i++) {
        let a = knots[i],
          d = knots[i + 1],
          fan = Math.max(0, Math.min(1, (a.distanceTo(d) - 0.29) / 0.23));
        link(i ? sky : blue, a, d, 0.122);
        for (let j = 0; j < 4; j++) {
          let u = (j + 0.2) / 4,
            base = mix(a, d, u),
            k = i * 4 + j;
          let end = base
            .clone()
            .add(
              V(
                -0.24 - fan * (0.4 - 0.013 * k),
                -0.135 - 0.042 * Math.sin(k * 0.3),
                s * (0.035 + fan * (0.02 * k)),
              ),
            );
          link(k > 8 ? ink : blue, base, end, 0.094);
          link(
            k % 3 ? sky : 0x20c9d7,
            base.clone().addScaledVector(Y, 0.039),
            mix(base, end, 0.67).addScaledVector(Y, 0.049),
            0.096,
          );
          link(
            k > 8 ? mint : 0x1b72c4,
            base.clone().addScaledVector(Y, 0.081),
            mix(base, end, 0.34).addScaledVector(Y, 0.089),
            0.084,
          );
        }
      }
    }
  } else {
    for (let j = 0; j < 4; j++) {
      const a = p["Spine" + (j || "")];
      ell(verm, a, 0.31, 0.224, 0.253, a.q);
      ell(ivory, a.at(0.014, -0.104, 0), 0.259, 0.157, 0.21, a.q);
      link(gold, a.at(0, 0.185, 0), a.at(-0.07, 0.33, 0), 0.073, tip);
    }
    for (let j = 0; j < 32; j++) {
      const a = p["Tail" + j],
        d = p["Tail" + (j + 1)],
        r = j < 12 ? 0.036 + 0.158 * (1 - j / 12) : 0.036;
      const c = j >= 12 ? ruby : j % 4 === 2 ? gold : verm;
      link(c, a, d, r, rod);
      ell(c, a, r);
      if (j < 10) {
        link(
          gold,
          a.clone().addScaledVector(Y, r * 0.85),
          a.clone().addScaledVector(Y, r * 1.59),
          r * 0.44,
          tip,
        );
        if (j % 2 === 0) shadow(a, r * 5, r * 3, 0.42);
      }
    }
  }
  // Neck scarf and stitched trim
  ell(dark, p.Neck, 0.256, 0.152, 0.265, p.Neck.q);
  ell(gold, p.Neck, 0.267, 0.092, 0.278, p.Neck.q);
  ell(main, h, 0.356, 0.325, 0.347, h.q);
  if (bird) {
    ell(sky, h.at(-0.069, 0.084, 0), 0.318, 0.272, 0.353, h.q);
    ell(ivory, h.at(0.091, -0.066, 0), 0.302, 0.245, 0.339, h.q);
    for (let j = -1; j <= 1; j++)
      link(
        j ? blue : sky,
        h.at(-0.03, 0.282, 0.087 * j),
        h.at(-0.39, 0.49 - 0.088 * Math.abs(j) + 0.035 * Math.sin(8 * t), 0.138 * j),
        0.076,
      );
    link(gold, h.at(0.266, -0.015, 0), h.at(0.637, -0.091, 0), 0.151, tip);
    link(0xe56614, h.at(0.282, -0.107, 0), h.at(0.553, -0.123, 0), 0.085, tip);
  } else {
    ell(ivory, p.Jaw.at(0.221, -0.047, 0), 0.302, 0.115, 0.246, p.Jaw.q);
    ell(ruby, p.Jaw.at(0.236, 0.024, 0), 0.281, 0.072, 0.222, p.Jaw.q);
    ell(verm, h.at(0.294, 0.004, 0), 0.342, 0.151, 0.266, h.q);
    for (let j = 0; j < 4; j++)
      link(gold, h.at(-0.15 + j * 0.086, 0.235, 0), h.at(-0.26 + j * 0.111, 0.452 - 0.02 * j, 0), 0.082, tip);
  }
  const blink = 1 - 0.91 * Math.pow(Math.max(0, Math.cos(3.74 * t + 1)), 64);
  for (let s of [-1, 1]) {
    let q = h.q.clone().multiply(turn(Y, -s * 0.92));
    const eye = (c, x, y, z, rx, ry, rz) => ell(c, h.at(x, y, z * s), rx, ry * blink, rz, q);
    if (!bird) {
      ell(verm, h.at(0.115, 0.139, s * 0.218), 0.192, 0.196, 0.168, h.q);
      ell(ruby, h.at(0.534, 0.095, s * 0.117), 0.046, 0.021, 0.027, h.q);
      for (let j = 0; j < 3; j++)
        link(
          ivory,
          h.at(0.26 + j * 0.1, -0.067, 0.203 * s),
          h.at(0.27 + j * 0.1, -0.171, 0.205 * s),
          0.037,
          tip,
        );
    }
    eye(ink, 0.192, 0.084, 0.244, 0.092, 0.155, 0.148);
    eye(0xfffff3, 0.212, 0.082, 0.258, 0.087, 0.138, 0.13);
    eye(ink, 0.257, 0.076, 0.29, 0.064, 0.109, 0.094);
    eye(0xffffff, 0.302, 0.121, 0.317, 0.021, 0.032, 0.03);
    link(dark, h.at(0.31, 0.193, 0.215 * s), h.at(0.092, 0.256, 0.317 * s), 0.034);
    for (let j = 0; j < 3; j++)
      ell(
        bird ? gold : ivory,
        h.at(0.136 - j * 0.054, -0.082 + 0.016 * (j % 2), (0.308 + j * 0.009) * s),
        0.024,
        0.017,
        0.016,
        h.q,
      );
    const side = s < 0 ? "L" : "R";
    for (let fore of [false, true]) {
      let key = (fore ? "Fore" : bird ? "Talon" : "Hind") + side;
      const a = p[key + "_Upper"],
        mid = p[key + "_Lower"],
        d = p[key + "_Foot"];
      link(main, a, mid, 0.103);
      ell(main, mid, 0.082);
      link(fore ? trim : gold, mid, d, 0.076);
      link(dark, mix(mid, d, 0.59), mix(mid, d, 0.84), 0.085, rod);
      link(ivory, mix(mid, d, 0.68), mix(mid, d, 0.75), 0.086, rod);
      if (fore) ell(dark, d, 0.091, 0.088, 0.094);
      if (!fore || (!bird && p.mitt < 0.1)) {
        ell(bird ? gold : ruby, d, 0.138, 0.074, 0.102);
        for (let i = -1; i <= 1; i++)
          link(
            ivory,
            d.clone().add(V(0.075, 0, 0.047 * i)),
            d.clone().add(V(0.211 - 0.034 * Math.abs(i), -0.028, 0.088 * i)),
            0.036,
            tip,
          );
      }
      if (d.y < 0.5) shadow(d, 0.54, 0.33, Math.max(0, 1 - d.y * 2));
    }
  }
  if (p.mitt > 0.01) {
    let a = p.SocketGlove,
      f = p.mitt;
    ell(0x8a361d, a, 0.116 * f, 0.179 * f, 0.179 * f, a.q);
    ell(0xd7702b, a.at(0.078 * f, 0, 0), 0.058 * f, 0.131 * f, 0.123 * f, a.q);
    for (let j = 0; j < 5; j++) {
      let angle = j * 0.68 - 1.45;
      let end = a.at(0.095 * f, 0.203 * Math.cos(angle) * f, 0.198 * Math.sin(angle) * f);
      link(
        0xae5026,
        a.at(-0.025 * f, 0.09 * Math.cos(angle) * f, 0.11 * Math.sin(angle) * f),
        end,
        0.054 * f,
      );
      ell(0xf0a443, end, 0.034 * f);
    }
  }
  if (p.bat > 0.001) {
    let a = p.SocketBat,
      f = p.bat;
    const bar = (c, x1, x2, r) => link(c, a.at(x1 * f, 0, 0), a.at(x2 * f, 0, 0), r * f, rod);
    bar(ink, -0.18, 0.25, 0.032);
    bar(gold, -0.195, -0.164, 0.061);
    bar(gold, 0.16, 0.23, 0.036);
    bar(0xffcd80, 0.23, 0.55, 0.047);
    bar(0xffe5a4, 0.53, 1.01, 0.072);
    bar(ruby, 0.88, 0.923, 0.073);
    bar(ruby, 0.945, 0.965, 0.073);
    ell(0xffe5a4, a.at(1.01 * f, 0, 0), 0.035 * f, 0.072 * f, 0.072 * f, a.q);
  }
  if (p.ball > 0.01) {
    let f = p.ball,
      a = p.SocketBall;
    ell(0xfffcf2, a, 0.083 * f);
    for (let s of [-1, 1])
      for (let i = 0; i < 14; i++) {
        let k = (i * Math.PI) / 7 + t * 5;
        ell(ruby, a.at(0.073 * Math.cos(k) * f, s * 0.037 * f, 0.073 * Math.sin(k) * f), 0.009 * f);
      }
    shadow(a, 0.25, 0.18, 0.46);
  }
  if (clip === 10 || clip === 8) {
    const x =
      clip === 8 ? 1.44 + (1 - phase) * 5 : (bird ? 1.48 : 1.92) + 1.55 * (1 - Math.min(1, phase * 2.5)) ** 2;
    shape(box, ivory, V(x, 0.036, 0), V(0.45, 0.065, 0.46), turn(Y, Math.PI / 4));
  }
}
const labels = [
  "活态待机",
  "高点摘接",
  "胸前缓接",
  "贴地捞接",
  "侧向反手",
  "悬停飞投",
  "振翅飞传",
  "折翼挥棒",
  "掠地跑垒",
  "俯冲扑接",
  "脚先滑垒",
];
const reptile = [
  ...labels.slice(0, 5),
  "扭躯鞭投",
  "低姿快传",
  "缠尾挥棒",
  "蜿蜒跑垒",
  "蹬尾扑接",
  "俯身滑垒",
];
const chains = ["四向接球与回传", "挥棒、起跑与滑垒", "投球、扑接与回传"];
let az = 0.61,
  el = 0.29,
  zoom = 1,
  drag = false,
  paused = false,
  f = 0,
  last = 0;
function draw(id, frame, angle = az, elevation = el, height = 0, focus = null) {
  const p = sample(id, frame),
    a = motion[id],
    bird = id[0] === "W";
  const j = a.markers.findLastIndex((m) => frame >= m[0]),
    [start, clip] = a.markers[j];
  const phase = (frame - start) / ((a.markers[j + 1]?.[0] || a.frames) - start);
  for (let b of pools) b.count = 0;
  nShadow = 0;
  mascot(p, frame / a.fps, clip, phase);
  // Short ballistic dust arcs burst only on surface contact.
  if (clip === 10 || clip === 9) {
    let dt = phase - (clip === 10 ? 0.27 : 0.55);
    for (let j = 0; j < 22; j++) {
      let u = (dt - (j % 4) * 0.018) * 2.84;
      if (u < 0 || u > 1) continue;
      const r = 0.044 * (1 - u) * ((j % 3) + 1) * 0.53;
      const x = 0.42 - (0.82 + (j % 5) * 0.37) * u;
      const y = 0.03 + (0.16 + (j % 3) * 0.07) * Math.sin(Math.PI * u);
      ell(
        j % 2 ? 0xffdba0 : 0xe9ffe7,
        V(x, y, (j % 2 ? 1 : -1) * (0.16 + (j % 7) * 0.12 * u)),
        r,
        r * 0.74,
        r * 0.74,
      );
    }
  }
  if (clip === 7 && phase > 0.42 && phase < 0.82) {
    const fade = Math.min(1, (phase - 0.42) * 12, (0.82 - phase) * 10);
    let last = p.SocketBat.at(0.985, 0, 0);
    for (let j = 1; j <= 14; j++) {
      const prev = sample(id, frame - a.fps * j * 0.007).SocketBat.at(0.985, 0, 0);
      link(j < 6 ? ivory : gold, prev, last, 0.014 * fade * (1 - j / 15), rod);
      last = prev;
    }
  }
  if (clip === 8 || clip === 10) {
    const speed = bird ? 1.64 : 2.32;
    const carried = j > 0 && a.markers[j - 1][1] === 8 ? ((start - a.markers[j - 1][0]) * speed) / a.fps : 0;
    const offset =
      (clip === 8
        ? ((frame - start) * speed) / a.fps
        : carried + 0.62 * (1 - Math.pow(1 - Math.min(1, phase * 1.6), 2))) / 0.72;
    for (let i = -8; i <= 8; i++)
      for (let s of [-1, 1])
        shape(box, 0xcde6ce, V((i - (offset % 1)) * 0.72, 0.012, s * 0.97), V(0.32, 0.01, 0.025));
  }
  for (let i = nShadow; i < shadows.length; i++) shadows[i].visible = false;
  for (let b of pools) {
    b.instanceMatrix.needsUpdate = true;
    if (b.instanceColor) b.instanceColor.needsUpdate = true;
  }
  let ratio = stage.width / stage.height;
  let rise = Math.min(1, p.Root.y * 1.6);
  let size =
    ((height || (bird ? 3.81 + 0.62 * rise : 3.33 + 0.76 * rise + 0.64 * p.bat)) *
      Math.max(1, 1.48 / ratio)) /
    zoom;
  let center =
    focus || V(bird ? 0.02 : -0.09, bird ? 1.08 + 0.54 * rise : 0.69 + 0.57 * rise + 0.29 * p.bat, 0);
  cam.left = (-size * ratio) / 2;
  cam.right = -cam.left;
  cam.top = size / 2;
  cam.bottom = -cam.top;
  cam.position
    .copy(center)
    .add(
      V(
        Math.sin(angle) * Math.cos(elevation),
        Math.sin(elevation),
        Math.cos(angle) * Math.cos(elevation),
      ).multiplyScalar(8),
    );
  cam.lookAt(center);
  cam.updateProjectionMatrix();
  gl.render(scene, cam);
  return [clip, phase];
}
function resize(w, h) {
  gl.setSize(w, h, false);
}
window.film = { sample, draw, resize, labels, reptile, chains, stage, motion, V };
if (!studio) {
  const fit = () =>
    resize(
      Math.round(innerWidth * Math.min(2, devicePixelRatio)),
      Math.round(innerHeight * Math.min(2, devicePixelRatio)),
    );
  fit();
  addEventListener("resize", fit);
  let id = "WC0";
  function choose() {
    f = 0;
    id = $("species").value + $("clip").value;
  }
  function list() {
    let old = $("clip").value;
    $("clip").innerHTML =
      chains.map((v, i) => '<option value="C' + i + '">连招 0' + (i + 1) + "　" + v + "</option>").join("") +
      ($("species").value === "W" ? labels : reptile)
        .map(
          (v, i) =>
            '<option value="' + i + '">' + (i + 1).toString().padStart(2, "0") + "　" + v + "</option>",
        )
        .join("");
    $("clip").value = old || "C0";
    choose();
  }
  list();
  $("species").onchange = list;
  $("clip").onchange = choose;
  $("pause").onclick = () => {
    paused = !paused;
    $("pause").textContent = paused ? "播放" : "暂停";
  };
  $("seek").oninput = () => (f = ($("seek").value / 1000) * (motion[id].frames - 1));
  $("reset").onclick = () => {
    az = 0.61;
    el = 0.29;
    zoom = 1;
  };
  stage.onpointerdown = (e) => {
    drag = true;
    stage.setPointerCapture(e.pointerId);
  };
  stage.onlostpointercapture = () => (drag = false);
  stage.onpointermove = (e) => {
    if (drag) {
      az -= e.movementX * 0.009;
      el = Math.max(0.06, Math.min(1.45, el + e.movementY * 0.008));
    }
  };
  stage.onwheel = (e) => (zoom = Math.max(0.55, Math.min(2.5, zoom * Math.exp(-e.deltaY * 0.001))));
  function tick(now) {
    let a = motion[id];
    if (!paused)
      f = (f + Math.min(0.06, (now - last) * 0.001) * a.fps * parseFloat($("speed").value)) % a.frames;
    last = now;
    const [i] = draw(id, f);
    $("time").textContent = (id[0] === "W" ? labels : reptile)[i] + "　" + (f / a.fps).toFixed(2) + " s";
    $("seek").value = (1000 * f) / a.frames;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
