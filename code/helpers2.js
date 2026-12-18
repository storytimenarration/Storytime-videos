// Extra props for Part 2 stories.
function tower(x, y, s, lit = true, beam = null, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // body: tapered with stripes
  const top = -760, bw = 150, tw = 95;
  ctx.save(); ctx.beginPath(); ctx.moveTo(-bw, 0); ctx.lineTo(-tw, top); ctx.lineTo(tw, top); ctx.lineTo(bw, 0); ctx.closePath(); ctx.clip();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#f1ece4' : '#b8302f'; ctx.fillRect(-200, top + i * (-top / 6), 400, -top / 6 + 1); }
  ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(40, top, 200, -top); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-bw, 0); ctx.lineTo(-tw, top); ctx.lineTo(tw, top); ctx.lineTo(bw, 0); ctx.closePath(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  [-560, -330].forEach(wy => rrect(-16, wy, 32, 50, 6, lit ? '#ffd56b' : '#333', OUT, 4));
  ctx.beginPath(); ctx.moveTo(-45, 0); ctx.lineTo(-45, -90); ctx.arc(0, -90, 45, Math.PI, TAU); ctx.lineTo(45, 0); ctx.closePath(); ctx.fillStyle = '#6b3a22'; ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
  // gallery + lamp room + dome
  rrect(-140, top - 20, 280, 26, 4, '#333', OUT, 5);
  for (let i = -120; i <= 120; i += 40) line(i, top - 20, i, top - 60, OUT, 4); line(-130, top - 60, 130, top - 60, OUT, 5);
  rrect(-75, top - 170, 150, 150, 6, lit ? '#ffe9a6' : '#6d7a8c', OUT, 6);
  if (lit) { const g = ctx.createRadialGradient(0, top - 95, 10, 0, top - 95, 220); g.addColorStop(0, 'rgba(255,235,160,.9)'); g.addColorStop(1, 'rgba(255,235,160,0)'); ctx.fillStyle = g; ctx.fillRect(-250, top - 320, 500, 450); }
  line(-25, top - 170, -25, top - 20, OUT, 4); line(25, top - 170, 25, top - 20, OUT, 4);
  ctx.beginPath(); ctx.arc(0, top - 170, 85, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#2b2b2b'; ctx.fill(); ctx.stroke(); circle(0, top - 262, 14, '#2b2b2b', OUT, 4);
  ctx.restore();
  if (lit && beam !== null) {
    const bx = x, by = y + (top - 95) * s; ctx.save(); ctx.translate(bx, by); ctx.rotate(beam);
    const g = ctx.createLinearGradient(0, 0, 1400, 0); g.addColorStop(0, 'rgba(255,240,180,.75)'); g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -20 * s); ctx.lineTo(1400, -260); ctx.lineTo(1400, 260); ctx.lineTo(0, 20 * s); ctx.closePath(); ctx.fill(); ctx.restore();
  }
}
function dunes(t, y, cols) {
  cols.forEach((c, k) => {
    const yy = y + k * 110; ctx.beginPath(); ctx.moveTo(-200, H + 200);
    for (let x = -200; x <= W + 200; x += 30) ctx.lineTo(x, yy + Math.sin(x / (260 - k * 30) + k * 2) * 40);
    ctx.lineTo(W + 200, H + 200); ctx.closePath(); ctx.fillStyle = c; ctx.fill();
  });
}
function desertNight(t, y = 1250) { sky(['#0c1230', '#1c2552', '#3a3f72'], y); stars(t, 100, y); circle(180, 300, 70, '#f4f1dc'); dunes(t, y, ['#4a4470', '#3b3760', '#2e2b4e', '#24223f']); }
function desertDay(t, y = 1250) { sky(['#3d8fd6', '#9fd0f2', '#f6e1b0'], y); circle(860, 300, 80, '#fff6c9'); dunes(t, y, ['#e9b872', '#dba45c', '#cf914a', '#c0803c']); }
function ship(x, y, s, name = 'S.S. MARGARET') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // funnel
  rrect(-40, -430, 90, 130, 6, '#c0392b', OUT, 6); rrect(-40, -430, 90, 26, 6, '#222', OUT, 6);
  // decks
  rrect(-260, -310, 470, 110, 8, '#f3f3f3', OUT, 6); rrect(-380, -210, 700, 120, 8, '#f3f3f3', OUT, 6);
  for (let i = 0; i < 8; i++) rrect(-230 + i * 54, -280, 32, 34, 4, '#ffd56b', OUT, 3);
  for (let i = 0; i < 11; i++) rrect(-350 + i * 60, -180, 36, 38, 4, '#ffd56b', OUT, 3);
  // hull
  ctx.beginPath(); ctx.moveTo(-520, -95); ctx.lineTo(560, -95); ctx.lineTo(470, 90); ctx.lineTo(-460, 90); ctx.closePath(); ctx.fillStyle = '#1f2747'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-488, 30); ctx.lineTo(500, 30); ctx.lineTo(470, 90); ctx.lineTo(-460, 90); ctx.closePath(); ctx.fillStyle = '#c0392b'; ctx.fill(); ctx.stroke();
  for (let i = 0; i < 16; i++) circle(-430 + i * 58, -45, 7, '#ffe08a');
  ctx.font = '800 34px Montserrat'; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(name, -470, 15);
  ctx.restore();
}
function sandSpill(t, x0, x1, y, amt = 1) {
  for (let i = 0; i < 160 * amt; i++) {
    const p = (t * 0.9 + rnd(i)) % 1, x = x0 + rnd(i + 3) * (x1 - x0);
    circle(x + Math.sin(i) * 10 * p, y + p * 420, 6 - 3 * p, `rgba(230,180,110,${1 - p})`);
  }
}
function rain(t, n = 220, slant = 0.25, a = 0.55) {
  ctx.strokeStyle = `rgba(200,215,240,${a})`; ctx.lineWidth = 3;
  for (let i = 0; i < n; i++) { const y = ((rnd(i) * (H + 300) + t * 1500) % (H + 300)) - 150, x = (rnd(i + 7) * (W + 400) - 200 + y * slant) % (W + 400); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 50 * slant, y - 50); ctx.stroke(); }
}
function lightning(t, period = 2.3) {
  const p = (t % period) / period;
  if (p < 0.06) { ctx.fillStyle = `rgba(230,235,255,${0.6 * (1 - p / 0.06)})`; ctx.fillRect(-200, -200, W + 400, H + 400);
    let x = 300 + rnd(Math.floor(t / period)) * 500, y = 0; ctx.beginPath(); ctx.moveTo(x, y); while (y < 900) { x += (rnd(x + y) - 0.5) * 140; y += 90; ctx.lineTo(x, y); } ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; ctx.stroke(); }
}
function ladder(x, y, len, p = 1) {
  const L = len * p; line(x - 35, y, x - 35, y + L, '#a77b48', 7); line(x + 35, y, x + 35, y + L, '#a77b48', 7);
  for (let k = 30; k < L; k += 55) line(x - 35, y + k, x + 35, y + k, '#a77b48', 7);
}
function sepia(a = 0.5) { ctx.fillStyle = `rgba(150,110,60,${a})`; ctx.globalCompositeOperation = 'color'; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(240,215,170,${a * 0.4})`; ctx.fillRect(-200, -200, W + 400, H + 400); }
function yeti(x, y, s, o = {}) {
  // (x,y) bottom center of the torso; head above
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const fur = '#7a5539', face = '#d8b48c';
  const fuzz = (cx, cy, rx, ry) => { ctx.beginPath(); for (let a = 0; a <= TAU + 0.01; a += TAU / 28) { const r = 1 + (Math.round(a / (TAU / 28)) % 2 ? 0.08 : 0); ctx.lineTo(cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r); } ctx.closePath(); ctx.fillStyle = fur; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke(); };
  if (!o.headOnly) fuzz(0, -230, 260, 260);
  // arms
  if (!o.headOnly) {
    const arm = (side, ang) => { ctx.save(); ctx.translate(side * 210, -330); ctx.rotate(ang); fuzz(0, 130, 70, 150); ctx.restore(); };
    arm(-1, o.armL ?? 0.25); arm(1, o.armR ?? -0.25);
  }
  if (o.baby && !o.headOnly) { ctx.save(); ctx.translate(0, -200); babyYeti(0, 0, 0.9); ctx.restore(); }
  // head
  fuzz(0, -560, 200, 190);
  ctx.beginPath(); ctx.ellipse(0, -540, 140, 120, 0, 0, TAU); ctx.fillStyle = face; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke();
  const lk = o.look || 0;
  [-55, 55].forEach(ex => { circle(ex, -575, 34, '#fff', OUT, 5); circle(ex + lk, -570, 15, OUT); circle(ex + lk + 6, -578, 5, '#fff'); });
  if (o.sad) [-55, 55].forEach(ex => line(ex - 30 * Math.sign(ex), -625, ex + 25 * Math.sign(ex), -615, OUT, 6));
  ctx.beginPath(); ctx.ellipse(0, -510, 38, 26, 0, 0, TAU); ctx.fillStyle = '#2b2f3a'; ctx.fill(); circle(-12, -518, 7, 'rgba(255,255,255,.7)');
  ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.beginPath();
  if (o.smile) ctx.arc(0, -475, 40, 0.15 * Math.PI, 0.85 * Math.PI); else { ctx.moveTo(-30, -460); ctx.lineTo(30, -460); }
  ctx.stroke();
  // snow on head
  for (let i = 0; i < 10; i++) circle(-150 + rnd(i) * 300, -700 + rnd(i + 4) * 80, 8 + rnd(i + 2) * 6, '#fff');
  ctx.restore();
}
function babyYeti(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sh = Math.sin(performance.now ? 0 : 0);
  circle(0, 0, 95, '#9a7150', OUT, 6); circle(0, -120, 80, '#9a7150', OUT, 6);
  ctx.beginPath(); ctx.ellipse(0, -112, 55, 46, 0, 0, TAU); ctx.fillStyle = '#e6c7a2'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
  [-22, 22].forEach(ex => { circle(ex, -125, 15, '#fff', OUT, 4); circle(ex, -122, 7, OUT); });
  ctx.beginPath(); ctx.ellipse(0, -98, 13, 9, 0, 0, TAU); ctx.fillStyle = '#2b2f3a'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, -78, 12, 1.15 * Math.PI, 1.85 * Math.PI); ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
function shiver(t, a = 4) { return Math.sin(t * 60) * a; }
function newspaper(x, y, s, head, sub) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05); ctx.scale(s, s);
  rrect(-380, -480, 760, 960, 6, '#f2ede0', OUT, 7); bold('THE DESERT TIMES', 0, -410, 46, OUT, null); line(-340, -370, 340, -370, OUT, 5);
  ctx.font = '800 76px Montserrat'; ctx.fillStyle = OUT; ctx.textAlign = 'center';
  head.split('\n').forEach((l, i) => ctx.fillText(l, 0, -270 + i * 86));
  rrect(-330, -40, 300, 220, 4, '#cfc8b6', OUT, 4); ctx.save(); ctx.translate(-180, 110); ctx.scale(0.18, 0.18); ship(0, 0, 1); ctx.restore();
  for (let i = 0; i < 9; i++) line(20, -20 + i * 28, 330, -20 + i * 28, '#9a9384', 8);
  for (let i = 0; i < 6; i++) line(-330, 220 + i * 28, 330, 220 + i * 28, '#9a9384', 8);
  ctx.restore();
}
function letterCard(x, y, lines, opts = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(opts.rot ?? -0.03);
  rrect(-430, -560, 860, 1120, 12, '#fdf6e3', OUT, 8);
  for (let i = 0; i < 12; i++) line(-380, -440 + i * 85, 380, -440 + i * 85, '#e7dcc0', 3);
  lines.forEach(([txt, sz, show]) => { if (show) hand(txt[0], -360, txt[1], sz, '#2b2b6e', 0, 'left'); });
  ctx.restore();
}
function daySea(t, horizon = 1250) {
  sky(['#3d8fd6', '#8cc8ef', '#cfe9f7'], horizon); circle(830, 300, 85, '#fff6c9');
  cloud(((t * 15) % 1400) - 300, 420, 1.1); cloud(((t * 10 + 700) % 1400) - 300, 640, 0.8);
  sea(t, horizon, ['#2f7fbf', '#2a6fa8', '#225c8d', '#1b4c76']);
}
function flip(x, fn) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0); fn(); ctx.restore(); }
