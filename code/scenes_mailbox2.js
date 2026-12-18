const P1 = Object.assign({}, SCENES);
function stormSea(t, horizon, dark = 1) {
  sky([`rgb(${40 - 20 * dark},${50 - 25 * dark},${70 - 30 * dark})`, `rgb(${90 - 50 * dark},${100 - 55 * dark},${120 - 60 * dark})`], horizon);
  sea(t * (1 + dark), horizon, ['#3b5168', '#2f4459', '#24384b', '#1a2b3b'], 14 + 30 * dark);
}
function windLines(t, n = 14) { ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = ((rnd(i) * (W + 600) + t * 900) % (W + 600)) - 300, y = 300 + rnd(i + 4) * 1300; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 80, y - 20, x + 180, y); ctx.stroke(); } }
function homeBox(x, y, s, glow) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); mailbox(0, 0, 1, 1, glow);
  ctx.save(); ctx.translate(0, -265); ctx.rotate(-0.08); rrect(-60, -38, 120, 76, 6, '#fdf6e3', OUT, 5); poly([[-60, -38], [0, 5], [60, -38]], null, OUT, 4); ctx.restore(); ctx.restore(); }
function letterShow(lt, s, rows, extra) {
  // rows: [text, y, size, wordIndex]
  ctx.save(); ctx.translate(540, 820); ctx.rotate(-0.02); rrect(-440, -560, 880, 1100, 12, '#fdf6e3', OUT, 8);
  for (let i = 0; i < 11; i++) line(-390, -440 + i * 90, 390, -440 + i * 90, '#e7dcc0', 3);
  rows.forEach(([txt, y, sz, wi]) => { if (s.start + lt > wordAt(s, wi) - 0.05) hand(txt, -380, y, sz, '#2b2b6e', 0, 'left'); });
  if (extra) extra(); ctx.restore();
}
Object.assign(SCENES, {
  recap(lt, d, t, s) { P1.follow(lt, d, t, s); },
  open(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 900 }); sky(['#f6a06b', '#fde6b8']);
    const p = ease(lt / (d * 0.8)), sh = Math.sin(t * 40) * 4;
    ctx.save(); ctx.translate(540 + sh, 1000); rrect(-380, -230, 760, 460, 10, '#fdf6e3', OUT, 8);
    ctx.save(); ctx.translate(0, -230); ctx.scale(1, Math.cos(p * Math.PI)); poly([[-380, 0], [0, 260], [380, 0]], '#efe3c2', OUT, 6); ctx.restore();
    rrect(-300, -230 - 300 * p, 600, 330 * p, 6, '#fffdf6', OUT, 5); ctx.restore(); },
  letter(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.04, fy: 800 }); sky(['#5b3b24', '#3e2716']);
    letterShow(lt, s, [['Otto,', -470, 110, 2], ["Don't row home today.", -300, 82, 3], ['Stay at the rock', -140, 82, 7], ['until sunset.', -20, 82, 11], ['Trust me.', 130, 92, 13]]); },
  signed(lt, d, t, s) { camera(lt, d, { z0: 1.04, z1: 1.12, fy: 900 }); sky(['#5b3b24', '#3e2716']);
    letterShow(lt, s, [['Otto,', -470, 110, 0], ["Don't row home today.", -300, 82, 0], ['Stay at the rock', -140, 82, 0], ['until sunset.', -20, 82, 0], ['Trust me.', 130, 92, 0]],
      () => { if (s.start + lt > wordAt(s, 3) - 0.05) { hand('— Otto', 60, 360, 130, '#2b2b6e', -0.05, 'left'); const g = ctx.createRadialGradient(220, 360, 10, 220, 360, 260); g.addColorStop(0, 'rgba(255,220,120,.35)'); g.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = g; ctx.fillRect(-100, 100, 600, 500); } }); },
  sky(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 300 }); daySea(t, 1500); rock(540, 1640, 1.3); person(540, 1640, 1.0, O({ mouth: 'flat', look: 0 })); },
  sit(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 1400 }); daySea(t, 1250); rock(540, 1600, 1.8); mailbox(800, 1500, 0.8);
    person(420, 1520, 1.0, O({ mouth: 'flat', arms: 'down', look: 6 })); boat(150, 1720, 0.5, t); },
  noon(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.05, fy: 1400 }); daySea(t, 1200); rock(800, 1560, 1.2); mailbox(900, 1480, 0.6); person(700, 1480, 0.8, O({ mouth: 'frown' }));
    const x = lerp(-100, 520, lt / d); boat(x, 1700, 0.8, t);
    [['#2e8b57', 'fisher', '#e2b23a'], ['#c0392b', 'bowler']].forEach(([c, h, hc], i) => person(x - 80 + i * 150, 1660 - Math.abs(Math.sin(t * 9 + i)) * 12, 0.7, { coat: c, hat: h, hatc: hc, mouth: 'grin', eyes: 'happy', noLegs: true, arms: i ? 'point' : 'down' })); },
  wind(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 1400 }); stormSea(t, 1250, 0.3); rock(540, 1640, 1.6); person(540, 1560, 1.0, O({ mouth: 'o', eyes: 'big' })); windLines(t); clockCard(540, 520, '3:00 PM', 0.9); },
  black(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 1400 }); stormSea(t, 1250, 0.85); rock(540, 1640, 1.6); person(540, 1560, 1.0, O({ mouth: 'o', eyes: 'big', sweat: true })); windLines(t, 20); clockCard(540, 520, '4:00 PM', 0.9); },
  storm(lt, d, t) { const sh = Math.sin(t * 50) * 6; ctx.translate(sh, 0); camera(lt, d, { z0: 1.05, z1: 1.12, fy: 1300 }); stormSea(t, 1150, 1); rock(540, 1640, 1.6); mailbox(540, 1580, 0.8); rain(t, 260, 0.4, 0.7); lightning(t, 1.6); clockCard(540, 450, '5:00 PM', 0.8); },
  cave(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.15, fy: 1500 }); stormSea(t, 1150, 1);
    ctx.save(); ctx.translate(540, 1750); ctx.scale(2.6, 2.6); poly([[-170, 20], [-140, -40], [-80, -70], [0, -80], [90, -60], [150, -20], [180, 20]], '#6d6f76', OUT, 4);
    ctx.beginPath(); ctx.ellipse(0, 5, 70, 45, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#16181d'; ctx.fill(); ctx.restore();
    [-40, 40].forEach(ex => { circle(540 + ex, 1700, 22, '#fff', OUT, 5); circle(540 + ex + Math.sin(t * 2) * 6, 1702, 10, OUT); });
    rain(t, 260, 0.4, 0.7); lightning(t + 0.7, 2.0); },
  home(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1500 }); P1.never ? 0 : 0; sky(['#f6a06b', '#f9c98a', '#fde6b8'], 1150); circle(540, 1120, 150, 'rgba(255,240,190,.9)'); sea(t, 1150, ['#e48b5f', '#b96c5c', '#7b5568', '#4f4668']);
    ottoRowing(lerp(620, 460, lt / d), 1640, 1.1, t, { mouth: 'flat', sweat: true });
    for (let i = 0; i < 8; i++) { const p = (t * 1.5 + i / 8) % 1; circle(400 + i * 30, 1300 + p * 200, 6, 'rgba(160,210,255,.8)'); } },
  wreck(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1400 }); sky(['#8a97a8', '#c9d1dc'], 1200); sea(t, 1200, ['#5d7389', '#4e6378', '#3f5366', '#334555']);
    rrect(-50, 1560, 1200, 70, 0, '#8a6a4a', OUT, 6);
    [[200, 1500, 0.5], [560, 1700, -0.6], [880, 1520, 0.9]].forEach(([x, y, r], i) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); boat(0, 0, 0.6, 0); ctx.fillStyle = '#334555'; ctx.fillRect(-20, -120, 40, 200); ctx.restore(); });
    for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(100 + i * 110, 1800 + Math.sin(t * 2 + i) * 10); ctx.rotate(rnd(i) * 2); rrect(-60, -10, 120, 20, 4, '#9b5d33', OUT, 4); ctx.restore(); } },
  second(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.2, fy: 1100 }); sky(['#f6a06b', '#fde6b8'], 1500); ctx.fillStyle = '#6ea84f'; ctx.fillRect(-200, 1500, W + 400, 700);
    house(-40, 1520, 380, 380, '#e7c39a', '#8a3b3b', true); homeBox(700, 1700, 1.7, 0.6 + 0.3 * Math.sin(t * 3)); },
  good(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 800 }); sky(['#5b3b24', '#3e2716']);
    letterShow(lt, s, [['Good.', -420, 130, 2], ['You listened.', -230, 110, 3], ['Now we can talk.', -40, 110, 5]], () => { if (s.start + lt > wordAt(s, 8)) hand('— Otto', 60, 260, 110, '#2b2b6e', -0.05, 'left'); }); },
  follow(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 900 }); sky(['#2a2140', '#6b3f5e'], 1500); ctx.fillStyle = '#4b6a3a'; ctx.fillRect(-200, 1500, W + 400, 700);
    person(540, 2350, 2.6, O({ mouth: 'o', eyes: 'big', arms: 'hold', sweat: true }));
    [[-150, -0.12], [150, 0.1]].forEach(([dx, r]) => { ctx.save(); ctx.translate(540 + dx, 1720); ctx.rotate(r); rrect(-140, -90, 280, 180, 8, '#fdf6e3', OUT, 6); hand('To: Otto', 0, 0, 62, '#2b2b6e', 0, 'center'); ctx.restore(); }); },
});
