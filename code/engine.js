// Shared drawing engine: flat cartoon style, 1080x1920 canvas.
const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');
const TAU = Math.PI * 2;
const OUT = '#1d1d1f';
let SEED = 1;
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;

function grad(y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g;
}
function sky(stops, y1 = H) { ctx.fillStyle = grad(0, y1, stops); ctx.fillRect(-200, -200, W + 400, y1 + 200); }
function circle(x, y, r, fill, stroke, lw = 6) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function rrect(x, y, w, h, r, fill, stroke, lw = 6) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function poly(pts, fill, stroke, lw = 6) {
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); }
}
function line(x1, y1, x2, y2, c = OUT, lw = 6) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.stroke();
}
function stars(t, n = 90, ymax = 1100) {
  for (let i = 0; i < n; i++) {
    const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i));
    ctx.globalAlpha = a; circle(rnd(i) * W, rnd(i + 50) * ymax, 1.5 + rnd(i + 9) * 2.5, '#fff');
  }
  ctx.globalAlpha = 1;
}
function sea(t, y, cols, amp = 14) {
  cols.forEach((c, k) => {
    const yy = y + k * 70, sp = 0.6 + k * 0.35;
    ctx.beginPath(); ctx.moveTo(-100, H + 100);
    for (let x = -100; x <= W + 100; x += 20)
      ctx.lineTo(x, yy + Math.sin(x / 90 + t * 1.6 * sp + k) * amp + Math.sin(x / 37 - t * sp) * amp * 0.3);
    ctx.lineTo(W + 100, H + 100); ctx.closePath(); ctx.fillStyle = c; ctx.fill();
  });
}
function cloud(x, y, s, c = '#fff') {
  ctx.fillStyle = c; ctx.beginPath();
  [[0, 0, 60], [55, -25, 55], [110, 0, 50], [55, 15, 55]].forEach(([a, b, r]) => { ctx.moveTo(x + a * s + r * s, y + b * s); ctx.arc(x + a * s, y + b * s, r * s, 0, TAU); });
  ctx.fill();
}
function snowfall(t, n = 140, speed = 1) {
  ctx.fillStyle = '#fff';
  for (let i = 0; i < n; i++) {
    const r = 3 + rnd(i) * 6, sp = (60 + rnd(i + 3) * 90) * speed;
    const y = ((rnd(i + 7) * (H + 200) + t * sp) % (H + 200)) - 100;
    const x = (rnd(i + 11) * W + Math.sin(t + i) * 30 + t * 20 * speed) % (W + 40);
    ctx.globalAlpha = 0.6 + rnd(i + 2) * 0.4; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function fog(t, a = 0.6) {
  for (let i = 0; i < 6; i++) {
    const x = ((t * 40 * (1 + i * 0.2) + i * 300) % (W + 900)) - 450;
    const g = ctx.createRadialGradient(x, 500 + i * 220, 50, x, 500 + i * 220, 600);
    g.addColorStop(0, `rgba(225,230,235,${a})`); g.addColorStop(1, 'rgba(225,230,235,0)');
    ctx.fillStyle = g; ctx.fillRect(-200, 0, W + 400, H);
  }
  ctx.fillStyle = `rgba(210,216,222,${a * 0.6})`; ctx.fillRect(-200, -200, W + 400, H + 400);
}
function vignette(a = 0.45) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

// ---------- characters ----------
// (x,y) = point between the feet; s = scale. opts: coat, hat, mouth, eyes, arms, stache, beard, hair, apron, look
function person(x, y, s, o = {}) {
  const coat = o.coat || '#2f4b7c', lw = 5 * s;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bob = o.bob || 0; ctx.translate(0, -bob);
  // legs
  if (!o.noLegs) { line(-14, -110, -20, 0, OUT, 6); line(14, -110, 20, 0, OUT, 6); line(-20, 0, -34, 0, OUT, 7); line(20, 0, 34, 0, OUT, 7); }
  // arms
  const arms = o.arms || 'down';
  const A = { down: [[-38, -195, -58, -110], [38, -195, 58, -110]], hips: [[-38, -195, -78, -150, -42, -120], [38, -195, 78, -150, 42, -120]],
    wave: [[-38, -195, -58, -110], [38, -195, 95, -290]], up: [[-38, -195, -95, -300], [38, -195, 95, -300]],
    point: [[-38, -195, -58, -110], [38, -195, 130, -200]], cross: [[-38, -195, 30, -165], [38, -195, -30, -160]],
    row: [[-38, -195, 60 + 20 * Math.sin(o.t * 5 || 0), -140], [38, -195, 90 + 20 * Math.sin(o.t * 5 || 0), -150]],
    hold: [[-38, -195, -20, -150, 0, -175], [38, -195, 20, -150, 0, -175]], shrug: [[-38, -195, -85, -175, -95, -215], [38, -195, 85, -175, 95, -215]] }[arms];
  A.forEach(a => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) ctx.lineTo(a[i], a[i + 1]); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); });
  // body
  rrect(-42, -215, 84, 115, 20, coat, OUT, 5);
  if (o.apron) { rrect(-30, -185, 60, 85, 10, '#fff', OUT, 4); }
  else { line(0, -212, 0, -102, 'rgba(0,0,0,.35)', 3); [-180, -150, -125].forEach(yy => circle(8, yy, 3.5, '#f2c94c')); }
  if (o.scarf) { rrect(-40, -222, 80, 22, 10, o.scarf, OUT, 4); rrect(14, -210, 18, 50, 6, o.scarf, OUT, 4); }
  // head
  const hy = -300;
  if (o.hair === 'bun') { circle(0, hy - 72, 26, o.hairc || '#5a3a22', OUT, 5); }
  if (o.hair === 'long') { rrect(-70, hy - 40, 140, 120, 40, '#5a3a22', OUT, 5); }
  circle(0, hy, 78, '#fff', OUT, 5);
  if (o.hair === 'bun' || o.hair === 'long') { ctx.beginPath(); ctx.arc(0, hy, 78, Math.PI * 1.05, Math.PI * 1.95); ctx.fillStyle = o.hairc || '#5a3a22'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); }
  // face
  const lk = o.look || 0, eyes = o.eyes || 'dot';
  [-26, 26].forEach(ex => {
    if (eyes === 'dot') { ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(ex + lk, hy - 5, 8, 11, 0, 0, TAU); ctx.fill(); }
    if (eyes === 'big') { circle(ex + lk * 0.3, hy - 8, 20, '#fff', OUT, 5); circle(ex + lk, hy - 6, 8, OUT); }
    if (eyes === 'happy') { ctx.beginPath(); ctx.arc(ex, hy, 12, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); }
    if (eyes === 'squint') { line(ex - 12, hy - 4, ex + 12, hy - 4, OUT, 5); }
    if (eyes === 'angry') { ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(ex + lk, hy - 2, 7, 9, 0, 0, TAU); ctx.fill(); line(ex - 16 * Math.sign(ex), hy - 28, ex + 12 * Math.sign(ex), hy - 18, OUT, 5); }
  });
  if (o.stache) { ctx.fillStyle = '#6b6b6b'; ctx.beginPath(); ctx.ellipse(-16, hy + 30, 20, 9, 0.2, 0, TAU); ctx.ellipse(16, hy + 30, 20, 9, -0.2, 0, TAU); ctx.fill(); }
  if (o.beard) { ctx.beginPath(); ctx.arc(0, hy, 78, Math.PI * 0.15, Math.PI * 0.85); ctx.lineTo(-30, hy + 40); ctx.quadraticCurveTo(0, hy + 55, 30, hy + 40); ctx.closePath(); ctx.fillStyle = '#d9d9d9'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); }
  const m = o.mouth || 'smile', my = hy + 42;
  ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.beginPath();
  if (m === 'smile') { ctx.arc(0, my - 14, 18, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
  if (m === 'grin') { ctx.arc(0, my - 16, 24, 0, Math.PI); ctx.closePath(); ctx.fillStyle = OUT; ctx.fill(); }
  if (m === 'frown') { ctx.arc(0, my + 10, 16, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); }
  if (m === 'flat') { ctx.moveTo(-14, my); ctx.lineTo(14, my); ctx.stroke(); }
  if (m === 'o') { ctx.ellipse(0, my, 11, 15, 0, 0, TAU); ctx.fillStyle = OUT; ctx.fill(); }
  if (m === 'smirk') { ctx.moveTo(-14, my + 2); ctx.quadraticCurveTo(6, my + 4, 18, my - 10); ctx.stroke(); }
  // hats
  const hat = o.hat;
  if (hat === 'mail' || hat === 'captain') {
    const c = hat === 'mail' ? '#2c4a8a' : '#1f2d4d';
    ctx.beginPath(); ctx.ellipse(0, hy - 62, 84, 30, 0, Math.PI, TAU); ctx.lineTo(70, hy - 50); ctx.lineTo(-70, hy - 50); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
    rrect(-72, hy - 58, 144, 16, 6, '#111'); ctx.beginPath(); ctx.ellipse(10, hy - 44, 70, 13, 0, 0, Math.PI); ctx.fillStyle = '#111'; ctx.fill();
    circle(0, hy - 72, 9, '#f2c94c', OUT, 3);
  }
  if (hat === 'chef') { rrect(-52, hy - 100, 104, 46, 8, '#fff', OUT, 5); [-40, 0, 40].forEach(dx => circle(dx, hy - 120, 34, '#fff', OUT, 5)); rrect(-50, hy - 104, 100, 44, 6, '#fff'); }
  if (hat === 'beanie') { ctx.beginPath(); ctx.arc(0, hy - 30, 78, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = o.hatc || '#c0392b'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); rrect(-82, hy - 42, 164, 24, 10, '#fff', OUT, 4); circle(0, hy - 112, 16, '#fff', OUT, 4); }
  if (hat === 'fisher') { ctx.beginPath(); ctx.ellipse(0, hy - 50, 105, 22, -0.05, 0, TAU); ctx.fillStyle = o.hatc || '#e2b23a'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.beginPath(); ctx.arc(0, hy - 55, 62, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (hat === 'bowler') { ctx.beginPath(); ctx.ellipse(0, hy - 55, 95, 18, 0, 0, TAU); ctx.fillStyle = '#222'; ctx.fill(); ctx.beginPath(); ctx.arc(0, hy - 60, 58, Math.PI, TAU); ctx.fill(); }
  if (o.sweat) { ctx.fillStyle = '#7fc8ff'; ctx.beginPath(); ctx.ellipse(70, hy - 30, 9, 14, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}

// ---------- props ----------
function mailbox(x, y, s, door = 0, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-12, -200, 24, 200, 4, '#7a5230', OUT, 5); // post
  // box body
  ctx.beginPath(); ctx.moveTo(-90, -200); ctx.lineTo(-90, -290); ctx.arc(0, -290, 90, Math.PI, TAU); ctx.lineTo(90, -200); ctx.closePath();
  ctx.fillStyle = '#d63c34'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(40, -285, 40, 80);
  // flag
  rrect(88, -300, 14, 70, 3, '#f2c94c', OUT, 4); rrect(88, -300, 50, 30, 3, '#f2c94c', OUT, 4);
  // door (front view as face): an ellipse that "opens"
  if (door > 0) {
    ctx.beginPath(); ctx.moveTo(-70, -215); ctx.lineTo(-70, -285); ctx.arc(0, -285, 70, Math.PI, TAU); ctx.lineTo(70, -215); ctx.closePath();
    ctx.fillStyle = '#2a1a1a'; ctx.fill();
    if (glow) { const g = ctx.createRadialGradient(0, -260, 5, 0, -260, 120); g.addColorStop(0, `rgba(255,230,150,${glow})`); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = g; ctx.fill(); }
    ctx.save(); ctx.translate(0, -215); ctx.scale(1, Math.cos(door * Math.PI / 2)); // flap folds down
    ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-70, -70); ctx.arc(0, -70, 70, Math.PI, TAU); ctx.lineTo(70, 0); ctx.closePath();
    ctx.fillStyle = '#e0544b'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore();
  } else {
    ctx.beginPath(); ctx.moveTo(-70, -215); ctx.lineTo(-70, -285); ctx.arc(0, -285, 70, Math.PI, TAU); ctx.lineTo(70, -215); ctx.closePath();
    ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); circle(0, -235, 8, '#f2c94c', OUT, 3);
  }
  ctx.restore();
}
function rock(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-170, 20], [-140, -40], [-80, -70], [0, -80], [90, -60], [150, -20], [180, 20]], '#7d7f86', OUT, 6);
  poly([[-60, -60], [0, -78], [70, -55], [20, -40]], '#9a9ca3');
  ctx.restore();
}
function boat(x, y, s, t = 0, tilt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt + Math.sin(t * 2) * 0.04); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-190, -60); ctx.lineTo(190, -60); ctx.quadraticCurveTo(170, 20, 110, 30); ctx.lineTo(-110, 30); ctx.quadraticCurveTo(-170, 20, -190, -60); ctx.closePath();
  ctx.fillStyle = '#9b5d33'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke();
  line(-180, -40, 180, -40, '#7a4626', 5); rrect(-195, -70, 390, 16, 6, '#c47a45', OUT, 5);
  ctx.restore();
}
function oar(x1, y1, x2, y2) { line(x1, y1, x2, y2, '#c8a06a', 9); ctx.save(); ctx.translate(x2, y2); ctx.rotate(Math.atan2(y2 - y1, x2 - x1)); ctx.beginPath(); ctx.ellipse(20, 0, 34, 12, 0, 0, TAU); ctx.fillStyle = '#c8a06a'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); ctx.restore(); }
function gull(x, y, s, t = 0, fly = true, judge = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (fly) {
    const f = Math.sin(t * 8) * 25;
    ctx.beginPath(); ctx.moveTo(-70, -f); ctx.quadraticCurveTo(-35, -30, 0, 0); ctx.quadraticCurveTo(35, -30, 70, -f); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.ellipse(0, 0, 55, 40, 0, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-10, 5, 40, 22, 0.2, 0, TAU); ctx.fillStyle = '#b7bcc4'; ctx.fill(); ctx.stroke();
    circle(35, -45, 32, '#fff', OUT, 5);
    poly([[60, -45], [100, -38], [60, -32]], '#f2b134', OUT, 4);
    circle(42, -52, 9, '#fff', OUT, 3); circle(44, -51, 5, OUT);
    if (judge) { ctx.fillStyle = '#fff'; ctx.fillRect(30, -64, 24, 10); line(30, -55, 55, -58, OUT, 4); }
    line(-10, 38, -15, 75, '#f2b134', 6); line(15, 38, 15, 75, '#f2b134', 6);
  }
  ctx.restore();
}
function paper(x, y, w, h, rot = 0, c = '#fbf3df') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(-w / 2, -h / 2, w, h, 10, c, '#6b4b2a', 5); ctx.restore(); }
function hand(txt, x, y, size, c = '#2b2b6e', rot = 0, align = 'left') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px Caveat`; ctx.fillStyle = c; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 0); ctx.restore(); }
function bold(txt, x, y, size, fill = '#fff', stroke = OUT, align = 'center') { ctx.font = `800 ${size}px Montserrat`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (stroke) { ctx.lineWidth = size * 0.16; ctx.strokeStyle = stroke; ctx.strokeText(txt, x, y); } ctx.fillStyle = fill; ctx.fillText(txt, x, y); }
function xmark(x, y, s, p) { // red X drawn with progress p
  ctx.lineCap = 'round'; ctx.lineWidth = 18 * s; ctx.strokeStyle = '#e53935';
  const a = clamp(p * 2), b = clamp(p * 2 - 1);
  ctx.beginPath(); ctx.moveTo(x - 70 * s, y - 70 * s); ctx.lineTo(x - 70 * s + 140 * s * a, y - 70 * s + 140 * s * a); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + 70 * s, y - 70 * s); ctx.lineTo(x + 70 * s - 140 * s * b, y - 70 * s + 140 * s * b); ctx.stroke(); }
}
function clockCard(x, y, txt, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-230, -90, 460, 180, 22, '#141414', '#3a3a3a', 8);
  ctx.font = '800 120px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = '#ff2a2a'; ctx.shadowBlur = 30; ctx.fillStyle = '#ff3b30'; ctx.fillText(txt, 0, 8); ctx.shadowBlur = 0; ctx.restore();
}
function house(x, y, w, h, wall, roof, lit = false, snow = false) {
  rrect(x, y - h, w, h, 4, wall, OUT, 5);
  poly([[x - 20, y - h], [x + w / 2, y - h - w * 0.55], [x + w + 20, y - h]], roof, OUT, 5);
  if (snow) poly([[x - 20, y - h], [x + w / 2, y - h - w * 0.55], [x + w + 20, y - h], [x + w / 2, y - h - w * 0.4]], '#fff');
  rrect(x + w * 0.3, y - h * 0.65, w * 0.4, h * 0.35, 4, lit ? '#ffd56b' : '#3b4a66', OUT, 4);
}

// ---------- camera & captions ----------
function camera(local, dur, o = {}) {
  const z0 = o.z0 ?? 1.0, z1 = o.z1 ?? 1.08, fx = o.fx ?? W / 2, fy = o.fy ?? H / 2;
  const p = clamp(local / Math.max(dur, 0.01));
  const punch = 1 + 0.05 * Math.max(0, 1 - local / 0.22); // quick zoom-punch on cut
  const z = lerp(z0, z1, ease(p)) * punch;
  ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx + (o.px || 0) * p, -fy + (o.py || 0) * p);
}
function drawCaption(c, t) {
  if (!c) return;
  const age = t - c.start, s = 0.82 + 0.18 * ease(age / 0.09);
  ctx.save(); ctx.translate(W / 2, CAP_Y); ctx.scale(s, s);
  ctx.font = '800 96px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowOffsetY = 8; ctx.shadowBlur = 6;
  ctx.lineWidth = 18; ctx.strokeStyle = '#111'; ctx.strokeText(c.text, 0, 0);
  ctx.shadowColor = 'transparent'; ctx.fillStyle = '#fff'; ctx.fillText(c.text, 0, 0);
  ctx.restore();
}
let CAP_Y = 1150;

// ---------- timeline ----------
let TL, CAPS = [];
function wordAt(s, i) { return s.words[Math.min(i, s.words.length - 1)][0]; } // start time of word i in sentence
function setup(tl) {
  TL = tl; CAPS = [];
  for (const s of tl.sentences) {
    // map spoken words -> display tokens
    let sp = s.words.map(w => [w[0], w[1], w[2]]);
    for (let i = 0; i < sp.length - 1; i++) if (/^three$/i.test(sp[i][2]) && /^thirty-three$/i.test(sp[i + 1][2])) { sp[i] = [sp[i][0], sp[i + 1][1], '3:33']; sp.splice(i + 1, 1); }
    const disp = s.text.split(/\s+/); const norm = x => x.toLowerCase().replace(/[^a-z0-9]/g, '');
    let di = 0; const toks = [];
    for (const w of sp) {
      let acc = '', parts = [];
      while (di < disp.length && norm(acc) !== norm(w[2])) { acc += disp[di]; parts.push(disp[di]); di++; if (norm(acc).length >= norm(w[2]).length) break; }
      toks.push({ start: w[0], end: w[1], text: parts.join(' ') || w[2] });
    }
    while (di < disp.length && toks.length) toks[toks.length - 1].text += ' ' + disp[di++];
    // group into 1-2 word chunks
    for (let i = 0; i < toks.length; i++) {
      let a = toks[i];
      const n = toks[i + 1];
      if (n && !/[.,!?:…]$/.test(a.text) && (a.text + n.text).length <= 10 && !a.text.includes(' ')) { a = { start: a.start, end: n.end, text: a.text + ' ' + n.text }; i++; }
      CAPS.push({ start: a.start, end: a.end, text: a.text, sent: s });
    }
  }
  for (let i = 0; i < CAPS.length; i++) {
    const nx = CAPS[i + 1];
    CAPS[i].hold = nx ? Math.min(nx.start, CAPS[i].sent.end + 0.35) : CAPS[i].end + 0.6;
  }
}
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const ss = TL.sentences; let k = 0;
  while (k + 1 < ss.length && t >= ss[k + 1].start - 0.05) k++;
  const s = ss[k], start = k === 0 ? 0 : s.start - 0.05, end = k + 1 < ss.length ? ss[k + 1].start - 0.05 : TL.duration;
  ctx.save(); SCENES[s.scene](t - start, end - start, t, s); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const c = CAPS.find(c => t >= c.start - 0.02 && t < c.hold);
  drawCaption(c, t);
}
