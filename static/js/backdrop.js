/* Page background: a night road made of points. Scrolling drives along it. */
(function () {
  "use strict";
  const cv = document.createElement("canvas"); cv.className = "backdrop"; cv.setAttribute("aria-hidden", "true"); document.body.prepend(cv);
  const g = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  const RAMP = ["#4a2f86", "#6d3aa3", "#9a49ad", "#c863a6"];
  let W = 0, H = 0, queued = false;
  const bend = z => 7 * Math.sin(z * 0.021) + 4 * Math.sin(z * 0.047 + 1);

  function draw() {
    queued = false; g.clearRect(0, 0, W, H);
    const z0 = still ? 0 : scrollY * 0.016, F = Math.max(H * 0.95, W * 0.5), hor = H * 0.3, up = 3.4, cx = bend(z0 + 6), dense = W < 700 ? 0.45 : 1;
    let x = 0, y = 0;
    const put = (wx, h, d) => { x = W / 2 + (wx - cx) * F / d; y = hor + (up - h) * F / d; return x > -20 && x < W + 20 && y > -20 && y < H + 20; };
    // Ground, in the ring-like rows a LiDAR leaves behind.
    for (let i = 0; i < 74; i++) {
      const z = Math.floor(z0 / 0.8) * 0.8 + i * 0.8 + 2.2, d = z - z0; if (d < 2) continue; const row = Math.round(z / 0.8), c = bend(z), m = Math.round(150 * dense);
      for (let j = 0; j < m; j++) { const o = (j / m - 0.5) * (30 + d * 1.7) + 0.5 * rnd(row, j); if (Math.abs(o) < 3.9 && j % 3) continue; if (!put(c + o, 0.12 * Math.sin(o * 0.9 + z), d)) continue; g.globalAlpha = Math.min(0.75, 17 / d) * (0.45 + 0.55 * rnd(j, row)); g.fillStyle = Math.abs(o) < 3.9 ? "#2bb5a0" : "#8d86ab"; const s = Math.min(2.6, Math.max(1.2, F * 0.014 / d)); g.fillRect(x, y, s, s); }
      for (const e of [-3.9, 3.9]) for (let k = 0; k < 5; k++) { const zz = z + k * 0.16, dd = zz - z0; if (dd > 6 && put(bend(zz) + e, 0, dd)) { g.globalAlpha = Math.min(0.42, 7 / dd); g.fillStyle = "#b8abd4"; const s = Math.min(2.2, Math.max(1.1, F * 0.012 / dd)); g.fillRect(x, y, s, s); } }
      if (row % 6 < 3) for (let k = 0; k < 5; k++) { const zz = z + k * 0.16, dd = zz - z0; if (dd > 6 && put(bend(zz), 0, dd)) { g.globalAlpha = Math.min(0.42, 7 / dd); g.fillStyle = "#b8abd4"; const s = Math.min(2.2, Math.max(1.1, F * 0.012 / dd)); g.fillRect(x, y, s, s); } }
    }
    // Trees on both sides.
    for (let i = Math.floor((z0 + 4) / 3.4); i < (z0 + 62) / 3.4; i++) {
      const z = i * 3.4 + 1.5 * rnd(i, 1), d = z - z0; if (d < 6) continue; const o = (i % 2 ? 1 : -1) * (6.8 + 7 * rnd(i, 3)), tall = 4 + 3.4 * rnd(i, 4), m = Math.round(Math.min(950, 11000 / d) * dense);
      for (let j = 0; j < m; j++) {
        let a = 0, h, r = 0; if (j % 7 === 0) { h = tall * 0.7 * rnd(i, j); a = 0.2 * (rnd(j, i) - 0.5); } else { const t = 6.283 * rnd(i, j), u = 2 * rnd(j, i) - 1; r = 2 * Math.cbrt(0.3 + 0.7 * rnd(i + j, 7)); a = r * Math.sqrt(1 - u * u) * Math.cos(t); h = tall * 0.86 + r * u * 0.8; }
        if (!put(bend(z) + o + a, h, d)) continue; g.globalAlpha = Math.min(0.85, 26 / d); g.fillStyle = RAMP[Math.max(0, Math.min(3, Math.floor(h / tall * 3.1)))]; const s = Math.min(4, Math.max(1.3, F * 0.028 / d)); g.fillRect(x, y, s, s);
      }
    }
    for (let i = 0; i < 170 * dense; i++) { g.globalAlpha = 0.15 + 0.4 * rnd(i, 5); g.fillStyle = "#b8abd4"; g.fillRect(W * rnd(i, 1), hor * 0.98 * rnd(i, 2), 1.3, 1.3); }
    g.globalAlpha = 1;
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  function resize() { const q = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; cv.width = W * q; cv.height = H * q; g.setTransform(q, 0, 0, q, 0, 0); ask(); }
  addEventListener("resize", resize); if (!still) addEventListener("scroll", ask, { passive: true }); resize();
})();
