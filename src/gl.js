/* ALTUS — the folded ribbon of the logo, alive. One persistent WebGL canvas that reshapes per page. */
(function () {
  'use strict';
  var cv = document.getElementById('gl');
  var root = document.documentElement;
  var noop = { morph: function () {}, drawIn: function () {}, scroll: function () {}, end: function () {}, run: function () {}, frame: function () {}, frameEnd: function () {}, ready: false };
  if (!cv) { window.ALTGL = noop; return; }
  var gl = null;
  try { gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: false }); } catch (e) {}
  if (!gl) { root.classList.add('no-gl'); window.ALTGL = noop; return; }
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var N = 220;

  /* ---------- shader ---------- */
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  var VS = 'attribute vec3 aP;attribute vec3 aN;attribute vec2 aU;uniform mat4 uM;varying vec3 vN;varying vec2 vU;varying vec3 vP;' +
    'void main(){vN=aN;vU=aU;vP=aP;gl_Position=uM*vec4(aP,1.);}';
  var FS = 'precision highp float;varying vec3 vN;varying vec2 vU;varying vec3 vP;' +
    'uniform vec3 uA,uB,uC,uK;uniform float uG,uS,uO,uC0,uC1,uCut,uLit;' +
    'void main(){' +
    'float k=(vU.y-.5)*uCut;' +
    'if(vU.x<uC0+k||vU.x>uC1+k)discard;' +
    'vec3 n=normalize(vN);float f=1.;if(!gl_FrontFacing){n=-n;f=0.;}' +
    'vec3 L=normalize(vec3(-.4,.75,.55));' +
    'float d=max(dot(n,L),0.);float s=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),22.);' +
    'vec3 fr=mix(uA,uB,smoothstep(0.,uG,vU.x));fr=mix(fr,uC,smoothstep(uG,1.001,vU.x));' +
    'vec3 c=mix(fr*uK,fr,f);' +
    'c=c*mix(1.,.6+.52*d,uLit)*(.93+.07*sin(vU.y*3.1416))+s*.2*uLit+.1*exp(-pow((vU.x-uS)*8.,2.))*uLit;' +
    'gl_FragColor=vec4(c*uO,uO);}';
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { root.classList.add('no-gl'); window.ALTGL = noop; return; }
  gl.useProgram(pr);
  var L = {};
  ['aP', 'aN', 'aU'].forEach(function (k) { L[k] = gl.getAttribLocation(pr, k); });
  ['uM', 'uA', 'uB', 'uC', 'uK', 'uG', 'uS', 'uO', 'uC0', 'uC1', 'uCut', 'uLit'].forEach(function (k) { L[k] = gl.getUniformLocation(pr, k); });
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.enable(gl.DEPTH_TEST);

  /* ---------- ribbon mesh ---------- */
  function Ribbon() {
    var V = (N + 1) * 2, uv = new Float32Array(V * 2), idx = new Uint16Array(N * 6), i;
    for (i = 0; i <= N; i++) { uv[i * 4] = uv[i * 4 + 2] = i / N; uv[i * 4 + 1] = 0; uv[i * 4 + 3] = 1; }
    for (i = 0; i < N; i++) { var a = i * 2; idx[i * 6] = a; idx[i * 6 + 1] = a + 2; idx[i * 6 + 2] = a + 1; idx[i * 6 + 3] = a + 1; idx[i * 6 + 4] = a + 2; idx[i * 6 + 5] = a + 3; }
    this.p = new Float32Array(V * 3); this.n = new Float32Array(V * 3);
    this.bp = gl.createBuffer(); this.bn = gl.createBuffer(); this.bu = gl.createBuffer(); this.bi = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bu); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.bi); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  }
  Ribbon.prototype.build = function (C, TW, WD) {
    var p = this.p, q = this.n;
    for (var i = 0; i <= N; i++) {
      var i0 = Math.max(0, i - 1) * 3, i1 = Math.min(N, i + 1) * 3, k = i * 3;
      var tx = C[i1] - C[i0], ty = C[i1 + 1] - C[i0 + 1], tz = C[i1 + 2] - C[i0 + 2];
      var tl = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      var bx = ty, by = -tx, bl = Math.sqrt(bx * bx + by * by) || 1; bx /= bl; by /= bl;
      var nx = by * tz, ny = -bx * tz, nz = bx * ty - by * tx;
      var c = Math.cos(TW[i]), s = Math.sin(TW[i]);
      var wx = c * bx + s * nx, wy = c * by + s * ny, wz = s * nz;
      var mx = ty * wz - tz * wy, my = tz * wx - tx * wz, mz = tx * wy - ty * wx;
      var h = WD[i] * 0.5, j = i * 6;
      p[j] = C[k] + wx * h; p[j + 1] = C[k + 1] + wy * h; p[j + 2] = C[k + 2] + wz * h;
      p[j + 3] = C[k] - wx * h; p[j + 4] = C[k + 1] - wy * h; p[j + 5] = C[k + 2] - wz * h;
      q[j] = q[j + 3] = mx; q[j + 1] = q[j + 4] = my; q[j + 2] = q[j + 5] = mz;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bp); gl.bufferData(gl.ARRAY_BUFFER, p, gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bn); gl.bufferData(gl.ARRAY_BUFFER, q, gl.DYNAMIC_DRAW);
  };
  Ribbon.prototype.draw = function () {
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bp); gl.enableVertexAttribArray(L.aP); gl.vertexAttribPointer(L.aP, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bn); gl.enableVertexAttribArray(L.aN); gl.vertexAttribPointer(L.aN, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bu); gl.enableVertexAttribArray(L.aU); gl.vertexAttribPointer(L.aU, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.bi); gl.drawElements(gl.TRIANGLES, N * 6, gl.UNSIGNED_SHORT, 0);
  };

  /* ---------- paths ---------- */
  function cr(a, b, c, d, t) { var t2 = t * t, t3 = t2 * t; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3); }
  function sample(pts, tw) {
    var m = pts.length, D = N * 8, P = [], T = [], i;
    for (i = 0; i <= D; i++) {
      var u = i / D * (m - 1), k = Math.min(m - 2, Math.floor(u)), f = u - k;
      var a = Math.max(0, k - 1), b = k, c = k + 1, d = Math.min(m - 1, k + 2);
      P.push([cr(pts[a][0], pts[b][0], pts[c][0], pts[d][0], f), cr(pts[a][1], pts[b][1], pts[c][1], pts[d][1], f), cr(pts[a][2], pts[b][2], pts[c][2], pts[d][2], f)]);
      T.push(cr(tw[a], tw[b], tw[c], tw[d], f));
    }
    var Ls = [0];
    for (i = 1; i <= D; i++) Ls.push(Ls[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
    var tot = Ls[D], C = new Float32Array((N + 1) * 3), TW = new Float32Array(N + 1), j = 0;
    for (i = 0; i <= N; i++) {
      var s = tot * i / N; while (j < D - 1 && Ls[j + 1] < s) j++;
      var g = (s - Ls[j]) / ((Ls[j + 1] - Ls[j]) || 1);
      for (var q = 0; q < 3; q++) C[i * 3 + q] = P[j][q] + (P[j + 1][q] - P[j][q]) * g;
      TW[i] = T[j] + (T[j + 1] - T[j]) * g;
    }
    return { c: C, t: TW };
  }
  function lin(n, f) { var o = []; for (var i = 0; i <= n; i++) o.push(f(i / n, i)); return o; }
  var TAU = Math.PI * 2;
  // colours (logo): navy, deep blue, altus blue, amber
  var NAVY = [0.02, 0.1, 0.36], DEEP = [0.0, 0.24, 0.78], BLUE = [0.0, 0.42, 0.98], SKY = [0.3, 0.6, 1.0], BACK = [0.62, 0.68, 0.78];
  var AMB = [0.94, 0.58, 0.02], AMB2 = [1.0, 0.76, 0.3];

  // each shape: pts, tw (twist per point), w (width), g (gradient peak 0..1), cols [start, peak, end]
  // L / P: placement for landscape / portrait {s, x, y, r}
  var SH = {
    a: { // the logo's A: up the left leg (twisting from its back face), over a rounded apex, down the right leg
      pts: [[-2.05, -3.9, 0.25], [-1.45, -1.9, 0.12], [-0.8, 0.1, 0.04], [-0.32, 1.62, 0.0], [0.12, 2.5, 0.05], [0.62, 2.42, 0.03], [0.95, 1.6, 0.0], [1.45, -0.4, 0.08], [2.15, -3.95, 0.2]],
      tw: [0.35, 0.25, 0.12, 0.05, 0.1, 0.25, 0.3, 0.25, 0.2], w: 0.8, g: 0.55, cols: [NAVY, BLUE, DEEP],
      L: { s: 1.0, x: 2.75, y: -0.15, r: 0, cap: 84 }, P: { s: 0.47, x: 0.18, y: 0, r: -0.06, anchor: 1 },
      sw: { pts: [[-3.75, -1.08, 0.7], [-2.25, -0.56, 0.8], [-0.85, -0.12, 0.85], [0.5, 0.2, 0.85]], tw: [0.0, 0.1, 0.2, 0.25], w: 0.5 }
    },
    rise: {
      pts: [[-3.2, -4.2, -0.6], [-1.6, -2.0, 0.4], [-0.6, -1.9, 0.9], [0.9, -0.5, 0.4], [1.8, -0.2, -0.3], [3.2, 1.6, 0.2], [4.6, 2.3, 0.5], [6.6, 4.4, 0.2]],
      tw: [0, 0.6, 1.5, 2.4, 3.1, 3.8, 4.2, 4.6], w: 0.95, g: 0.999, cols: [NAVY, BLUE, BLUE],
      L: { s: 0.95, x: 1.5, y: 0.0, r: 0 }, P: { s: 0.56, x: 0.1, y: 0, r: 0.22, bleed: 2.1 }
    },
    horizon: {
      pts: [[-3.8, -1.9, 0.0], [-1.6, -1.1, 0.3], [0.4, 0.0, 0.5], [1.9, 1.2, 0.3], [2.6, 2.2, -0.3], [1.7, 2.9, -0.9], [0.9, 2.2, -0.6], [1.5, 1.3, 0.0], [3.0, 1.0, 0.5], [4.9, 1.5, 0.3], [7.0, 2.5, 0.0]],
      tw: [0, 0.3, 0.6, 1.0, 1.6, 2.4, 3.0, 3.3, 3.5, 3.6, 3.8], w: 0.82, g: 0.999, cols: [DEEP, SKY, BLUE],
      L: { s: 1.0, x: 0.2, y: -0.4, r: 0 }, P: { s: 0.5, x: 0.2, y: 0, r: 0.1, bleed: 1.35 }
    },
    coil: {
      pts: lin(14, function (u) { var a = u * TAU * 2.25; return [-1.6 + u * 7.4, -2.2 + u * 4.6 + Math.sin(a) * 1.05, Math.cos(a) * 1.05]; }),
      tw: lin(14, function (u) { return u * TAU * 1.15; }), w: 0.72, g: 0.999, cols: [NAVY, BLUE, SKY],
      L: { s: 0.85, x: 2.3, y: 0.1, r: 0.1 }, P: { s: 0.56, x: 0, y: 0, r: 0.45, bleed: 1.8 }
    },
    s: {
      pts: [[-0.8, 4.4, 0.0], [1.4, 2.7, 0.5], [3.9, 1.3, 0.2], [3.2, -0.1, -0.5], [1.0, -0.6, -0.2], [0.6, -1.9, 0.4], [2.6, -3.0, 0.3], [5.6, -4.2, 0.0]],
      tw: [0, 0.6, 1.4, 2.4, 3.2, 3.9, 4.5, 5.0], w: 0.9, g: 0.999, cols: [BLUE, DEEP, NAVY],
      L: { s: 1.0, x: 0.6, y: 0.0, r: 0 }, P: { s: 0.5, x: 0, y: 0, r: 0.0, bleed: 1.1 }
    },
    steps: {
      pts: [[-3.4, -3.6, 0], [-1.9, -1.7, 0.3], [-1.0, -2.1, 0.2], [0.2, -0.6, 0.3], [1.1, -1.0, 0.2], [2.3, 0.6, 0.3], [3.2, 0.2, 0.2], [4.6, 2.0, 0.3], [6.6, 3.9, 0]],
      tw: [0, 0.3, 0.7, 1.0, 1.4, 1.8, 2.2, 2.6, 3.0], w: 0.85, g: 0.999, cols: [NAVY, BLUE, SKY],
      L: { s: 0.9, x: 1.7, y: 0.0, r: 0 }, P: { s: 0.5, x: 0, y: 0, r: 0.05, bleed: 1.3 }
    },
    ring: {
      pts: lin(16, function (u) { var a = -0.35 + u * TAU * 1.04; return [Math.cos(a) * 2.5, Math.sin(a) * 2.5, Math.sin(a + 0.8) * 1.1]; }),
      tw: lin(16, function (u) { return u * Math.PI; }), w: 0.95, g: 0.5, cols: [DEEP, SKY, NAVY],
      L: { s: 0.84, x: 3.0, y: 0.1, r: 0.2, cap: 92 }, P: { s: 0.5, x: 0.15, y: 0, r: 0.2, bleed: 1.1 }
    },
    inf: {
      pts: lin(18, function (u) { var a = u * TAU * 1.02 - 0.1, d = 1 + Math.sin(a) * Math.sin(a); return [3.2 * Math.cos(a) / d, 2.2 * Math.sin(a) * Math.cos(a) / d, Math.sin(a) * 0.9]; }),
      tw: lin(18, function (u) { return u * TAU; }), w: 0.85, g: 0.5, cols: [NAVY, BLUE, DEEP],
      L: { s: 0.78, x: 3.75, y: 0.0, r: -0.25, cap: 92 }, P: { s: 0.5, x: 0, y: 0, r: -0.35, bleed: 1.15 }
    }
  };
  var ORDER = ['a', 'rise', 'horizon', 'coil', 's', 'steps', 'ring', 'inf'];

  /* ---------- state ---------- */
  var main = new Ribbon(), swoosh = new Ribbon();
  var BASE = {}, cur = 'a', from = null, mT = 1, mDur = 1400, mStart = 0;
  ORDER.forEach(function (k) { var s = SH[k]; BASE[k] = sample(s.pts, s.tw); if (s.sw) BASE[k + ':sw'] = sample(s.sw.pts, s.sw.tw); });
  var W = 1, H = 1, ASP = 1, DPR = 1, PORT = false, FR = 1, TOP = 0.42, TOPE = 0.6;
  var C = new Float32Array((N + 1) * 3), TW = new Float32Array(N + 1), WD = new Float32Array(N + 1);
  var SC = new Float32Array((N + 1) * 3), STW = new Float32Array(N + 1), SWD = new Float32Array(N + 1);
  var placed = {}, placedE = {};

  function bbox(c, r) {
    var cs = Math.cos(r), sn = Math.sin(r), a = [1e9, -1e9, 1e9, -1e9];
    for (var i = 0; i <= N; i++) { var x = c[i * 3], y = c[i * 3 + 1], X = x * cs - y * sn, Y = x * sn + y * cs; if (X < a[0]) a[0] = X; if (X > a[1]) a[1] = X; if (Y < a[2]) a[2] = Y; if (Y > a[3]) a[3] = Y; }
    return a;
  }
  // where a shape sits: landscape beside the hero text, portrait in the free space under it
  function fit(key, shape, FR, TOP) {
    var pl = PORT ? shape.P : shape.L, HH = CAMZ * Math.tan(FOV / 2);
    if (!PORT) {
      // keep the top of the shape clear of the header (cap = px from the top of the screen)
      var ly = HH - FR * HH + pl.y;
      if (pl.cap) { var lb = bbox(BASE[key].c, pl.r), lim = HH - pl.cap / H * 2 * HH, lt = ly + (lb[3] + shape.w / 2) * pl.s; if (lt > lim) ly -= lt - lim; }
      return { s: pl.s, x: pl.x * Math.min(1, ASP / 1.6), y: ly, r: pl.r };
    }
    var bb = bbox(BASE[key].c, pl.r), bw = bb[1] - bb[0], bh = bb[3] - bb[2], visW = 2 * HH * ASP;
    var top = HH - TOP * 2 * HH - 0.28, bot = HH - FR * 2 * HH + 0.12, sc;
    if (pl.anchor) {
      sc = Math.min(0.62, Math.max(pl.s, (top + HH + 0.35) / bh));
      return { s: sc, x: pl.x - (bb[0] + bb[1]) / 2 * sc, y: top - bb[3] * sc, r: pl.r };
    }
    sc = Math.min(pl.s, Math.max(0.8, top - bot) * 0.96 / bh, visW * (pl.bleed || 1.1) / bw);
    return { v: top - bot > 1.5 ? 1 : 0, s: sc, x: pl.x - (bb[0] + bb[1]) / 2 * sc, y: (top + Math.min(bot, top - 0.8)) / 2 - (bb[2] + bb[3]) / 2 * sc, r: pl.r };
  }
  function place(src, T) {
    var cs = Math.cos(T.r), sn = Math.sin(T.r), out = new Float32Array((N + 1) * 3);
    for (var i = 0; i <= N; i++) {
      var x = src.c[i * 3], y = src.c[i * 3 + 1], z = src.c[i * 3 + 2];
      out[i * 3] = (x * cs - y * sn) * T.s + T.x;
      out[i * 3 + 1] = (x * sn + y * cs) * T.s + T.y;
      out[i * 3 + 2] = z * T.s;
    }
    return out;
  }
  function placeSet(placed, fr, top) {
    ORDER.forEach(function (k) {
      var s = SH[k], T = fit(k, s, fr, top), boost = PORT ? 1.22 : 1;
      placed[k] = { c: place(BASE[k], T), t: BASE[k].t, w: PORT ? Math.max(0.36, s.w * T.s * boost) : s.w * T.s, g: s.g, cols: s.cols, v: T.v === 0 ? 0 : 1 };
      if (s.sw) placed[k + ':sw'] = { c: place(BASE[k + ':sw'], T), t: BASE[k + ':sw'].t, w: s.sw.w * T.s * boost };
    });
  }
  function placeAll() { placeSet(placed, FR, TOP); placeSet(placedE, 1, TOPE); }

  /* ---------- camera ---------- */
  var FOV = 30 * Math.PI / 180, CAMZ = 12;
  function mul(a, b) { var o = new Float32Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
  function persp() { var f = 1 / Math.tan(FOV / 2), nr = 0.1, fr = 60; return new Float32Array([f / ASP, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + nr) / (nr - fr), -1, 0, 0, 2 * fr * nr / (nr - fr), 0]); }
  function view(ax, ay, ty, cz) {
    var cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
    // R = Rx * Ry, then translate (0, ty, -cz)
    return new Float32Array([cy, sx * sy, -cx * sy, 0, 0, cx, sx, 0, sy, -sx * cy, cx * cy, 0, 0, ty, -cz, 1]);
  }

  function resize() {
    var w = cv.clientWidth || innerWidth, h = cv.clientHeight || innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    if (Math.abs(w - W) < 2 && Math.abs(h - H) < 140) return;
    W = w; H = h; ASP = W / H; PORT = ASP < 0.9;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    gl.viewport(0, 0, cv.width, cv.height);
    placeAll(); dirty = true;
  }

  /* ---------- animation ---------- */
  var t0 = performance.now(), draw0 = RM ? 1.2 : -0.1, drawT = draw0, drawStart = root.classList.contains('intro') ? Infinity : t0 + 250;
  var px = 0, py = 0, tx = 0, ty = 0, scr = 0, scrT = 0, Q = 0, QT = 0, running = true, dirty = true, raf = 0;
  function eio(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function eo(x) { return 1 - Math.pow(1 - x, 3); }
  function lerp3(a, b, m) { return [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m, a[2] + (b[2] - a[2]) * m]; }

  function frame(now) {
    raf = 0;
    var time = (now - t0) / 1000;
    var m = mT >= 1 ? 1 : eio(Math.min(1, (now - mStart) / mDur));
    if (mT < 1 && now - mStart >= mDur) mT = 1;
    scr += (scrT - scr) * 0.14; Q += (QT - Q) * 0.14;
    var endM = Q > 0.004 && scr > 0.9, set = endM ? placedE : placed;
    if (endM) m = 1;
    var A = set[endM ? cur : (from || cur)], B = set[cur];
    if (!A || !B) return;
    var amp = RM ? 0 : 0.055, i, u;
    for (i = 0; i <= N; i++) {
      u = i / N;
      for (var q = 0; q < 3; q++) C[i * 3 + q] = A.c[i * 3 + q] + (B.c[i * 3 + q] - A.c[i * 3 + q]) * m;
      C[i * 3] += amp * Math.sin(u * 7.1 + time * 0.55);
      C[i * 3 + 1] += amp * Math.sin(u * 5.3 - time * 0.47 + 1.2);
      C[i * 3 + 2] += amp * 2 * Math.sin(u * 4.1 + time * 0.36 + 2.1);
      TW[i] = A.t[i] + (B.t[i] - A.t[i]) * m + (RM ? 0 : 0.18 * Math.sin(time * 0.4 + u * 3.4));
      WD[i] = A.w + (B.w - A.w) * m;
    }
    main.build(C, TW, WD);

    // pointer + scroll
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    var HH0 = CAMZ * Math.tan(FOV / 2), vis = (A.v == null ? 1 : A.v) + ((B.v == null ? 1 : B.v) - (A.v == null ? 1 : A.v)) * m, M, op;
    if (endM) {
      M = mul(persp(), view(-py * 0.09, px * 0.14 + (1 - Math.min(1, Q)) * 0.5, -(1 - Q) * 2 * HH0 * 0.85, CAMZ));
      op = Math.min(1, Q / 0.35) * (1 - Math.min(1, Math.max(0, (Q - 1.45) / 0.45))) * vis;
    } else {
      var sc = Math.min(1.2, scr);
      M = mul(persp(), view(-py * 0.09 + sc * 0.45, px * 0.14 + sc * 0.38, sc * 1.3, CAMZ - sc * 4.2));
      op = (1 - Math.min(1, Math.max(0, (sc - 0.55) / 0.45))) * vis;
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(L.uM, false, M);
    if (!RM && drawT < 1.2) drawT = draw0 + 1.3 * eo(Math.min(1, Math.max(0, (now - drawStart) / 1900)));
    var ca = lerp3(A.cols[0], B.cols[0], m), cb = lerp3(A.cols[1], B.cols[1], m), cc = lerp3(A.cols[2], B.cols[2], m);
    gl.uniform3fv(L.uA, ca); gl.uniform3fv(L.uB, cb); gl.uniform3fv(L.uC, cc); gl.uniform3fv(L.uK, BACK);
    gl.uniform1f(L.uG, A.g + (B.g - A.g) * m);
    gl.uniform1f(L.uS, RM ? -1 : ((time * 0.09) % 1.6) - 0.3);
    gl.uniform1f(L.uO, op);
    gl.uniform1f(L.uC0, 0.02); gl.uniform1f(L.uC1, Math.min(drawT, 1.2)); gl.uniform1f(L.uCut, 0.035); gl.uniform1f(L.uLit, 1);
    main.draw();

    // amber swoosh (only on shapes that have one)
    var SA = set[(endM ? cur : (from || cur)) + ':sw'], SB = set[cur + ':sw'];
    var sOp = (SA ? 1 - m : 0) + (SB ? m : 0);
    if (sOp > 0.01) {
      var src = SB || SA;
      for (i = 0; i <= N; i++) {
        u = i / N;
        for (q = 0; q < 3; q++) SC[i * 3 + q] = src.c[i * 3 + q];
        SC[i * 3 + 1] += amp * 0.8 * Math.sin(u * 4.0 + time * 0.8);
        SC[i * 3 + 2] += amp * Math.sin(u * 3.0 + time * 0.6);
        STW[i] = src.t[i] + (RM ? 0 : 0.12 * Math.sin(time * 0.7 + u * 2.0));
        SWD[i] = src.w * Math.pow(u, 1.35);
      }
      swoosh.build(SC, STW, SWD);
      gl.uniform3fv(L.uA, AMB); gl.uniform3fv(L.uB, AMB2); gl.uniform3fv(L.uC, AMB2); gl.uniform3fv(L.uK, [0.88, 0.8, 0.7]); gl.uniform1f(L.uLit, 0.4);
      gl.uniform1f(L.uG, 0.999);
      var sd = RM ? 1.2 : Math.min(1.2, -0.2 + 1.4 * eo(Math.min(1, Math.max(0, (now - drawStart - 900) / 1200))));
      gl.uniform1f(L.uO, op * Math.min(1, sOp)); gl.uniform1f(L.uC0, -0.2); gl.uniform1f(L.uC1, sd); gl.uniform1f(L.uCut, -0.06);
      swoosh.draw();
    }
    if (running && !RM) raf = requestAnimationFrame(frame);
    else if (mT < 1 || drawT < 1.2) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  window.addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  window.addEventListener('resize', function () { resize(); kick(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });

  window.ALTGL = {
    ready: true,
    morph: function (k, dur) {
      if (!SH[k] || k === cur) return;
      if (mT < 1) { placed._snap = { c: new Float32Array(C), t: new Float32Array(TW), w: WD[0], g: placed[cur].g, cols: placed[cur].cols, v: placed[cur].v }; from = '_snap'; }
      else from = cur;
      cur = k; mDur = RM ? 1 : (dur || 1400); mStart = performance.now(); mT = 0; kick();
    },
    frame: function (f, t) { f = Math.max(0.4, Math.min(1.25, f || 1)); t = Math.max(0.1, Math.min(f - 0.1, t || 0.42)); if (Math.abs(f - FR) > 0.005 || Math.abs(t - TOP) > 0.005) { FR = f; TOP = t; placeAll(); kick(); } },
    set: function (k) { if (SH[k]) { cur = k; from = null; mT = 1; kick(); } },
    scroll: function (p) { scrT = Math.max(0, Math.min(1.2, p)); if (RM) { scr = scrT; kick(); } },
    end: function (q) { QT = Math.max(0, Math.min(2, q || 0)); if (RM) { Q = QT; } kick(); },
    frameEnd: function (t) { t = Math.max(0.2, Math.min(0.85, t || 0.6)); if (Math.abs(t - TOPE) > 0.005) { TOPE = t; placeSet(placedE, 1, TOPE); kick(); } },
    drawIn: function () { if (drawStart === Infinity) { drawStart = performance.now() + 80; kick(); } },
    run: function (on) { running = !!on; if (on) kick(); },
    shapes: ORDER,
    tune: function (k, which, o) { if (SH[k]) { for (var key in o) SH[k][which][key] = o[key]; placeAll(); kick(); } }
  };
  // never wait longer than this for the intro to hand over
  setTimeout(function () { window.ALTGL.drawIn(); }, 12000);
  resize();
  var first = document.querySelector('main[data-shape]');
  if (first && SH[first.getAttribute('data-shape')]) cur = first.getAttribute('data-shape');
  kick();
})();
