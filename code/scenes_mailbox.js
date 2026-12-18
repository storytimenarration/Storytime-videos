const OTTO = { hat: 'mail', coat: '#2c4a8a', stache: true };
const O = (x = {}) => Object.assign({}, OTTO, x);
function daySea(t, horizon = 1250) {
  sky(['#3d8fd6', '#8cc8ef', '#cfe9f7'], horizon);
  circle(830, 300, 85, '#fff6c9');
  cloud(((t * 15) % 1400) - 300, 420, 1.1); cloud(((t * 10 + 700) % 1400) - 300, 640, 0.8);
  sea(t, horizon, ['#2f7fbf', '#2a6fa8', '#225c8d', '#1b4c76']);
}
function dawnSea(t, horizon = 1250) {
  sky(['#f6a06b', '#f9c98a', '#fde6b8'], horizon);
  circle(540, horizon - 30, 150, 'rgba(255,240,190,.9)');
  sea(t, horizon, ['#e48b5f', '#b96c5c', '#7b5568', '#4f4668']);
}
function nightSea(t, horizon = 1250) {
  sky(['#0e1530', '#1d2a55', '#34407a'], horizon); stars(t); circle(820, 320, 70, '#f4f1dc');
  sea(t, horizon, ['#1e2d5c', '#19264f', '#141e40', '#0f1733']);
}
function ottoRowing(x, y, s, t, o = {}) {
  boat(x, y, s, t);
  const a = Math.sin(t * 5);
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2) * 0.04);
  person(0, -55 * s, s * 0.85, O(Object.assign({ arms: 'row', t, noLegs: true }, o)));
  oar(-30 * s, -175 * s, -260 * s, (30 + 30 * a) * s); oar(30 * s, -175 * s, 260 * s, (30 + 30 * a) * s);
  ctx.restore();
}
const SCENES = {
  open(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.18, fx: 560, fy: 1180 }); daySea(t);
    rock(560, 1300, 1.1); mailbox(560, 1250, 0.9); gull(250 + lt * 60, 700, 0.7, t); gull(380 + lt * 50, 780, 0.5, t + 1); },
  open2(lt, d, t) { camera(lt, d, { z0: 1.25, z1: 1.0, fx: 560, fy: 1180 }); daySea(t);
    rock(560, 1300, 1.1); mailbox(560, 1250, 0.9);
    const q = Math.floor(lt / (d / 3)); // look left, right, center
    ctx.globalAlpha = 0.25; [[150, 1230], [930, 1230]].forEach(([x, y], i) => { if (q === i) { bold('?', x, y - 200, 150, '#fff'); } }); ctx.globalAlpha = 1; },
  row(lt, d, t) { camera(lt, d, { z0: 1.05, z1: 1.12, fy: 1300 }); dawnSea(t, 1150);
    rock(870, 1180, 0.45); mailbox(870, 1160, 0.38);
    ottoRowing(lerp(250, 470, lt / d), 1620, 1.0, t);
    bold('22 YEARS', 540, 420, 110, '#fff'); },
  empty(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1000 }); sky(['#7fb6e0', '#cfe9f7']);
    mailbox(540, 1650, 3.0, 1, 0); person(540 + 30, 2200, 2.0, O({ mouth: 'flat', look: -8 })); },
  junk(lt, d, t, s) { camera(lt, d, { z0: 1.02, z1: 1.06 }); sky(['#e9eef3', '#cfd8e2']);
    const items = [['POSTCARD', '#f6d365'], ['BILL', '#f0f0f0'], ['JUNK MAIL', '#ff8fa3']];
    items.forEach(([label, c], i) => {
      const ws = wordAt(s, [2, 5, 8][i]) - s.start; const p = ease((lt - ws + 0.05) / 0.25);
      if (p <= 0) return; const y = [380, 730, 1560][i];
      ctx.save(); ctx.translate(540, y); ctx.scale(p * 0.78, p * 0.78); ctx.rotate(-0.05 + i * 0.05);
      rrect(-260, -150, 520, 300, 16, c, OUT, 7); line(-200, -60, 80, -60, '#999', 8); line(-200, 0, 30, 0, '#999', 8);
      rrect(130, -120, 90, 100, 6, '#d9534f', OUT, 4); bold(label, 0, 95, 60, OUT, null); ctx.restore();
      xmark(540, y, 1.1, (lt - ws - 0.3) / 0.35);
    }); },
  note(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 900 }); sky(['#5b3b24', '#3e2716']);
    paper(540, 960, 820, 1200, -0.02); line(140, 360, 940, 360, '#c9a57a', 4);
    hand('Otto\'s Log', 540, 430, 90, '#6b4b2a', -0.02, 'center');
    const rows = [['Day 1', 'Checked. Empty.'], ['Day 2', 'Checked. Empty.'], ['Day 3', 'Checked. Empty.'], ['...', ''], ['Day 8,029', 'Checked. Empty.'], ['Day 8,030', '']];
    rows.forEach(([a, b], i) => { hand(a, 170, 560 + i * 120, 62, '#2b2b6e', -0.02); hand(b, 400, 560 + i * 120, 62, '#2b2b6e', -0.02); line(170, 600 + i * 120, 910, 600 + i * 120, '#e5d3b3', 3); });
    const words = ['Checked.', 'Empty.', 'Rowed home.']; const st = [wordAt(s, 8), wordAt(s, 9), wordAt(s, 10)];
    words.forEach((w, i) => { if (s.start + lt > st[i] - 0.05) hand(w, [400, 600, 790][i], 560 + 5 * 120, 54, '#2b2b6e', -0.02); }); },
  laugh(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1400 }); daySea(t, 1100);
    rrect(-50, 1560, 1200, 80, 0, '#a0724a', OUT, 6); for (let x = 40; x < 1100; x += 220) rrect(x, 1640, 40, 500, 0, '#7a5230', OUT, 5);
    [['#2e8b57', 'fisher', '#e2b23a'], ['#8e44ad', 'beanie', '#e67e22'], ['#c0392b', 'bowler']].forEach(([c, h, hc], i) => {
      const b = Math.abs(Math.sin(t * 9 + i)) * 18; person(200 + i * 230, 1570, 0.95, { coat: c, hat: h, hatc: hc, mouth: 'grin', eyes: 'happy', bob: b, arms: i === 1 ? 'point' : 'down' }); });
    person(930, 1570, 0.95, O({ mouth: 'flat', look: -6 })); },
  wife(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1500 }); sky(['#f3e2c7', '#e8cfa6']);
    rrect(-100, 1780, 1300, 500, 0, '#b88a5a'); rrect(340, 380, 400, 380, 12, '#9ed2f2', OUT, 8); line(540, 380, 540, 760, OUT, 8); line(340, 570, 740, 570, OUT, 8);
    person(300, 1840, 1.25, { coat: '#d35d8a', hair: 'bun', arms: 'hips', mouth: 'frown', eyes: 'angry', look: 6 });
    person(780, 1840, 1.25, O({ mouth: 'flat', arms: 'shrug', look: -8, sweat: true })); },
  gulls(lt, d, t) { camera(lt, d, { z0: 1.12, z1: 1.0, fy: 1000 }); daySea(t, 1300);
    [[200, 1000], [540, 900], [880, 1000]].forEach(([x, y], i) => { rrect(x - 25, y + 70, 50, 900, 6, '#7a5230', OUT, 5); gull(x, y, 1.3, t, false, true); });
    ottoRowing(540, 1680, 0.7, t, { mouth: 'flat' }); },
  never(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.15, fy: 1350 }); dawnSea(t, 1100);
    ottoRowing(lerp(600, 480, lt / d), 1640, 1.15, t, { mouth: 'smile' }); },
  fog(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 1350 }); daySea(t, 1150); ottoRowing(lerp(380, 640, lt / d), 1620, 1.0, t); fog(t, 0.7); },
  snow(lt, d, t) { camera(lt, d, { z0: 1.06, z1: 1.0, fy: 1350 }); sky(['#8a97a8', '#c9d1dc'], 1150); sea(t, 1150, ['#5d7389', '#4e6378', '#3f5366', '#334555']);
    ottoRowing(lerp(640, 420, lt / d), 1620, 1.0, t, { mouth: 'flat' }); snowfall(t, 160, 1.3); },
  leak(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 1300 }); sky(['#6d7f93', '#a7b6c6'], 1150); sea(t, 1150, ['#3e5c77', '#34506a', '#2a445c', '#20384d'], 22);
    const x = 540, y = 1640; boat(x, y + 20 * lt / d, 1.1, t, -0.06 * lt / d);
    for (let i = 0; i < 26; i++) { const p = ((t * 2.2 + i / 26) % 1); circle(x + 70 + Math.sin(i) * 40 * p, y - 60 - 400 * p + 380 * p * p, 10 - 6 * p, 'rgba(160,210,255,.9)'); }
    person(x - 60, y - 40, 1.0, O({ arms: 'up', mouth: 'o', eyes: 'big', sweat: true, noLegs: true })); },
  until(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1 }); ctx.fillStyle = '#121a33'; ctx.fillRect(-100, -100, W + 200, H + 200); vignette(0.6);
    ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.04); rrect(-260, -300, 520, 600, 24, '#fff', OUT, 8); rrect(-260, -300, 520, 160, 24, '#e53935', OUT, 8);
    bold('MONDAY', 0, -220, 80, '#fff', null); bold('5:47 AM', 0, 40, 110, OUT, null); ctx.restore(); },
  open3(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.25, fy: 950 }); sky(['#f6a06b', '#fde6b8']);
    mailbox(540, 1700, 3.0, ease(lt / d), ease(lt / d)); },
  letter(lt, d, t) { camera(lt, d, { z0: 1.1, z1: 1.2, fy: 950 }); sky(['#f6a06b', '#fde6b8']); mailbox(540, 1700, 3.0, 1, 1);
    ctx.save(); ctx.translate(540, 900 - 40 * ease(lt / d)); ctx.rotate(-0.08); rrect(-150, -90, 300, 180, 8, '#fdf6e3', OUT, 6);
    poly([[-150, -90], [0, 10], [150, -90]], null, OUT, 5); ctx.restore(); },
  addr(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08 }); sky(['#5b3b24', '#3e2716']);
    ctx.save(); ctx.translate(540, 660); ctx.rotate(-0.04); rrect(-420, -260, 840, 520, 14, '#fdf6e3', OUT, 8);
    rrect(220, -220, 150, 170, 6, '#5aa0d6', OUT, 5); hand('To: Otto', -60, 40, 140, '#2b2b6e', 0, 'center'); hand('The Rock, Middle of the Ocean', -60, 150, 56, '#2b2b6e', 0, 'center'); ctx.restore(); },
  hand(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.06 }); sky(['#5b3b24', '#3e2716']);
    paper(540, 560, 820, 480, 0.03); hand('Day 8,029: Checked. Empty.', 540, 560, 74, '#2b2b6e', 0.03, 'center');
    ctx.save(); ctx.translate(540, 1300); ctx.rotate(-0.04); rrect(-420, -230, 840, 460, 14, '#fdf6e3', OUT, 8); hand('To: Otto', 0, 0, 140, '#2b2b6e', 0, 'center'); ctx.restore();
    const p = ease((lt - 0.4) / 0.4); ctx.globalAlpha = p; bold('=', 540, 900, 200, '#f2c94c'); ctx.globalAlpha = 1; },
  post(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.15 }); sky(['#5b3b24', '#3e2716']);
    rrect(40, 260, 1000, 1400, 20, '#fdf6e3', OUT, 8);
    const p = ease((lt - (wordAt(s, 5) - s.start)) / 0.15), sc = 1 + 1.5 * (1 - p);
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.15); ctx.scale(sc, sc); ctx.globalAlpha = p;
    ctx.lineWidth = 14; ctx.strokeStyle = '#c62828'; ctx.beginPath(); ctx.arc(0, 0, 260, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 210, 0, TAU); ctx.lineWidth = 6; ctx.stroke();
    bold('TUESDAY', 0, -40, 92, '#c62828', null); bold('POSTED', 0, 60, 60, '#c62828', null);
    for (let i = 0; i < 5; i++) line(280, -60 + i * 30, 520, -60 + i * 30, '#c62828', 8);
    ctx.restore(); ctx.globalAlpha = 1;
    bold('TODAY: MONDAY', 540, 1450, 70, OUT, null); },
  follow(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 900 }); nightSea(t, 1500);
    person(540, 2350, 2.6, O({ mouth: 'o', eyes: 'big', arms: 'hold' }));
    ctx.save(); ctx.translate(540, 1720); ctx.rotate(-0.06); rrect(-170, -100, 340, 200, 8, '#fdf6e3', OUT, 6); hand('To: Otto', 0, 0, 80, '#2b2b6e', 0, 'center'); ctx.restore(); },
};
