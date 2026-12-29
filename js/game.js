/* ==========================================================================
   Mini GP: the hidden driving game (the window around it is opened by js/app.js)
   One lap of a short circuit, seen from above.
   The car speeds up by itself; the player only steers left and right.
   Turning costs speed and so does the grass, so the smoothest line is the fastest.
   ========================================================================== */
window.MiniGP = (() => {
  'use strict';

  /* ---------- the numbers that decide how it feels ---------- */
  const ROAD = 176;        // width of the road
  const WALL = 156;        // how far from the middle of the road the tyre wall is
  const TOP = 660;         // top speed on a straight
  const PULL = 1.2;        // how hard it speeds up
  const TURN = 3;          // how quickly the car turns
  const HELP = 1.5;        // on straights, how quickly the car lines itself up again once you let go
  const SCRUB = .34;       // share of the speed lost in a long, full turn
  const GRASS = 270;       // top speed on the grass
  const GRIP = 8.5;        // lower = the car slides more
  const STEP = 1 / 120;    // the car moves in fixed steps, so every screen gives the same lap time

  /* ---------- the circuit, traced from a sketch: corners as [x, y, radius], in driving order ---------- */
  const SIZE = 5.6;        // makes the whole circuit bigger or smaller
  const CORNERS = [
    [260, 78, 27],      // end of the main straight
    [362, 161, 90],     // down into the dip
    [428, 161, 38],     // and up again
    [474, 99, 38],      // over the top
    [541, 129, 58],
    [529, 292, 28],     // bottom right
    [475, 292, 48],
    [440, 246, 40],     // along the inside
    [394, 246, 48],
    [337, 340, 72],     // the long bend at the bottom
    [225, 364, 110],
    [150, 346, 33],     // round the far left
    [150, 286, 32],
    [260, 286, 26],     // back onto the main straight
  ].map((c) => c.map((v) => v * SIZE));
  const START = [260 * SIZE, 236 * SIZE]; // where the start line crosses the main straight
  const GAP = 6;           // distance between two points of the track

  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  const track = (() => {
    // round every corner off with an arc
    const n = CORNERS.length, arcs = CORNERS.map(([x, y, r], i) => {
      const p = CORNERS[(i + n - 1) % n], q = CORNERS[(i + 1) % n];
      const a = Math.atan2(y - p[1], x - p[0]), b = Math.atan2(q[1] - y, q[0] - x), turn = wrap(b - a);
      const cut = r * Math.tan(Math.abs(turn) / 2), side = Math.sign(turn);
      const from = [x - Math.cos(a) * cut, y - Math.sin(a) * cut];
      return { from, to: [x + Math.cos(b) * cut, y + Math.sin(b) * cut], a, turn, r, side,
        mid: [from[0] - Math.sin(a) * r * side, from[1] + Math.cos(a) * r * side] };
    });
    // then walk along it, dropping a point every few steps
    const raw = [];
    arcs.forEach((c, i) => {
      const len = Math.abs(c.turn) * c.r, k = Math.ceil(len / 2);
      for (let j = 0; j < k; j++) {
        const h = c.a + c.turn * j / k;
        raw.push([c.mid[0] + Math.sin(h) * c.r * c.side, c.mid[1] - Math.cos(h) * c.r * c.side, c.side, c.r]);
      }
      const q = arcs[(i + 1) % n].from, d = Math.hypot(q[0] - c.to[0], q[1] - c.to[1]), m = Math.ceil(d / 2);
      for (let j = 0; j < m; j++) raw.push([c.to[0] + (q[0] - c.to[0]) * j / m, c.to[1] + (q[1] - c.to[1]) * j / m, 0, 0]);
    });
    let total = 0;
    const at = raw.map((p, i) => { const q = raw[(i + 1) % raw.length], s = total; total += Math.hypot(q[0] - p[0], q[1] - p[1]); return s; });
    const N = Math.round(total / GAP), pts = [];
    for (let i = 0, j = 0; i < N; i++) {
      const s = i * total / N;
      while (j < raw.length - 1 && at[j + 1] <= s) j++;
      const p = raw[j], q = raw[(j + 1) % raw.length], t = (s - at[j]) / (Math.hypot(q[0] - p[0], q[1] - p[1]) || 1);
      pts.push({ x: p[0] + (q[0] - p[0]) * t, y: p[1] + (q[1] - p[1]) * t, bend: p[2], r: p[3] });
    }
    // start counting at the start line, on the way up the main straight
    const far = (p) => Math.hypot(p.x - START[0], p.y - START[1]);
    let first = 0;
    pts.forEach((p, k) => { if (far(p) < far(pts[first])) first = k; });
    const out = [...pts.slice(first), ...pts.slice(0, first)];
    out.forEach((p, i) => { const q = out[(i + 1) % N], o = out[(i + N - 1) % N]; p.h = Math.atan2(q.y - o.y, q.x - o.x); });
    return { pts: out, n: N, gap: total / N, length: total };
  })();

  /* ---------- the camera: which way it faces at every point of the track ----------
     It follows the general direction of the road, averaged over a long stretch around the car, not the
     car's nose. So it never swings with the steering, and it turns gently through a corner. */
  const VIEW_BACK = 500, VIEW_AHEAD = 1300; // how long that stretch is; longer = calmer
  const facing = (() => {
    const { pts, n, gap } = track, all = [pts[0].h];
    for (let i = 1; i < 3 * n; i++) all.push(all[i - 1] + wrap(pts[i % n].h - pts[(i - 1) % n].h));
    const back = Math.round(VIEW_BACK / gap / 2), ahead = Math.round(VIEW_AHEAD / gap / 2);
    const smooth = (list) => {
      const sum = [0]; list.forEach((v) => sum.push(sum[sum.length - 1] + v));
      return list.map((_, i) => { const a = Math.max(0, i - back), b = Math.min(list.length - 1, i + ahead); return (sum[b + 1] - sum[a]) / (b - a + 1); });
    };
    return smooth(smooth(all)).slice(n, 2 * n);
  })();

  /* ---------- the car ---------- */
  const START_BACK = 46;   // the car waits with its nose just behind the line
  function newCar() {
    const p = track.pts[0], h = p.h;
    return { x: p.x - Math.cos(h) * START_BACK, y: p.y - Math.sin(h) * START_BACK, h, way: h, v: 0, steer: 0,
      i: track.n - Math.round(START_BACK / track.gap), lap: -1, along: -START_BACK / track.gap, off: false, wall: false, t: 0, done: false };
  }

  // moves the car on by one step; turn is -1 (left), 0 or 1 (right)
  function step(c, turn) {
    const dt = STEP, { pts, n, gap } = track;
    c.steer += (turn - c.steer) * Math.min(1, dt * 11);
    const top = (c.off ? GRASS : TOP) * (1 - SCRUB * Math.abs(c.steer));
    c.v += (top - c.v) * dt * (c.v < top ? PULL : c.off ? 3.6 : 1.7);
    c.h += c.steer * TURN * Math.min(1, c.v / 130) * dt;
    const road = pts[c.i], tilt = wrap(road.h - c.h);
    if (!turn && !road.bend && Math.abs(tilt) < .7) c.h += tilt * dt * HELP;
    c.way += wrap(c.h - c.way) * Math.min(1, dt * GRIP); // the car slides a little before it follows its nose
    c.x += Math.cos(c.way) * c.v * dt;
    c.y += Math.sin(c.way) * c.v * dt;

    // nearest point of the road, looking only a little ahead and behind, so there are no shortcuts
    let best = Infinity, bi = c.i, moved = 0;
    for (let k = -14; k <= 14; k++) {
      const j = (c.i + k + n) % n, d = (pts[j].x - c.x) ** 2 + (pts[j].y - c.y) ** 2;
      if (d < best) { best = d; bi = j; moved = k; }
    }
    if (c.i + moved >= n) c.lap++;
    else if (c.i + moved < 0) c.lap--;
    c.i = bi;
    const p = pts[bi], dx = c.x - p.x, dy = c.y - p.y;
    const ahead = dx * Math.cos(p.h) + dy * Math.sin(p.h), dist = Math.sqrt(best);
    c.off = dist > ROAD / 2 + 6;
    c.wall = dist > WALL;
    if (c.wall) { // the tyre wall stops the car sideways and turns its nose back along the road
      c.x = p.x + dx / dist * WALL; c.y = p.y + dy / dist * WALL;
      c.v = Math.min(c.v, 200);
      const back = wrap(p.h - c.h) * dt * 3; c.h += back; c.way += back * 2;
    }
    c.wrong = Math.cos(c.way - p.h) < -.3 && c.v > 40;

    // the clock, right down to where between two steps the car crossed the line
    const before = c.along;
    c.along = c.lap * n + bi + ahead / gap;
    c.t += dt;
    const line = n - START_BACK / gap; // one full lap from where the car stood
    if (!c.done && c.along >= line) {
      c.t -= dt * clamp((c.along - line) / Math.max(1e-6, c.along - before), 0, 1);
      c.done = true;
    }
  }

  // 14382 -> 0:14.382
  const format = (ms) => {
    ms = Math.round(ms);
    return `${Math.floor(ms / 6e4)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}.${String(ms % 1000).padStart(3, '0')}`;
  };

  /* ---------- the visitor's best lap, kept in their own browser ---------- */
  const KEY = 'mini-gp-best-2'; // a new name whenever the track or the speed changes, so times stay comparable
  const best = () => {
    try { const t = Math.round(+localStorage.getItem(KEY)); return t > 5000 && t < 6e5 ? t : 0; } catch { return 0; }
  };
  const save = (ms) => { try { localStorage.setItem(KEY, String(Math.round(ms))); } catch { /* private browsing: the time lasts until the page is closed */ } };

  /* ---------- drawing ---------- */
  const COL = {
    grass: '#2E7A3A', mown: '#2A7135', paper: '#F6F3EC', dot: '#DAD3C6', road: '#2B2420', line: '#F9F9F9',
    ink: '#261C16', gold: '#D9A52B', red: '#CF3B2E', body: '#E7B545', green: '#0B5A12', dark: '#083F0D', tyre: '#15110E',
  };
  const shapes = (() => {
    const { pts, n } = track, road = new Path2D(), kerbs = new Path2D();
    pts.forEach((p, i) => road[i ? 'lineTo' : 'moveTo'](p.x, p.y));
    road.closePath();
    // red and white kerbs, only around the tighter corners
    const tight = (p) => p.bend && p.r < 330;
    const near = (i) => [-6, 0, 6].some((k) => tight(pts[(i + k + n) % n]));
    for (let i = 0; i < n; i++) if (near(i)) kerbs[near((i + n - 1) % n) && i ? 'lineTo' : 'moveTo'](pts[i].x, pts[i].y);
    return { road, kerbs };
  })();

  // dotted paper for the middle of the circuit, like a design canvas
  const tile = document.createElement('canvas'); tile.width = tile.height = 56;
  { const t = tile.getContext('2d'); t.fillStyle = COL.paper; t.fillRect(0, 0, 56, 56); t.fillStyle = COL.dot; t.beginPath(); t.arc(28, 28, 4, 0, 7); t.fill(); }

  // everything that never moves: the tyre wall, the paper, kerbs, road and the start line
  function drawTrack(g) {
    g.lineJoin = 'round'; g.lineCap = 'butt';
    // the tyre wall around the outside
    g.lineWidth = WALL * 2 + 44; g.strokeStyle = COL.ink; g.stroke(shapes.road);
    g.setLineDash([26, 26]); g.lineWidth = WALL * 2 + 40; g.strokeStyle = COL.gold; g.stroke(shapes.road); g.setLineDash([]);
    g.lineWidth = WALL * 2 + 18; g.strokeStyle = COL.grass; g.stroke(shapes.road);
    // the middle: plain dotted paper
    g.save(); g.clip(shapes.road);
    g.fillStyle = g.createPattern(tile, 'repeat'); g.fillRect(0, 0, 640 * SIZE, 480 * SIZE);
    g.restore();

    g.lineWidth = ROAD + 22; g.strokeStyle = COL.line; g.stroke(shapes.kerbs);
    g.setLineDash([24, 24]); g.strokeStyle = COL.red; g.stroke(shapes.kerbs); g.setLineDash([]);
    g.lineWidth = ROAD + 2; g.strokeStyle = COL.line; g.stroke(shapes.road);
    g.lineWidth = ROAD - 8; g.strokeStyle = COL.road; g.stroke(shapes.road);

    // start line
    const p = track.pts[0], sq = 12, across = Math.floor((ROAD - 8) / sq);
    g.save(); g.translate(p.x, p.y); g.rotate(p.h);
    for (let r = 0; r < 2; r++) for (let k = 0; k < across; k++) { g.fillStyle = (r + k) % 2 ? COL.line : COL.ink; g.fillRect(r * sq - sq, (k - across / 2) * sq, sq, sq); }
    g.strokeStyle = COL.line; g.lineWidth = 4; g.beginPath(); g.moveTo(-34, -28); g.lineTo(-16, -28); g.lineTo(-16, 28); g.lineTo(-34, 28); g.stroke();
    g.restore();
  }

  function drawCar(g, c) {
    const box = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const poly = (col, ...p) => { g.fillStyle = col; g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); g.fill(); };
    g.save();
    g.translate(c.x, c.y); g.rotate(c.h); g.scale(1.12, 1.12);
    g.globalAlpha = .16; box(-34, -13, 66, 32, '#000'); g.globalAlpha = 1;
    [-1, 1].forEach((s) => {
      box(-27, s * 16 - 5.5, 18, 11, COL.tyre); box(-22, s * 16 - 5.5, 2.4, 11, COL.gold);
      g.save(); g.translate(18, s * 15.5); g.rotate(c.steer * .42); box(-8, -4.5, 16, 9, COL.tyre); box(-1.2, -4.5, 2.4, 9, COL.gold); g.restore();
    });
    box(-20, -14, 3, 28, COL.ink); box(16, -13, 2.5, 26, COL.ink);                        // axles
    box(29, -18, 7, 36, COL.green); box(33.5, -18, 2.5, 36, COL.gold);                    // front wing
    poly(COL.dark, [9, -12], [-20, -12], [-26, -7], [-26, 7], [-20, 12], [9, 12]);        // floor
    poly(COL.green, [8, -11], [-14, -11], [-22, -6], [-22, 6], [-14, 11], [8, 11]);       // sidepods
    poly(COL.body, [33, -3], [14, -5], [4, -8], [-10, -6.5], [-28, -3], [-28, 3], [-10, 6.5], [4, 8], [14, 5], [33, 3]);
    poly(COL.ink, [10, -3.5], [0, -5], [-5, -4], [-5, 4], [0, 5], [10, 3.5]);             // cockpit
    g.fillStyle = COL.green; g.beginPath(); g.arc(1, 0, 4.6, 0, 7); g.fill();             // helmet
    box(-.6, -4.4, 2.6, 8.8, COL.red);
    box(-37, -15, 9, 30, COL.green); box(-34, -15, 2.2, 30, COL.gold);                    // rear wing
    g.restore();
  }

  /* ---------- the game inside its window ---------- */
  function mount(root, { onLap }) {
    const q = (s) => root.querySelector(s);
    const canvas = q('.g-canvas'), g = canvas.getContext('2d'), panel = q('.g-panel'), lights = [...root.querySelectorAll('.g-lights i')];
    const timeEl = q('.g-time'), bestEl = q('.g-best'), flash = q('.g-flash'), dot = q('.g-map circle'), arrows = { '-1': q('.g-side.left'), 1: q('.g-side.right') };
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    // the little map
    const map = q('.g-map'), xs = track.pts.map((p) => p.x), ys = track.pts.map((p) => p.y);
    const area = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
    map.setAttribute('viewBox', [area.x - 110, area.y - 110, area.w + 220, area.h + 220].map(Math.round).join(' '));
    q('.g-map path').setAttribute('d', track.pts.filter((_, i) => i % 3 === 0).map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(0)} ${p.y.toFixed(0)}`).join('') + 'Z');

    let state = 'idle', raf = 0, last = 0, spare = 0, wait = 0, since = 0;
    let car = api.newCar(), was = car, view = 0, turnCam = -Math.PI / 2, shown = best();
    let dust = [], trail = [], W = 0, H = 0, wrongFor = 0, stopping = null, pace = 0;
    const SPARE = WALL + 30, LEFT = area.x - SPARE, ABOVE = area.y - SPARE, baked = document.createElement('canvas'); let bakedAt = 0, still = false;

    /* steering: whatever was pressed last wins, so changing sides quickly always works */
    let holds = [];
    const lit = () => { const t = turn(); [-1, 1].forEach((s) => arrows[s].classList.toggle('on', t === s)); };
    const turn = () => (holds.length ? holds[holds.length - 1].side : 0);
    const hold = (id, side) => { const h = holds.find((x) => x.id === id); if (h) h.side = side; else holds.push({ id, side }); lit(); };
    const letGo = (id) => { holds = id === undefined ? [] : holds.filter((x) => x.id !== id); lit(); };

    const closeUp = () => Math.min(W / 740, H / 920) * 1.1;
    let room = { w: 1, h: 1 }; // the space the text box leaves free, for showing the whole track
    function measure() {
      const r = canvas.getBoundingClientRect(), b = panel.getBoundingClientRect(), d = W / r.width;
      room = root.classList.contains('stack') ? { w: W, h: (b.top - r.top) * d } : { w: (b.left - r.left) * d, h: H };
    }
    function bake() {
      const s = closeUp();
      if (s === bakedAt || !W) return;
      baked.width = Math.ceil((area.w + SPARE * 2) * s); baked.height = Math.ceil((area.h + SPARE * 2) * s);
      const b = baked.getContext('2d'); b.scale(s, s); b.translate(-LEFT, -ABOVE); drawTrack(b);
      bakedAt = s;
    }
    function size() {
      const r = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      if (!r.width) return;
      W = canvas.width = Math.round(r.width * d); H = canvas.height = Math.round(r.height * d);
      root.classList.toggle('stack', H > W * .62); // the text box goes below the track, or beside it when the window is very wide
      measure();
      still = false;
    }

    function set(next) {
      state = next; still = false; since = performance.now();
      root.dataset.state = next;
      flash.textContent = '';
    }
    function say(title, text, go, big) {
      q('.g-panel b').textContent = title; q('.g-panel b').classList.toggle('big', !!big);
      q('.g-panel p').textContent = text; q('.g-go').textContent = go;
      measure();
    }
    function ready() {
      car = was = api.newCar(); dust = []; trail = []; view = 0; turnCam = car.h; stopping = null;
      lights.forEach((l) => l.classList.remove('on'));
      hud(); set('ready');
      say('One lap', 'The car speeds up by itself, all you do is steer.', 'Start');
    }
    function start() {
      if (!['ready', 'done'].includes(state) || performance.now() - since < 500) return;
      car = was = api.newCar(); dust = []; trail = []; turnCam = car.h; spare = 0; wait = 0; wrongFor = 0; stopping = null;
      letGo(); hud(); bake(); set('lights');
    }
    function finish() {
      const ms = Math.round(car.t * 1000), before = best() || shown, first = !before, faster = first || ms < before;
      if (faster) { save(ms); shown = ms; }
      // brake in a straight line and stop on the finish line
      const p = track.pts[0], side = clamp((car.y - p.y) * Math.cos(p.h) - (car.x - p.x) * Math.sin(p.h), 24 - ROAD / 2, ROAD / 2 - 24);
      stopping = { t: 0, time: clamp(START_BACK * 3 / Math.max(1, car.v), .3, .8), x: car.x, y: car.y, h: car.h, steer: car.steer,
        toX: p.x - Math.sin(p.h) * side, toY: p.y + Math.cos(p.h) * side, turn: wrap(p.h - car.h) };
      set('done'); hud();
      const gap = (Math.abs(ms - before) / 1000).toFixed(3);
      say(format(ms), first ? 'Your time is on the timing board now.' : faster ? `${gap} faster than before. The timing board has your new time.`
        : ms === before ? 'Exactly the same as your best.' : `${gap} off your best of ${format(before)}.`, 'Race again', true);
      onLap(shown);
    }
    function hud() {
      timeEl.textContent = car.done ? format(car.t * 1000) : format(Math.floor(car.t * 10) * 100).slice(0, -2);
      bestEl.textContent = shown ? `Best ${format(shown)}` : 'No time yet';
      const p = track.pts[car.i];
      dot.setAttribute('cx', p.x.toFixed(0)); dot.setAttribute('cy', p.y.toFixed(0));
    }

    function brake(dt) {
      const b = stopping; b.t = Math.min(1, b.t + dt / b.time);
      const e = 1 - (1 - b.t) ** 3; // starts at the car's speed and eases to a stop
      car.x = b.x + (b.toX - b.x) * e; car.y = b.y + (b.toY - b.y) * e; car.h = b.h + b.turn * e; car.steer = b.steer * (1 - e);
      was = { x: car.x, y: car.y, h: car.h };
      if (b.t === 1) { car.v = 0; stopping = null; }
    }

    function fade(dt) { // the dust thins out
      dust.forEach((d) => { d.life -= dt * 1.7; d.r += dt * 22; }); dust = dust.filter((d) => d.life > 0);
    }

    function move(dt) {
      spare += dt;
      while (spare >= STEP) {
        spare -= STEP;
        was = { x: car.x, y: car.y, h: car.h };
        api.step(car, turn());
        if (car.done) { finish(); break; }
        // dust when it leaves the road
        const back = (s) => [car.x - Math.cos(car.h) * 22 - Math.sin(car.h) * 17 * s, car.y - Math.sin(car.h) * 22 + Math.cos(car.h) * 17 * s];
        if (car.off && car.v > 60 && Math.random() < .3 && dust.length < 50) { const b = back(Math.random() < .5 ? -1 : 1); dust.push({ x: b[0], y: b[1], r: 5 + Math.random() * 6, life: 1 }); }
      }
      if (!car.done && (!trail.length || Math.hypot(car.x - trail[trail.length - 1][0], car.y - trail[trail.length - 1][1]) > 12)) trail.push([car.x, car.y]);
      wrongFor = car.wrong && !car.done ? wrongFor + dt : 0;
      if (state === 'race') flash.textContent = wrongFor > .7 ? 'Wrong way' : car.t < .7 ? 'Go!' : '';
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(.1, Math.max(0, (now - last) / 1000)); last = now;
      if (state === 'lights') {
        wait += dt;
        lights.forEach((l, i) => l.classList.toggle('on', wait > .5 + i * .38 && wait < 2.75));
        if (wait >= 2.75) { set('race'); spare = 0; }
      }
      if (state === 'race') { move(dt); if (!car.done) hud(); } else if (stopping) brake(dt);
      fade(dt);
      const quiet = (state === 'ready' || state === 'done') && view === 0 && !dust.length && !stopping;
      if (quiet && still) return;
      draw(dt); still = quiet;
    }

    function draw(dt) {
      if (!W) { size(); if (!W) return; }
      const f = state === 'race' ? clamp(spare / STEP, 0, 1) : 1; // smooth between two steps
      const c = { ...car, x: was.x + (car.x - was.x) * f, y: was.y + (car.y - was.y) * f, h: was.h + wrap(car.h - was.h) * f };
      // the camera: the whole track before and after the lap, behind the car during it
      const close = state === 'lights' || state === 'race' || (state === 'done' && performance.now() - since < 650);
      view = clamp(view + (close ? dt / 1.5 : -dt / 1.1), 0, 1);
      const m = view * view * (3 - 2 * view);
      if (state === 'race') turnCam += wrap(facing[c.i] - turnCam) * Math.min(1, dt * 4 * Math.min(1, c.v / 300));
      const edge = WALL * 2 + 110, far = Math.min(room.w / (area.w + edge), room.h / (area.h + edge));
      const near = closeUp() * (1 - .17 * pace / TOP); // pulls back a little as the car gets faster, to show more road ahead
      const s = m === 1 ? near : far * (near / far) ** m, mix = (a, b) => a + (b - a) * m;
      pace += ((state === 'race' ? c.v : 0) - pace) * Math.min(1, dt * 2.5);
      const lean = wrap(c.h - turnCam); // the car turns on screen, so keep the room in front of its nose
      const ax = mix(room.w / 2, W / 2 - Math.sin(lean) * W * .18), ay = mix(room.h / 2, H / 2 + Math.cos(lean) * H * .27);
      const cx = mix(area.x + area.w / 2, c.x), cy = mix(area.y + area.h / 2, c.y);
      const shake = car.off && state === 'race' && !calm.matches ? Math.min(1, car.v / 260) * s * 4 : 0;

      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = COL.grass; g.fillRect(0, 0, W, H);
      g.translate(ax + (Math.random() - .5) * shake, ay + (Math.random() - .5) * shake);
      g.scale(s, s); g.rotate(-wrap(turnCam + Math.PI / 2) * m); g.translate(-cx, -cy);
      g.fillStyle = COL.mown;
      for (let y = -3900; y < 6500; y += 260) g.fillRect(-4500, y, 13000, 130);
      // during the lap the track is one ready-made picture, which keeps slower phones smooth
      if (m === 1 && bakedAt === closeUp()) g.drawImage(baked, LEFT, ABOVE, baked.width / bakedAt, baked.height / bakedAt);
      else drawTrack(g);

      if (state === 'done' && trail.length > 1) { // the line you just drove
        g.globalAlpha = 1 - m; g.strokeStyle = COL.gold; g.lineWidth = 16; g.beginPath(); trail.forEach((t, i) => g[i ? 'lineTo' : 'moveTo'](t[0], t[1])); g.stroke(); g.globalAlpha = 1;
      }
      dust.forEach((d) => { g.globalAlpha = d.life * .5; g.fillStyle = '#CDBFA6'; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill(); }); g.globalAlpha = 1;
      if (m < 1) { g.save(); g.translate(c.x, c.y); const up = 1 + (1 - m) * 1.1; g.scale(up, up); g.translate(-c.x, -c.y); drawCar(g, c); g.restore(); } else drawCar(g, c);
    }

    q('.g-go').addEventListener('click', start);
    new ResizeObserver(size).observe(canvas);

    return {
      get state() { return state; },
      // true during the lap and just after it, so a thumb near the edge can't close the window
      get busy() { return state === 'lights' || state === 'race' || (state === 'done' && performance.now() - since < 1200); },
      open() { size(); shown = best() || shown; ready(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); },
      stop() { cancelAnimationFrame(raf); raf = 0; letGo(); state = 'idle'; },
      start, hold, letGo,
    };
  }

  const api = { track, newCar, step, format, STEP, TOP, best, mount };
  return api;
})();
