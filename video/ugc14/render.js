// Composites the raw UGC footage with src/overlay.html frame by frame.
//
//   node render.js --src raw.mp4                    -> out/video-silent.mp4
//   node render.js --src raw.mp4 --stills 3,31,97   -> out/still-<t>.jpg previews
//   node render.js --src raw30.mkv --tl timeline30.js --out video30-silent.mp4   (30s version)
//
// Each source frame is decoded by ffmpeg (MJPEG pipe), drawn into the page as the base
// layer (zoom/shake/grade applied in CSS), then the whole page is screenshotted.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const FPS = 30, W = 1080, H = 1920;
const ROOT = __dirname, OUT = path.join(ROOT, 'out');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const SRC = path.resolve(arg('--src', path.join(ROOT, 'raw.mp4')));
const TLFILE = arg('--tl', 'timeline.js');
const OUTNAME = arg('--out', 'video-silent.mp4');
const TL = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', TLFILE), 'utf8').replace(/^[\s\S]*?window\.TL = /, '').replace(/;\s*$/, ''));

async function openPage() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto('file://' + path.join(ROOT, 'src', 'overlay.html') + '?tl=' + TLFILE);
  await page.evaluate(() => window.ready);
  return { browser, page };
}

// Yields JPEG buffers from an ffmpeg MJPEG pipe.
async function* jpegFrames(args) {
  const ff = spawn('ffmpeg', ['-v', 'error', ...args, '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', '2', '-'], { stdio: ['ignore', 'pipe', 'inherit'] });
  let buf = Buffer.alloc(0);
  for await (const chunk of ff.stdout) {
    buf = Buffer.concat([buf, chunk]);
    let end;
    while ((end = buf.indexOf(Buffer.from([0xff, 0xd9]))) > -1) {
      yield buf.subarray(0, end + 2);
      buf = buf.subarray(end + 2);
    }
  }
}

async function stills(times) {
  const { browser, page } = await openPage();
  for (const t of times) {
    const src = Math.min(t, TL.SRC_END - 0.05);
    for await (const jpg of jpegFrames(['-ss', String(src), '-i', SRC, '-frames:v', '1', '-vf', `scale=${W}:${H}`])) {
      await page.evaluate((b) => window.setFrame(b), jpg.toString('base64'));
    }
    await page.evaluate((t) => window.seek(t), t);
    await page.screenshot({ path: path.join(OUT, `still-${t}.jpg`), type: 'jpeg', quality: 85 });
  }
  await browser.close();
}

async function video() {
  const out = path.join(OUT, OUTNAME);
  const { browser, page } = await openPage();
  const enc = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(TL.END * FPS);
  const frames = jpegFrames(['-i', SRC, '-vf', `fps=${FPS},scale=${W}:${H}`]);
  let i = 0, last = null;
  const t0 = Date.now();
  for (; i < total; i++) {
    const t = i / FPS;
    if (t < TL.SRC_END + 0.5) {
      const n = await frames.next();
      if (!n.done) last = n.value;
    }
    if (last && t < TL.SRC_END + 0.5) await page.evaluate((b) => window.setFrame(b), last.toString('base64'));
    await page.evaluate((t) => window.seek(t), t);
    const shot = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!enc.stdin.write(shot)) await new Promise((r) => enc.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${total} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  enc.stdin.end();
  await new Promise((r) => enc.on('close', r));
  await browser.close();
  console.log('done', out);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const st = arg('--stills');
  if (st) await stills(st.split(',').map(Number));
  else await video();
  process.exit(0);
})();
