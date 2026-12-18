const P1 = Object.assign({}, SCENES);
function night() { ctx.fillStyle = '#1e2240'; ctx.fillRect(-200, -200, W + 400, H + 400); }
function winNight(t, open = 1, y = 260) { windowFrame(190, y, 700, 700, open, '#0e1530', () => { stars(t, 30, 900); snowfall(t, 60, 1.5); }); }
function oven(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-260, -420, 520, 420, 30, '#8a8f99', OUT, 7); rrect(-200, -330, 400, 240, 20, '#2b1a14', OUT, 6);
  const g = ctx.createRadialGradient(0, -210, 10, 0, -210, 220); g.addColorStop(0, `rgba(255,${150 + 30 * Math.sin(t * 6)},60,.95)`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -330, 400, 240);
  rrect(-80, -560, 160, 150, 6, '#6d727c', OUT, 6); ctx.restore(); }
function warmGlow(a = 0.35) { const g = ctx.createRadialGradient(540, 1300, 50, 540, 1300, 1100); g.addColorStop(0, `rgba(255,190,110,${a})`); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
Object.assign(SCENES, {
  recap(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 800 }); night(); winNight(t);
    const r = ease(lt / d); loaf(lerp(620, 1120, r), lerp(905, 645, r), 1.0); paw(lerp(640, 1200, r), lerp(780, 520, r), 0.9, 1, 1400, 420);
    ctx.save(); ctx.translate(540, 930); ctx.rotate(-0.12); rrect(-110, -60, 220, 120, 6, '#f3ead2', OUT, 5); ctx.restore(); vignette(0.55); },
  bake(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1300 }); shopWall(false); oven(800, 1500, 1.1, t);
    rrect(-60, 1500, 1200, 500, 0, '#8a5a34', OUT, 7); person(340, 1500, 1.3, R({ arms: 'hold', mouth: 'smile', eyes: 'happy' }));
    loaf(250, 1260, 0.7); if (s.start + lt > wordAt(s, 3)) loaf(430, 1260, 0.7); warmGlow(0.25); },
  clock(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 700 }); ctx.fillStyle = '#0d1022'; ctx.fillRect(-200, -200, W + 400, H + 400); stars(t, 60, 1900); clockCard(540, 680, '3:33 AM', 1.4); vignette(0.6); },
  nohide(lt, d, t) { camera(lt, d, { z0: 1.06, z1: 1.0, fy: 1300 }); night(); winNight(t, ease(lt / d), 200); loaf(420, 845, 0.8); loaf(660, 845, 0.8);
    person(540, 1900, 1.45, R({ arms: 'hips', mouth: 'flat', eyes: 'angry' })); vignette(0.45); },
  who(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1300 }); night(); winNight(t, 1, 200); loaf(420, 845, 0.8); loaf(660, 845, 0.8);
    paw(820, 640, 0.75, 0, 1400, 380); flip(540, () => person(540, 1900, 1.45, R({ arms: 'point', mouth: 'o' }))); vignette(0.45); },
  froze(lt, d, t) { camera(lt, d, { z0: 1.15, z1: 1.2, fy: 700 }); night(); winNight(t); loaf(420, 905, 0.9); loaf(660, 905, 0.9);
    paw(700, 700, 0.95, 0, 1400, 420); bold('!', 860, 420, 220, '#ffd23f'); vignette(0.5); },
  face(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 700 }); night(); windowFrame(190, 260, 700, 700, 1, '#0e1530', () => { stars(t, 20, 900);
      const p = ease(lt / 0.7); ctx.save(); ctx.translate(540, 1500 - 250 * p); yeti(0, 0, 1.15, { headOnly: true, look: Math.sin(t * 1.3) * 6 }); ctx.restore(); snowfall(t, 50, 1.5); });
    loaf(420, 905, 0.9); loaf(660, 905, 0.9); vignette(0.5); },
  yeti(lt, d, t) { camera(lt, d, { z0: 1.25, z1: 1.0, fy: 900 }); sky(['#0e1530', '#2a3a6a'], 1500); stars(t, 60, 1200); ctx.fillStyle = '#e9eef7'; ctx.fillRect(-200, 1500, W + 400, 700);
    shopWall(true); ctx.fillStyle = '#1e2240'; ctx.globalAlpha = 0; ctx.globalAlpha = 1;
    ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, 330, H + 400); ctx.clip(); ctx.restore();
    sky(['#0e1530', '#2a3a6a'], 1500); stars(t, 60, 1200); ctx.fillStyle = '#e9eef7'; ctx.fillRect(-200, 1500, W + 400, 700);
    rrect(700, 500, 500, 1100, 0, '#4a3550', OUT, 7); windowFrame(760, 800, 260, 300, 1, '#ffd88a');
    yeti(380, 1700, 1.0, { look: 10 }); snowfall(t, 120, 1.2); },
  baby(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1200 }); sky(['#0e1530', '#2a3a6a'], 1600); stars(t, 60, 1200); ctx.fillStyle = '#e9eef7'; ctx.fillRect(-200, 1600, W + 400, 700);
    yeti(540, 1950, 1.2, { baby: true, armL: -0.9, armR: 0.9, sad: true });
    ctx.save(); ctx.translate(540 + shiver(t, 5), 1720); ctx.restore(); snowfall(t, 120, 1.2); },
  point(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.05, fy: 1100 }); night(); windowFrame(190, 260, 700, 700, 1, '#0e1530', () => { stars(t, 20, 900);
      const toBaby = s.start + lt > wordAt(s, 6) - 0.1; ctx.save(); ctx.translate(540, 965); yeti(0, 0, 0.83, { baby: true, armL: -0.9, armR: toBaby ? 0.9 : -1.6, sad: true, look: toBaby ? 0 : -10 }); ctx.restore(); snowfall(t, 50, 1.5); });
    loaf(420, 905, 0.9); loaf(660, 905, 0.9); vignette(0.45); },
  mother(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 1300 }); shopWall(true); warmGlow(0.4 * ease(lt / d));
    person(540, 1950, 1.6, R({ arms: 'hold', mouth: 'smile', eyes: lt > d * 0.5 ? 'happy' : 'dot' }));
    ctx.fillStyle = '#e74c3c'; const hs = 1 + 0.08 * Math.sin(t * 6); ctx.save(); ctx.translate(540, 1080); ctx.scale(hs, hs); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-70, -20, -40, -80, 0, -45); ctx.bezierCurveTo(40, -80, 70, -20, 0, 30); ctx.fill(); ctx.restore(); },
  oven(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 1400 }); shopWall(false); oven(860, 1560, 1.0, t); rrect(-60, 1560, 1200, 500, 0, '#8a5a34', OUT, 7);
    yeti(380, 1760, 0.75, { smile: true, armL: -0.9, armR: 0.9 }); babyYeti(700, 1700, 0.8); loaf(700, 1740, 0.45);
    person(980, 1760, 0.9, R({ mouth: 'smile', eyes: 'happy' })); warmGlow(0.4); },
  note(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 950 }); shopWall(false); windowFrame(190, 420, 700, 640, 0, '#cfe6fb', () => snowfall(t, 40, 0.6));
    ctx.save(); ctx.translate(540, 1080); ctx.rotate(-0.1); rrect(-130, -70, 260, 140, 6, '#f3ead2', OUT, 5); ctx.restore(); },
  says(lt, d, t, s) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 700 }); sky(['#cfe6fb', '#eef6fd']);
    ctx.save(); ctx.translate(540, 700); ctx.rotate(-0.04); rrect(-430, -360, 860, 720, 14, '#f3ead2', OUT, 8);
    if (s.start + lt > wordAt(s, 2) - 0.05) hand('Thank you.', 0, -170, 150, '#3b2a20', 0, 'center');
    if (s.start + lt > wordAt(s, 4) - 0.05) hand('We will bring', 0, 10, 120, '#3b2a20', 0, 'center');
    if (s.start + lt > wordAt(s, 7) - 0.05) hand('the others.', 0, 160, 120, '#3b2a20', 0, 'center');
    ctx.fillStyle = 'rgba(110,75,51,.5)'; ctx.beginPath(); ctx.ellipse(300, 270, 40, 50, 0.3, 0, TAU); ctx.fill(); [-1, 0, 1].forEach(k => circle(300 + k * 30, 205, 14, 'rgba(110,75,51,.5)'));
    ctx.restore(); },
  follow(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.2, fy: 900 }); sky(['#8fb3dd', '#e6eef9']); poly([[-200, 1920], [540, 700], [1280, 1920]], '#e9eef7', OUT, 7); poly([[540, 700], [1280, 1920], [900, 1920]], 'rgba(120,130,170,.25)');
    const n = Math.floor(3 + 12 * ease(lt / d));
    for (let i = 0; i < n; i++) { const x = 200 + rnd(i * 7) * 680, y = 1050 + rnd(i * 3) * 600; ctx.save(); ctx.translate(x, y); yeti(0, 0, 0.2 + (y - 1000) / 4000, { look: 0 }); ctx.restore(); }
    snowfall(t, 100, 0.8); },
});
