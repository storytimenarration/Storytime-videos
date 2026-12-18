const WALT = { coat: '#5f86b0', hat: 'fisher', hatc: '#efe6c6', beard: true };
const WA = (x = {}) => Object.assign({}, WALT, x);
function hotSky(t, y = 1500, hot = 0) {
  sky([hot ? '#ff7a3d' : '#ffb347', hot ? '#ffb15a' : '#ffd27a', '#fff0c2'], y);
  const r = 120 + hot * 40; circle(820, 330, r + 30 + Math.sin(t * 3) * 6, 'rgba(255,240,170,.45)'); circle(820, 330, r, '#fff3b0');
}
function ground(y = 1500, c = '#e2b06a') { rrect(-200, y, W + 400, H, 0, c, OUT, 6); }
function cactus(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-22, -220, 44, 220, 22, '#4f9a4a', OUT, 5); rrect(-70, -150, 30, 80, 15, '#4f9a4a', OUT, 5); rrect(-60, -90, 50, 26, 12, '#4f9a4a', OUT, 5);
  rrect(40, -180, 30, 90, 15, '#4f9a4a', OUT, 5); rrect(10, -110, 50, 26, 12, '#4f9a4a', OUT, 5); ctx.restore(); }
function adobe(x, y, w, h, c) { rrect(x, y - h, w, h, 8, c, OUT, 5); rrect(x + w * 0.35, y - h * 0.6, w * 0.3, h * 0.35, 6, '#6b4a2e', OUT, 4); [0.15, 0.85].forEach(f => rrect(x + w * f - 8, y - h + 14, 16, 16, 3, '#7a5230')); }
function shimmer(t, y0, y1, a = 0.25) { ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 4;
  for (let i = 0; i < 9; i++) { const x = 80 + i * 115, yy = y0 + ((t * 80 + i * 70) % (y1 - y0)); ctx.beginPath(); ctx.moveTo(x, yy); for (let k = 0; k < 5; k++) ctx.quadraticCurveTo(x + 10 + k * 20, yy - 10, x + 20 + k * 20, yy - (k % 2 ? 0 : 6)); ctx.stroke(); } }
function snowman(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const W2 = '#f7fbff', L = '#b9d3e6';
  if (o.puddle !== false) { ctx.beginPath(); ctx.ellipse(0, 0, 190, 34, 0, 0, TAU); ctx.fillStyle = 'rgba(120,180,230,.55)'; ctx.fill(); }
  // arms
  line(-90, -360, -210, -450, '#6b4a2e', 10); line(-180, -430, -215, -410, '#6b4a2e', 7);
  const wv = o.wave ? Math.sin(o.t * 8) * 40 : 0; line(90, -360, 210, -450 - wv, '#6b4a2e', 10); line(180, -430 - wv * 0.8, 200, -480 - wv, '#6b4a2e', 7);
  circle(0, -150, 150, W2, OUT, 6); circle(0, -380, 110, W2, OUT, 6); circle(0, -560, 80, W2, OUT, 6);
  ctx.beginPath(); ctx.arc(-25, -165, 95, 2.0, 3.0); ctx.lineWidth = 6; ctx.strokeStyle = L; ctx.stroke();
  [-410, -370, -330].forEach(yy => circle(0, yy, 10, '#222'));
  const sc = o.scarf || '#d93b3b'; rrect(-90, -480, 180, 34, 16, sc, OUT, 5); rrect(30, -470, 34, 90, 10, sc, OUT, 5);
  const ey = o.eyes === 'happy'; [-28, 28].forEach(ex => { if (ey) { ctx.beginPath(); ctx.arc(ex, -575, 12, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); } else circle(ex, -580, 10, '#222'); });
  poly([[-4, -560], [70, -545], [-4, -535]], '#f08a24', OUT, 4);
  [-24, -8, 8, 24].forEach((dx, i) => circle(dx, -515 + Math.abs(dx) * -0.25, 6, '#222'));
  if (o.drip) for (let i = 0; i < 5; i++) { const p = ((o.t * 0.8 + i / 5) % 1); circle(-120 + i * 60, -60 + p * 60, 7, 'rgba(120,180,230,.9)'); }
  ctx.restore(); }
function iceBag(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-60, -80, 120, 110, 18, '#cfe8fa', OUT, 5); bold('ICE', 0, -25, 40, '#2c6fb0', null); ctx.restore(); }
function thermo(x, y, s, val, max = 120) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-50, -600, 100, 620, 50, '#fff', OUT, 7); circle(0, 40, 90, '#e53935', OUT, 7);
  const h = 560 * clamp(val / max); rrect(-24, 0 - h, 48, h + 20, 22, '#e53935');
  for (let i = 0; i <= 6; i++) line(50, -40 - i * 85, 80, -40 - i * 85, OUT, 5);
  ctx.restore(); }
function prints(x0, y0, n, p) { for (let i = 0; i < n * p; i++) { const f = i / n, y = lerp(y0, 1180, Math.sqrt(f)), x = lerp(x0, 760, f) + (i % 2 ? 22 : -22) * (1 - f), r = 1 - f * 0.85;
  ctx.beginPath(); ctx.ellipse(x, y, 52 * r, 24 * r, 0, 0, TAU); ctx.fillStyle = 'rgba(60,110,170,.9)'; ctx.fill(); } }
function mountains(y = 1200, snow = true) { poly([[-100, y], [260, y - 520], [520, y], [600, y - 420], [760, y - 720], [1180, y]], '#8b7aa8', OUT, 5);
  if (snow) { poly([[640, y - 520], [760, y - 720], [880, y - 520], [800, y - 560], [760, y - 500], [720, y - 560]], '#fff', OUT, 4); poly([[180, y - 420], [260, y - 520], [340, y - 420], [260, y - 450]], '#fff', OUT, 4); } }
function partyHat(x, y, s) { poly([[x - 50 * s, y], [x, y - 140 * s], [x + 50 * s, y]], '#f06292', OUT, 5); circle(x, y - 140 * s, 16 * s, '#ffd54f', OUT, 4); }
const SCENES = {
  open(lt, d, t) { camera(lt, d, { z0: 1.15, z1: 1.0, fy: 1100 }); hotSky(t, 1550, 1); ground(1550); cactus(130, 1600, 1.0); cactus(960, 1620, 0.8);
    snowman(540, 1640, 1.4, { t }); shimmer(t, 1300, 1550, 0.35); bold('41 SUMMERS', 540, 300, 120, '#fff'); },
  town(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1300 }); hotSky(t, 1450); ground(1450);
    adobe(30, 1470, 260, 230, '#e8a87c'); adobe(790, 1470, 270, 260, '#d98e63'); adobe(560, 1440, 180, 160, '#f0c08f');
    rrect(80, 520, 420, 220, 14, '#3c7d4c', OUT, 7); bold('DRY CREEK', 290, 590, 64, '#fff', null); bold('HOTTEST TOWN IN THE STATE', 290, 670, 26, '#fff', null);
    snowman(420, 1720, 0.6, { t }); thermo(880, 1100, 0.55, 104); bold('104°', 880, 500, 80, '#e53935'); shimmer(t, 1200, 1450); },
  walt(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1450 }); sky(['#ffb38a', '#ffd7a8', '#fff1d6'], 1550); circle(540, 1550, 160, 'rgba(255,240,200,.9)'); ground(1550, '#d8a462');
    snowman(380, 1650, 1.35, { t }); const p = ease(lt / d); person(lerp(1000, 780, p), 1760, 1.05, WA({ arms: 'hold' })); iceBag(lerp(1000, 780, p), 1660, 0.8);
    for (let i = 0; i < 4; i++) rrect(560 + i * 40, 1700 - (i % 2) * 30, 34, 34, 6, '#dff1ff', OUT, 3); },
  scarf(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 800 }); sky(['#ffd7a8', '#fff1d6']);
    snowman(470, 2350, 2.7, { t, scarf: '#d93b3b' });
    if (s.start + lt > wordAt(s, 9) - 0.05) { ctx.save(); rrect(560, 300, 440, 170, 40, '#fff', OUT, 6); poly([[620, 460], [600, 540], [680, 465]], '#fff', OUT, 6); rrect(600, 450, 100, 22, 0, '#fff'); hand('not yet...', 780, 385, 96, '#2b2b6e', -0.03, 'center'); ctx.restore(); } },
  laugh(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1500 }); hotSky(t, 1450); ground(1450);
    snowman(840, 1760, 0.8, { t }); person(640, 1800, 0.9, WA({ mouth: 'flat', look: 8, arms: 'hold' }));
    [['#2e8b57', 'bowler'], ['#8e44ad', 'beanie', '#e67e22'], ['#c0392b']].forEach(([c, h, hc], i) => { const b = Math.abs(Math.sin(t * 9 + i)) * 16;
      person(110 + i * 170, 1830, 0.85, { coat: c, hat: h, hatc: hc, mouth: 'grin', eyes: 'happy', bob: b, arms: i === 1 ? 'point' : 'down' }); });
    bold('HA', 180, 620, 110, '#fff'); bold('HA', 420, 520, 90, '#fff'); },
  kids(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 1500 }); hotSky(t, 1450); ground(1450);
    snowman(540, 1650, 1.3, { t });
    [[160, '#f39c12'], [300, '#16a085']].forEach(([x, c], i) => person(x, 1820, 0.6, { coat: c, mouth: 'grin', arms: 'up', bob: Math.abs(Math.sin(t * 10 + i)) * 10 }));
    for (let i = 0; i < 3; i++) { const p = ((lt * 1.2 + i / 3) % 1); const x = lerp(200, 520, p), y = 1550 - Math.sin(p * Math.PI) * 400; circle(x, y, 26, ['#ff5c8a', '#4fc3f7', '#ffd54f'][i], OUT, 4); }
    const ts = wordAt(s, 6) - s.start; if (lt > ts) { person(880, 1840, 0.85, { coat: '#ff8fa3', hat: 'fisher', hatc: '#fff', mouth: 'grin', arms: 'hold' });
      rrect(830, 1630, 100, 70, 10, '#333', OUT, 4); if ((lt - ts) % 0.6 < 0.12) circle(880, 1640, 90, 'rgba(255,255,255,.85)'); } },
  never(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1400 }); const k = Math.floor(lt * 5) % 4;
    sky([['#ffb38a', '#fff1d6'], ['#ffc07a', '#fff4cf'], ['#f6a06b', '#fde6b8'], ['#ffcf9a', '#fff']][k], 1550); ground(1550, '#d8a462');
    snowman(380, 1650, 1.35, { t }); person(760, 1780, 1.05, WA({ arms: 'hold', mouth: 'smile' })); iceBag(760, 1660, 0.8);
    bold('EVERY MORNING', 540, 380, 96, '#fff'); bold('DAY ' + (14900 + Math.floor(lt * 30)).toLocaleString(), 540, 520, 80, '#f2c94c'); },
  heat(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1400 }); hotSky(t, 1500, 1); ground(1500, '#e09a55');
    snowman(380, 1650, 1.35, { t, drip: true }); person(760, 1780, 1.05, WA({ arms: 'hold', sweat: true, mouth: 'flat' })); iceBag(760, 1660, 0.8);
    shimmer(t, 1100, 1500, 0.4); bold('HEAT WAVE', 540, 380, 110, '#fff', '#b71c1c'); },
  bday(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1400 }); sky(['#ffb38a', '#fff1d6'], 1550); ground(1550, '#d8a462');
    snowman(380, 1650, 1.35, { t }); person(760, 1780, 1.05, WA({ arms: 'hold', mouth: 'smile', hat: null })); partyHat(760, 1430, 1.0); iceBag(760, 1660, 0.8);
    rrect(300, 360, 480, 260, 20, '#fff', OUT, 7); bold('HAPPY 90TH', 540, 440, 64, '#f06292', null); bold('WALT', 540, 540, 80, OUT, null); },
  until(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1 }); ctx.fillStyle = '#2a1208'; ctx.fillRect(-100, -100, W + 200, H + 200); vignette(0.6);
    ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.04); rrect(-280, -300, 560, 600, 24, '#fff', OUT, 8); rrect(-280, -300, 560, 160, 24, '#e53935', OUT, 8);
    bold('THURSDAY', 0, -220, 80, '#fff', null); bold('3:15 PM', 0, 40, 120, OUT, null); ctx.restore(); },
  temp(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 900 }); hotSky(t, H, 1); const v = lerp(90, 118, ease(lt / d));
    thermo(540, 1500, 1.4, v); bold(Math.round(Math.min(v, 115)) + '°', 540, 330, 170, '#fff', '#b71c1c'); shimmer(t, 300, 1700, 0.35); },
  run(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1450, px: -60 }); hotSky(t, 1500, 1); ground(1500, '#e09a55');
    adobe(-40, 1520, 240, 220, '#e8a87c'); adobe(860, 1520, 260, 240, '#d98e63');
    const x = lerp(150, 760, lt / d), b = Math.abs(Math.sin(t * 14)) * 30; person(x, 1800, 1.0, WA({ arms: 'hold', sweat: true, mouth: 'o', eyes: 'big', bob: b })); iceBag(x, 1680 - b, 0.8);
    for (let i = 0; i < 4; i++) circle(x - 120 - i * 50, 1790 - (i % 2) * 20, 18 - i * 3, 'rgba(255,230,180,.8)'); },
  gone(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.15, fy: 1500 }); hotSky(t, 1500, 1); ground(1500, '#e09a55');
    ctx.beginPath(); ctx.ellipse(400, 1730, 220, 40, 0, 0, TAU); ctx.fillStyle = 'rgba(120,180,230,.6)'; ctx.fill();
    rrect(330, 1700, 180, 26, 12, '#d93b3b', OUT, 4); poly([[540, 1730], [610, 1745], [540, 1755]], '#f08a24', OUT, 4); line(250, 1720, 150, 1690, '#6b4a2e', 9);
    const p = ease((lt - (wordAt(s, 4) - s.start)) / 0.3);
    person(800, 1800, 1.05, WA({ arms: p > 0 ? 'up' : 'hold', mouth: 'o', eyes: 'big' })); iceBag(800 + 30 * p, 1680 + 120 * p, 0.8);
    bold('?', 400, 1000, 260, '#fff'); },
  prints(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.15, fy: 1200 }); sky(['#ff9a5a', '#ffd08a', '#fff0c2'], 1250); mountains(1260); ground(1250, '#e09a55');
    ctx.beginPath(); ctx.ellipse(300, 1820, 200, 40, 0, 0, TAU); ctx.fillStyle = 'rgba(120,180,230,.6)'; ctx.fill();
    prints(340, 1780, 26, ease(lt / d * 1.3)); },
  smile(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 1500 }); sky(['#ff9a5a', '#ffd08a'], 1700); mountains(1300); rrect(-200, 1300, W + 400, 700, 0, '#e09a55', OUT, 6);
    const s2 = lt > d * 0.45; person(540, 2350, 2.5, WA({ mouth: s2 ? 'smile' : 'flat', eyes: s2 ? 'happy' : 'dot', look: s2 ? 0 : 8 }));
    if (s2) { ctx.globalAlpha = ease((lt - d * 0.5) / 0.3); hand('Finally.', 540, 450, 150, '#fff', -0.04, 'center'); ctx.globalAlpha = 1; } },
  follow(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.6, fx: 760, fy: 560 }); sky(['#1b2350', '#3a3f7a', '#7a6aa0'], 1400); stars(t, 80, 1000);
    mountains(1400); rrect(-200, 1400, W + 400, 700, 0, '#5a4a70', OUT, 6);
    snowman(760, 700, 0.3, { t, wave: true, puddle: false }); snowfall(t, 60, 0.6); },
};
