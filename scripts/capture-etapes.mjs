// Parcourt toutes les diapos et toutes les étapes de fragments, capture une image par étape.
// Usage : node scripts/capture-etapes.mjs [url] [dossier]   (serveur Vite lancé)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] ?? 'http://localhost:5173/';
const out = process.argv[3] ?? 'export/etapes';
const exe = process.env.CHROMIUM_PATH ?? '/usr/bin/chromium';
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.Reveal?.isReady?.() || document.querySelector('.reveal.ready'));
await page.evaluate(() => document.fonts.ready);

const total = await page.evaluate(() => window.Reveal.getTotalSlides());
const report = [];
for (let s = 0; s < total; s++) {
  await page.evaluate((i) => window.Reveal.slide(i, 0, -1), s);
  await page.waitForTimeout(700);
  let step = 0;
  for (;;) {
    await page.waitForTimeout(step === 0 ? 300 : 3600); // laisse finir les animations (requête archi : 3,2 s)
    const name = `${String(s + 1).padStart(2, '0')}-${String(step).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(out, name) });
    // Débordements : éléments qui sortent du canevas 1280×720
    const overflow = await page.evaluate(() => {
      const sec = window.Reveal.getCurrentSlide();
      const box = document.querySelector('.reveal .slides').getBoundingClientRect();
      const bad = [];
      sec.querySelectorAll('*').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        if (getComputedStyle(el).visibility === 'hidden') return;
        if (r.right > box.right + 2 || r.bottom > box.bottom + 2 || r.left < box.left - 2) bad.push(`${el.tagName}.${el.getAttribute('class') ?? ''} ${Math.round(r.right - box.left)}x${Math.round(r.bottom - box.top)}`);
      });
      return bad.slice(0, 5);
    });
    report.push({ slide: s + 1, step, overflow });
    const moved = await page.evaluate(() => window.Reveal.nextFragment());
    if (!moved) break;
    step++;
  }
}
fs.writeFileSync(path.join(out, 'rapport.json'), JSON.stringify({ total, errors, report }, null, 2));
console.log(`${total} diapos, ${report.length} étapes, ${errors.length} erreurs console`);
report.filter((r) => r.overflow.length).forEach((r) => console.log('DÉBORDEMENT', r.slide, r.step, r.overflow.join(' | ')));
errors.forEach((e) => console.log('ERREUR', e));
await browser.close();
