const GUS = { hat: 'captain', coat: '#1f2d4d', stache: true, beard: true };
const MAG = { hat: 'captain', coat: '#7a2e3b', hair: 'bun', hairc: '#bdbdbd' };
const G = (x = {}) => Object.assign({}, GUS, x), M = (x = {}) => Object.assign({}, MAG, x);
function flip(x, fn) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0); fn(); ctx.restore(); }
function book(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(-90, -60, 180, 120, 8, '#7a4a2a', OUT, 6); rrect(-80, -50, 160, 100, 4, '#f3ead2'); line(0, -50, 0, 50, '#7a4a2a', 5); ctx.restore(); }
const SCENES = {
  recap(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1300 }); desertNight(t, 1300);
    tower(820, 1560, 0.95, true, Math.PI + 0.35 + Math.sin(t * 0.8) * 0.15, t);
    const x = lerp(-450, 160, ease(lt / d)); ship(x, 1640, 0.62); sandSpill(t, x - 280, x + 300, 1690, 0.6); },
  stop(lt, d, t) { const sh = Math.max(0, 1 - lt / 0.6) * 18; ctx.translate(Math.sin(t * 70) * sh, 0);
    camera(lt, d, { z0: 1.1, z1: 1.02, fy: 1400 }); desertNight(t, 1350);
    ship(120, 1720, 1.0); tower(840, 1780, 1.05, true, null, t); sandSpill(t, -300, 600, 1780, 0.5); },
  sand(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1200 }); desertNight(t, 1500);
    ship(540, 1150, 1.7); sandSpill(t, -100, 1180, 1290, 2.2); },
  ladder(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 1200 }); desertNight(t, 1500);
    ship(420, 1000, 1.6); ladder(760, 850, 860, ease(lt / (d * 0.8))); },
  woman(lt, d, t) { camera(lt, d, { z0: 1.02, z1: 1.1, fy: 1500 }); desertNight(t, 1500);
    ship(420, 1000, 1.6); ladder(760, 850, 860, 1);
    const p = ease(lt / (d * 0.7)); person(760, lerp(1250, 1800, p), 0.95, M({ arms: p < 1 ? 'up' : 'down', mouth: 'smile' })); },
  says(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.05, fy: 1200 }); desertNight(t, 1600);
    tower(760, 2160, 1.6, true, null, t); person(700, 880, 0.55, G({ mouth: 'o', look: -8 }));
    person(260, 1880, 1.15, M({ mouth: 'smile', look: 10 })); },
  voice(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 1300 }); desertNight(t, 1700);
    const g = ctx.createRadialGradient(540, 300, 20, 540, 300, 700); g.addColorStop(0, 'rgba(255,230,150,.45)'); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    person(540, 2350, 2.5, G({ mouth: 'o', eyes: 'big', arms: 'up' }));
    const p = clamp(lt / 0.9); book(lerp(620, 760, p), lerp(1250, 1950, p * p), p * 2.5); },
  sister(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1200 }); daySea(t, 1300);
    const x = lerp(420, 760, lt / d); ship(x, 1420, 0.55); person(x - 120, 1280, 0.32, M({ hairc: '#5a3a22', arms: 'wave' }));
    sepia(0.55); bold('31 YEARS AGO', 540, 420, 100, '#fff'); vignette(0.5); },
  town(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.12, fy: 800 }); sky(['#3a2a1e', '#22170f']); newspaper(540, 700, 0.95, 'SHIP LOST\nAT SEA', ''); vignette(0.4); },
  believe(lt, d, t) { camera(lt, d, { z0: 1.05, z1: 1.0, fy: 1300 }); desertNight(t, 1500);
    tower(540, 1900, 1.35, lt > 0.5, Math.PI + 0.3 + Math.sin(t * 0.9) * 0.6, t); tower;
    person(530, 760, 0.5, G({ arms: 'up', mouth: 'smile' })); },
  smile(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.08, fy: 1500 }); desertNight(t, 1500);
    ship(-300, 1400, 1.1); person(320, 1880, 1.35, G({ mouth: 'o', eyes: 'big', look: 10 })); person(770, 1880, 1.35, M({ mouth: 'smile', look: -10 })); },
  point(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.06, fy: 1500 }); desertNight(t, 1500);
    flip(770, () => person(770, 1880, 1.35, M({ arms: 'point', mouth: 'flat' }))); person(320, 1880, 1.35, G({ mouth: 'flat', look: -12 })); },
  lights(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.25, fy: 1270 }); desertNight(t, 1250);
    const n = Math.floor(10 + 150 * ease(lt / d));
    for (let i = 0; i < n; i++) { const x = rnd(i * 3) * W, y = 1235 + rnd(i * 5) * 120 + Math.sin(x / 260) * 30, a = 0.6 + 0.4 * Math.sin(t * 4 + i);
      ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, y, 1, x, y, 18); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - 18, y - 18, 36, 36); }
    ctx.globalAlpha = 1; for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.85; ship(100 + i * 180, 1245 + rnd(i) * 40, 0.06); } ctx.globalAlpha = 1; },
  follow(lt, d, t) { camera(lt, d, { z0: 1.0, z1: 1.1, fy: 1000 }); desertNight(t, 1300);
    for (let i = 0; i < 160; i++) { const x = rnd(i * 3) * W, y = 1290 + rnd(i * 5) * 100; circle(x, y, 4 + Math.sin(t * 4 + i) * 2, '#fff3c4'); }
    person(540, 2350, 2.5, G({ mouth: 'o', eyes: 'big', arms: 'down' })); },
};
