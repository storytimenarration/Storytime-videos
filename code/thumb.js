const { chromium } = require('playwright'); const fs = require('fs'); const T = '../tpl/';
const b64 = f => fs.readFileSync(f).toString('base64');
const JOBS = [
  { out: 'Desert_Lighthouse_thumbnail', bg: 'lighthouse_bg.png', lines: [['A SHIP', 0], ['IN THE', 0], ['DESERT?', 1]], badgeY: 1740, cropY: 640 },
  { out: 'The_Mailbox_thumbnail', story: 'mailbox', scene: 'follow', lt: 1.2, pre: '#0f1733', dy: -520, badgeY: 700, cropY: 760, lines: [['A LETTER', 0], ['FROM', 0], ['TOMORROW', 1]] },
  { out: 'The_Midnight_Loaf_thumbnail', story: 'bakery', scene: 'paw', lt: 2.0, pre: '#1e2240', dy: 560, badgeY: 720, cropY: 660, lines: [['WHO TAKES', 0], ['HER', 0], ['BREAD?', 1]] },
];
(async () => {
  const br = await chromium.launch();
  for (const j of JOBS) {
    const html = `<!doctype html><html><head><style>
@font-face{font-family:Montserrat;font-weight:800;src:url(data:font/woff2;base64,${b64(T + 'package/files/montserrat-latin-800-normal.woff2')}) format('woff2')}
@font-face{font-family:Caveat;font-weight:700;src:url(data:font/woff2;base64,${b64(T + 'cav/package/files/caveat-latin-700-normal.woff2')}) format('woff2')}
</style></head><body><canvas id="c"></canvas>
<script>${fs.readFileSync(T + 'engine.js', 'utf8')}</script>
${j.story ? `<script>${fs.readFileSync(T + `scenes_${j.story}.js`, 'utf8')}</script><script>setup(${fs.readFileSync(T + `${j.story}/timeline.json`, 'utf8')});</script>` : ''}
</body></html>`;
    const pg = await br.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.setContent(html); await pg.evaluate(async () => { await document.fonts.load('800 40px Montserrat'); await document.fonts.load('700 40px Caveat'); });
    const bgData = j.bg ? 'data:image/png;base64,' + b64(j.bg) : null;
    const data = await pg.evaluate(async ({ j, bgData }) => {
      if (bgData) { const im = new Image(); im.src = bgData; await im.decode(); ctx.drawImage(im, 0, 0, W, H); }
      else { const s = TL.sentences.find(x => x.scene === j.scene); const d = s.end - s.start + 0.3; if (j.pre) { ctx.fillStyle = j.pre; ctx.fillRect(0, 0, W, H); } ctx.save(); ctx.translate(0, j.dy || 0); SCENES[j.scene](j.lt, d, s.start + j.lt, s); ctx.restore(); }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const out = document.createElement('canvas'); out.width = 1920; out.height = 1080; const o = out.getContext('2d');
      o.filter = 'blur(28px) brightness(0.55)'; o.drawImage(cv, 0, j.cropY, 1080, 1080, -60, -60, 2040, 1200); o.filter = 'none';
      o.drawImage(cv, 0, j.cropY, 1080, 1080, 840, 0, 1080, 1080);
      const g = o.createLinearGradient(840, 0, 1140, 0); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = g; o.fillRect(840, 0, 300, 1080);
      const cx = 470;
      j.lines.forEach(([txt, hi], i) => {
        let size = 175; o.font = `800 ${size}px Montserrat`; while (o.measureText(txt).width > 820) { size -= 4; o.font = `800 ${size}px Montserrat`; }
        const y = 270 + i * 200;
        o.save(); o.translate(cx, y); o.rotate(-0.03); o.textAlign = 'center'; o.textBaseline = 'middle'; o.lineJoin = 'round';
        o.shadowColor = 'rgba(0,0,0,.6)'; o.shadowOffsetY = 10; o.shadowBlur = 8; o.lineWidth = 28; o.strokeStyle = '#111'; o.strokeText(txt, 0, 0);
        o.shadowColor = 'transparent'; o.fillStyle = hi ? '#FFD23F' : '#fff'; o.fillText(txt, 0, 0); o.restore();
      });
      o.save(); o.translate(cx, 900); o.rotate(-0.03); o.beginPath(); o.roundRect(-170, -55, 340, 110, 55); o.fillStyle = '#e53935'; o.fill(); o.lineWidth = 9; o.strokeStyle = '#111'; o.stroke();
      o.font = '800 70px Montserrat'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#fff'; o.fillText('PART 1', 0, 5); o.restore();
      return out.toDataURL('image/png');
    }, { j, bgData });
    if (errs.length) console.error(j.out, errs);
    fs.writeFileSync(`/home/user/videos/${j.out}.png`, Buffer.from(data.split(',')[1], 'base64')); await pg.close();
  }
  await br.close();
})();
