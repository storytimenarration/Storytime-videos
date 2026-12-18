// The Elevator, Part 2: Lila follows Percy's door into 1991.
const P1 = Object.assign({}, SCENES);
const YOUNG = { hat: 'captain', coat: '#c0392b' };
const LILA = (x = {}) => Object.assign({}, GIRL, x);
function capProp(x, y, s = 1, rot = 0.2) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 84, 26, 0, 0, TAU); ctx.fillStyle = '#111'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -20, 84, 30, 0, Math.PI, TAU); ctx.fillStyle = '#1f2d4d'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke(); circle(0, -34, 9, '#f2c94c', OUT, 3); ctx.restore(); }
function hallWall() { ctx.fillStyle = '#6b4a6e'; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let x = -200; x < W + 200; x += 90) line(x, -300, x, 1500, 'rgba(0,0,0,.08)', 30);
  ctx.fillStyle = '#6a1f30'; ctx.fillRect(-300, 1500, W + 600, 900); line(-300, 1500, W + 300, 1500, OUT, 7); }
function doorF(x, y, name, open = 0, col = '#fff1b8') {
  if (open > 0) { const g = ctx.createRadialGradient(x, y - 260, 20, x, y - 260, 700); g.addColorStop(0, col.replace('rgb', 'rgba').replace(')', `,${0.6 * open})`)); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - 800, y - 1000, 1600, 1400); }
  rrect(x - 170, y - 560, 340, 560, 6, '#2a1620', OUT, 7);
  rrect(x - 150, y - 540, 300, 540, 4, open > 0 ? col : '#3b2230', OUT, 6);
  const w = 300 * (1 - 0.8 * open);
  poly([[x - 150, y - 540], [x - 150 + w, y - 540 + 40 * open], [x - 150 + w, y - 40 * open], [x - 150, y]], '#4a2a3a', OUT, 6);
  if (w > 120) circle(x - 150 + w - 40, y - 260, 14, BRASS, OUT, 4);
  rrect(x - 120, y - 660, 240, 80, 10, BRASS, OUT, 6); bold(name, x, y - 616, 52, '#4a3208', null);
}
function lobby(t, sep = 0.35, doorsOpen = 1) {
  ctx.fillStyle = '#f0dfb8'; ctx.fillRect(-300, -300, W + 600, H + 600);
  rrect(-300, 1180, W + 600, 320, 0, '#8d5735', OUT, 6); for (let x = -260; x < W + 300; x += 160) rrect(x, 1220, 120, 240, 6, '#9c6540', '#5e371f', 4);
  for (let r = 0; r < 6; r++) for (let c = -2; c < 10; c++) { ctx.fillStyle = (r + c) % 2 ? '#2b2b2e' : '#f4f1e8'; ctx.fillRect(c * 140 - 30 + r * 0, 1500 + r * 90, 140, 90); }
  line(-300, 1500, W + 300, 1500, OUT, 6);
  // elevator with brass frame
  rrect(560, 700, 420, 820, 10, BRASS, OUT, 8); rrect(590, 760, 360, 760, 4, '#7a4a2e', OUT, 6);
  const o = 180 * doorsOpen; rrect(590 - 0, 760, 180 - o, 760, 0, '#b8b8b8', OUT, 5); rrect(770 + o, 760, 180 - o, 760, 0, '#b8b8b8', OUT, 5);
  ctx.save(); ctx.translate(770, 650); ctx.scale(0.55, 0.55); dialMini(); ctx.restore();
  // calendar + plant
  rrect(110, 520, 260, 300, 10, '#fff', OUT, 6); rrect(110, 520, 260, 80, 10, '#e53935', OUT, 6); bold('JUNE', 240, 562, 44, '#fff', null); bold('1991', 240, 700, 90, OUT, null);
  rrect(70, 1380, 120, 120, 10, '#b35b45', OUT, 5); [[-50, -90], [0, -150], [50, -100]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.ellipse(130 + dx, 1380 + dy * 0.8, 30, 70, dx / 100, 0, TAU); ctx.fillStyle = '#3d8b4a'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OUT; ctx.stroke(); });
  if (sep) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); sepia(sep); ctx.restore(); }
}
function dialMini() { ctx.beginPath(); ctx.arc(0, 0, 200, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = BRASS; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = OUT; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 165, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#fbf0d0'; ctx.fill(); const an = Math.PI + 3.5 / 4 * Math.PI; line(0, 0, Math.cos(an) * 140, Math.sin(an) * 140, '#c62828', 10); circle(0, 0, 18, OUT); }
function flash(a) { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,244,210,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }

Object.assign(SCENES, {
  open(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.25, fy: 820 }); hallway(t, 0.2 + lt * 0.35, 1, 0);
    const p = ease((lt - (wordAt(s, 9) - s.start)) / 0.35);
    if (p > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, 560); ctx.rotate(-0.04); ctx.scale(p, p);
      ctx.shadowColor = '#ffcf5a'; ctx.shadowBlur = 60; rrect(-400, -110, 800, 220, 18, BRASS, OUT, 10); ctx.shadowBlur = 0;
      rrect(-370, -82, 740, 164, 10, null, '#9b7425', 5); bold('YOUR NAME', 0, 6, 120, '#4a3208', null); ctx.restore(); } },
  lila(lt, d, t) { camera(lt, d, { z0: 1.05, z1: 1.0, fy: 1000 }); hallWall(); doorF(290, 1500, 'PERCY', 0.85); doorF(790, 1500, 'LILA', 0);
    person(780, 1900, 0.95, LILA({ look: 6, mouth: 'o', eyes: 'big', arms: 'point' })); },
  percy(lt, d, t, s) { P1.percy(lt, d, t, s); },
  cap(lt, d, t, s) { P1.follow(lt, d, t, s); },
  step(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.6, fx: 290, fy: 1150 }); hallWall(); doorF(290, 1500, 'PERCY', 0.85 + 0.15 * ease(lt / d)); doorF(790, 1500, 'LILA', 0);
    const x = lerp(700, 330, ease(lt / (d * 0.9))); person(x, 1900, 0.95, LILA({ look: -8, mouth: 'flat', arms: 'hold' })); capProp(x, 1900 - 0.95 * 175, 0.55, 0);
    flash(ease((lt - d + 0.35) / 0.35)); },
  inside(lt, d, t) { camera(lt, d, { z0: 1.15, z1: 1.0, fy: 1000 }); lobby(t, 0.3, 0.9);
    person(300, 1900, 0.95, LILA({ look: 8, mouth: 'o', eyes: 'big', arms: 'hold' })); capProp(300, 1900 - 0.95 * 175, 0.55, 0);
    for (let i = 0; i < 5; i++) { const an = i * 1.3 + t * 2; bold('✦', 760 + Math.cos(an) * 260, 1000 + Math.sin(an) * 300, 50, '#fff6c9', null); }
    flash(1 - ease(lt / 0.4)); },
  calendar(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.12 }); ctx.fillStyle = '#f0dfb8'; ctx.fillRect(-300, -300, W + 600, H + 600);
    ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.05); rrect(-330, -380, 660, 760, 20, '#fff', OUT, 10); rrect(-330, -380, 660, 200, 20, '#e53935', OUT, 10);
    bold('JUNE', 0, -276, 110, '#fff', null); for (let i = 0; i < 2; i++) circle(-180 + i * 360, -380, 22, '#888', OUT, 5);
    const p = ease((lt - (wordAt(s, 6) - s.start)) / 0.3); ctx.scale(0.8 + 0.2 * p, 0.8 + 0.2 * p); bold('1991', 0, 120, 230, p > 0 ? '#c62828' : '#ccc', null); ctx.restore();
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); sepia(0.3); ctx.restore(); },
  young(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.15, fx: 760, fy: 1300 }); lobby(t, 0, 1);
    ctx.save(); ctx.translate(800, 880); ctx.scale(0.42, 0.42); panel(0, 0, 1, 0.5 + 0.5 * Math.abs(Math.sin(t * 4))); ctx.restore();
    person(560, 1900, 1.25, Object.assign({}, YOUNG, { arms: 'point', mouth: 'smile', look: 10 }));
    const rx = 800 + Math.sin(t * 12) * 25; rrect(rx - 30, 763 - 20, 60, 40, 8, '#fff', OUT, 4);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); sepia(0.3); ctx.restore(); },
  him(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1300 }); ctx.fillStyle = '#2a1a30'; ctx.fillRect(-300, -300, W + 600, H + 600);
    ctx.save(); ctx.translate(300, 1860); rrect(-230, -560, 460, 600, 14, '#fdf6e3', OUT, 8); ctx.restore();
    person(300, 1860, 0.95, PC({ mouth: 'flat', arms: 'down' })); bold('NOW', 300, 1380, 70, OUT, null);
    const p = ease((lt - 0.6) / 0.4);
    ctx.save(); ctx.translate(780, 1860); ctx.rotate(0.03); rrect(-230, -560, 460, 600, 14, '#fdf6e3', OUT, 8); ctx.restore();
    if (p > 0) { ctx.save(); ctx.globalAlpha = p; person(780, 1860, 0.95, Object.assign({}, YOUNG, { mouth: 'smile', arms: 'down' })); bold('1991', 780, 1380, 70, '#c62828', null); ctx.restore(); }
    bold('33 YEARS', 540, 380, 120, '#fff'); bold('YOUNGER', 540, 520, 120, '#FFD23F'); },
  look(lt, d, t) { camera(lt, d, { z0: 1.12, z1: 1.0, fy: 1500 }); lobby(t, 0, 1);
    person(260, 1900, 0.95, LILA({ look: 8, mouth: 'flat', arms: 'hold' })); capProp(260, 1900 - 0.95 * 175, 0.55, 0);
    const pale = ease((lt - 0.8) / 0.5);
    person(760 + shiver(t, 3 * pale), 1900, 1.25, Object.assign({}, YOUNG, { mouth: pale > 0.3 ? 'o' : 'smile', eyes: pale > 0.3 ? 'big' : 'dot', look: -10, arms: pale > 0.3 ? 'up' : 'down', sweat: pale > 0.5 }));
    if (pale > 0) { ctx.save(); ctx.globalAlpha = 0.35 * pale; circle(760, 1900 - 1.25 * 300, 78 * 1.25, '#bfe3d0'); ctx.restore(); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); sepia(0.3); ctx.restore(); },
  warn(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.15, fx: 560, fy: 1500 }); lobby(t, 0, 1);
    person(560, 2000, 1.5, Object.assign({}, YOUNG, { mouth: 'o', eyes: 'big', look: 0, arms: 'hold', sweat: true }));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); sepia(0.3); ctx.restore();
    const p = ease((lt - 0.4) / 0.25); if (p > 0) { ctx.save(); ctx.translate(560, 460); ctx.scale(p, p); bubble(0, 0, 820, 250, "DON'T LET IT CLOSE", 70, '#c62828'); ctx.restore(); } },
  behind(lt, d, t) { const sh = shiver(t, 3); ctx.translate(sh, 0); camera(lt, d, { z0: 1.0, z1: 1.2, fy: 1000 }); hallWall();
    const c = ease(lt / (d * 0.95));
    rrect(290, 560, 500, 960, 10, BRASS, OUT, 8); rrect(320, 620, 440, 900, 4, '#ffe9a6', OUT, 6);
    const g = ctx.createRadialGradient(540, 1000, 20, 540, 1000, 500); g.addColorStop(0, 'rgba(255,233,166,.5)'); g.addColorStop(1, 'rgba(255,233,166,0)'); ctx.fillStyle = g; ctx.fillRect(0, 400, W, 1300);
    const o = 220 * (1 - c); rrect(320, 620, 220 - o, 900, 0, '#b8b8b8', OUT, 5); rrect(540 + o, 620, 220 - o, 900, 0, '#b8b8b8', OUT, 5);
    ctx.save(); ctx.translate(540, 520); ctx.scale(0.5, 0.5); dialMini(); ctx.restore();
    bold('◀ ▶', 540, 330, 120, '#ff5252'); },
  hers(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.35, fx: 790, fy: 1150 }); hallWall(); doorF(290, 1500, 'PERCY', 1); 
    const o = ease((lt - (wordAt(s, 9) - s.start)) / 1.2) * 0.75; doorF(790, 1500, 'LILA', o, 'rgb(150,200,255)'); capProp(560, 1620, 0.7, -0.2); },
  follow(lt, d, t) { camera(lt, d, { z0: 1.35, z1: 1.45, fx: 790, fy: 1150 }); hallWall(); doorF(290, 1500, 'PERCY', 1); doorF(790, 1500, 'LILA', 0.75, 'rgb(150,200,255)'); capProp(560, 1620, 0.7, -0.2);
    bold('?', 790 + Math.sin(t * 3) * 10, 660, 200, '#cfe6ff'); },
});
