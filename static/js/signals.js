/* Live demo for the WorldQuant page: many weak trading signals, and what
   happens when they are blended. All numbers are simulated. */
(function () {
  "use strict";
  const cv = document.getElementById("signals"); if (!cv) return;
  const g = cv.getContext("2d"), $ = id => document.getElementById(id);
  const count = $("sig-count"), overlap = $("sig-overlap"), toggle = $("sig-toggle");
  const MAX = 90, DAYS = 420, EDGE = 0.75 / Math.sqrt(252); // each signal: yearly risk-adjusted return 0.75
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185 * Math.random());
  const own = Array.from({ length: MAX }, () => []), shared = [];
  const HUE = ["#8b5cff", "#5fe3ff", "#b9569a", "#ff7a6d", "#ffc23d"];
  let W = 0, H = 0, running = false, visible = true, last = 0, n = 0, rho = 0;

  function day() { shared.push(gauss()); if (shared.length > DAYS) shared.shift(); for (const s of own) { s.push(gauss()); if (s.length > DAYS) s.shift(); } }
  for (let i = 0; i < DAYS; i++) day();

  function draw() {
    if (!W) return;
    g.clearRect(0, 0, W, H);
    const a = Math.sqrt(rho), b = Math.sqrt(1 - rho), top = H * 0.72, sum = new Float32Array(DAYS), mix = new Float32Array(DAYS + 1), curves = [];
    for (let k = 0; k < n; k++) { let c = 0; const y = new Float32Array(DAYS + 1); for (let t = 0; t < DAYS; t++) { const r = EDGE + a * shared[t] + b * own[k][t]; c += r; y[t + 1] = c; sum[t] += r; } curves.push(y); }
    const risk = n * Math.sqrt((1 + (n - 1) * rho) / n); // same risk as one signal
    for (let t = 0; t < DAYS; t++) mix[t + 1] = mix[t] + sum[t] / risk;
    let lo = 0, hi = 1; for (const y of curves.concat([mix])) for (const v of y) { if (v < lo) lo = v; if (v > hi) hi = v; }
    const X = t => 8 + (W - 16) * t / DAYS, Y = v => 14 + (top - 28) * (1 - (v - lo) / (hi - lo)), dot = W < 700 ? 1.3 : 1.7;
    curves.forEach((y, k) => { g.fillStyle = HUE[k % 5]; g.globalAlpha = Math.max(0.16, 0.7 - n / 130); for (let t = 0; t <= DAYS; t++) { const x = X(t); g.fillRect(x, Y(y[t]), dot, dot); if (n < 40 && t) g.fillRect(x - (W / DAYS) / 2, (Y(y[t]) + Y(y[t - 1])) / 2, dot, dot); } });
    g.globalAlpha = 1; g.strokeStyle = "rgba(246,243,255,.28)"; g.lineWidth = 1; g.beginPath(); g.moveTo(8, Y(0)); g.lineTo(W - 8, Y(0)); g.stroke();
    g.strokeStyle = "#f6f3ff"; g.lineWidth = 3.5; g.lineJoin = "round"; g.beginPath(); for (let t = 0; t <= DAYS; t++) g.lineTo(X(t), Y(mix[t])); g.stroke();
    const mid = H * 0.86, bw = (W - 16) / DAYS; for (let t = 0; t < DAYS; t++) { const r = sum[t] / risk; g.fillStyle = r > 0 ? "#2bb5a0" : "#ff7a6d"; const h = Math.min(H * 0.13, Math.abs(r) * H * 0.042); g.fillRect(X(t), r > 0 ? mid - h : mid, Math.max(1, bw * 0.7), h); }
  }
  function read() {
    n = +count.value; rho = +overlap.value / 100;
    $("sig-count-out").textContent = n; $("sig-overlap-out").textContent = rho.toFixed(2);
    $("sig-ir").textContent = (0.75 * Math.sqrt(n / (1 + (n - 1) * rho))).toFixed(2); draw();
  }
  function resize() { const q = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * q; cv.height = H * q; g.setTransform(q, 0, 0, q, 0, 0); draw(); }
  function frame(now) { if (!running || !visible) return; if (now - last > 60) { last = now; day(); draw(); } requestAnimationFrame(frame); }
  function run(on) { running = on; toggle.textContent = on ? "Pause" : "Play"; if (on) requestAnimationFrame(frame); }
  count.addEventListener("input", read); overlap.addEventListener("input", read); toggle.addEventListener("click", () => run(!running)); addEventListener("resize", resize);
  new IntersectionObserver(e => { const was = visible; visible = e[0].isIntersecting; if (visible && !was && running) requestAnimationFrame(frame); }).observe(cv);
  $("sig-controls").hidden = false; resize(); read(); run(!matchMedia("(prefers-reduced-motion: reduce)").matches);
})();
