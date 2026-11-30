// Outils communs aux scripts d'enregistrement Playwright (GIF + vidéo de démo).
// Les identifiants viennent du fichier .env local (jamais commité) : voir .env.example.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

export function loadEnv() {
  const file = path.join(ROOT, '.env');
  if (!fs.existsSync(file)) throw new Error('Fichier .env manquant : copiez .env.example en .env et remplissez-le.');
  const env = Object.fromEntries(
    fs.readFileSync(file, 'utf8').split('\n')
      .filter((l) => /^[A-Z_]+=/.test(l))
      .map((l) => { const [k, ...v] = l.split('='); return [k, v.join('=').replace(/^"|"$/g, '')]; }),
  );
  for (const k of ['APP_URL', 'DEMO_ADMIN_ID', 'DEMO_TEACHER_ID']) if (!env[k]) throw new Error(`Variable ${k} absente du .env`);
  return env;
}

export const env = loadEnv();
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Curseur visible + bandeau de légende, injectés dans chaque page (n'altère pas l'application). */
const OVERLAY = () => {
  const install = () => {
    if (document.getElementById('__demo-cursor')) return;
    const style = document.createElement('style');
    style.textContent = `
      [id^="__vue-devtools"], #vue-inspector-container { display: none !important; }
      #__demo-cursor { position: fixed; z-index: 2147483647; width: 26px; height: 26px; margin: -13px 0 0 -13px; border-radius: 50%;
        background: rgba(212,114,0,.35); border: 3px solid #d47200; pointer-events: none; transition: transform .12s; left: -50px; top: -50px; }
      #__demo-cursor.down { transform: scale(.7); background: rgba(212,114,0,.7); }
      #__demo-caption { position: fixed; z-index: 2147483646; left: 50%; bottom: 26px; transform: translateX(-50%); max-width: 80%;
        background: rgba(31,30,29,.92); color: #fff; font: 600 22px/1.3 system-ui, sans-serif; padding: 12px 22px; border-radius: 14px;
        box-shadow: 0 8px 24px rgba(0,0,0,.25); opacity: 0; transition: opacity .35s; pointer-events: none; text-align: center; }
      #__demo-caption.on { opacity: 1; }
      #__demo-caption b { color: #ffb45c; margin-right: 8px; }`;
    document.head.appendChild(style);
    const c = document.createElement('div'); c.id = '__demo-cursor'; document.body.appendChild(c);
    const cap = document.createElement('div'); cap.id = '__demo-caption'; document.body.appendChild(cap);
    addEventListener('mousemove', (e) => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, true);
    addEventListener('mousedown', () => c.classList.add('down'), true);
    addEventListener('mouseup', () => c.classList.remove('down'), true);
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', install); else install();
  try { localStorage.setItem('rgpd_accepted', 'true'); } catch { /* ignore */ }
};

export async function launch({ video = null, width = 1280, height = 720 } = {}) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' });
  const ctx = await browser.newContext({
    viewport: { width, height },
    ignoreHTTPSErrors: true, // certificat auto-signé du serveur Vite local (développement uniquement)
    acceptDownloads: true,
    locale: 'fr-FR',
    ...(video ? { recordVideo: { dir: video, size: { width, height } } } : {}),
  });
  await ctx.addInitScript(OVERLAY);
  const page = await ctx.newPage();
  page.setDefaultTimeout(10000);
  const t0 = Date.now();
  return { browser, ctx, page, t0 };
}

/** Déplace le curseur visible jusqu'à l'élément puis clique. */
export async function click(page, locator, { pause = 350 } = {}) {
  await locator.waitFor({ state: 'visible' });
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (box) await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 18 });
  await sleep(pause);
  await locator.click();
}

/** Saisie visible, caractère par caractère. */
export async function type(page, locator, text, { delay = 45 } = {}) {
  await click(page, locator, { pause: 150 });
  await locator.fill('');
  await locator.pressSequentially(text, { delay });
}

export async function select(page, locator, option) {
  await click(page, locator, { pause: 150 });
  await locator.selectOption(option);
}

const CAPTIONS = new WeakMap();
const applyCaption = (page) => {
  const [step, text] = CAPTIONS.get(page) ?? ['', ''];
  return page.evaluate(([s, t]) => {
    const c = document.getElementById('__demo-caption');
    if (!c) return;
    c.innerHTML = s ? `<b>${s}</b>${t}` : t;
    c.classList.toggle('on', Boolean(t));
  }, [step, text]).catch(() => {});
};

/** Bandeau de légende en bas de l'écran ; conservé d'une page à l'autre. */
export async function caption(page, step, text) {
  if (!CAPTIONS.has(page)) page.on('load', () => { setTimeout(() => applyCaption(page), 150); });
  CAPTIONS.set(page, [step, text]);
  await applyCaption(page);
}

export async function login(page, identifier) {
  await page.context().clearCookies();
  await page.goto(env.APP_URL + '/login');
  await page.waitForSelector('#username');
  await type(page, page.locator('#username'), identifier, { delay: 60 });
  await click(page, page.locator('button[type=submit]'));
  await page.waitForURL(/\/home/);
  await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
}

export async function goto(page, route) {
  await page.goto(env.APP_URL + route);
  await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
  await sleep(400);
}

/** Convertit une vidéo webm en MP4 (H.264) et/ou GIF (palette), en coupant le début. */
export function convert(webm, { mp4, gif, start = 0, fps = 12, width = 1280 }) {
  if (mp4) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(start), '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '21', '-preset', 'slow', '-movflags', '+faststart', '-an', mp4]);
  if (gif) {
    const vf = `fps=${fps},scale=${width}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=160:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(start), '-i', webm, '-vf', vf, gif]);
    const mb = fs.statSync(gif).size / 1e6;
    if (mb > 10) {
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(start), '-i', webm, '-vf', vf.replace(`fps=${fps}`, 'fps=8').replace('max_colors=160', 'max_colors=96'), gif]);
    }
  }
}

export const sizeMb = (f) => (fs.statSync(f).size / 1e6).toFixed(1);

/**
 * Enregistre un scénario. fn(page, mark) ; mark(label) note un horodatage (s) dans la vidéo.
 * Le début de la vidéo est coupé au premier mark('start').
 */
export async function record(name, fn, { outDir, gif = false, mp4 = false, fps = 12 } = {}) {
  const tmp = path.join(ROOT, 'export', '.webm');
  fs.mkdirSync(tmp, { recursive: true });
  fs.mkdirSync(outDir, { recursive: true });
  const { browser, ctx, page, t0 } = await launch({ video: tmp });
  const marks = {};
  const mark = (label) => { marks[label] = (Date.now() - t0) / 1000; };
  let error = null;
  try {
    await fn(page, mark);
  } catch (e) {
    error = e;
    await page.screenshot({ path: path.join(ROOT, 'export', `${name}-erreur.png`) }).catch(() => {});
  }
  const v = page.video();
  await ctx.close();
  await browser.close();
  const webm = await v.path();
  const start = marks.start ?? 0;
  const rel = Object.fromEntries(Object.entries(marks).map(([k, t]) => [k, Math.max(0, +(t - start).toFixed(1))]));
  convert(webm, { mp4: mp4 ? path.join(outDir, `${name}.mp4`) : null, gif: gif ? path.join(outDir, `${name}.gif`) : null, start, fps });
  fs.writeFileSync(path.join(outDir, `${name}.marks.json`), JSON.stringify(rel, null, 2));
  fs.renameSync(webm, path.join(tmp, `${name}.webm`));
  console.log(`${name} : ${[mp4 && `mp4 ${sizeMb(path.join(outDir, `${name}.mp4`))} Mo`, gif && `gif ${sizeMb(path.join(outDir, `${name}.gif`))} Mo`].filter(Boolean).join(' · ')}`);
  if (error) throw new Error(`Scénario « ${name} » interrompu : ${error.message.split('\n')[0]} (capture : export/${name}-erreur.png)`);
  return rel;
}
