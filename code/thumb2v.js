const { chromium } = require('playwright'); const fs = require('fs'); const T = '../tpl/';
const b64 = f => fs.readFileSync(f).toString('base64');
const JOBS = [
  { out: 'Desert_Lighthouse_Part_2_thumbnail', story: 'lighthouse2', scene: 'smile', lt: 1.5, lines: [['SHE CAME', 0], ['BACK BY', 0], ['SAND?', 1]], dy: 0, zoom: 1.45, badgeY: 740 },
  { out: 'The_Mailbox_Part_2_thumbnail', story: 'mailbox2', scene: 'cave', lt: 1.0, lines: [['THE LETTER', 0], ['SAVED', 0], ['HIS LIFE', 1]], dy: -80, badgeY: 740 },
  { out: 'The_Midnight_Loaf_Part_2_thumbnail', story: 'bakery2', scene: 'face', lt: 1.5, lines: [['THE THIEF', 0], ['WAS A', 0], ['YETI?!', 1]], pre: '#1e2240', dy: 600, badgeY: 740 },
];
(async () => {
  const br = await chromium.launch();
  for (const j of JOBS) {
    const html = `<!doctype html><html><head><style>
@font-face{font-family:Montserrat;font-weight:800;src:url(data:font/woff2;base64,${b64(T + 'package/files/montserrat-latin-800-normal.woff2')}) format('woff2')}
@font-face{font-family:Caveat;font-weight:700;src:url(data:font/woff2;base64,${b64(T + 'cav/package/files/caveat-latin-700-normal.woff2')}) format('woff2')}
</style></head><body><canvas id="c"></canvas>
<script>${fs.readFileSync(T + 'engine.js', 'utf8')}</script><script>${fs.readFileSync(T + 'helpers2.js', 'utf8')}</script>
${j.story ? `${fs.existsSync(T + `scenes_${j.story.slice(0, -1)}.js`) ? `<script>${fs.readFileSync(T + `scenes_${j.story.slice(0, -1)}.js`, 'utf8')}</script>` : ''}<script>${fs.readFileSync(T + `scenes_${j.story}.js`, 'utf8')}</script><script>setup(${fs.readFileSync(T + `${j.story}/timeline.json`, 'utf8')});</script>` : ''}
</body></html>`;
    const pg = await br.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.setContent(html); await pg.evaluate(async () => { await document.fonts.load('800 40px Montserrat'); await document.fonts.load('700 40px Caveat'); });
    const bgData = j.bg ? 'data:image/png;base64,' + b64(j.bg) : null;
    const data = await pg.evaluate(async ({ j, bgData }) => {
      if (bgData) { const im = new Image(); im.src = bgData; await im.decode(); ctx.drawImage(im, 0, 0, W, H); }
      else { const s = TL.sentences.find(x => x.scene === j.scene); const d = s.end - s.start + 0.3; if (j.pre) { ctx.fillStyle = j.pre; ctx.fillRect(0, 0, W, H); } ctx.save(); if (j.zoom) { ctx.translate(540, 1920); ctx.scale(j.zoom, j.zoom); ctx.translate(-540, -1920); } ctx.translate(0, j.dy || 0); SCENES[j.scene](j.lt, d, s.start + j.lt, s); ctx.restore(); }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(0,0,0,.65)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
      j.lines.forEach(([txt, hi], i) => {
        let size = 150; ctx.font = `800 ${size}px Montserrat`; while (ctx.measureText(txt).width > 960) { size -= 4; ctx.font = `800 ${size}px Montserrat`; }
        const y = 240 + i * 175;
        ctx.save(); ctx.translate(W / 2, y); ctx.rotate(-0.03); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
        ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowOffsetY = 10; ctx.shadowBlur = 8; ctx.lineWidth = 26; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0);
        ctx.shadowColor = 'transparent'; ctx.fillStyle = hi ? '#FFD23F' : '#fff'; ctx.fillText(txt, 0, 0); ctx.restore();
      });
      ctx.save(); ctx.translate(W / 2, j.badgeY); ctx.rotate(-0.03); rrect(-150, -48, 300, 96, 48, '#e53935', '#111', 8); bold('PART 2', 0, 4, 60, '#fff', null); ctx.restore();
      return cv.toDataURL('image/png');
    }, { j, bgData });
    if (errs.length) console.error(j.out, errs);
    fs.writeFileSync(`/home/user/videos/part2/${j.out}.png`, Buffer.from(data.split(',')[1], 'base64')); await pg.close();
  }
  await br.close();
})();
