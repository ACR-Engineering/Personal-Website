/* ==========================================================================
   Animated structural background
   mesh    : a braced lattice that sways like a mode shape; members are coloured
             by axial strain (blue = tension, orange = compression). The pointer
             acts as a point load.
   contour : parametric stress contours (marching squares) over a moving field.
   grid    : blueprint grid with grid-line bubbles only.
   ========================================================================== */
(function () {
  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let W = 0, H = 0, DPR = 1;
  let mode = "mesh";
  let colors = {};
  let running = true;
  const pointer = { x: -9999, y: -9999, load: 0, target: 0 };

  try { mode = localStorage.getItem("bgMode") || (window.SITE && SITE.background.mode) || "mesh"; }
  catch (e) { mode = (window.SITE && SITE.background.mode) || "mesh"; }

  function readColors() {
    const s = getComputedStyle(document.documentElement);
    const v = (n) => s.getPropertyValue(n).trim();
    colors = {
      grid: v("--bg-grid"),
      gridMajor: v("--bg-grid-major"),
      member: v("--bg-member"),
      tension: v("--bg-tension"),
      compression: v("--bg-compression"),
      node: v("--bg-node"),
      label: v("--bg-label")
    };
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildMesh();
  }

  /* ---------- Blueprint grid with grid bubbles ---------- */
  const MINOR = 24, MAJOR = 120;
  function drawGrid(t) {
    const ox = (t * 6) % MAJOR, oy = (t * 3) % MAJOR;
    ctx.lineWidth = 1;
    ctx.strokeStyle = colors.grid;
    ctx.beginPath();
    for (let x = -MAJOR + ox; x < W + MAJOR; x += MINOR) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
    for (let y = -MAJOR + oy; y < H + MAJOR; y += MINOR) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
    ctx.stroke();

    ctx.strokeStyle = colors.gridMajor;
    ctx.beginPath();
    for (let x = -MAJOR + ox; x < W + MAJOR; x += MAJOR) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
    for (let y = -MAJOR + oy; y < H + MAJOR; y += MAJOR) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
    ctx.stroke();

    // Grid bubbles (A, B, C ... along the bottom, 1, 2, 3 ... along the right)
    ctx.font = "500 10px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const shiftX = Math.floor(t * 6 / MAJOR), shiftY = Math.floor(t * 3 / MAJOR);
    let i = 0;
    for (let x = -MAJOR + ox; x < W + MAJOR; x += MAJOR, i++) {
      const idx = ((i - shiftX) % 26 + 26) % 26;
      bubble(x, H - 18, String.fromCharCode(65 + idx));
    }
    i = 0;
    for (let y = -MAJOR + oy; y < H + MAJOR; y += MAJOR, i++) {
      const idx = ((i - shiftY) % 99 + 99) % 99;
      bubble(W - 18, y, String(idx + 1));
    }
  }
  function bubble(x, y, label) {
    ctx.strokeStyle = colors.label;
    ctx.fillStyle = colors.label;
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillText(label, x, y + 0.5);
  }

  /* ---------- Mesh (braced lattice under a moving mode shape) ---------- */
  const S = 74;
  let nodes = [], members = [], cols = 0, rows = 0;
  function buildMesh() {
    cols = Math.ceil(W / S) + 3;
    rows = Math.ceil(H / S) + 3;
    nodes = new Array(cols * rows);
    members = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        nodes[j * cols + i] = { x0: (i - 1) * S, y0: (j - 1) * S, x: 0, y: 0 };
      }
    }
    const add = (a, b) => {
      const A = nodes[a], B = nodes[b];
      members.push({ a, b, L0: Math.hypot(B.x0 - A.x0, B.y0 - A.y0) });
    };
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const n = j * cols + i;
        if (i < cols - 1) add(n, n + 1);
        if (j < rows - 1) add(n, n + cols);
        // Alternating diagonals give a Warren-style bracing pattern
        if (i < cols - 1 && j < rows - 1) {
          if ((i + j) % 2 === 0) add(n, n + cols + 1);
          else add(n + 1, n + cols);
        }
      }
    }
  }

  const BINS = 7;
  const binPaths = Array.from({ length: BINS * 2 + 1 }, () => []);

  // Stress "heat" under the point load, like an FEA result plot:
  // original colour -> yellow -> orange -> red at the load point
  const HEAT_BINS = 12;
  const HEAT_SIGMA2 = 2 * 125 * 125;
  const heatPaths = Array.from({ length: HEAT_BINS }, () => []);
  const HEAT_STOPS = [[234, 179, 8], [249, 115, 22], [220, 38, 38]];   // yellow, orange, red
  function heatStyle(h) {
    // h in (0, 1]: below 1/3 the yellow fades in over the original colour
    if (h <= 1 / 3) return `rgba(${HEAT_STOPS[0].join(",")}, ${(h * 3 * 0.85).toFixed(3)})`;
    const s = (h - 1 / 3) * 1.5 * (HEAT_STOPS.length - 1);
    const i = Math.min(HEAT_STOPS.length - 2, Math.floor(s)), f = s - i;
    const c = HEAT_STOPS[i].map((v, k) => Math.round(v + (HEAT_STOPS[i + 1][k] - v) * f));
    return `rgba(${c.join(",")}, 0.9)`;
  }
  function drawMesh(t) {
    const amp = Math.min(W, H) * 0.018 + 6;
    const px = pointer.x, py = pointer.y, load = pointer.load;
    const sigma2 = 2 * 150 * 150;

    for (const n of nodes) {
      const x = n.x0, y = n.y0;
      // Superposed travelling mode shapes
      let u = amp * Math.sin(x * 0.0042 + t * 0.55) * Math.cos(y * 0.0031 - t * 0.35)
            + amp * 0.5 * Math.sin(y * 0.009 + t * 0.8);
      let v = amp * Math.cos(x * 0.0056 - t * 0.45) * Math.sin(y * 0.0047 + t * 0.3)
            + amp * 0.4 * Math.sin(x * 0.011 + t * 0.9);
      if (load > 0.001) {
        const dx = x - px, dy = y - py;
        const f = Math.exp(-(dx * dx + dy * dy) / sigma2) * load;
        v += 34 * f;          // point load pushes the lattice down
        u -= dx * 0.12 * f;   // and draws it in
      }
      n.x = x + u;
      n.y = y + v;
    }

    for (const p of binPaths) p.length = 0;
    for (const p of heatPaths) p.length = 0;
    for (const m of members) {
      const A = nodes[m.a], B = nodes[m.b];
      if (load > 0.02) {
        const mx = (A.x + B.x) / 2 - px, my = (A.y + B.y) / 2 - py;
        const h = load * Math.exp(-(mx * mx + my * my) / HEAT_SIGMA2);
        if (h > 0.04) {
          heatPaths[Math.min(HEAT_BINS - 1, Math.floor(h * HEAT_BINS))].push(A.x, A.y, B.x, B.y);
          continue;
        }
      }
      const strain = (Math.hypot(B.x - A.x, B.y - A.y) - m.L0) / m.L0;
      let k = Math.round(Math.max(-1, Math.min(1, strain / 0.12)) * BINS);
      binPaths[k + BINS].push(A.x, A.y, B.x, B.y);
    }

    ctx.lineWidth = 1;
    for (let b = 0; b < binPaths.length; b++) {
      const seg = binPaths[b];
      if (!seg.length) continue;
      const k = b - BINS;
      if (k === 0) ctx.strokeStyle = colors.member;
      else {
        const a = (0.08 + Math.abs(k) / BINS * 0.42).toFixed(3);
        ctx.strokeStyle = `rgba(${k > 0 ? colors.tension : colors.compression}, ${a})`;
      }
      ctx.lineWidth = k === 0 ? 1 : 1 + Math.abs(k) / BINS * 0.8;
      ctx.beginPath();
      for (let i = 0; i < seg.length; i += 4) { ctx.moveTo(seg[i], seg[i + 1]); ctx.lineTo(seg[i + 2], seg[i + 3]); }
      ctx.stroke();
    }

    // Stressed members, coolest first so the red core sits on top
    for (let b = 0; b < HEAT_BINS; b++) {
      const seg = heatPaths[b];
      if (!seg.length) continue;
      const h = (b + 0.5) / HEAT_BINS;
      ctx.strokeStyle = heatStyle(h);
      ctx.lineWidth = 1.2 + h * 1.8;
      ctx.beginPath();
      for (let i = 0; i < seg.length; i += 4) { ctx.moveTo(seg[i], seg[i + 1]); ctx.lineTo(seg[i + 2], seg[i + 3]); }
      ctx.stroke();
    }

    // Joints
    ctx.fillStyle = colors.node;
    ctx.beginPath();
    for (const n of nodes) { ctx.moveTo(n.x + 1.8, n.y); ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2); }
    ctx.fill();

    // Load arrow at the pointer
    if (load > 0.05) {
      ctx.globalAlpha = load * 0.9;
      ctx.strokeStyle = "rgb(220, 38, 38)";
      ctx.fillStyle = "rgb(220, 38, 38)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, py - 44); ctx.lineTo(px, py - 8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px, py - 2); ctx.lineTo(px - 5, py - 11); ctx.lineTo(px + 5, py - 11); ctx.closePath();
      ctx.fill();
      ctx.font = "500 10px 'JetBrains Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText("P", px + 7, py - 38);
      ctx.globalAlpha = 1;
    }
  }

  /* ---------- Parametric stress contours (marching squares) ---------- */
  const CELL = 26;
  function field(x, y, t) {
    let f = Math.sin(x * 0.0058 + t * 0.32) + Math.sin(y * 0.0074 - t * 0.27)
          + 0.8 * Math.sin((x + y) * 0.0041 + t * 0.21) + 0.6 * Math.cos(Math.hypot(x - W * 0.6, y - H * 0.4) * 0.009 - t * 0.5);
    if (pointer.load > 0.001) {
      const dx = x - pointer.x, dy = y - pointer.y;
      f += 2.6 * pointer.load * Math.exp(-(dx * dx + dy * dy) / (2 * 120 * 120));
    }
    return f;
  }
  function drawContour(t) {
    const cx = Math.ceil(W / CELL) + 1, cy = Math.ceil(H / CELL) + 1;
    const g = new Float32Array(cx * cy);
    for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) g[j * cx + i] = field(i * CELL, j * CELL, t);

    const levels = [];
    for (let l = -3; l <= 3.01; l += 0.4) levels.push(l);
    ctx.lineWidth = 1.1;
    levels.forEach((lv, li) => {
      const r = li / (levels.length - 1);          // 0 = low (blue) ... 1 = high (orange)
      const rgb = r < 0.5 ? colors.tension : colors.compression;
      const a = (0.16 + Math.abs(r - 0.5) * 0.7).toFixed(3);
      ctx.strokeStyle = `rgba(${rgb}, ${a})`;
      ctx.beginPath();
      for (let j = 0; j < cy - 1; j++) {
        for (let i = 0; i < cx - 1; i++) {
          const a0 = g[j * cx + i], a1 = g[j * cx + i + 1], a2 = g[(j + 1) * cx + i + 1], a3 = g[(j + 1) * cx + i];
          const c = (a0 > lv) | ((a1 > lv) << 1) | ((a2 > lv) << 2) | ((a3 > lv) << 3);
          if (c === 0 || c === 15) continue;
          const x = i * CELL, y = j * CELL;
          const e = [
            [x + CELL * (lv - a0) / (a1 - a0), y],            // top
            [x + CELL, y + CELL * (lv - a1) / (a2 - a1)],     // right
            [x + CELL * (lv - a3) / (a2 - a3), y + CELL],     // bottom
            [x, y + CELL * (lv - a0) / (a3 - a0)]             // left
          ];
          const segs = MS[c];
          for (let s = 0; s < segs.length; s += 2) {
            const p = e[segs[s]], q = e[segs[s + 1]];
            ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]);
          }
        }
      }
      ctx.stroke();
    });
  }
  // Edge pairs for each marching-squares case (0 top, 1 right, 2 bottom, 3 left)
  const MS = [[], [3, 0], [0, 1], [3, 1], [1, 2], [3, 0, 1, 2], [0, 2], [3, 2],
              [3, 2], [0, 2], [0, 1, 2, 3], [1, 2], [3, 1], [0, 1], [3, 0], []];

  /* ---------- Loop ---------- */
  // 30 fps is smooth for slow motion like this and halves the drawing work
  const FRAME_MS = 1000 / 30;
  let last = performance.now(), t = 0, force = true;
  function frame(now) {
    if (!force && now - last < FRAME_MS - 2) {
      if (running) requestAnimationFrame(frame);
      return;
    }
    force = false;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!reduceMotion.matches) t += dt;
    pointer.load += (pointer.target - pointer.load) * Math.min(1, dt * 4);

    ctx.clearRect(0, 0, W, H);
    drawGrid(t);
    if (mode === "mesh") drawMesh(t);
    else if (mode === "contour") drawContour(t);

    if (running && !reduceMotion.matches) requestAnimationFrame(frame);
  }
  function start() {
    last = performance.now();
    force = true;
    requestAnimationFrame(frame);
  }

  /* ---------- Events ---------- */
  window.addEventListener("resize", () => { resize(); if (reduceMotion.matches) start(); });
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.target = 1;
  });
  document.addEventListener("pointerleave", () => { pointer.target = 0; });
  window.addEventListener("blur", () => { pointer.target = 0; });
  document.addEventListener("visibilitychange", () => {
    const wasRunning = running;
    running = !document.hidden;
    if (running && !wasRunning) start();
  });
  reduceMotion.addEventListener("change", start);
  document.addEventListener("themechange", () => { readColors(); if (reduceMotion.matches) start(); });

  window.Background = {
    get mode() { return mode; },
    setMode(m) {
      mode = m;
      try { localStorage.setItem("bgMode", m); } catch (e) {}
      if (reduceMotion.matches) start();
    }
  };

  readColors();
  resize();
  start();
})();
