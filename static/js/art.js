/* Point-cloud artwork for the projects. Each drawing shows the idea behind the
   project; none of them plots real results. */
(function () {
  "use strict";
  const C = { v: "#8b5cff", p: "#5b2f8f", m: "#b9569a", t: "#2bb5a0", c: "#5fe3ff", a: "#ffc23d", r: "#ff6657", w: "#f6f3ff", g: "#5a5280" };
  const S = Math.sin, T = 6.28318;
  let seed = 1;
  const R = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const N = () => R() + R() + R() - 1.5;
  // Every function calls p(x, y, colour, size, alpha) with x from 0 to 1.6 and y from 0 to 1.
  const art = {
    // Portfolio value after a switch: a dip while taxes are paid, then profit. Monthly profit and loss below.
    "advisor-transition": p => {
      const hold = x => 0.42 - 0.075 * x + 0.012 * S(x * 9) + 0.007 * S(x * 23), swap = x => hold(x) + 0.075 * Math.exp(-(((x - 0.34) / 0.2) ** 2)) - 0.25 * Math.max(0, x - 0.56) ** 1.35 + 0.006 * S(x * 31);
      for (let i = 0; i < 1500; i++) { const x = 0.07 + 1.46 * i / 1500, a = hold(x), b = swap(x); p(x, a + N() * 0.003, C.a, 1.35, 0.95); p(x, b + N() * 0.004, C.w, 1.7, 1); for (let j = 0; j < 4; j++) p(x, a + (b - a) * R(), b > a ? C.r : C.t, 1.15, 0.75); }
      for (let m = 0; m < 24; m++) { const x = 0.07 + m * 0.0612, d = (swap(x) - swap(x + 0.0612) - hold(x) + hold(x + 0.0612)) * 3.1, up = d > 0; for (let i = 0; i < 50 + 2300 * Math.abs(d); i++) p(x + 0.012 + 0.036 * R(), 0.8 - d * R(), up ? C.t : C.r, 1.35, 0.95); }
      for (let i = 0; i < 420; i++) p(0.07 + 1.46 * i / 420, 0.8, C.g, 1.1, 1);
    },
    // A graph of linked rules; one law has changed and the change spreads to its neighbours.
    "ai-paralegal": p => {
      const n = [], e = []; for (let t = 0; n.length < 40 && t < 4000; t++) { const x = 0.12 + 1.36 * R(), y = 0.11 + 0.78 * R(); if (n.every(q => Math.hypot(q[0] - x, q[1] - y) > 0.125)) n.push([x, y]); }
      n.forEach((a, i) => n.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1]), j]).sort((u, v) => u[0] - v[0]).slice(1, 4).forEach(([, j]) => { if (!e.some(k => k[0] === j && k[1] === i)) e.push([i, j]); }));
      let hub = 0; n.forEach((a, i) => { if (Math.hypot(a[0] - 0.95, a[1] - 0.45) < Math.hypot(n[hub][0] - 0.95, n[hub][1] - 0.45)) hub = i; }); const near = new Set(e.flatMap(([a, b]) => a === hub ? [b] : b === hub ? [a] : []));
      for (const [a, b] of e) { const hot = a === hub || b === hub, L = Math.hypot(n[a][0] - n[b][0], n[a][1] - n[b][1]); for (let i = 0; i < L * 430; i++) { const f = R(); p(n[a][0] + f * (n[b][0] - n[a][0]), n[a][1] + f * (n[b][1] - n[a][1]), hot ? C.a : C.v, 1.05, hot ? 1 : 0.6); } }
      n.forEach(([x, y], i) => { const big = i === hub ? 0.042 : near.has(i) ? 0.026 : 0.018, c = i === hub ? C.r : near.has(i) ? C.a : C.c; for (let k = 0; k < big * big * 420000; k++) { const a = T * R(), d = big * Math.sqrt(R()); p(x + d * Math.cos(a), y + d * S(a), c, 1.3, 1); } });
    },
    "cosmic-detective": p => { for (let i = 0; i < 420; i++) p(1.6 * R(), R(), C.g, 1, 0.5 + 0.5 * R()); for (let i = 0; i < 2900; i++) { const d = Math.pow(R(), 1.7) * 0.62, a = (i % 3) * T / 3 + d * 8.5 + N() * 0.26; p(0.8 + d * Math.cos(a) * 1.12, 0.5 + d * S(a) * 0.62, d < 0.09 ? C.w : d < 0.2 ? C.a : d < 0.36 ? C.m : C.v, 1.35, 0.9); } for (let i = 0; i < 260; i++) p(0.8 + N() * 0.006, 0.04 + 0.92 * R(), C.c, 1.2, 0.8); },
    // A scanned page is read, routed, and comes out as three drafted documents.
    "lexai": p => {
      const page = (x, y, w, h, c, lines) => { for (let i = 0; i < 1500 * (w + h); i++) { const f = R() * 2 * (w + h); f < w ? p(x + f, y, c, 1.3, 1) : f < w + h ? p(x + w, y + f - w, c, 1.3, 1) : f < 2 * w + h ? p(x + f - w - h, y + h, c, 1.3, 1) : p(x, y + f - 2 * w - h, c, 1.3, 1); } for (let l = 0; l < lines; l++) { const len = (w - 0.06) * (l % 4 === 3 ? 0.55 : 0.85 + 0.15 * R()); for (let i = 0; i < len * 900; i++) p(x + 0.03 + len * R(), y + 0.05 + (h - 0.08) * l / lines + N() * 0.005, l === 0 ? C.w : c, 1.2, l === 0 ? 1 : 0.8); } };
      page(0.1, 0.14, 0.44, 0.72, "#8d86ab", 14); [[0.07, C.c], [0.385, C.v], [0.7, C.a]].forEach(([y, c]) => { page(1.22, y, 0.26, 0.24, c, 5); for (let i = 0; i < 480; i++) { const f = R(), k = f * f * (3 - 2 * f); p(0.84 + 0.36 * f, 0.5 + (y + 0.12 - 0.5) * k + N() * 0.007, c, 1.2, 0.95); } });
      for (let i = 0; i < 420; i++) p(0.56 + 0.19 * R(), 0.5 + N() * 0.007, C.w, 1.2, 0.9); for (let i = 0; i < 620; i++) { const a = T * R(), d = 0.055 + 0.012 * R(); p(0.8 + d * Math.cos(a), 0.5 + d * S(a), C.r, 1.4, 1); }
    },
    "spatial-hyper-mpc": p => { for (let i = 0; i < 1500; i++) { const x = 1.6 * i / 1500; p(x, 0.84 + 0.035 * S(x * 14) + 0.02 * S(x * 31) + 0.1 * R(), C.g, 1.2, 0.8); } for (let i = 0; i < 1300; i++) { const x = 0.06 + 1.48 * i / 1300; p(x, 0.42 + 0.27 * S(x * 15) * Math.exp(-x * 0.75) + N() * 0.008, C.r, 1.3, 0.85); p(x, 0.42 + 0.09 * S(x * 15 + 0.4) * Math.exp(-x * 2.4) + N() * 0.006, C.t, 1.5, 1); } },
    "inverse-elasticity-pinn": p => { for (let k = 0; k < 13000; k++) { const x = 0.22 + 1.16 * R(), y = 0.1 + 0.8 * R(), u = (x + y) * 6.2, v = (x - y) * 6.2, d = Math.min(Math.abs(u - Math.round(u)), Math.abs(v - Math.round(v))); if (d > 0.11) continue; const h = 0.5 + 0.5 * S(x * 4.1 + 1.2) * Math.cos(y * 4.6 - 0.6); p(x, y, h < 0.25 ? C.p : h < 0.45 ? C.v : h < 0.62 ? C.m : h < 0.8 ? C.r : C.a, 1.3, 0.95); } for (let i = 0; i < 8; i++) for (let j = 0; j < 26; j++) { const a = T * j / 26; p(0.4 + 0.27 * (i % 4) + 0.018 * Math.cos(a), (i < 4 ? 0.33 : 0.67) + 0.018 * S(a), C.w, 1.5, 1); } },
    "option-implied-returns": p => { for (let l = 0; l < 15; l++) { const w = 0.085 + 0.05 * S(l * 0.8) + 0.02 * R(), y0 = 0.27 + l * 0.045, sk = 0.03 * S(l * 1.3); for (let i = 0; i < 250; i++) { const x = 0.14 + 1.32 * i / 250, z = (x - 0.8 - sk) / w; p(x, y0 - 0.02 / w * Math.pow(1 + z * z / 4, -2.5), l % 5 === 2 ? C.a : z < -1.3 ? C.r : C.v, 1.3, 0.92); } } },
    // A price path coloured by the kind of market it is in.
    "regime-portfolio-optimization": p => { let y = 0.74; for (let i = 0; i < 1500; i++) { const x = 0.05 + 1.5 * i / 1500, rough = (x > 0.46 && x < 0.7) || (x > 1.1 && x < 1.27); y += (rough ? 0.015 : 0.0042) * N() + (rough ? 0.00055 : -0.00058); y = Math.max(0.1, Math.min(0.9, y)); const c = rough ? C.r : C.t; p(x, y, c, 1.7, 1); for (let j = 0; j < 4; j++) p(x, y + (0.94 - y) * R(), c, 1.1, 0.34); } },
    "spatial-anc": p => {
      const w = x => (0.62 + 0.38 * S(x * 5.3)) * (S(x * 24) + 0.35 * S(x * 41 + 1));
      for (let i = 0; i < 2100; i++) { const x = 0.06 + 1.48 * i / 2100; p(x, 0.21 + 0.085 * w(x) + N() * 0.005, C.r, 1.45, 1); p(x, 0.5 - 0.085 * w(x) + N() * 0.005, C.c, 1.45, 1); p(x, 0.8 + 0.085 * w(x) * Math.max(0.05, 1 - x * 1.5) + N() * 0.005, C.w, 1.6, 1); }
      for (let i = 0; i < 5200; i++) { const x = 0.06 + 1.48 * R(), f = R(); p(x, 0.21 + 0.085 * w(x) * f, C.r, 1, 0.4); p(x, 0.5 - 0.085 * w(x) * f, C.c, 1, 0.4); }
      for (const m of [0.2, 0.6, 1, 1.4]) for (let k = 0; k < 90; k++) p(m + N() * 0.012, 0.355 + N() * 0.012, C.a, 1.5, 1);
    },
    // The same landscape twice: coarse blocks on the left, full detail on the right.
    "super-resolution": p => {
      const scene = (x, y) => { const h1 = 0.62 - 0.17 * Math.abs(S(x * 3.1 + 0.5)) - 0.035 * Math.abs(S(x * 9 + 1)), h2 = 0.76 - 0.1 * Math.abs(S(x * 4.3 + 2)) - 0.018 * S(x * 17); if (y > h2) return y > h2 + 0.09 ? C.p : C.t; if (y > h1) return y < h1 + 0.05 ? C.w : y < h1 + 0.12 ? C.m : C.v; if (Math.hypot(x - 0.83, y - 0.27) < 0.115) return C.a; return y > h1 - 0.1 && R() > 0.45 ? C.r : null; };
      for (let i = 0; i < 13; i++) for (let j = 0; j < 14; j++) { const x = 0.05 + i * 0.0577, y = 0.08 + j * 0.06, c = scene(x + 0.029, y + 0.03); if (c) for (let k = 0; k < 24; k++) p(x + 0.05 * R(), y + 0.052 * R(), c, 1.7, 0.9); }
      for (let i = 0; i < 11500; i++) { const x = 0.82 + 0.73 * R(), y = 0.08 + 0.84 * R(), c = scene(x, y); if (c) p(x, y, c, 1, 1); }
      for (let i = 0; i < 260; i++) p(0.81, 0.05 + 0.9 * i / 260, C.w, 1.3, 1);
    },
    // A stag in a cluttered wood, found and boxed.
    "wildlife-hotspot-detector": p => {
      const stag = [[.16,.52],[.2,.46],[.32,.42],[.48,.45],[.58,.42],[.65,.31],[.69,.2],[.76,.165],[.83,.19],[.925,.25],[.92,.285],[.8,.29],[.765,.36],[.735,.47],[.695,.57],[.665,.63],[.672,.78],[.655,.97],[.625,.97],[.628,.79],[.606,.66],[.582,.8],[.555,.97],[.525,.97],[.548,.79],[.55,.63],[.36,.615],[.32,.7],[.335,.8],[.32,.97],[.29,.97],[.292,.81],[.272,.72],[.235,.82],[.215,.97],[.185,.97],[.2,.8],[.215,.69],[.185,.61],[.15,.63],[.135,.57]];
      const inside = (x, y) => { let c = false; for (let i = 0, j = stag.length - 1; i < stag.length; j = i++) { const [a, b] = stag[i], [d, e] = stag[j]; if (b > y !== e > y && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
      const X = x => 0.56 + x * 0.6, Y = y => 0.27 + y * 0.56;
      for (let i = 0; i < 2600; i++) p(1.6 * R(), 0.8 + 0.2 * R(), R() > 0.5 ? C.g : C.p, 1.3, 0.85);
      for (const [x, h, r] of [[0.13, 0.3, 0.17], [0.4, 0.2, 0.15], [1.38, 0.27, 0.18], [1.12, 0.13, 0.13], [0.72, 0.1, 0.12]]) { for (let i = 0; i < 1250; i++) { const a = T * R(), d = r * Math.sqrt(R()); p(x + d * Math.cos(a), h + d * S(a) * 1.05, R() > 0.75 ? C.m : R() > 0.4 ? C.p : C.v, 1.3, 0.62); } for (let i = 0; i < 320; i++) p(x + N() * 0.014, h + r * 0.7 + (0.84 - h - r * 0.7) * R(), C.p, 1.3, 0.8); }
      for (let i = 0; i < 9000; i++) { const x = R(), y = R(); if (inside(x, y)) p(X(x), Y(y), C.a, 1.35, 1); }
      const seg = (a, b, c, d) => { for (let i = 0; i < 70; i++) { const f = i / 70; p(X(a + (c - a) * f) + N() * 0.003, Y(b + (d - b) * f) + N() * 0.003, C.a, 1.6, 1); } };
      [[.75,.18,.7,.04],[.7,.04,.73,-.1],[.71,.07,.63,-.01],[.705,.03,.655,-.09],[.78,.17,.8,.03],[.8,.03,.87,-.08],[.8,.05,.88,.02],[.8,.02,.8,-.1]].forEach(v => seg(...v));
      for (let i = 0; i < 190; i++) { const f = i / 190; for (const y of [0.18, 0.85]) p(0.6 + 0.56 * f, y, C.c, 1.5, 1); for (const x of [0.6, 1.16]) p(x, 0.18 + 0.67 * f, C.c, 1.5, 1); }
    },
    "quant-alley": p => { let y = 0.62; for (let c = 0; c < 26; c++) { const x = 0.1 + c * 0.055, o = y, n = Math.max(0.2, Math.min(0.8, y + N() * 0.12 - 0.008)), up = n < o, hi = Math.min(o, n) - 0.05 * R(), lo = Math.max(o, n) + 0.05 * R(); for (let i = 0; i < 110; i++) p(x + 0.032 * R(), o + (n - o) * R() + N() * 0.004, up ? C.t : C.r, 1.35, 0.95); for (let i = 0; i < 34; i++) p(x + 0.016, hi + (lo - hi) * i / 34, up ? C.t : C.r, 1.2, 0.8); y = n; } },
    "derivatives-math": p => { for (let i = 0; i < 46; i++) for (let j = 0; j < 90; j++) { const t = i / 45, s = j / 89, z = Math.log(1 + Math.exp((s - 0.52) * (22 - 17 * t))) / (22 - 17 * t); const x = 0.2 + s * 0.94 + t * 0.32, y = 0.84 - t * 0.32 - z * 0.92; p(x, y, z < 0.03 ? C.p : z < 0.12 ? C.v : z < 0.25 ? C.m : z < 0.38 ? C.r : C.a, 1.3, 0.95); } },
    "portfolio-competition": p => { const parts = [[0.34, "t"], [0.24, "a"], [0.18, "v"], [0.14, "c"], [0.1, "m"]]; let a0 = -T / 4; for (const [f, c] of parts) { for (let i = 0; i < 6200 * f; i++) { const a = a0 + 0.03 + (f * T - 0.06) * R(), d = 0.21 + 0.19 * Math.sqrt(R()); p(0.8 + d * Math.cos(a), 0.5 + d * S(a), C[c], 1.35, 0.95); } a0 += f * T; } },
    "many-body-physics": p => { for (let i = 0; i < 64; i++) for (let j = 0; j < 40; j++) { const x = i / 40, y = j / 40, h = S(x * 5.1 + 2.2 * S(y * 3.9)) + S(y * 6.3 + 1.8 * S(x * 4.7 + 1)) + 0.55 * N() * (0.4 + x * 1.5); for (let k = 0; k < 3; k++) p(x + 0.021 * R() + 0.002, y + 0.021 * R() + 0.002, h > 0 ? C.a : C.v, 1.5, 0.95); } },
    "nlp-sentiment": p => { for (let l = 0; l < 13; l++) { let x = 0.14; while (x < 1.4) { const w = 0.03 + 0.11 * R(), good = R(), c = good > 0.84 ? C.t : good < 0.13 ? C.r : C.g; for (let i = 0; i < w * 620; i++) p(x + w * R(), 0.13 + l * 0.058 + 0.027 * R(), c, 1.3, c === C.g ? 0.75 : 1); x += w + 0.022; } } },
    "bert-gpt2": p => { const n = 13; for (let i = 0; i < n; i++) { const x = 0.16 + i * 0.107; for (let k = 0; k < 60; k++) p(x + N() * 0.016, 0.82 + N() * 0.016, C.w, 1.4, 1); for (let j = 0; j < i; j++) { const s = R(); if (s < 0.45) continue; const x2 = 0.16 + j * 0.107, r = (x - x2) / 2; for (let k = 0; k < 40 + 130 * r; k++) { const a = Math.PI * R(); p((x + x2) / 2 + r * Math.cos(a), 0.78 - Math.min(0.68, r * 1.12) * S(a), s > 0.86 ? C.a : s > 0.7 ? C.c : C.v, 1.2, s); } } } },
    "time-series": p => { const l = [["c", 0.3, 0], ["a", 0.5, 0.35], ["m", 0.7, 0.7]]; for (const [c, y, d] of l) { let n = 0; for (let i = 0; i < 1300; i++) { const x = 0.05 + 1.5 * i / 1300; n = 0.93 * n + 0.012 * N() * (1 + 2.4 * Math.max(0, S(x * 5 - d))); p(x, y + 0.06 * S(x * 7 - d) + n, C[c], 1.45, 1); if (i % 2) p(x, y + 0.06 * S(x * 7 - d) + 0.085 * N() * (0.4 + Math.max(0, S(x * 5 - d))), C[c], 1, 0.3); } } },
    // Idea, backtest, refine: the loop the research pipeline runs.
    "worldquant": p => {
      const node = [[0.8, 0.17, C.c], [1.14, 0.72, C.a], [0.46, 0.72, C.t]];
      for (let i = 0; i < 3; i++) { const [x1, y1, c] = node[i], [x2, y2] = node[(i + 1) % 3], mx = (x1 + x2) / 2 - 0.8, my = (y1 + y2) / 2 - 0.53; for (let k = 0; k < 1000; k++) { const f = 0.17 + 0.66 * R(), b = 4 * f * (1 - f), w = 0.006 + 0.012 * f; p(x1 + (x2 - x1) * f + mx * 0.62 * b + N() * w, y1 + (y2 - y1) * f + my * 0.62 * b + N() * w, c, 1.25, 0.35 + 0.65 * f); } }
      for (let k = 0; k < 900; k++) { const a = T * R(), d = 0.085 * Math.sqrt(R()); p(0.8 + d * Math.cos(a), 0.17 + d * S(a), C.c, 1.3, 1); }
      let v = 0.77; for (let k = 0; k < 520; k++) { v += 0.004 * N() - 0.00017; p(1.04 + 0.21 * k / 520, v, C.a, 1.6, 1); p(1.04 + 0.21 * k / 520, v + (0.82 - v) * R(), C.a, 1, 0.5); }
      for (let b = 0; b < 6; b++) { const h = 0.05 + 0.024 * b; for (let k = 0; k < h * 1700; k++) p(0.37 + b * 0.032 + 0.021 * R(), 0.81 - h * R(), C.t, 1.3, 1); }
      for (let k = 0; k < 420; k++) { const a = T * R(), d = 0.62 + N() * 0.05; p(0.8 + d * Math.cos(a) * 1.1, 0.5 + d * S(a) * 0.72, C.p, 1, 0.8); }
    },
    "interest-rate-hikes": p => { const steps = [0.7, 0.7, 0.64, 0.55, 0.44, 0.34, 0.34, 0.42, 0.52, 0.52, 0.4, 0.28]; let v = 0.7; steps.forEach((y, k) => { const x0 = 0.12 + k * 0.115; for (let i = 0; i < 120; i++) p(x0 + 0.115 * R(), y + N() * 0.004, C.a, 1.6, 1); for (let i = 0; i < 130; i++) p(x0 + 0.115 * R(), y + (0.9 - y) * R(), C.p, 1.15, 0.6); }); for (let i = 0; i < 1100; i++) { const x = 0.12 + 1.38 * i / 1100, k = Math.min(11, Math.floor((x - 0.12) / 0.115)); v += 0.03 * (steps[k] - v) + 0.007 * N(); p(x, v, C.c, 1.4, 1); } }
  };
  const FILL = ["cosmic-detective", "wildlife-hotspot-detector", "many-body-physics"];
  const KEEP = ["ai-paralegal", "inverse-elasticity-pinn", "super-resolution", "derivatives-math", "portfolio-competition", "bert-gpt2", "worldquant"];
  function draw(cv) {
    const f = art[cv.dataset.art]; if (!f) return;
    const w = cv.clientWidth, h = cv.clientHeight, id = cv.dataset.art; if (!w) return;
    const ratio = Math.min(devicePixelRatio || 1, 2), mode = FILL.includes(id) ? 2 : KEEP.includes(id) ? 0 : 1, k = mode === 2 ? Math.max(w / 1.6, h) : mode === 0 ? Math.min(w / 1.6, h) : h, kx = mode === 1 ? w / 1.6 : k, ox = (w - 1.6 * kx) / 2, oy = (h - k) / 2, dot = Math.max(0.75, Math.min(1.5, w / 420));
    cv.width = w * ratio; cv.height = h * ratio;
    const g = cv.getContext("2d"); g.scale(ratio, ratio); seed = 7;
    // Large canvases get extra points scattered around each one, so they stay dense.
    const extra = Math.round(Math.min(7, (w / 260) ** 1.6)) - 1; let n = 3;
    const J = () => { n = (n * 48271) % 2147483647; return (n / 2147483647 - 0.5) * 0.017; };
    f((x, y, c, s, a) => {
      const q = s * dot, X = ox + x * kx - q / 2, Y = oy + y * k - q / 2;
      g.fillStyle = c; g.globalAlpha = a; g.fillRect(X, Y, q, q);
      g.globalAlpha = a * 0.8; for (let i = 0; i < extra; i++) g.fillRect(X + J() * k, Y + J() * k, q, q);
    });
  }
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { draw(e.target); seen.unobserve(e.target); } }), { rootMargin: "300px" });
  const all = document.querySelectorAll("canvas[data-art]"); all.forEach(c => seen.observe(c));
  let wait; addEventListener("resize", () => { clearTimeout(wait); wait = setTimeout(() => all.forEach(c => c.width !== 300 && draw(c)), 150); });
})();
