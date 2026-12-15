/* RICRA 2026 key visual: MPPI rollouts toward a goal, the same drawing as the
   announcement poster and the A4 program (seed 20261230, N=240, T=64, lam=70).
   ricraKV(back, front): back = sampled rollouts, front = weighted mean path. */
function ricraKV(svg, top) {
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  let s = 20261230;
  const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s);
                      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };

  const start = [770, 700], goal = [1095, 190], th0 = -1.12, v = 9.9,
        obst = [[975, 505, 46], [1030, 255, 30], [1150, 410, 34]], N = 240, T = 64;

  const g0 = el('g', {stroke: '#78d7ff', 'stroke-opacity': .05, 'stroke-width': 1});
  for (let x = 0; x <= 1240; x += 62) g0.appendChild(el('line', {x1: x, y1: 0, x2: x, y2: 700}));
  for (let y = 0; y <= 700; y += 62) g0.appendChild(el('line', {x1: 0, y1: y, x2: 1240, y2: y}));
  svg.appendChild(g0);
  for (let r = 60; r <= 900; r += 70)
    svg.appendChild(el('circle', {cx: goal[0], cy: goal[1], r, fill: 'none', stroke: '#2e7bf0',
                                  'stroke-opacity': Math.max(.02, .13 - r / 7000), 'stroke-width': 1}));
  for (const [ox, oy, r] of obst) {
    svg.appendChild(el('circle', {cx: ox, cy: oy, r: r + 16, fill: '#0b2f6b', 'fill-opacity': .35}));
    svg.appendChild(el('circle', {cx: ox, cy: oy, r, fill: '#06152f', stroke: '#78d7ff', 'stroke-opacity': .35,
                                  'stroke-width': 1.2, 'stroke-dasharray': '3 5'}));
  }

  const paths = [], costs = [];
  for (let i = 0; i < N; i++) {
    let [x, y] = start, th = th0 + 0.12 * gauss(), u = 0, c = 0;
    const P = [[x, y]];
    for (let t = 0; t < T; t++) {
      u = 0.88 * u + 0.018 * gauss();
      th += u + 0.0045;
      x += v * Math.cos(th); y += v * Math.sin(th);
      P.push([x, y]);
      for (const [ox, oy, r] of obst) { const d = Math.hypot(x - ox, y - oy); if (d < r + 6) c += 60; }
    }
    c += Math.hypot(x - goal[0], y - goal[1]);
    paths.push(P); costs.push(c);
  }
  const cmin = Math.min(...costs), lam = 70;
  const w = costs.map(c => Math.exp(-(c - cmin) / lam)), W = w.reduce((a, b) => a + b, 0);
  const wmax = Math.max(...w);
  const d = P => 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  const order = w.map((x, i) => i).sort((a, b) => w[a] - w[b]);
  const gs = el('g', {fill: 'none', 'stroke-linecap': 'round'});
  for (const i of order) {
    const k = Math.pow(w[i] / wmax, 0.35);
    gs.appendChild(el('path', {d: d(paths[i]), stroke: k > .25 ? '#78d7ff' : '#2e7bf0',
                               'stroke-opacity': (0.07 + 0.55 * k).toFixed(3), 'stroke-width': (0.8 + 0.9 * k).toFixed(2)}));
  }
  svg.appendChild(gs);

  if (!top) return;
  const M = paths[0].map((_, t) => [0, 1].map(j => paths.reduce((a, P, i) => a + w[i] * P[t][j], 0) / W));
  top.appendChild(el('path', {d: d(M), fill: 'none', stroke: '#ffffff', 'stroke-width': 3.2, 'stroke-linecap': 'round'}));
  top.appendChild(el('circle', {cx: start[0], cy: start[1], r: 6, fill: '#ffffff'}));
  top.appendChild(el('circle', {cx: goal[0], cy: goal[1], r: 14, fill: 'none', stroke: '#ffffff', 'stroke-width': 2}));
  top.appendChild(el('circle', {cx: goal[0], cy: goal[1], r: 4, fill: '#ffffff'}));
}
