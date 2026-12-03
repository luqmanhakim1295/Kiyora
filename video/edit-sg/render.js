// Composites base.mov (cut talking-head) with fx.html VFX layer, frame by frame.
//   node render.js <base.mov> <out.mp4>              full render (silent video)
//   node render.js <base.mov> <outdir> --stills 1,9  preview stills
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const path = require('path');
const FPS = 30, W = 1080, H = 1920;
const [base, out] = process.argv.slice(2);
const si = process.argv.indexOf('--stills');

function frameAt(t) {
  return execFileSync('ffmpeg', ['-v', 'error', '-ss', String(t), '-i', base, '-frames:v', '1', '-q:v', '2', '-f', 'image2pipe', '-c:v', 'mjpeg', '-']);
}
const url = (buf) => 'data:image/jpeg;base64,' + buf.toString('base64');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto('file://' + path.join(__dirname, process.env.FX || 'fx.html'));
  await page.evaluate(() => window.ready);
  if (si > -1) {
    for (const t of process.argv[si + 1].split(',').map(Number)) {
      await page.evaluate(([u, t]) => window.setFrame(u, t), [url(frameAt(t)), t]);
      await page.screenshot({ path: path.join(out, `still-${t}.jpg`), type: 'jpeg', quality: 80 });
    }
    return browser.close();
  }
  const dec = spawn('ffmpeg', ['-v', 'error', '-i', base, '-q:v', '2', '-f', 'image2pipe', '-c:v', 'mjpeg', '-']);
  const enc = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  let buf = Buffer.alloc(0), n = 0, queue = [], done = false, wake = null;
  dec.stdout.on('data', (d) => {
    buf = Buffer.concat([buf, d]);
    for (;;) {
      const s = buf.indexOf(Buffer.from([0xff, 0xd8])); if (s < 0) break;
      const e = buf.indexOf(Buffer.from([0xff, 0xd9]), s + 2); if (e < 0) break;
      queue.push(buf.subarray(s, e + 2)); buf = buf.subarray(e + 2);
    }
    if (queue.length > 60) dec.stdout.pause();
    if (wake) { wake(); wake = null; }
  });
  dec.on('close', () => { done = true; if (wake) wake(); });
  for (;;) {
    if (!queue.length) { if (done) break; dec.stdout.resume(); await new Promise((r) => (wake = r)); continue; }
    const f = queue.shift(); if (queue.length < 20) dec.stdout.resume();
    await page.evaluate(([u, t]) => window.setFrame(u, t), [url(f), n / FPS]);
    const shot = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!enc.stdin.write(shot)) await new Promise((r) => enc.stdin.once('drain', r));
    if (++n % 150 === 0) console.log('frame', n);
  }
  enc.stdin.end(); await new Promise((r) => enc.on('close', r));
  await browser.close(); console.log('frames', n);
})();
