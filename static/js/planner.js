/* A small MPPI (model predictive path integral) planner.
   Each step it samples many steering plans, scores where each one leads,
   and blends them so that the best plans count most.
   Used by the homepage scene (scene.js) and by "drive" in the terminal. */
(function (root) {
  "use strict";
  const K = 160;          // plans sampled per step
  const H = 34;           // steps each plan looks ahead
  const DT = 0.08;        // seconds per plan step
  const SPEED = 7;        // m/s
  const ROAD = 4.2;       // half width of the road, m
  const CAR = 1.0;        // clearance radius of the car, m
  const MAX_CURVE = 0.24; // steering limit, 1/m
  const SPREAD = 0.075;   // how widely plans are sampled
  const LAMBDA = 6;       // lower = trust only the very best plans

  const centre = x => 3.1 * Math.sin(x * 0.055) + 1.7 * Math.sin(x * 0.021 + 1);
  const slope = x => 0.1705 * Math.cos(x * 0.055) + 0.0357 * Math.cos(x * 0.021 + 1);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185 * Math.random());
  const clamp = u => Math.max(-MAX_CURVE, Math.min(MAX_CURVE, u));

  function create() {
    const s = {
      x: 0, y: centre(0), a: Math.atan(slope(0)), plan: new Float32Array(H),
      things: [], next: 26, side: 1,
      px: new Float32Array(K * H), py: new Float32Array(K * H),
      cost: new Float32Array(K), bestX: new Float32Array(H), bestY: new Float32Array(H), min: 0
    };
    const noise = new Float32Array(K * H);

    function stepCost(x, y) {
      const off = (y - centre(x)) / Math.hypot(1, slope(x));
      let c = 0.12 * off * off;
      const over = Math.abs(off) - (ROAD - CAR);
      if (over > 0) c += 30 + 60 * over;
      for (const h of s.things) {
        const gap = Math.hypot(x - h.x, y - h.y) - h.r - CAR;
        if (gap < 0) c += 120; else if (gap < 0.9) c += 14 * (0.9 - gap);
      }
      return c;
    }

    // Put something on the road, at a distance the car can still react to.
    s.block = function (ahead, off, r) {
      const x = s.x + Math.max(15, ahead);
      const tooClose = s.things.some(h => Math.abs(h.x - x) < 7);
      if (tooClose) return false;
      s.things.push({ x, y: centre(x) + Math.max(-2.2, Math.min(2.2, off)), r: r || 0.8, a: Math.atan(slope(x)) });
      s.things.sort((p, q) => p.x - q.x);
      return true;
    };

    s.think = function () {
      let min = Infinity;
      for (let k = 0; k < K; k++) {
        let x = s.x, y = s.y, a = s.a, drift = 0, cost = 0;
        for (let t = 0; t < H; t++) {
          const i = k * H + t;
          drift = k === 0 ? 0 : 0.86 * drift + 0.51 * gauss() * SPREAD;
          noise[i] = drift;
          const u = clamp(s.plan[t] + drift);
          a += SPEED * u * DT;
          x += SPEED * Math.cos(a) * DT;
          y += SPEED * Math.sin(a) * DT;
          s.px[i] = x; s.py[i] = y;
          cost += stepCost(x, y) + 12 * u * u;
        }
        const last = a - Math.atan(slope(x));
        cost += 25 * last * last;
        s.cost[k] = cost;
        if (cost < min) min = cost;
      }
      let sum = 0;
      const push = new Float32Array(H);
      for (let k = 0; k < K; k++) {
        const w = Math.exp(-(s.cost[k] - min) / LAMBDA);
        sum += w;
        for (let t = 0; t < H; t++) push[t] += w * noise[k * H + t];
      }
      let x = s.x, y = s.y, a = s.a;
      for (let t = 0; t < H; t++) {
        s.plan[t] = clamp(s.plan[t] + push[t] / sum);
        a += SPEED * s.plan[t] * DT;
        x += SPEED * Math.cos(a) * DT;
        y += SPEED * Math.sin(a) * DT;
        s.bestX[t] = x; s.bestY[t] = y;
      }
      s.min = min;
    };

    s.move = function (dt) {
      s.a += SPEED * s.plan[0] * dt;
      s.x += SPEED * Math.cos(s.a) * dt;
      s.y += SPEED * Math.sin(s.a) * dt;
      // Slide the plan forward so it stays lined up with the new position.
      const f = dt / DT;
      for (let t = 0; t < H - 1; t++) s.plan[t] += f * (s.plan[t + 1] - s.plan[t]);
      if (s.x + 55 > s.next) {
        s.side = -s.side;
        if (!s.things.some(h => Math.abs(h.x - s.next) < 9)) {
          s.things.push({ x: s.next, y: centre(s.next) + s.side * (0.8 + 1.3 * Math.random()), r: 0.7 + 0.3 * Math.random(), a: Math.atan(slope(s.next)) });
          s.things.sort((p, q) => p.x - q.x);
        }
        s.next += 17 + 10 * Math.random();
      }
      s.things = s.things.filter(h => h.x > s.x - 8);
    };
    return s;
  }

  const api = { create, centre, slope, ROAD, CAR, K, H };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Planner = api;
})(this);
