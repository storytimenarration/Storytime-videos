const ROSA = { hat: 'chef', apron: true, coat: '#d9776a' };
const R = (x = {}) => Object.assign({}, ROSA, x);
function loaf(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 110, 55, 0, 0, TAU); ctx.fillStyle = '#c98a3e'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -10, 90, 35, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.strokeStyle = 'rgba(255,230,180,.6)'; ctx.lineWidth = 8; ctx.stroke();
  [-50, 0, 50].forEach(dx => line(dx - 18, -25, dx + 18, 10, '#8a5a24', 6));
  ctx.restore();
}
function mountain(t) {
  sky(['#3b2f63', '#a7618f', '#f3a582']);
  poly([[-200, 1920], [540, 420], [1280, 1920]], '#e9eef7', OUT, 7);
  poly([[540, 420], [430, 640], [500, 600], [560, 680], [620, 600], [660, 650]], '#fff');
  poly([[540, 420], [1280, 1920], [900, 1920]], 'rgba(120,130,170,.25)');
  // town on top
  house(400, 560, 70, 70, '#e7c39a', '#8a3b3b', true, true); house(600, 560, 70, 60, '#cfa77d', '#4b5d8a', true, true);
  house(480, 560, 100, 110, '#f3d9b1', '#b0413e', true, true); bold('BAKERY', 530, 470, 18, '#fff', OUT);
  poly([[360, 560], [720, 560], [690, 600], [390, 600]], '#fff', OUT, 5);
}
function shopWall(night) {
  ctx.fillStyle = night ? '#4a3550' : '#c98b62'; ctx.fillRect(-200, -200, W + 400, H + 400);
  for (let y = 0; y < H; y += 70) for (let x = (y / 70 % 2) * 60; x < W; x += 120) { ctx.strokeStyle = night ? 'rgba(0,0,0,.25)' : 'rgba(90,40,20,.25)'; ctx.lineWidth = 3; ctx.strokeRect(x, y, 120, 70); }
}
function windowFrame(x, y, w, h, open = 0, inside = '#ffd88a', outside = null) {
  rrect(x - 20, y - 20, w + 40, h + 40, 10, '#6b4226', OUT, 6);
  ctx.fillStyle = inside; ctx.fillRect(x, y, w, h);
  if (outside) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); outside(); ctx.restore(); }
  // two panes swinging open (perspective squash)
  const pw = w / 2 * Math.cos(open * Math.PI * 0.45);
  [[x, 1], [x + w, -1]].forEach(([px, dir]) => {
    const x0 = px, x1 = px + dir * pw;
    ctx.fillStyle = 'rgba(200,230,255,.25)'; ctx.fillRect(Math.min(x0, x1), y, Math.abs(x1 - x0), h);
    ctx.lineWidth = 10; ctx.strokeStyle = '#6b4226'; ctx.strokeRect(Math.min(x0, x1), y, Math.abs(x1 - x0), h);
    line((x0 + x1) / 2, y, (x0 + x1) / 2, y + h, '#6b4226', 8); line(Math.min(x0, x1), y + h / 2, Math.max(x0, x1), y + h / 2, '#6b4226', 8);
  });
  rrect(x - 50, y + h + 10, w + 100, 40, 8, '#8a5a34', OUT, 6); // sill
}
function paw(tipX, tipY, s, grab = 0, fromX = 1300, fromY = 700) {
  // furry arm from off-screen to (tipX, tipY)
  const ang = Math.atan2(tipY - fromY, tipX - fromX), len = Math.hypot(tipX - fromX, tipY - fromY);
  ctx.save(); ctx.translate(fromX, fromY); ctx.rotate(ang);
  const th = 120 * s;
  ctx.beginPath(); ctx.moveTo(0, -th);
  for (let x = 0; x <= len - 60 * s; x += 28 * s) ctx.lineTo(x, -th - ((x / (28 * s)) % 2 ? 14 * s : 0));
  ctx.lineTo(len - 60 * s, th);
  for (let x = len - 60 * s; x >= 0; x -= 28 * s) ctx.lineTo(x, th + ((x / (28 * s)) % 2 ? 14 * s : 0));
  ctx.closePath(); ctx.fillStyle = '#6e4b33'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OUT; ctx.stroke();
  // palm
  ctx.translate(len - 40 * s, 0);
  ctx.beginPath(); ctx.ellipse(0, 0, 110 * s, 135 * s, 0, 0, TAU); ctx.fillStyle = '#7a5539'; ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = (-0.75 + i * 0.5), curl = grab * 0.9;
    ctx.save(); ctx.rotate(a); ctx.translate(95 * s, 0); ctx.rotate(curl * (i < 2 ? 1 : 1));
    rrect(0, -26 * s, 110 * s * (1 - grab * 0.35), 52 * s, 26 * s, '#7a5539', OUT, 6);
    poly([[110 * s * (1 - grab * 0.35), -14 * s], [150 * s * (1 - grab * 0.35), 0], [110 * s * (1 - grab * 0.35), 14 * s]], '#f1ede3', OUT, 4);
    ctx.restore();
  }
  ctx.restore();
}
function fox(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(60, -40); ctx.quadraticCurveTo(170 + Math.sin(t * 3) * 15, -60, 150, -170); ctx.quadraticCurveTo(120, -40, 60, -10); ctx.fillStyle = '#e07a2e'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -70, 70, 80, 0, 0, TAU); ctx.fillStyle = '#e07a2e'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -55, 40, 55, 0, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill();
  poly([[-55, -200], [-70, -270], [-15, -220]], '#e07a2e', OUT, 5); poly([[55, -200], [70, -270], [15, -220]], '#e07a2e', OUT, 5);
  ctx.beginPath(); ctx.ellipse(0, -190, 75, 60, 0, 0, TAU); ctx.fillStyle = '#e07a2e'; ctx.fill(); ctx.stroke();
  poly([[-40, -175], [0, -120], [40, -175]], '#fff'); circle(0, -128, 10, OUT);
  circle(-28, -200, 7, OUT); circle(28, -200, 7, OUT); ctx.restore();
}
const SCENES = {
  open(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.6, fx: 540, fy: 520 }); mountain(t); snowfall(t, 120, 0.8); },
  sill(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 900 }); shopWall(true);
    windowFrame(190, 420, 700, 640, 0, '#ffd88a', () => { person(560, 1250, 1.3, R({ arms: 'hold', mouth: 'smile', look: -6 })); });
    const p = ease((lt - 0.6) / 0.6); loaf(540, lerp(1020, 1050, p), 1.0);
    circle(900, 220, 70, '#f4f1dc'); clockCard(540, 1500, '12:00 AM', 0.8); },
  gone(lt, d, t) { camera(lt, d, { z0: 1.08, z1: 1.0, fy: 900 }); shopWall(false); sky(['#9fd0f2', '#d8eefb'], 300);
    windowFrame(190, 420, 700, 640, 0, '#f6e6c8'); person(780, 1750, 1.2, R({ arms: 'shrug', mouth: 'o', look: -10 }));
    const p = clamp(1 - lt / 0.35); if (p > 0) { ctx.globalAlpha = p; loaf(540, 1050, 1.0); ctx.globalAlpha = 1; } snowfall(t, 40, 0.5); },
  clues(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.05 }); sky(['#dfe8f3', '#ffffff']);
    [['FOOTPRINTS', 1], ['CRUMBS', 3]].forEach(([label, wi], i) => {
      const ws = wordAt(s, wi) - s.start, p = ease((lt - ws + 0.05) / 0.25); if (p <= 0) return; const y = [420, 1560][i];
      ctx.save(); ctx.translate(540, y); ctx.scale(p * 0.8, p * 0.8); rrect(-260, -170, 520, 340, 18, '#fff', OUT, 7);
      if (i === 0) [[-80, -40], [40, 20]].forEach(([a, b]) => { ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(a, b, 28, 38, 0.3, 0, TAU); ctx.fill(); [-1, 0, 1].forEach(k => circle(a + k * 22 + 5, b - 50, 11, OUT)); });
      else for (let k = 0; k < 14; k++) circle(-120 + rnd(k) * 240, -60 + rnd(k + 5) * 90, 8 + rnd(k + 9) * 10, '#c98a3e', OUT, 3);
      bold(label, 0, 115, 54, OUT, null); ctx.restore(); xmark(540, y - 20, 1.15, (lt - ws - 0.3) / 0.35);
    });
    const wn = wordAt(s, 4) - s.start; if (lt > wn) { const p = ease((lt - wn) / 0.2); ctx.globalAlpha = p; bold('?', 540, 820, 260, '#e53935'); ctx.globalAlpha = 1; } },
  years(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1 }); sky(['#6b3f2a', '#3e2418']);
    const n = Math.floor(clamp(lt / (d * 0.8)) * 35);
    for (let i = 0; i < n; i++) loaf(170 + (i % 5) * 185, 1460 - Math.floor(i / 5) * 95, 0.75);
    bold('19 YEARS', 540, 330, 120, '#fff'); bold(Math.floor(clamp(lt / (d * 0.8)) * 6935).toLocaleString('en-US') + ' LOAVES', 540, 480, 70, '#ffd56b'); },
  fox(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1300 }); sky(['#9fb6d6', '#e3ecf7'], 1300);
    house(-40, 1300, 300, 300, '#e7c39a', '#8a3b3b', false, true); house(760, 1300, 360, 330, '#cfa77d', '#4b5d8a', false, true);
    ctx.fillStyle = '#fff'; ctx.fillRect(-200, 1300, W + 400, 800);
    person(220, 1720, 1.05, { coat: '#2e8b57', hat: 'beanie', hatc: '#2e86de', scarf: '#e74c3c', arms: 'point', mouth: 'smirk' });
    person(430, 1720, 1.05, { coat: '#8e44ad', hat: 'bowler', arms: 'down', mouth: 'smile', look: 8 });
    fox(800, 1720, 1.0, t); snowfall(t, 60, 0.6); },
  bro(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1200 }); shopWall(false);
    rrect(-60, 1500, 1200, 500, 0, '#8a5a34', OUT, 7);
    person(540, 1720, 1.4, { coat: '#3c6e47', hat: 'beanie', hatc: '#27ae60', arms: 'cross', mouth: 'smirk', eyes: 'squint', beard: true }); },
  rude(lt, d, t) { camera(lt, d, { z0: 1.08, z1: 1.0, fy: 1100 }); shopWall(false);
    windowFrame(190, 300, 700, 520, 0, '#f6e6c8'); person(540, 1780, 1.4, R({ arms: 'hips', mouth: 'frown', eyes: 'angry' })); },
  hide(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1000 }); ctx.fillStyle = '#1e2240'; ctx.fillRect(-200, -200, W + 400, H + 400);
    windowFrame(240, 300, 600, 560, 0, '#0e1530', () => { stars(t, 30, 900); circle(700, 420, 50, '#f4f1dc'); });
    loaf(540, 905, 0.9);
    const peek = ease((lt - 0.5) / 0.8) * 90; person(560, 1950 - peek, 1.5, R({ mouth: 'flat', look: Math.sin(t * 1.5) * 10 }));
    rrect(-60, 1500, 1200, 500, 0, '#5a3a22', OUT, 7); rrect(-60, 1480, 1200, 40, 0, '#7a5230', OUT, 7); vignette(0.5); },
  clock(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 700 }); ctx.fillStyle = '#0d1022'; ctx.fillRect(-200, -200, W + 400, H + 400); stars(t, 60, 1900);
    clockCard(540, 680, '3:33 AM', 1.4); vignette(0.6); },
  creak(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.15, fy: 750 }); ctx.fillStyle = '#1e2240'; ctx.fillRect(-200, -200, W + 400, H + 400);
    windowFrame(190, 260, 700, 700, ease(lt / d), '#0e1530', () => { stars(t, 30, 900); snowfall(t, 60, 1.5); });
    loaf(540, 905, 1.0); ctx.globalAlpha = 0.25 * ease(lt / d); ctx.fillStyle = '#9fc6ff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; vignette(0.55); },
  paw(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 800 }); ctx.fillStyle = '#1e2240'; ctx.fillRect(-200, -200, W + 400, H + 400);
    windowFrame(190, 260, 700, 700, 1, '#0e1530', () => { stars(t, 30, 900); snowfall(t, 60, 1.5); });
    loaf(540, 905, 1.0); const r = ease(lt / (d * 0.85)); paw(lerp(1150, 620, r), lerp(560, 780, r), 0.9, 0, 1400, 420); vignette(0.55); },
  took(lt, d, t) { camera(lt, d, { z0: 1.06, z1: 1.1, fy: 800 }); ctx.fillStyle = '#1e2240'; ctx.fillRect(-200, -200, W + 400, H + 400);
    windowFrame(190, 260, 700, 700, 1, '#0e1530', () => { stars(t, 30, 900); snowfall(t, 60, 1.5); });
    const g = ease(lt / 0.35), r = ease((lt - 0.35) / (d - 0.35));
    const hx = lerp(620, 1200, r), hy = lerp(780, 520, r); loaf(lerp(540, 1120, r), lerp(905, 645, r), 1.0); paw(hx, hy, 0.9, g, 1400, 420); vignette(0.55); },
  note(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 950 }); ctx.fillStyle = '#1e2240'; ctx.fillRect(-200, -200, W + 400, H + 400);
    windowFrame(190, 260, 700, 700, 1, '#0e1530', () => { stars(t, 30, 900); snowfall(t, 60, 1.5); });
    const p = ease(lt / 0.4); ctx.save(); ctx.translate(540, 930); ctx.rotate(-0.12); ctx.globalAlpha = p; rrect(-110, -60, 220, 120, 6, '#f3ead2', OUT, 5); ctx.restore(); ctx.globalAlpha = 1;
    const r = ease(lt / 0.5); if (r < 1) paw(lerp(660, 1300, r), lerp(800, 520, r), 0.9, 0.2, 1400, 420); vignette(0.55); },
  says(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.08 }); ctx.fillStyle = '#1e2240'; ctx.fillRect(-200, -200, W + 400, H + 400);
    ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.05); rrect(-420, -330, 840, 660, 14, '#f3ead2', OUT, 8);
    for (let i = 0; i < 3; i++) line(220 + i * 40, -310, 330 + i * 40, -120, 'rgba(110,75,51,.55)', 10);
    if (s.start + lt > wordAt(s, 2) - 0.05) hand('Tomorrow...', 0, -60, 150, '#3b2a20', 0, 'center');
    if (s.start + lt > wordAt(s, 3) - 0.05) hand('make TWO.', 0, 130, 170, '#3b2a20', 0, 'center');
    ctx.restore(); vignette(0.5); },
  follow(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 900 }); ctx.fillStyle = '#1e2240'; ctx.fillRect(-200, -200, W + 400, H + 400); stars(t, 40, 1900);
    person(540, 2350, 2.6, R({ mouth: 'o', eyes: 'big', arms: 'hold' }));
    ctx.save(); ctx.translate(540, 1720); ctx.rotate(-0.06); rrect(-170, -100, 340, 200, 8, '#f3ead2', OUT, 6); hand('make TWO.', 0, 0, 72, '#3b2a20', 0, 'center'); ctx.restore(); vignette(0.4); },
};
