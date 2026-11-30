// Exporte chaque diagramme animé en MP4 + GIF (export/diagrammes/), pour PowerPoint / Google Slides.
// Prérequis : serveur Vite lancé (npm run dev), ffmpeg installé, chromium.
// Usage : node scripts/export-diagrammes.mjs [url]
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] ?? 'http://localhost:5173/';
const out = 'export/diagrammes';
const tmp = path.join(out, '.webm');
fs.mkdirSync(tmp, { recursive: true });

// libellé (début de l'aria-label du SVG) · nom de fichier · délai entre deux clics (ms)
// Le diagramme est retrouvé par son libellé : l'ordre des diapos peut changer sans casser l'export.
const DIAGRAMS = [
  ['Trois projets passent', '01-contexte-entonnoir', 1300, 0],
  ['Comparatif chiffré', '02-comparatif-barres', 1700, 0],
  ['Radar des six', '03-radar-criteres', 1500, 0],
  ['Trois projets passent', '04-solution-entonnoir', 1500, 1],
  ['Architecture :', '05-architecture-requete', 3700, 0],
  ['Diagramme de séquence', '06-authentification-cas', 1400, 0],
  ['Chaîne utilisateur', '07-permissions', 1700, 0],
  ['Modèle conceptuel', '08-mcd', 1300, 0],
  ['Tableau Kanban', '09-kanban-forks', 1800, 0],
  ['Frise du projet', '10-frise-activite', 2000, 0],
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' });
for (const [label, name, delay, occurrence] of DIAGRAMS) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: tmp, size: { width: 1280, height: 720 } } });
  const t0 = Date.now();
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.Reveal?.isReady?.());
  const index = await page.evaluate(([l, occ]) => window.Reveal.getSlides()
    .map((sl, i) => (sl.querySelector(`svg[aria-label^="${l}"]`) ? i : -1)).filter((i) => i >= 0)[occ], [label, occurrence]);
  if (index === undefined) throw new Error(`Diagramme introuvable : ${label}`);
  await page.addStyleTag({ content: '.reveal .controls,.reveal .progress,.reveal .slide-number{display:none!important}' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate((i) => window.Reveal.slide(i, 0, -1), index);
  await page.waitForTimeout(600);
  const start = (Date.now() - t0) / 1000;
  await page.waitForTimeout(800);
  while (await page.evaluate(() => window.Reveal.nextFragment())) await page.waitForTimeout(delay);
  await page.waitForTimeout(1800);
  const video = page.video();
  await ctx.close();
  const webm = await video.path();
  const mp4 = path.join(out, `${name}.mp4`);
  const gif = path.join(out, `${name}.gif`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(start), '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', mp4]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(start), '-i', webm, '-vf', 'fps=12,scale=1280:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', gif]);
  const mb = (f) => (fs.statSync(f).size / 1e6).toFixed(1);
  console.log(`${name} : mp4 ${mb(mp4)} Mo · gif ${mb(gif)} Mo`);
}
await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
