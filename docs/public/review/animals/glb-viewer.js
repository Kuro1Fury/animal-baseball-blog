/* Lightweight WebGL2 GLB viewer for Animal Baseball Mega review page.
   Self-contained: parses GLB (POSITION/NORMAL/COLOR_0, indices, node transforms),
   renders with warm-key/cool-rim studio lighting, orbit + pinch/wheel zoom. No external libraries. */
(function () {
  'use strict';
  var COMP_CTOR = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
  var TYPE_N = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
  var MAX_CACHE = 6;

  function parseContainer(buf) {
    var dv = new DataView(buf);
    if (dv.getUint32(0, true) !== 0x46546C67) throw new Error('Not a GLB file');
    var version = dv.getUint32(4, true);
    if (version !== 2) throw new Error('Unsupported GLB version ' + version);
    var total = dv.getUint32(8, true);
    var off = 12, json = null, bin = null;
    while (off + 8 <= total && off + 8 <= buf.byteLength) {
      var clen = dv.getUint32(off, true), ctype = dv.getUint32(off + 4, true);
      var start = off + 8;
      if (start + clen > buf.byteLength) break;
      if (ctype === 0x4E4F534A) {
        var txt = new TextDecoder('utf-8').decode(new Uint8Array(buf, start, clen));
        json = JSON.parse(txt);
      } else if (ctype === 0x004E4942) {
        bin = new Uint8Array(buf, start, clen);
      }
      off = start + clen;
    }
    if (!json) throw new Error('GLB JSON chunk missing');
    if (!bin) throw new Error('GLB BIN chunk missing');
    return { json: json, bin: bin };
  }

  function readRawAccessor(g, bin, idx) {
    var acc = g.accessors[idx];
    var n = TYPE_N[acc.type];
    if (!n) throw new Error('Unsupported accessor type ' + acc.type);
    var ctor = COMP_CTOR[acc.componentType];
    if (!ctor) throw new Error('Unsupported component type ' + acc.componentType);
    var count = acc.count;
    if (acc.bufferView === undefined) {
      return { array: new ctor(count * n), count: count, n: n, acc: acc };
    }
    var bv = g.bufferViews[acc.bufferView];
    var bvOff = bv.byteOffset || 0;
    var accOff = acc.byteOffset || 0;
    var stride = bv.byteStride || (ctor.BYTES_PER_ELEMENT * n);
    var bytes = ctor.BYTES_PER_ELEMENT;
    var out = new ctor(count * n);
    var src = new DataView(bin.buffer, bin.byteOffset + bvOff, bv.byteLength);
    for (var i = 0; i < count; i++) {
      var base = accOff + i * stride;
      for (var c = 0; c < n; c++) {
        var p = base + c * bytes;
        var v;
        if (acc.componentType === 5126) v = src.getFloat32(p, true);
        else if (acc.componentType === 5123) v = src.getUint16(p, true);
        else if (acc.componentType === 5125) v = src.getUint32(p, true);
        else if (acc.componentType === 5121) v = src.getUint8(p);
        else if (acc.componentType === 5122) v = src.getInt16(p, true);
        else if (acc.componentType === 5120) v = src.getInt8(p);
        out[i * n + c] = v;
      }
    }
    return { array: out, count: count, n: n, acc: acc };
  }

  function readFloats(g, bin, idx) {
    var r = readRawAccessor(g, bin, idx);
    var acc = r.acc, arr = r.array, n = r.n, count = r.count;
    var out = new Float32Array(count * n);
    if (acc.normalized) {
      if (acc.componentType === 5121) { for (var i = 0; i < arr.length; i++) out[i] = arr[i] / 255; }
      else if (acc.componentType === 5123) { for (var j = 0; j < arr.length; j++) out[j] = arr[j] / 65535; }
      else if (acc.componentType === 5120) { for (var k = 0; k < arr.length; k++) out[k] = Math.max(arr[k] / 127, -1); }
      else if (acc.componentType === 5122) { for (var l = 0; l < arr.length; l++) out[l] = Math.max(arr[l] / 32767, -1); }
      else for (var m = 0; m < arr.length; m++) out[m] = arr[m];
    } else {
      for (var q = 0; q < arr.length; q++) out[q] = arr[q];
    }
    return { data: out, count: count, n: n };
  }

  function readIndices(g, bin, idx) {
    var r = readRawAccessor(g, bin, idx);
    var arr = r.array, count = r.count;
    var out = new Uint32Array(count);
    for (var i = 0; i < count; i++) out[i] = arr[i];
    return out;
  }

  // ---- minimal column-major mat4 ----
  function m4Identity() { return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]; }
  function m4Mul(a, b) {
    var o = new Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  }
  function m4FromNode(node) {
    if (node.matrix && node.matrix.length === 16) return node.matrix.slice();
    var t = node.translation || [0, 0, 0], r = node.rotation || [0, 0, 0, 1], s = node.scale || [1, 1, 1];
    var x = r[0], y = r[1], z = r[2], w = r[3];
    var x2 = x + x, y2 = y + y, z2 = z + z;
    var xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2;
    var wx = w * x2, wy = w * y2, wz = w * z2;
    var sx = s[0], sy = s[1], sz = s[2];
    return [
      (1 - (yy + zz)) * sx, (xy + wz) * sx, (xz - wy) * sx, 0,
      (xy - wz) * sy, (1 - (xx + zz)) * sy, (yz + wx) * sy, 0,
      (xz + wy) * sz, (yz - wx) * sz, (1 - (xx + yy)) * sz, 0,
      t[0], t[1], t[2], 1
    ];
  }
  function m4TransformPoint(m, x, y, z) {
    return [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
  }
  function m3NormalFromMat4(m) {
    // inverse transpose of upper-left 3x3
    var a = m[0], b = m[4], c = m[8], d = m[1], e = m[5], f = m[9], g = m[2], h = m[6], i = m[10];
    var A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
    var det = a * A + b * B + c * C;
    if (Math.abs(det) < 1e-12) return [1,0,0, 0,1,0, 0,0,1];
    var inv = 1 / det;
    // inverse rows -> transpose columns; return row-major 3x3 for transforming normal (n' = N * n)
    return [
      A * inv, B * inv, C * inv,
      -(b * i - c * h) * inv, (a * i - c * g) * inv, -(a * h - b * g) * inv,
      (b * f - c * e) * inv, -(a * f - c * d) * inv, (a * e - b * d) * inv
    ];
  }
  function m4Perspective(fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0];
  }
  function m4LookAt(eye, target, up) {
    var zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    var zl = Math.hypot(zx, zy, zz) || 1; zx /= zl; zy /= zl; zz /= zl;
    var xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
    var xl = Math.hypot(xx, xy, xz) || 1; xx /= xl; xy /= xl; xz /= xl;
    var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return [
      xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zx * eye[0] + zy * eye[1] + zz * eye[2]), 1
    ];
  }

  function buildModel(g, bin) {
    var prims = [];
    var sceneIdx = (g.scene !== undefined) ? g.scene : 0;
    var scene = (g.scenes && g.scenes[sceneIdx]) || (g.scenes && g.scenes[0]) || { nodes: [] };
    var roots = scene.nodes || [];
    function visit(nodeIdx, parentMat) {
      var node = g.nodes && g.nodes[nodeIdx]; if (!node) return;
      var world = m4Mul(parentMat, m4FromNode(node));
      if (node.mesh !== undefined && g.meshes && g.meshes[node.mesh]) {
        var mesh = g.meshes[node.mesh];
        var nm = m3NormalFromMat4(world);
        for (var pi = 0; pi < (mesh.primitives || []).length; pi++) {
          var pr = mesh.primitives[pi];
          if ((pr.mode !== undefined ? pr.mode : 4) !== 4) continue;
          var attrs = pr.attributes || {};
          if (attrs.POSITION === undefined) continue;
          var posR = readFloats(g, bin, attrs.POSITION);
          var pos = posR.data, vcount = posR.count;
          var nrm = null;
          if (attrs.NORMAL !== undefined) nrm = readFloats(g, bin, attrs.NORMAL).data;
          var col = null;
          if (attrs.COLOR_0 !== undefined) {
            var cR = readFloats(g, bin, attrs.COLOR_0);
            col = new Float32Array(vcount * 3);
            for (var ci = 0; ci < vcount; ci++) {
              var base = ci * cR.n;
              col[ci * 3] = cR.data[base]; col[ci * 3 + 1] = cR.data[base + 1]; col[ci * 3 + 2] = cR.data[base + 2];
            }
          }
          var mat = (pr.material !== undefined && g.materials && g.materials[pr.material]) ? g.materials[pr.material] : {};
          var pbr = mat.pbrMetallicRoughness || {};
          var rough = (typeof pbr.roughnessFactor === 'number') ? pbr.roughnessFactor : 0.55;
          var metal = (typeof pbr.metallicFactor === 'number') ? pbr.metallicFactor : 0.0;
          var baseCol = pbr.baseColorFactor ? [pbr.baseColorFactor[0], pbr.baseColorFactor[1], pbr.baseColorFactor[2]] : [0.86, 0.68, 0.36];
          // fallback color if no vertex colors (or if vertex colors are all 1? keep vertex)
          if (!col) {
            col = new Float32Array(vcount * 3);
            for (var cj = 0; cj < vcount; cj++) { col[cj * 3] = baseCol[0]; col[cj * 3 + 1] = baseCol[1]; col[cj * 3 + 2] = baseCol[2]; }
          }
          // transform positions + normals
          for (var vi = 0; vi < vcount; vi++) {
            var x = pos[vi * 3], y = pos[vi * 3 + 1], z = pos[vi * 3 + 2];
            var tp = m4TransformPoint(world, x, y, z);
            pos[vi * 3] = tp[0]; pos[vi * 3 + 1] = tp[1]; pos[vi * 3 + 2] = tp[2];
            if (nrm) {
              var nx = nrm[vi * 3], ny = nrm[vi * 3 + 1], nz = nrm[vi * 3 + 2];
              var tx = nm[0] * nx + nm[1] * ny + nm[2] * nz;
              var ty = nm[3] * nx + nm[4] * ny + nm[5] * nz;
              var tz = nm[6] * nx + nm[7] * ny + nm[8] * nz;
              var nl = Math.hypot(tx, ty, tz) || 1;
              nrm[vi * 3] = tx / nl; nrm[vi * 3 + 1] = ty / nl; nrm[vi * 3 + 2] = tz / nl;
            }
          }
          var indices;
          if (pr.indices !== undefined) indices = readIndices(g, bin, pr.indices);
          else { indices = new Uint32Array(vcount); for (var ii = 0; ii < vcount; ii++) indices[ii] = ii; }
          prims.push({ positions: pos, normals: nrm, colors: col, indices: indices, count: indices.length, rough: rough, metal: metal });
        }
      }
      if (node.children) for (var ch = 0; ch < node.children.length; ch++) visit(node.children[ch], world);
    }
    for (var r = 0; r < roots.length; r++) visit(roots[r], m4Identity());
    if (!prims.length) throw new Error('No triangle geometry in GLB');
    // normalize: center bbox, max dimension -> 1.9
    var min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (var a = 0; a < prims.length; a++) {
      var pa = prims[a].positions;
      for (var k = 0; k < pa.length; k += 3) {
        if (pa[k] < min[0]) min[0] = pa[k]; if (pa[k] > max[0]) max[0] = pa[k];
        if (pa[k + 1] < min[1]) min[1] = pa[k + 1]; if (pa[k + 1] > max[1]) max[1] = pa[k + 1];
        if (pa[k + 2] < min[2]) min[2] = pa[k + 2]; if (pa[k + 2] > max[2]) max[2] = pa[k + 2];
      }
    }
    var cx = (min[0] + max[0]) / 2, cy = (min[1] + max[1]) / 2, cz = (min[2] + max[2]) / 2;
    var ext = Math.max(max[0] - min[0], max[1] - min[1], max[2] - min[2]) || 1;
    var scale = 1.9 / ext;
    for (var b = 0; b < prims.length; b++) {
      var pb = prims[b].positions;
      for (var q = 0; q < pb.length; q += 3) {
        pb[q] = (pb[q] - cx) * scale; pb[q + 1] = (pb[q + 1] - cy) * scale; pb[q + 2] = (pb[q + 2] - cz) * scale;
      }
      if (!prims[b].normals) {
        // flat normals fallback
        var posB = prims[b].positions, idxB = prims[b].indices, nn = new Float32Array(posB.length);
        for (var t = 0; t < idxB.length; t += 3) {
          var i0 = idxB[t] * 3, i1 = idxB[t + 1] * 3, i2 = idxB[t + 2] * 3;
          var ux = posB[i1] - posB[i0], uy = posB[i1 + 1] - posB[i0 + 1], uz = posB[i1 + 2] - posB[i0 + 2];
          var vx = posB[i2] - posB[i0], vy = posB[i2 + 1] - posB[i0 + 1], vz = posB[i2 + 2] - posB[i0 + 2];
          var fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx;
          for (var vv = 0; vv < 3; vv++) { nn[idxB[t + vv] * 3] += fx; nn[idxB[t + vv] * 3 + 1] += fy; nn[idxB[t + vv] * 3 + 2] += fz; }
        }
        for (var z = 0; z < nn.length; z += 3) { var l = Math.hypot(nn[z], nn[z + 1], nn[z + 2]) || 1; nn[z] /= l; nn[z + 1] /= l; nn[z + 2] /= l; }
        prims[b].normals = nn;
      }
    }
    return prims;
  }

  var VS = '#version 300 es\nprecision highp float;\nlayout(location=0) in vec3 aPos; layout(location=1) in vec3 aNormal; layout(location=2) in vec3 aColor;\nuniform mat4 uViewProj;\nout vec3 vPos; out vec3 vNormal; out vec3 vColor;\nvoid main(){ vPos=aPos; vNormal=aNormal; vColor=aColor; gl_Position=uViewProj*vec4(aPos,1.0); }';
  var FS = '#version 300 es\nprecision highp float;\nin vec3 vPos; in vec3 vNormal; in vec3 vColor;\nuniform vec3 uCamPos; uniform float uRough; uniform float uMetal;\nout vec4 outColor;\nvoid main(){\n vec3 N=normalize(vNormal);\n if(!gl_FrontFacing) N=-N;\n vec3 V=normalize(uCamPos-vPos);\n vec3 L1=normalize(vec3(-0.55,0.95,0.85));\n vec3 L2=normalize(vec3(0.85,0.35,-0.65));\n vec3 L3=normalize(vec3(0.1,-0.5,0.5));\n vec3 base=max(vColor,vec3(0.0));\n float ndl1=max(dot(N,L1),0.0); float ndl2=max(dot(N,L2),0.0); float ndl3=max(dot(N,L3),0.0);\n vec3 hemi=mix(vec3(0.34,0.38,0.46), vec3(0.48,0.43,0.36), N.y*0.5+0.5);\n vec3 col=base*(hemi*0.62 + vec3(1.15,1.02,0.86)*ndl1*0.92 + vec3(0.38,0.46,0.57)*ndl2*0.42 + vec3(0.55,0.50,0.42)*ndl3*0.16);\n vec3 H=normalize(L1+V);\n float shin=mix(110.0,10.0,uRough);\n float spec=pow(max(dot(N,H),0.0),shin)*mix(0.65,0.08,uRough);\n col += vec3(1.0,0.93,0.80)*spec*(0.45+0.55*(1.0-uMetal));\n float rim=pow(1.0-max(dot(N,V),0.0),2.5);\n col += vec3(0.36,0.45,0.56)*rim*0.15;\n col=(col*(2.51*col+0.03))/(col*(2.43*col+0.59)+0.14);\n col=pow(clamp(col,0.0,1.0),vec3(1.0/2.2));\n outColor=vec4(col,1.0);\n}';

  function GLBViewer(canvas, opts) {
    if (!(this instanceof GLBViewer)) return new GLBViewer(canvas, opts);
    this.canvas = canvas; this.opts = opts || {};
    this.gl = null; this.program = null; this.prims = []; this.modelUrl = '';
    this.yaw = -0.42; this.pitch = 0.16; this.baseZoom = (this.opts && this.opts.initialZoom) || 1.0; this.zoom = this.baseZoom; this.autoRotate = false;
    this._pointers = new Map(); this._pinchDist = 0; this._last = null; this._raf = 0; this._token = 0;
    this._dirty = true; this._lastTime = 0; this._destroyed = false; this._w = 0; this._h = 0;
    this._initGL(); this._bindEvents();
    if (this.opts.autoRotate) this.autoRotate = true;
    this.requestRender();
  }
  GLBViewer._cache = new Map();

  GLBViewer.prototype._initGL = function () {
    var attrs = { alpha: true, antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: false };
    var gl = this.canvas.getContext('webgl2', attrs);
    if (!gl) { this._setState('error', '', 'WebGL2 不可用'); if (this.opts.onState) this.opts.onState({ state: 'error', error: 'WebGL2 unavailable' }); return; }
    this.gl = gl;
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('Shader compile: ' + gl.getShaderInfoLog(s));
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    var p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Program link: ' + gl.getProgramInfoLog(p));
    this.program = p;
    this.loc = {
      aPos: gl.getAttribLocation(p, 'aPos'), aNormal: gl.getAttribLocation(p, 'aNormal'), aColor: gl.getAttribLocation(p, 'aColor'),
      viewProj: gl.getUniformLocation(p, 'uViewProj'), camPos: gl.getUniformLocation(p, 'uCamPos'),
      rough: gl.getUniformLocation(p, 'uRough'), metal: gl.getUniformLocation(p, 'uMetal')
    };
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.clearColor(0, 0, 0, 0);
  };

  GLBViewer.prototype._setState = function (state, url, error) {
    var c = this.canvas;
    c.dataset.state = state;
    if (url) c.dataset.modelUrl = url;
    if (error) c.dataset.error = String(error).slice(0, 200); else delete c.dataset.error;
    try { c.dispatchEvent(new CustomEvent('glbstate', { detail: { state: state, url: url || '', error: error || '' } })); } catch (e) {}
    if (this.opts.onState) { try { this.opts.onState({ state: state, url: url || '', error: error || '' }); } catch (e) {} }
  };

  GLBViewer.prototype._bindEvents = function () {
    var self = this, c = this.canvas;
    c.style.touchAction = 'none';
    c.addEventListener('pointerdown', function (e) {
      if (!self.prims.length) return;
      e.preventDefault();
      try { c.setPointerCapture(e.pointerId); } catch (err) {}
      self._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (self._pointers.size === 2) {
        var pts = Array.from(self._pointers.values());
        self._pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
      self._last = { x: e.clientX, y: e.clientY };
      c.classList.add('grabbing');
    });
    c.addEventListener('pointermove', function (e) {
      if (!self._pointers.has(e.pointerId)) return;
      e.preventDefault();
      self._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (self._pointers.size === 2) {
        var pts = Array.from(self._pointers.values());
        var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (self._pinchDist > 0 && d > 0) {
          self.zoom = Math.max(0.62, Math.min(2.5, self.zoom * (self._pinchDist / d)));
          self._pinchDist = d;
          self._dirty = true; self.requestRender();
        }
        return;
      }
      if (self._last) {
        var dx = e.clientX - self._last.x, dy = e.clientY - self._last.y;
        self.yaw -= dx * 0.008;
        self.pitch = Math.max(-0.32, Math.min(1.12, self.pitch + dy * 0.006));
        self._last = { x: e.clientX, y: e.clientY };
        self._dirty = true; self.requestRender();
      }
    });
    function end(e) {
      self._pointers.delete(e.pointerId);
      if (self._pointers.size < 2) self._pinchDist = 0;
      if (self._pointers.size === 0) { self._last = null; c.classList.remove('grabbing'); }
      else { var pts = Array.from(self._pointers.values()); self._last = { x: pts[0].x, y: pts[0].y }; }
    }
    c.addEventListener('pointerup', end);
    c.addEventListener('pointercancel', end);
    c.addEventListener('lostpointercapture', end);
    c.addEventListener('wheel', function (e) {
      if (!self.prims.length) return;
      e.preventDefault();
      self.zoom = Math.max(0.62, Math.min(2.5, self.zoom * Math.exp(e.deltaY * 0.0012)));
      self._dirty = true; self.requestRender();
    }, { passive: false });
    if (window.ResizeObserver) {
      this._ro = new ResizeObserver(function () { self._resize(); self._dirty = true; self.requestRender(); });
      this._ro.observe(c);
    } else {
      this._onResize = function () { self._resize(); self._dirty = true; self.requestRender(); };
      window.addEventListener('resize', this._onResize);
    }
    this._resize();
  };

  GLBViewer.prototype._resize = function () {
    var c = this.canvas;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rect = c.getBoundingClientRect();
    var w = Math.max(1, Math.round((rect.width || c.clientWidth || 320) * dpr));
    var h = Math.max(1, Math.round((rect.height || c.clientHeight || 240) * dpr));
    if (w !== this._w || h !== this._h) {
      this._w = w; this._h = h; c.width = w; c.height = h;
      if (this.gl) this.gl.viewport(0, 0, w, h);
    }
  };

  GLBViewer.prototype.reset = function () {
    this.yaw = -0.42; this.pitch = 0.16; this.zoom = this.baseZoom;
    this.autoRotate = false; this._dirty = true; this.requestRender();
    if (this.opts.onAuto) this.opts.onAuto(false);
  };

  GLBViewer.prototype.setAutoRotate = function (on) {
    this.autoRotate = !!on;
    if (this.autoRotate) this.requestRender(); else this._dirty = true;
    if (this.opts.onAuto) this.opts.onAuto(this.autoRotate);
  };

  GLBViewer.prototype.load = function (url) {
    var self = this;
    if (!this.gl) { this._setState('error', url, 'WebGL2 不可用'); return Promise.reject(new Error('WebGL2 unavailable')); }
    this._token++;
    var token = this._token;
    this.modelUrl = url;
    this._setState('loading', url);
    var cached = GLBViewer._cache.get(url);
    if (cached) {
      // refresh LRU
      GLBViewer._cache.delete(url); GLBViewer._cache.set(url, cached);
      try { this._upload(cached); this._setState('ready', url); this._dirty = true; this.requestRender(); return Promise.resolve(cached); }
      catch (e) { this._setState('error', url, e.message); return Promise.reject(e); }
    }
    return fetch(url, { cache: 'force-cache' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.arrayBuffer();
    }).then(function (buf) {
      if (token !== self._token || self._destroyed) return null;
      var obj = parseContainer(buf);
      var prims = buildModel(obj.json, obj.bin);
      GLBViewer._cache.set(url, prims);
      while (GLBViewer._cache.size > MAX_CACHE) {
        var first = GLBViewer._cache.keys().next().value;
        GLBViewer._cache.delete(first);
      }
      self._upload(prims);
      self._setState('ready', url);
      self._dirty = true; self.requestRender();
      return prims;
    }).catch(function (err) {
      if (token !== self._token || self._destroyed) return null;
      self._setState('error', url, err && err.message ? err.message : String(err));
      throw err;
    });
  };

  GLBViewer.prototype._upload = function (prims) {
    var gl = this.gl;
    this._freeGPU();
    this.prims = [];
    for (var i = 0; i < prims.length; i++) {
      var pm = prims[i];
      var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      function buf(data, loc, size) {
        var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
        return b;
      }
      var bPos = buf(pm.positions, this.loc.aPos, 3);
      var bNrm = buf(pm.normals, this.loc.aNormal, 3);
      var bCol = buf(pm.colors, this.loc.aColor, 3);
      var ibo = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, pm.indices, gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      this.prims.push({ vao: vao, buffers: [bPos, bNrm, bCol, ibo], count: pm.count, rough: pm.rough, metal: pm.metal });
    }
  };

  GLBViewer.prototype._freeGPU = function () {
    var gl = this.gl; if (!gl) return;
    for (var i = 0; i < this.prims.length; i++) {
      var p = this.prims[i];
      if (p.vao) gl.deleteVertexArray(p.vao);
      for (var j = 0; j < p.buffers.length; j++) gl.deleteBuffer(p.buffers[j]);
    }
    this.prims = [];
  };

  GLBViewer.prototype.requestRender = function () {
    if (this._raf || this._destroyed || !this.gl) return;
    var self = this;
    this._raf = requestAnimationFrame(function (t) { self._raf = 0; self._frame(t || performance.now()); });
  };

  GLBViewer.prototype._frame = function (now) {
    if (this._destroyed) return;
    var dt = this._lastTime ? Math.min(0.05, (now - this._lastTime) / 1000) : 0;
    this._lastTime = now;
    if (this.autoRotate && this.prims.length) {
      this.yaw += dt * 0.42;
      this._dirty = true;
    }
    if (this._dirty || this.autoRotate) {
      this._dirty = false;
      this._render();
    }
    if (this.autoRotate) {
      this._raf = requestAnimationFrame(this._boundFrame || (this._boundFrame = this._frame.bind(this)));
    } else {
      this._lastTime = 0;
    }
  };

  GLBViewer.prototype._render = function () {
    var gl = this.gl; if (!gl || !this.program) return;
    this._resize();
    var w = this._w, h = this._h;
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (!this.prims.length) return;
    var aspect = w / Math.max(1, h);
    var fov = 32 * Math.PI / 180;
    var dist = 4.35 * this.zoom * (aspect < 1 ? Math.max(1, 1 / Math.pow(aspect, 0.85)) : 1);
    var cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    var cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    var eye = [Math.sin(this.yaw) * cp * dist, sp * dist + 0.05, Math.cos(this.yaw) * cp * dist];
    var proj = m4Perspective(fov, aspect, 0.05, 80);
    var view = m4LookAt(eye, [0, 0, 0], [0, 1, 0]);
    var vp = m4Mul(proj, view);
    gl.useProgram(this.program);
    gl.uniformMatrix4fv(this.loc.viewProj, false, new Float32Array(vp));
    gl.uniform3fv(this.loc.camPos, new Float32Array(eye));
    for (var i = 0; i < this.prims.length; i++) {
      var p = this.prims[i];
      gl.uniform1f(this.loc.rough, p.rough);
      gl.uniform1f(this.loc.metal, p.metal);
      gl.bindVertexArray(p.vao);
      gl.drawElements(gl.TRIANGLES, p.count, gl.UNSIGNED_INT, 0);
    }
    gl.bindVertexArray(null);
  };

  GLBViewer.prototype.showFallback = function (show) {
    if (this.canvas) this.canvas.style.visibility = show ? 'hidden' : 'visible';
  };

  GLBViewer.prototype.dispose = function () {
    this._destroyed = true; this._token++;
    if (this._raf) cancelAnimationFrame(this._raf);
    if (this._ro) this._ro.disconnect();
    if (this._onResize) window.removeEventListener('resize', this._onResize);
    try { this._freeGPU(); } catch (e) {}
    if (this.gl) { try { var ext = this.gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext(); } catch (e) {} }
  };

  window.GLBViewer = GLBViewer;
})();
