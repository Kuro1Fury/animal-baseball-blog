'use strict';
const T = THREE,
  V = (...a) => new T.Vector3(...a),
  Q = () => new T.Quaternion(),
  X = V(1, 0, 0),
  Y = V(0, 1, 0),
  Z = V(0, 0, 1);
const $ = (id) => document.getElementById(id),
  canvas = $('view');
const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, preserveDrawingBuffer: true });
const renderer = new T.WebGLRenderer({ canvas, context: gl });
const sc = new T.Scene(),
  cam = new T.OrthographicCamera(-2, 2, 2, -2, 0.01, 100);
sc.background = new T.Color(0xa4d8df);
sc.add(new T.HemisphereLight(0xfff8eb, 0xc6babc, 1.54));
function light(x, y, z, c, p) {
  let l = new T.DirectionalLight(c, p);
  l.position.set(x, y, z);
  sc.add(l);
}
light(4, 7, 3, 0xfff1d8, 1.97);
light(-4, 3, -4, 0xd5ffff, 2.02);
const sphere = new T.SphereGeometry(1, 24, 16),
  cube = new T.BoxGeometry(),
  cyl = new T.CylinderGeometry(1, 1, 1, 24);
const batches = [sphere, cube, cyl].map((g) => {
  const m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ roughness: 0.63 }), 400);
  m.frustumCulled = false;
  sc.add(m);
  return m;
});
const temp = new T.Object3D(),
  color = new T.Color(),
  I = Q(),
  along = (a, b) => Q().setFromUnitVectors(a, b.clone().normalize());
function obj(pos, d, c, q = I, type = 0) {
  const m = batches[type],
    i = m.count++;
  temp.position.copy(pos);
  temp.scale.set(...d);
  temp.quaternion.copy(q);
  temp.updateMatrix();
  m.setMatrixAt(i, temp.matrix);
  m.setColorAt(i, color.set(c));
}
function line(a, b, r, c, width = r) {
  let v = b.clone().sub(a);
  obj(a.clone().lerp(b, 0.5), [r, v.length() * 0.55 + r * 0.57, width], c, along(Y, v));
}
const canvas2 = document.createElement('canvas');
canvas2.width = canvas2.height = 128;
const brush = canvas2.getContext('2d'),
  grad = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
grad.addColorStop(0, '#2e1825bb');
grad.addColorStop(1, '#2e182500');
brush.fillStyle = grad;
brush.fillRect(0, 0, 128, 128);
const shadows = Array.from({ length: 7 }, () => {
  const m = new T.Mesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(canvas2), transparent: true, depthWrite: false }),
  );
  m.rotation.x = -Math.PI / 2;
  sc.add(m);
  return m;
});
const step = meta.points.length * 3 + meta.rot.length * 4 + meta.extra.length;
const duration = (k) => meta.sets[0][k][1] / meta.fps;
function read(team, key, t) {
  const [start, n, list] = meta.sets[team][key],
    f = Math.min(n, Math.max(0, t * meta.fps)),
    i = Math.min(n - 1, Math.floor(f)),
    frac = f - i;
  let j = start + i * step,
    p = {},
    r = {};
  for (let k of meta.points) {
    p[k] = V()
      .fromArray(data, j)
      .lerp(V().fromArray(data, j + step), frac);
    j += 3;
  }
  for (let k of meta.rot) {
    r[k] = Q()
      .fromArray(data, j)
      .slerp(Q().fromArray(data, j + step), frac);
    j += 4;
  }
  for (let k of meta.extra) {
    p[k] = data[j] * (1 - frac) + data[j + step] * frac;
    j++;
  }
  let a = list.filter((e) => e[1] <= t).pop(),
    phase = (t - a[1]) / a[2];
  return { p, r, action: a[0], phase };
}
const cream = 0xfff1cc,
  black = 0x241c29,
  navy = 0x122e45,
  white = 0xfffcf0,
  gold = 0xffb536;
const local = (a, q) => (x, y, z) => V(x, y, z).applyQuaternion(q).add(a);
function character(team, key, t) {
  const { p, r, action, phase } = read(team, key, t),
    fur = team ? 0xf48b20 : 0xc74b21,
    dark = team ? 0x422933 : 0x51252a,
    jersey = team ? 0x006b78 : 0xc32634;
  const face = local(p.Head, r.Head),
    cap = local(p.Head, r.Head),
    ch = p.Chest,
    hip = p.Hips;
  function head(x, y, z, d, c, q = I) {
    obj(face(x, y, z), d, c, r.Head.clone().multiply(q));
  }
  for (let i = 0; i < 7; i++)
    line(
      p['Tail' + i],
      i === 6 ? p.TailTip : p['Tail' + (i + 1)],
      (team ? 0.071 : 0.133) * (1 - 0.038 * i),
      i % 2 ? (team ? dark : 0xffaf61) : fur,
    );
  const trunk = [hip, p.Spine0, p.Spine1, p.Spine2, ch];
  for (let i = 0; i < 4; i++)
    line(trunk[i], trunk[i + 1], team ? 0.202 : 0.24, i === 0 ? cream : jersey, team ? 0.215 : 0.249);
  obj(hip, [0.225, 0.217, 0.254], cream, r.Hips);
  obj(ch, [0.231, 0.238, 0.288], jersey, r.Chest);
  obj(p.Spine0, [0.078, 0.236, 0.254], navy, r.Chest);
  line(ch, p.Head, 0.196, cream);
  const collar = ch.clone().lerp(p.Head, 0.22);
  line(ch, collar, 0.221, navy);
  for (let i = 1; i <= 3; i++) {
    let a = ch.clone().lerp(p.Spine1, i * 0.22);
    a.add(V(0, -0.219, 0).applyQuaternion(r.Chest));
    obj(a, [0.022, 0.022, 0.022], cream);
  }
  for (let s of [-1, 1]) {
    let k = s === 1 ? 'R' : 'L',
      a = p['UpperArm' + k],
      e = p['Forearm' + k],
      h = p['Hand' + k],
      b = p['Thigh' + k],
      knee = p['Shin' + k],
      f = p['Foot' + k];
    line(b, knee, 0.14, cream);
    line(knee, f, 0.098, team ? fur : navy);
    line(knee.clone().lerp(f, 0.4), knee.clone().lerp(f, 0.48), 0.103, team ? dark : jersey);
    const shoe = local(f, r['Foot' + k]);
    obj(shoe(0.037, 0, 0), [0.185, 0.111, 0.123], navy, r['Foot' + k]);
    obj(shoe(0.04, -0.059, 0), [0.186, 0.058, 0.126], white, r['Foot' + k]);
    obj(shoe(0.09, 0.062, 0), [0.09, 0.053, 0.115], jersey, r['Foot' + k]);
    line(a, e, 0.118, jersey);
    obj(
      a
        .clone()
        .lerp(e, 0.3)
        .add(V(0, 0, 0.101 * s)),
      [0.057, 0.057, 0.019],
      gold,
    );
    line(a.clone().lerp(e, 0.65), a.clone().lerp(e, 0.75), 0.117, cream);
    line(e, h, 0.092, team ? fur : dark);
    if (team) line(e.clone().lerp(h, 0.42), e.clone().lerp(h, 0.49), 0.096, dark);
    obj(h, [0.118, 0.118, 0.113], team ? cream : dark);
    if (s < 0 && p.Glove > 0.01) {
      let g = p.Glove,
        at = (x, y, z) => h.clone().add(V(x * g, y * g, z * g).applyQuaternion(r.HandL));
      obj(h, [0.135 * g, 0.16 * g, 0.178 * g], 0x843819, r.HandL);
      for (let i = -2; i <= 2; i++) {
        let tip = at(0.062, 0.16 - 0.015 * i * i, i * 0.078);
        line(at(-0.04, 0, i * 0.049), tip, 0.057 * g, 0xb55223);
        obj(tip, [0.058 * g, 0.025 * g, 0.057 * g], 0xf39746);
      }
      line(at(0.035, -0.095, 0.08), at(0.137, 0.008, 0.16), 0.061 * g, 0xb55223);
    }
  }
  head(0, 0, 0, [0.366, 0.343, 0.405], fur);
  for (let s of [-1, 1]) {
    let ear = Q().setFromAxisAngle(X, s * (0.55 + p.Ear));
    head(-0.034, 0.239, s * 0.282, [0.083, 0.166, 0.12], team ? dark : cream, ear);
    head(0.006, 0.247, s * 0.29, [0.061, 0.117, 0.077], 0x9d4235, ear);
    head(0.147, -0.092, 0.28 * s, [0.17, 0.133, 0.142], cream);
    if (!team) head(0.294, 0.002, s * 0.166, [0.078, 0.152, 0.115], dark, Q().setFromAxisAngle(X, -s * 0.36));
    else
      for (let i = 0; i < 3; i++)
        head(
          -0.115 + i * 0.102,
          0.071 - i * 0.03,
          s * (0.369 + 0.014 * i),
          [0.04, 0.112, 0.031],
          dark,
          Q().setFromAxisAngle(Z, 0.52),
        );
    let blink = 1 - 0.87 * Math.pow(Math.max(0, Math.cos(2.9 * t - 1.27)), 160);
    head(0.317, 0.007, 0.161 * s, [0.053, 0.073 * blink, 0.046], black);
    head(0.36, 0.007 + 0.026 * blink, 0.164 * s, [0.014, 0.018 * blink, 0.013], white);
    head(
      0.314,
      0.098,
      0.164 * s,
      [0.043, 0.032, 0.082],
      team ? dark : cream,
      Q().setFromAxisAngle(X, s * 0.26),
    );
    head(0.341, -0.097, 0.072 * s, [0.096, 0.086, 0.108], cream);
  }
  head(0.418, -0.06, 0, [0.045, 0.043, 0.067], black);
  head(-0.018, 0.228, 0, [0.341, 0.19, 0.338], navy);
  head(0.241, 0.195, 0, [0.235, 0.038, 0.324], jersey, Q().setFromAxisAngle(Z, -0.085));
  head(-0.018, 0.415, 0, [0.043, 0.026, 0.043], jersey);
  head(0.292, 0.281, 0, [0.022, 0.066, 0.056], gold);
  head(0.31, 0.28, 0, [0.012, 0.034, 0.026], navy);
  if (p.BatVisible > 0.001) {
    let at = (x) => local(p.Bat, r.Bat)(x, 0, 0),
      g = p.BatVisible;
    obj(at(0.345), [0.039 * g, 1.15 * g, 0.039 * g], 0xe7ac58, along(Y, at(1).sub(at(0))), 2);
    line(at(0.4), at(0.97), 0.071 * g, 0xf6c371);
    line(at(-0.205), at(0.19), 0.045 * g, navy);
    line(at(0.76), at(0.8), 0.073 * g, jersey);
    obj(at(-0.23), [0.057 * g, 0.057 * g, 0.057 * g], jersey);
  }
  if (p.BallWeight > 0.001) {
    let g = 0.078 * p.BallWeight;
    obj(p.Ball, [g, g, g], white);
    for (let s of [-1, 1])
      obj(p.Ball.clone().add(V(s * g * 0.45, 0, 0)), [0.012, g * 0.92, g * 0.92], 0xcd2930);
  }
  [hip, ch, p.FootL, p.FootR, p.HandL, p.HandR, p.Head].forEach((a, i) => {
    let m = shadows[i],
      d = i < 2 || i === 6 ? 1.35 : 0.64;
    m.scale.set(d, d * 0.68, 1);
    m.position.set(a.x, 0.012, a.z);
    m.material.opacity = 0.76 / (1 + a.y * 2);
  });
  if (action === 'slide_base' || action === 'dive_catch') {
    for (let i = 0; i < 32; i++) {
      const life = (phase - 0.52 - (i % 8) * 0.015) / 0.19;
      if (life < 0 || life > 1) continue;
      const v = 0.033 * Math.sin(Math.PI * life) * (1 + (i % 3) * 0.32);
      obj(
        V(
          0.34 - (i % 6) * 0.13 - life * (0.65 + (i % 5) * 0.22),
          0.05 + (0.14 + (i % 7) * 0.052) * Math.sin(Math.PI * life),
          Math.sin(i * 46) * (0.22 + life * 0.44),
        ),
        [v * 1.22, v, v],
        i % 2 ? 0xf3c89a : 0xcd9064,
      );
    }
  }
  return { p, action, phase };
}
function draw(
  team,
  key,
  t,
  yaw = 0.54,
  angle = 0.22,
  zoom = 1,
  w = canvas.width,
  h = canvas.height,
  flat = false,
) {
  for (let m of batches) m.count = 0;
  const { p, action, phase } = character(team, key, t);
  const target = team ? 0.42 : 0.13;
  const jump =
    key === 'field' || key === 'catch_high'
      ? Math.exp(-(((t - (key === 'field' ? 1.23 : 0.69)) / 0.43) ** 2))
      : 0;
  const span = (Math.max(3.86, (4.12 * h) / w) / zoom) * (1 + 0.135 * jump);
  cam.left = -(cam.right = (span * w) / h / 2);
  cam.bottom = -(cam.top = span / 2);
  cam.updateProjectionMatrix();
  let focus = V(target, 1.225 + 0.318 * jump, 0);
  cam.position
    .copy(focus)
    .add(
      V(Math.sin(yaw) * Math.cos(angle), Math.sin(angle), Math.cos(yaw) * Math.cos(angle)).multiplyScalar(10),
    );
  cam.lookAt(focus);
  sc.background.set(flat ? 0xede7d7 : 0xb4e3ed);
  if (!flat) {
    obj(V(0, -0.105, 0), [80, 0.18, 80], 0x459578, I, 1);
    obj(V(0, -0.055, 0), [80, 0.1, 3.26], 0xd99c6f, I, 1);
    for (let s of [-1, 1]) obj(V(0, 0.001, 1.43 * s), [80, 0.007, 0.039], cream, I, 1);
    let distance = 0,
      [offset, n] = meta.sets[team][key];
    for (let i = 0; i < Math.min(n, Math.floor(t * meta.fps)); i++)
      distance += data[offset + i * step + step - 2] / meta.fps;
    distance += (p.Speed * ((t * meta.fps) % 1)) / meta.fps;
    for (let i = -12; i < 13; i++) {
      obj(V(i * 1.42 - (distance % 1.42), 0.001, 1.25), [0.29, 0.006, 0.048], cream, I, 1);
      obj(V(i * 2.1 - (distance % 2.1), -0.017, -4.65), [1.05, 0.012, 6], 0x398e74, I, 1);
      obj(V(i * 2.1 - (distance % 2.1), 0.65, -7.25), [2.07, 1.4, 0.21], 0x23616a, I, 1);
      for (let j = -1; j <= 1; j++)
        obj(
          V(i * 2.1 - (distance % 2.1) + j * 0.18, 0.87, -7.13),
          [0.087, 0.31, 0.032],
          0x40818a,
          Q().setFromAxisAngle(Z, -0.49),
          1,
        );
      obj(V(i * 2.1 - (distance % 2.1), 1.37, -7.25), [2.1, 0.068, 0.25], gold, I, 1);
    }
    for (let i = 0; i < 67; i++) {
      let x = ((i * 1.715 - (distance % 8) + 8) % 8) - 4,
        z = 1.22 * Math.sin(i * 91.5);
      obj(
        V(x, 0.001, z),
        [0.016 + 0.042 * Math.abs(Math.cos(i)), 0.003, 0.014],
        i % 3 === 0 ? 0xe7af84 : 0xc88c63,
        I,
        1,
      );
    }
    if (key === 'hit' || key === 'slide_base') {
      let ls = meta.sets[team][key][2],
        base = ls.find((e) => e[0] === 'slide_base'),
        end = Math.round((base[1] + base[2] * 0.575) * meta.fps),
        d = 0;
      for (let i = 0; i < end; i++) d += data[offset + i * step + step - 2] / meta.fps;
      obj(V(d - distance + (team ? 1.87 : 1.45), 0.046, -0.22), [0.57, 0.106, 0.57], white, I, 1);
    }
  }
  for (let m of batches) {
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }
  renderer.render(sc, cam);
}
const labels = {
  field: '01　四向接球 · 垫步传球',
  hit: '02　挥棒 · 跑垒 · 扑垒',
  defend: '03　投球 · 扑接 · 传球',
  idle: '预备待机',
  catch_high: '跃起高接',
  catch_mid: '胸前接球',
  catch_low: '低身铲接',
  catch_side: '侧扑反手',
  throw: '垫步传球',
  pitch: '抬腿投球',
  bat_swing: '蓄力挥棒',
  base_run: '跑垒冲刺',
  dive_catch: '飞身扑接',
  slide_base: '头先扑垒',
};
if (location.hash !== '#capture') {
  let yaw = 0.64,
    angle = 0.18,
    zoom = 1,
    t = 0,
    playing = true,
    last = performance.now(),
    drag = null;
  for (const k in labels) $('clip').add(new Option(labels[k], k));
  function reset() {
    yaw = 0.64;
    angle = 0.18;
    zoom = 1;
  }
  $('home').onclick = reset;
  $('clip').onchange = () => (t = 0);
  $('play').onclick = () => {
    playing = !playing;
    $('play').textContent = playing ? '暂停' : '播放';
  };
  $('seek').oninput = () => {
    t = duration($('clip').value) * Number($('seek').value);
    if (playing) $('play').click();
  };
  window.onkeydown = (e) => {
    if (e.code === 'Space' && e.target.tagName !== 'SELECT') {
      e.preventDefault();
      $('play').click();
    }
  };
  canvas.onpointerdown = (e) => {
    drag = [e.clientX, e.clientY];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      yaw -= (e.clientX - drag[0]) * 0.008;
      angle = Math.max(0.012, Math.min(1.42, angle + (e.clientY - drag[1]) * 0.008));
      drag = [e.clientX, e.clientY];
    }
  };
  canvas.onpointerup = canvas.onpointercancel = () => (drag = null);
  canvas.onwheel = (e) => {
    e.preventDefault();
    zoom = Math.max(0.55, Math.min(3, zoom * Math.exp(-e.deltaY * 0.001)));
  };
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  }
  resize();
  window.onresize = resize;
  function tick(now) {
    let k = $('clip').value,
      d = duration(k);
    if (playing) t = (t + Math.max(0, Math.min(0.1, (now - last) * 0.001)) * parseFloat($('rate').value)) % d;
    last = now;
    $('seek').value = t / d;
    let team = $('team').selectedIndex;
    $('stamp').textContent =
      labels[read(team, k, t).action] + '　' + t.toFixed(2) + ' / ' + d.toFixed(2) + ' s';
    draw(team, k, t, yaw, angle, zoom);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
