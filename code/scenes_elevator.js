// The Elevator, Part 1: Percy guards a button for a floor that doesn't exist.
const PERCY = { hat: 'captain', coat: '#8e1f2a', stache: true };
const PC = (x = {}) => Object.assign({}, PERCY, x);
const GIRL = { coat: '#f2b632', hair: 'long', hairc: '#3b2414' };
const BRASS = '#d4a84a';

function btn(x, y, r, label, lit = 0, brass = false) {
  if (lit > 0) { ctx.save(); ctx.shadowColor = '#ffcf5a'; ctx.shadowBlur = 60 * lit; circle(x, y, r, '#ffe08a'); ctx.restore(); }
  circle(x, y, r, brass ? (lit > 0 ? '#ffe08a' : BRASS) : '#ececec', OUT, 6);
  circle(x, y, r * 0.78, null, brass ? '#9b7425' : '#b5b5b5', 4);
  bold(label, x, y + 4, r * 1.05, brass ? '#6b4b12' : '#444', null);
}
function panel(x, y, s, glow = 0, press = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-130, -360, 260, 720, 26, '#2b2b2e', OUT, 8);
  rrect(-110, -340, 220, 680, 20, '#3a3a3f');
  btn(0, -230, 62, '4', glow, true);
  btn(0, -70, 52, '3'); btn(0, 60, 52, '2'); btn(0, 190, 52, '1');
  if (press > 0) { ctx.save(); ctx.translate(30, -230 + 120 * (1 - press)); ctx.rotate(-0.5);
    rrect(-16, 0, 32, 130, 14, '#ffe0c2', OUT, 5); rrect(-28, 90, 56, 120, 20, '#ffe0c2', OUT, 5); ctx.restore(); }
  ctx.restore();
}
function cabin(dark = 0) {
  ctx.fillStyle = '#7a4a2e'; ctx.fillRect(-200, -200, W + 400, H + 400);
  for (let x = -40; x < W + 100; x += 180) { rrect(x + 10, 140, 160, 1460, 8, '#8d5735', '#5e371f', 5); }
  rrect(-200, 120, W + 400, 22, 0, BRASS, OUT, 4); rrect(-200, 1600, W + 400, 22, 0, BRASS, OUT, 4);
  ctx.fillStyle = '#3d2a20'; ctx.fillRect(-200, 1622, W + 400, 600);
  for (let x = -200; x < W + 200; x += 120) line(x, 1622, x + (x - 540) * 0.6, 2000, '#2d1e17', 4);
  if (dark) { ctx.fillStyle = `rgba(5,8,20,${dark})`; ctx.fillRect(-200, -200, W + 400, H + 400); }
}
function dial(x, y, s, a) { // floor indicator; a = needle position 1..4
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 200, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = BRASS; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 165, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#fbf0d0'; ctx.fill();
  ['1', '2', '3', '4'].forEach((n, i) => { const an = Math.PI + (i + 0.5) / 4 * Math.PI; bold(n, Math.cos(an) * 125, Math.sin(an) * 125 + 6, 56, i === 3 ? '#c62828' : OUT, null); });
  const an = Math.PI + (a - 0.5) / 4 * Math.PI; line(0, 0, Math.cos(an) * 140, Math.sin(an) * 140, '#c62828', 10); circle(0, 0, 18, OUT);
  ctx.restore();
}
function building(x, y, s, lit = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-260, -660, 520, 660, 6, '#b35b45', OUT, 7); rrect(-280, -690, 560, 40, 4, '#7d3a2c', OUT, 6);
  for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) { const wx = -200 + c * 150, wy = -620 + f * 200; rrect(wx, wy, 100, 130, 6, lit && rnd(f * 3 + c) > 0.3 ? '#ffd56b' : '#3b4a66', OUT, 5); line(wx + 50, wy, wx + 50, wy + 130, OUT, 4); }
  rrect(-60, -130, 120, 130, 6, '#5e371f', OUT, 5);
  ctx.restore();
}
function hallway(t, push = 0, names = 0, percyOpen = 0) {
  const vx = 540, vy = 760, F = 520;
  const P = (x, y, z) => [vx + F * x / z, vy - F * y / z];
  ctx.fillStyle = '#140b1a'; ctx.fillRect(-200, -200, W + 400, H + 400);
  const zf = 40, zn = 0.12;
  poly([P(-1, -0.7, zn), P(1, -0.7, zn), P(1, -0.7, zf), P(-1, -0.7, zf)], '#6a1f30');
  poly([P(-1, 1.1, zn), P(1, 1.1, zn), P(1, 1.1, zf), P(-1, 1.1, zf)], '#2a1a30');
  poly([P(-1, 1.1, zn), P(-1, -0.7, zn), P(-1, -0.7, zf), P(-1, 1.1, zf)], '#6b4a6e');
  poly([P(1, 1.1, zn), P(1, -0.7, zn), P(1, -0.7, zf), P(1, 1.1, zf)], '#5d3f61');
  const NM = ['ROSA', 'HAL', 'JUNE', 'OMAR', 'BEA', 'LUIS', 'IVY', 'GUS', 'NELL', 'RAY', 'MAE', 'DEV', 'ADA', 'SAL'];
  for (let i = 24; i >= 0; i--) {
    const z0 = 0.9 + i * 1.3 - push; if (z0 < 0.2) continue; const z1 = z0 + 0.7;
    [-1, 1].forEach(side => {
      const isP = percyOpen && i === 1 && side === 1;
      const q = [P(side, 0.55, z0), P(side, 0.55, z1), P(side, -0.7, z1), P(side, -0.7, z0)];
      poly(q, isP ? '#fff1b8' : '#3b2230', OUT, Math.max(1.5, 7 / z0));
      if (isP) { // door swung open into the hall
        const sw = 0.65 * percyOpen;
        poly([P(side, 0.55, z0), P(side - side * sw, 0.55, z0 + 0.7 * (1 - sw * 0.6)), P(side - side * sw, -0.7, z0 + 0.7 * (1 - sw * 0.6)), P(side, -0.7, z0)], '#3b2230', OUT, Math.max(1.5, 7 / z0));
        const [cx, cy] = P(side, 0, z0 + 0.35); const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 900 / z0);
        g.addColorStop(0, `rgba(255,230,150,${0.55 * percyOpen})`); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
      } else { const [kx, ky] = P(side, -0.1, z0 + 0.58); circle(kx, ky, Math.max(1.5, 14 / z0), '#d4a84a'); }
      if (names) { const [mx, my] = P(side, 0.8, z0 + 0.35), s = 1 / z0;
        ctx.save(); ctx.globalAlpha = names; ctx.translate(mx, my); ctx.transform(1, side * -0.35, 0, 1, 0, 0);
        rrect(-150 * s * 0.55, -40 * s, 300 * s * 0.55, 80 * s, 8 * s, '#d4a84a', OUT, Math.max(1, 4 * s));
        bold(isP || (i === 1 && side === 1) ? 'PERCY' : NM[(i * 2 + (side > 0)) % 14], 0, 3 * s, 44 * s, '#4a3208', null); ctx.restore(); }
    });
  }
  ctx.save(); const g = ctx.createRadialGradient(vx, vy, 5, vx, vy, 120); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(vx - 200, vy - 200, 400, 400); ctx.restore();
  vignette(0.5);
}
function bubble(x, y, w, h, txt, size, c = OUT) {
  rrect(x - w / 2, y - h / 2, w, h, 30, '#fff', OUT, 7); poly([[x + w * 0.15, y + h / 2 - 4], [x + w * 0.3, y + h / 2 + 60], [x + w * 0.32, y + h / 2 - 4]], '#fff', OUT, 7);
  rrect(x + w * 0.14, y + h / 2 - 10, w * 0.2, 14, 0, '#fff'); bold(txt, x, y + 4, size, c, null);
}

const SCENES = {
  open(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.3, fx: 540, fy: 400 }); cabin();
    panel(540, 620, 1.0, 0.6 + 0.4 * Math.sin(t * 4)); },
  building(lt, d, t, s) { camera(lt, d, { z0: 1.05, z1: 1.0, fy: 1300 }); sky(['#2b3a6b', '#6c7fb8', '#e7b58f'], 1900);
    cloud(120 + lt * 20, 820, 0.9, 'rgba(255,255,255,.7)'); cloud(700 - lt * 15, 900, 0.7, 'rgba(255,255,255,.6)');
    building(540, 1920, 1.0); bold('3 FLOORS', 540, 330, 120, '#fff');
    const p = ease((lt - (wordAt(s, 6) - s.start)) / 0.3);
    if (p > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(p, p); btn(0, 0, 110 + 6 * Math.sin(t * 5), '4', 1, true); ctx.restore(); bold('?', 760, 650, 150 * p, '#ffe08a'); } },
  percy(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1500 }); cabin(); panel(860, 720, 0.7, 0.3);
    person(440, 1900, 1.45, PC({ arms: 'hold', mouth: 'flat' })); bold('33 YEARS', 400, 420, 120, '#fff'); },
  rule(lt, d, t) { camera(lt, d, { z0: 1.12, z1: 1.0, fy: 1500 }); cabin(); panel(860, 720, 0.7, 0.3);
    person(440, 1900, 1.45, PC({ arms: 'point', mouth: 'frown', eyes: 'angry', look: 8 }));
    const p = ease((lt - 1.4) / 0.25); if (p > 0) { ctx.save(); ctx.translate(400, 520); ctx.scale(p, p); bubble(0, 0, 640, 220, 'NEVER PRESS 4', 74, '#c62828'); ctx.restore(); } },
  tenants(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1500 }); cabin();
    [['#2e8b57', 'fisher', '#e2b23a'], ['#8e44ad', 'beanie', '#e67e22'], ['#34495e', 'bowler']].forEach(([c, h, hc], i) => {
      const b = Math.abs(Math.sin(t * 9 + i)) * 18; person(180 + i * 250, 1900, 1.05, { coat: c, hat: h, hatc: hc, mouth: 'grin', eyes: 'happy', bob: b, arms: i === 1 ? 'point' : 'down' }); });
    person(930, 1900, 1.05, PC({ mouth: 'flat', look: -8 }));
    ['HA', 'HA!', 'HA'].forEach((w, i) => bold(w, 200 + i * 300, 480 + 60 * Math.sin(t * 6 + i), 110, '#fff')); },
  kids(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fx: 760, fy: 1400 }); cabin(); panel(840, 700, 0.75, 0.4);
    const k = Math.sin(lt * 3) * 30;
    person(330 + k, 1900, 0.8, { coat: '#27ae60', hat: 'beanie', hatc: '#2980b9', mouth: 'smirk', look: 10, arms: 'point' });
    person(560 + k * 0.7, 1900, 0.85, { coat: '#e67e22', mouth: 'grin', look: 10, arms: 'up' });
    bold('DARE YA!', 330, 480, 100, '#fff'); },
  landlord(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.1, fx: 640, fy: 900 }); cabin(); const sw = wordAt(s, 7) - s.start;
    if (lt < sw) { ctx.save(); ctx.translate(640, 760); ctx.scale(0.9, 0.9);
        rrect(-130, -360, 260, 720, 26, '#2b2b2e', OUT, 8); rrect(-110, -340, 220, 680, 20, '#3a3a3f');
        circle(0, -230, 62, '#151515', OUT, 6); btn(0, -70, 52, '3'); btn(0, 60, 52, '2'); btn(0, 190, 52, '1'); ctx.restore();
      const a = Math.sin(lt * 10) * 0.08; ctx.save(); ctx.translate(640, 553); ctx.rotate(-0.7 + a); line(0, 0, 330, 0, '#7f8c8d', 18); line(0, 0, -30, 40, '#7f8c8d', 18); ctx.restore();
      const by = 553 + 400 * ease((lt - 1.0) / 0.6); btn(330 + (by - 553) * 0.4, by, 56, '4', 0, true);
      person(260, 1900, 1.15, { coat: '#4a4a4a', hat: 'bowler', mouth: 'grin', arms: 'point', look: 10 }); }
    else { panel(640, 760, 0.9, 0.5 + 0.5 * Math.sin(t * 6));
      for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + t; bold('✦', 640 + Math.cos(an) * 120, 553 + Math.sin(an) * 120, 50, '#ffe08a', null); }
      bold('NEXT MORNING', 540, 260, 90, '#fff'); person(280, 1900, 1.15, { coat: '#4a4a4a', hat: 'bowler', mouth: 'o', eyes: 'big', arms: 'up', sweat: true }); } },
  never(lt, d, t) { camera(lt, d, { z0: 1.08, z1: 1.0, fy: 1500 }); cabin(); panel(860, 720, 0.7, 0.3);
    rrect(340, 1780, 200, 30, 6, '#5e371f', OUT, 5); line(370, 1810, 360, 1960, OUT, 8); line(510, 1810, 520, 1960, OUT, 8);
    person(440, 1800, 1.35, PC({ noLegs: true, arms: 'cross', mouth: 'smile' })); },
  holiday(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1500 }); cabin();
    for (let i = 0; i < 10; i++) circle(60 + i * 105, 200 + 30 * Math.sin(i * 1.3), 20, ['#e74c3c', '#2ecc71', '#f1c40f', '#3498db'][(i + Math.floor(t * 3)) % 4], OUT, 4);
    line(0, 190, W, 190, '#2d3436', 4);
    poly([[780, 1100], [660, 1460], [900, 1460]], '#2e8b57', OUT, 6); poly([[780, 1280], [630, 1640], [930, 1640]], '#2e8b57', OUT, 6); rrect(760, 1640, 40, 60, 4, '#6b4b2a', OUT, 4); bold('★', 780, 1090, 90, '#f1c40f', OUT);
    person(380, 1900, 1.4, PC({ mouth: 'smile', arms: 'wave' })); },
  sick(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1500 }); cabin();
    person(540 + shiver(t, 3), 1900, 1.45, PC({ mouth: 'frown', eyes: 'squint', scarf: '#2980b9', sweat: true }));
    ctx.save(); ctx.translate(560, 1430); ctx.rotate(0.3); rrect(0, -8, 140, 16, 8, '#fff', OUT, 4); circle(140, 0, 12, '#e53935', OUT, 4); ctx.restore();
    bold('102°', 540, 420, 130, '#ff6b6b'); },
  blackout(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 1400 }); cabin(0.88); panel(860, 720, 0.7, 0.8);
    const fl = 0.85 + 0.15 * Math.sin(t * 23) * Math.sin(t * 7);
    ctx.save(); const g = ctx.createRadialGradient(560, 1450, 20, 560, 1450, 520); g.addColorStop(0, `rgba(255,190,90,${0.45 * fl})`); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore();
    person(440, 1900, 1.4, PC({ arms: 'hold', mouth: 'flat' }));
    rrect(424, 1370, 32, 70, 4, '#fdf6e3', OUT, 4); ctx.beginPath(); ctx.ellipse(440, 1350, 12 * fl, 22 * fl, 0, 0, TAU); ctx.fillStyle = '#ffb347'; ctx.fill(); },
  until(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1 }); ctx.fillStyle = '#121a33'; ctx.fillRect(-100, -100, W + 200, H + 200); vignette(0.6);
    ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.04); rrect(-300, -300, 600, 600, 24, '#fff', OUT, 8); rrect(-300, -300, 600, 160, 24, '#e53935', OUT, 8);
    bold('YESTERDAY', 0, -220, 72, '#fff', null); bold('?', 0, 50, 220, OUT, null); ctx.restore(); },
  clock(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.12, fx: 700, fy: 1000 }); cabin();
    const pw = wordAt(s, 11) - s.start, pr = ease((lt - pw) / 0.35);
    panel(860, 760, 0.7, pr); clockCard(330, 380, '4:44', 0.95);
    person(300, 1900, 1.25, PC({ mouth: 'o', eyes: 'squint', arms: 'down', look: -10 }));
    const gx = lerp(80, 760, ease((lt - (wordAt(s, 5) - s.start)) / 1.4));
    person(gx, 1900, 0.75, Object.assign({}, GIRL, { arms: pr > 0 ? 'up' : 'down', mouth: 'smirk', look: 8 }));
    if (pr > 0) { ctx.save(); ctx.globalAlpha = 1 - pr * 0.5; ctx.fillStyle = `rgba(255,224,138,${0.35 * pr})`; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore(); } },
  up(lt, d, t) { const sh = shiver(t, 6); ctx.translate(sh, sh * 0.6); camera(lt, d, { z0: 1.0, z1: 1.15, fy: 600 }); cabin(0.25);
    dial(540, 640, 1.4, lerp(3, 4, ease(lt / d)));
    for (let i = 0; i < 4; i++) line(140 + i * 260, 1500 - ((t * 900 + i * 300) % 600), 140 + i * 260, 1600 - ((t * 900 + i * 300) % 600), 'rgba(255,255,255,.35)', 8); },
  hall(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.05 }); hallway(t, lt * 0.4);
    const o = ease(lt / 0.8); rrect(-200, -200, 740 - 740 * o, H + 400, 0, '#b8b8b8', OUT, 6); rrect(540 + 740 * o, -200, 740, H + 400, 0, '#b8b8b8', OUT, 6); },
  names(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.2, fy: 820 }); hallway(t, 0.4 + lt * 0.3, ease(lt / 0.5)); },
  percydoor(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.3, fx: 820, fy: 760 }); hallway(t, 0.3 + lt * 0.25, 1, ease((lt - 0.6) / 0.8)); },
  follow(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 900 }); hallway(t, 0.95, 1, 1);
    person(420, 2050, 1.5, Object.assign({}, GIRL, { arms: 'down', look: 10, mouth: 'o', eyes: 'big' }));
    ctx.save(); ctx.translate(800, 1880); ctx.rotate(0.2); ctx.scale(1.2, 1.2); ctx.beginPath(); ctx.ellipse(0, 0, 84, 26, 0, 0, TAU); ctx.fillStyle = '#111'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -20, 84, 30, 0, Math.PI, TAU); ctx.fillStyle = '#1f2d4d'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); circle(0, -34, 9, '#f2c94c', OUT, 3); ctx.restore(); },
};
