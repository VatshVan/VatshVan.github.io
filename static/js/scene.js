/* Homepage scene: the planner seen from behind the buggy, drawn the way the
   team draws its LiDAR recordings. Plain canvas, no libraries. */
(function () {
  "use strict";
  const canvas = document.getElementById("scene");
  if (!canvas || !window.Planner) return;
  const P = window.Planner, ctx = canvas.getContext("2d");
  const toggle = document.getElementById("scene-toggle"), add = document.getElementById("scene-add");
  const sim = P.create();
  let W = 0, HT = 0, F = 1, camX = 0, camY = 0, yaw = 0, sinY = 0, cosY = 1, running = false, visible = true, last = 0;
  const PITCH = 0.40, SP = Math.sin(PITCH), CP = Math.cos(PITCH), UP = 7.6, BACK = 9.5;

  // Deterministic random numbers, so roadside scenery stays put as the car passes.
  const rnd = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };

  // World to screen. Returns depth (0 or less = behind the camera).
  let sx = 0, sy = 0;
  function put(x, y, z) {
    const dx = x - camX, dy = y - camY, f = dx * cosY + dy * sinY, l = -dx * sinY + dy * cosY, h = z - UP;
    const d = f * CP - h * SP;
    if (d < 1) return 0;
    sx = W * 0.5 - l * F / d;
    sy = HT * 0.42 - (h * CP + f * SP) * F / d;
    return d;
  }
  function poly(points, fill) {
    ctx.beginPath();
    for (const p of points) { if (!put(p[0], p[1], p[2] || 0)) return; ctx.lineTo(sx, sy); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  }
  function stroke(points, style, width) {
    ctx.beginPath(); let on = false;
    for (const p of points) if (put(p[0], p[1], p[2] || 0)) { on = true; ctx.lineTo(sx, sy); }
    if (on) { ctx.strokeStyle = style; ctx.lineWidth = width; ctx.stroke(); }
  }
  const edge = (x, off) => { const m = P.slope(x), n = Math.hypot(1, m); return [x - off * m / n, P.centre(x) + off / n]; };

  const RAMP = ["#4a2f86", "#6d3aa3", "#9a49ad", "#c863a6"];
  function ground(from, to) {
    // Footpath and grass as loose points.
    for (let i = Math.floor(from * 2); i < to * 2; i++) {
      const x = i / 2, near = x - sim.x < 16;
      for (let j = 0; j < (near ? 64 : 34); j++) {
        const side = j % 2 ? 1 : -1, off = side * (P.ROAD + 0.35 + 11 * Math.pow(rnd(i, j), 1.4));
        const e = edge(x + rnd(j, i) * 0.5, off), d = put(e[0], e[1], 0);
        if (!d) continue;
        ctx.globalAlpha = Math.min(1, 24 / d) * 0.85;
        ctx.fillStyle = rnd(i, j + 50) > 0.5 ? "#8d86ab" : "#5a5280";
        const s = Math.max(1.3, HT / 24 / d); ctx.fillRect(sx, sy, s, s);
      }
    }
    ctx.globalAlpha = 1;
  }
  function tree(i) {
    const x = i * 4.5 + 2 * rnd(i, 1), side = i % 2 ? 1 : -1, e = edge(x, side * (P.ROAD + 2.6 + 3.4 * rnd(i, 3))), tall = 3.8 + 2.6 * rnd(i, 4);
    const far = x - sim.x, n = Math.round((far < 22 ? 760 : 330) * (W < 700 ? 0.5 : 1));
    for (let j = 0; j < n; j++) {
      let px = e[0], py = e[1], z;
      if (j % 6 === 0) { z = tall * 0.72 * rnd(i, j); px += 0.2 * (rnd(j, i) - 0.5); py += 0.2 * (rnd(j, i + 9) - 0.5); }
      else {
        const a = 6.283 * rnd(i, j), b = Math.acos(2 * rnd(j, i) - 1), r = 1.75 * Math.cbrt(0.35 + 0.65 * rnd(i + j, 7));
        px += r * Math.sin(b) * Math.cos(a) * 1.15; py += r * Math.sin(b) * Math.sin(a) * 1.15; z = tall * 0.86 + r * Math.cos(b) * 0.8;
      }
      const d = put(px, py, z); if (!d) continue;
      ctx.fillStyle = RAMP[Math.min(3, Math.floor(z / tall * 3.2))];
      ctx.globalAlpha = Math.min(1, 46 / d); const s = Math.max(1.6, HT / 13 / d); ctx.fillRect(sx, sy, s, s);
    }
    ctx.globalAlpha = 1;
  }
  function box(x, y, a, len, wid, z0, z1) {
    const c = Math.cos(a), s = Math.sin(a), out = [];
    for (const z of [z0, z1]) for (const [l, w] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) out.push([x + c * l * len / 2 - s * w * wid / 2, y + s * l * len / 2 + c * w * wid / 2, z]);
    return out;
  }
  function wire(b, colour, width) {
    stroke([b[0], b[1], b[2], b[3], b[0]], colour, width); stroke([b[4], b[5], b[6], b[7], b[4]], colour, width);
    for (let i = 0; i < 4; i++) stroke([b[i], b[i + 4]], colour, width);
  }
  function thing(h) {
    const big = h.r > 0.85, col = big ? "#ffc23d" : "#ff6657", len = big ? 3.2 : 1.8, wid = big ? 1.6 : 0.8, tall = big ? 1.6 : 1.45;
    const c = Math.cos(h.a), s = Math.sin(h.a), key = Math.round(h.x * 13);
    for (let j = 0; j < 460; j++) {
      let l = rnd(key, j) - 0.5, w = rnd(j, key) - 0.5, z = rnd(key + j, 3);
      if (j % 3 === 0) l = l > 0 ? 0.47 : -0.47; else if (j % 3 === 1) w = w > 0 ? 0.47 : -0.47;
      if (z > 0.55) l *= 0.62;
      const d = put(h.x + c * l * len - s * w * wid, h.y + s * l * len + c * w * wid, 0.1 + z * tall * 0.94); if (!d) continue;
      ctx.globalAlpha = 0.55 + 0.45 * z; ctx.fillStyle = col; const q = Math.max(1.6, HT / 18 / d); ctx.fillRect(sx, sy, q, q);
    }
    ctx.globalAlpha = 1; wire(box(h.x, h.y, h.a, len + 0.4, wid + 0.4, 0, tall + 0.2), big ? "#ffe08a" : "#ffa79d", 1.6);
  }
  function buggy() {
    const at = (l, w, z) => [sim.x + Math.cos(sim.a) * l - Math.sin(sim.a) * w, sim.y + Math.sin(sim.a) * l + Math.cos(sim.a) * w, z];
    const quad = (a, fill) => poly(a.map(p => at(...p)), fill);
    const L = 1.45, w = 0.72;
    quad([[L, w, 0.02], [L, -w, 0.02], [-L, -w, 0.02], [-L, w, 0.02]], "rgba(6,2,18,.65)");
    for (const l of [0.95, -0.95]) for (const q of [w, -w]) quad([[l + 0.3, q, 0], [l - 0.3, q, 0], [l - 0.3, q, 0.55], [l + 0.3, q, 0.55]], "#08050f");
    quad([[L, w, 0.75], [L, -w, 0.75], [-L, -w, 0.75], [-L, w, 0.75]], "#1b1530");
    for (const q of [w, -w]) quad([[L, q, 0.25], [-L, q, 0.25], [-L, q, 0.75], [L, q, 0.75]], "#cfc9b4");
    quad([[-L, w, 0.25], [-L, -w, 0.25], [-L, -w, 0.8], [-L, w, 0.8]], "#e9e4d0");
    quad([[-L, w * 0.5, 0.34], [-L, -w * 0.5, 0.34], [-L, -w * 0.5, 0.58], [-L, w * 0.5, 0.58]], "#2a2340");
    for (const q of [w, -w]) { stroke([at(-L * 0.86, q, 0.8), at(-L * 0.95, q, 1.75)], "#141020", 5); stroke([at(L * 0.95, q, 0.8), at(L * 0.7, q, 1.75)], "#cfc9b4", 3); }
    quad([[L * 0.95, w + 0.06, 1.8], [L * 0.95, -w - 0.06, 1.8], [-L, -w - 0.06, 1.8], [-L, w + 0.06, 1.8]], "#f4efdc");
    quad([[-L, w + 0.06, 1.7], [-L, -w - 0.06, 1.7], [-L, -w - 0.06, 1.8], [-L, w + 0.06, 1.8]], "#c9c3ad");
    quad([[L * 0.8, 0.11, 2.02], [L * 0.8, -0.11, 2.02], [L * 0.8, -0.11, 1.8], [L * 0.8, 0.11, 1.8]], "#3b3357");
  }

  function draw() {
    if (!W) return;
    yaw += (Math.atan(P.slope(sim.x + 7)) - yaw) * 0.08;
    cosY = Math.cos(yaw); sinY = Math.sin(yaw);
    camX = sim.x - cosY * BACK; camY = sim.y - sinY * BACK;
    ctx.fillStyle = "#0c0620"; ctx.fillRect(0, 0, W, HT);
    ctx.lineJoin = ctx.lineCap = "round";
    const from = sim.x - 8, to = sim.x + 62;
    ground(from, to);
    for (let x = Math.ceil(to); x > from; x -= 1) {
      const d = x - sim.x, t = d < -1 ? 0 : Math.min(1, (d + 1) / 7), fade = Math.max(0, 1 - Math.max(0, d - 34) / 28);
      const mix = (a, b) => Math.round(a + (b - a) * t);
      poly([edge(x, P.ROAD), edge(x, -P.ROAD), edge(x + 1.04, -P.ROAD), edge(x + 1.04, P.ROAD)], `rgba(${mix(66, 30)},${mix(58, 138)},${mix(98, 126)},${0.25 + 0.75 * fade})`);
    }
    for (const side of [P.ROAD, -P.ROAD]) { const l = []; for (let x = from; x < to - 8; x += 1.5) l.push(edge(x, side)); stroke(l, "#f6f3ff", 2.4); }
    for (let i = Math.floor(from / 5); i < (to - 10) / 5; i++) { const x = i * 5; poly([edge(x, 0.09), edge(x, -0.09), edge(x + 2.4, -0.09), edge(x + 2.4, 0.09)], "#f6f3ff"); }

    ctx.lineWidth = 1;
    for (let pass = 0; pass < 2; pass++) for (let k = 0; k < P.K; k++) {
      const c = sim.cost[k] - sim.min, cheap = c < 26;
      if (cheap !== (pass === 1)) continue;
      const line = [[sim.x, sim.y, 0.06]];
      for (let t = 1; t < P.H; t += 2) line.push([sim.px[k * P.H + t], sim.py[k * P.H + t], 0.06]);
      ctx.globalAlpha = cheap ? 0.85 : 0.5;
      stroke(line, cheap ? (c < 9 ? "#ffc23d" : "#ff4d7d") : "#8b5cff", cheap ? 1.8 : 1.1);
    }
    ctx.globalAlpha = 1;
    const left = [], right = [];
    for (let t = 0; t < P.H; t++) {
      const n = Math.min(P.H - 1, t + 1), m = Math.max(0, n - 1), a = Math.atan2(sim.bestY[n] - sim.bestY[m], sim.bestX[n] - sim.bestX[m]), w = 0.28;
      left.push([sim.bestX[t] - Math.sin(a) * w, sim.bestY[t] + Math.cos(a) * w, 0.08]); right.unshift([sim.bestX[t] + Math.sin(a) * w, sim.bestY[t] - Math.cos(a) * w, 0.08]);
    }
    poly(left.concat(right), "rgba(255,255,255,.92)");

    const list = [{ d: sim.x, go: buggy }];
    for (let i = Math.floor(from / 4.5); i * 4.5 < to; i++) list.push({ d: i * 4.5 + 1, go: () => tree(i) });
    for (const h of sim.things) if (h.x < to) list.push({ d: h.x, go: () => thing(h) });
    list.sort((a, b) => b.d - a.d).forEach(o => o.go());

    const sky = ctx.createLinearGradient(0, 0, 0, HT * 0.32); sky.addColorStop(0, "#0c0620"); sky.addColorStop(1, "rgba(12,6,32,0)");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, HT * 0.32);
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    W = canvas.clientWidth; HT = canvas.clientHeight; canvas.width = W * ratio; canvas.height = HT * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0); F = Math.max(HT * 1.02, Math.min(W * 0.95, HT * 1.25)); draw();
  }
  function frame(now) {
    if (!running || !visible) return;
    if (now - last >= 32) { const dt = Math.min((now - last) / 1000, 0.05); last = now; sim.think(); sim.move(dt); draw(); }
    requestAnimationFrame(frame);
  }
  function wake() { last = performance.now(); requestAnimationFrame(frame); }
  function setRunning(on) { running = on; toggle.textContent = on ? "Pause" : "Play"; if (on && visible) wake(); }
  function block(ahead, off) { if (sim.block(ahead, off, Math.random() > 0.5 ? 0.95 : 0.75) && !running) { for (let i = 0; i < 12; i++) sim.think(); draw(); } }

  yaw = Math.atan(P.slope(0));
  for (let i = 0; i < 70; i++) { sim.think(); sim.move(0.033); yaw += (Math.atan(P.slope(sim.x + 7)) - yaw) * 0.08; }
  resize(); window.addEventListener("resize", resize);
  new IntersectionObserver(e => { const was = visible; visible = e[0].isIntersecting; if (visible && !was && running) wake(); }).observe(canvas);
  toggle.addEventListener("click", () => setRunning(!running));
  add.addEventListener("click", () => block(19, Math.random() * 3 - 1.5));
  document.getElementById("scene-controls").hidden = false;
  setRunning(!matchMedia("(prefers-reduced-motion: reduce)").matches);
})();
