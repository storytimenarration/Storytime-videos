const { chromium } = require('playwright'); const fs = require('fs');
const b64 = f => fs.readFileSync(f).toString('base64');
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage(); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.setContent(`<!doctype html><html><head><style>
@font-face{font-family:Montserrat;font-weight:800;src:url(data:font/woff2;base64,${b64('package/files/montserrat-latin-800-normal.woff2')}) format('woff2')}
</style></head><body><canvas id="c"></canvas><script>${fs.readFileSync('engine.js', 'utf8')}</script><script>${fs.readFileSync('helpers2.js', 'utf8')}</script></body></html>`);
  await pg.evaluate(() => document.fonts.load('800 40px Montserrat'));
  const shot = async (fn, w, h, out) => { const d = await pg.evaluate(({ src, w, h }) => { cv.width = w; cv.height = h; ctx.setTransform(1, 0, 0, 1, 0, 0); eval('(' + src + ')')(w, h); return cv.toDataURL('image/png'); }, { src: fn.toString(), w, h }); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); };
  const nightBg = (w, h, n) => {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0c1230'); g.addColorStop(.6, '#1f2a5c'); g.addColorStop(1, '#3a3f78'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { const x = rnd(i) * w, y = rnd(i + 99) * h * .75, r = 1.5 + rnd(i + 7) * 3.5; ctx.fillStyle = `rgba(255,250,220,${.5 + rnd(i + 3) * .5})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  };
  // ---------- profile picture ----------
  await shot(`(w, h) => {
    (${nightBg.toString()})(w, h, 70);
    const g = ctx.createRadialGradient(540, 470, 40, 540, 470, 430); g.addColorStop(0, 'rgba(255,214,90,.95)'); g.addColorStop(.55, 'rgba(255,190,60,.55)'); g.addColorStop(1, 'rgba(255,190,60,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    circle(540, 470, 300, '#ffd23f', OUT, 10);
    person(540, 1260, 2.55, { coat: '#e85d3a', hat: 'bowler', eyes: 'big', look: 9, mouth: 'o', arms: 'down' });
    // a little lantern glow on the cheek side
    ctx.fillStyle = '#ffd23f'; ctx.font = '800 210px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.save(); ctx.translate(845, 300); ctx.rotate(.18); ctx.lineWidth = 26; ctx.strokeStyle = OUT; ctx.strokeText('?', 0, 0); ctx.fillText('?', 0, 0); ctx.restore();
  }`, 1080, 1080, '../branding/profile_picture.png');
  // ---------- YouTube banner 2560x1440 (safe area 1546x423 centered) ----------
  await shot(`(w, h) => {
    (${nightBg.toString()})(w, h, 220);
    circle(2330, 260, 110, '#f4f1dc'); circle(2375, 225, 100, '#1a2350');
    const hill = (y, c, a, f) => { ctx.beginPath(); ctx.moveTo(0, h); for (let x = 0; x <= w; x += 40) ctx.lineTo(x, y + Math.sin(x / f) * a); ctx.lineTo(w, h); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke(); };
    hill(1010, '#2c3a6b', 40, 260);
    tower(230, 1060, .95, true, -.25, 0);
    house(2080, 1060, 190, 150, '#e9c79a', '#b8302f', true); house(2310, 1080, 150, 120, '#cfd8e8', '#2f4b7c', true);
    hill(1120, '#3d5a3a', 25, 330);
    mailbox(470, 1150, 1.0, 1, .9);
    // a door standing alone, light leaking out
    const dx = 2050, db = 1150; const lg = ctx.createRadialGradient(dx, db - 150, 20, dx, db - 150, 330); lg.addColorStop(0, 'rgba(255,220,120,.75)'); lg.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = lg; ctx.fillRect(dx - 340, db - 480, 680, 560);
    rrect(dx - 92, db - 330, 184, 330, 6, '#ffe39a', OUT, 7); poly([[dx - 80, db - 318], [dx + 30, db - 300], [dx + 30, db - 10], [dx - 80, db]], '#7a4a2e', OUT, 6); circle(dx + 15, db - 160, 8, '#f2c94c', OUT, 3);
    // narrators flanking the title, inside the mobile safe area
    person(640, 1175, .9, { coat: '#e85d3a', hat: 'bowler', eyes: 'big', look: 8, mouth: 'o', arms: 'point' });
    person(1915, 1175, .9, { coat: '#2f7d5b', hat: 'fisher', hatc: '#e2b23a', eyes: 'dot', look: -8, mouth: 'smirk', arms: 'hips' });
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.save(); ctx.translate(1280, 615); ctx.rotate(-.03); ctx.font = '800 230px Montserrat';
    const a = 'STORY', b = 'TIME', wa = ctx.measureText(a).width, wb = ctx.measureText(b).width, x0 = -(wa + wb) / 2;
    ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowOffsetY = 14; ctx.shadowBlur = 10; ctx.lineWidth = 36; ctx.strokeStyle = '#111'; ctx.textAlign = 'left';
    ctx.strokeText(a, x0, 0); ctx.strokeText(b, x0 + wa, 0); ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#fff'; ctx.fillText(a, x0, 0); ctx.fillStyle = '#FFD23F'; ctx.fillText(b, x0 + wa, 0); ctx.restore();
    ctx.save(); ctx.translate(1280, 800); ctx.rotate(-.03); ctx.font = '800 54px Montserrat'; const tw = ctx.measureText('STRANGE STORIES  •  NEW PARTS DAILY').width + 110; rrect(-tw / 2, -52, tw, 104, 52, '#e53935', '#111', 9);
    bold('STRANGE STORIES  •  NEW PARTS DAILY', 0, 4, 54, '#fff', null); ctx.restore();
  }`, 2560, 1440, '../branding/youtube_banner.png');
  await br.close();
})();
