// usage: node render.js <story> [--stills t1,t2,...]
const { chromium } = require('playwright'); const fs = require('fs'); const { spawn } = require('child_process');
const name = process.argv[2]; const stillsArg = process.argv.indexOf('--stills');
const b64 = f => fs.readFileSync(f).toString('base64');
const html = `<!doctype html><html><head><style>
@font-face{font-family:Montserrat;font-weight:800;src:url(data:font/woff2;base64,${b64('package/files/montserrat-latin-800-normal.woff2')}) format('woff2')}
@font-face{font-family:Caveat;font-weight:700;src:url(data:font/woff2;base64,${b64('cav/package/files/caveat-latin-700-normal.woff2')}) format('woff2')}
body{margin:0;background:#000}</style></head><body><canvas id="c"></canvas>
<div style="font:800 20px Montserrat">a</div><div style="font:700 20px Caveat">a</div>
${['engine.js','helpers2.js',...(/2$/.test(name) && fs.existsSync(`scenes_${name.slice(0,-1)}.js`) ? [`scenes_${name.slice(0,-1)}.js`] : []),`scenes_${name}.js`].map(f => `<script>${fs.readFileSync(f, 'utf8')}</script>`).join('')}
<script>setup(${fs.readFileSync(`${name}/timeline.json`, 'utf8')});</script></body></html>`;
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 400, height: 400 } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.setContent(html); await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(async () => { await document.fonts.load('800 40px Montserrat'); await document.fonts.load('700 40px Caveat'); });
  if (errs.length) { console.error(errs); process.exit(1); }
  const dur = await pg.evaluate(() => TL.duration);
  if (stillsArg > 0) {
    const ts = process.argv[stillsArg + 1].split(',').map(Number); fs.mkdirSync(`${name}/stills`, { recursive: true });
    for (const t of ts) { const d = await pg.evaluate(t => { render(t); return cv.toDataURL('image/jpeg', 0.85); }, t); fs.writeFileSync(`${name}/stills/${t.toFixed(2)}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  } else {
    const fps = 30, n = Math.ceil(dur * fps);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', `${name}/video.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < n; i++) {
      const d = await pg.evaluate(t => { render(t); return cv.toDataURL('image/jpeg', 0.93); }, i / fps);
      if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 300 === 0) console.log(name, 'frame', i, '/', n);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  if (errs.length) console.error(errs);
  await br.close();
})();
