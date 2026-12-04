// Vidéo de démonstration principale (MP4 sans son) + GIF « fiche ressource » extrait.
// Scénario : un professeur se connecte, remplit la fiche ressource de R1.01, la relit, puis la valide
// (il est référent de R1.01, ce qui lui donne le droit de valider).
// Prérequis : base de démo neuve + preparer-donnees.mjs (voir scripts/enregistrer-tout.sh).
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { record, env, click, type, caption, login, sleep, ROOT, sizeMb, pace, smoothScroll } from './lib.mjs';

const OUT = path.join(ROOT, 'public/assets/video');
const GIF_OUT = path.join(ROOT, 'public/assets/gif');
const HOLD = 5000;  // pause aux moments clés, pour laisser le temps de commenter
const BEAT = 1300;  // pause entre deux actions

// Rythme ralenti pour la vidéo : curseur plus lent, défilements animés.
pace.click = 650;
pace.steps = 35;
pace.scrollMs = 1;

const settle = (page) => page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});

const apiErrors = [];
const marks = await record('demo', async (page, mark) => {
  // Toute réponse d'erreur de l'API produit une notification rouge à l'écran : on les relève pour vérifier la prise.
  page.on('response', (r) => { if (r.status() >= 400 && r.url().includes('/api/')) apiErrors.push(`${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}`); });
  // ── 1. Le professeur se connecte ────────────────────────────────
  await page.goto(env.APP_URL + '/login');
  await page.waitForSelector('#username');
  mark('start');
  await caption(page, '1', 'Un professeur se connecte');
  await sleep(2000);
  await login(page, env.DEMO_TEACHER_ID);
  await sleep(HOLD);

  // ── 2. Il remplit la fiche ressource ────────────────────────────
  mark('fiche');
  await caption(page, '2', 'Il remplit la fiche ressource de R1.01');
  await click(page, page.getByText(/^Fiches? ressources$/).first());
  await settle(page);
  await sleep(BEAT);
  await click(page, page.getByText('Remplir une fiche', { exact: false }).first());
  await settle(page);
  await sleep(BEAT);
  await click(page, page.getByText('R1.01').first());
  await page.waitForSelector('#cm-hours');
  await sleep(BEAT);
  await type(page, page.locator('#academic-year-start'), '2026', { delay: 120 });
  await sleep(BEAT);
  for (const [id, v] of [['cm', '10'], ['td', '20'], ['tp', '30'], ['ds', '4']]) {
    await type(page, page.locator(`#${id}-hours`), v, { delay: 140 });
    await sleep(600);
  }
  await sleep(BEAT); // laisser voir le total calculé
  await type(page, page.locator('[id="CM-0"]'), 'Variables, conditions, boucles', { delay: 45 });
  await sleep(800);
  await type(page, page.locator('[id="TP-0"]'), 'Premiers programmes en Python', { delay: 45 });
  await sleep(BEAT);
  await click(page, page.locator('[contenteditable=true]').first());
  await page.keyboard.type('Bon niveau général, TP à rééquilibrer.', { delay: 45 });
  await sleep(BEAT);
  await click(page, page.getByRole('button', { name: 'Valider la saisie' }));
  await sleep(HOLD);
  mark('fiche_fin');
  await click(page, page.getByRole('button', { name: 'Voir les fiches à valider' }));
  await page.waitForURL(/\/history/);
  await settle(page);
  await sleep(2500);

  // ── 3. Il la relit ──────────────────────────────────────────────
  mark('relecture');
  await caption(page, '3', 'Il relit sa fiche avant de la valider');
  await click(page, page.getByText('R1.01').first());
  await page.waitForURL(/\/resource-sheet-history/);
  await settle(page);
  await sleep(3000);
  // Relecture : descente animée, section par section
  for (let i = 0; i < 6; i++) {
    await smoothScroll(page, { dy: 330, ms: 1600 });
    await sleep(1400);
  }
  await sleep(1500);

  // ── 4. Il la valide ─────────────────────────────────────────────
  mark('validation');
  await caption(page, '4', 'Il valide la fiche : statut « validée »');
  await sleep(1500);
  await click(page, page.getByRole('button', { name: 'Valider la fiche' }));
  await sleep(2000);
  await click(page, page.getByRole('button', { name: 'Oui, valider' }));
  await sleep(2500);
  await smoothScroll(page, { to: 0, ms: 2500 }); // remonte jusqu'au badge « Fiche validée »
  await sleep(HOLD + 1000);
  await caption(page, '', '');
  mark('fin');
  await sleep(800);
}, { outDir: OUT, mp4: true });

// GIF « fiche ressource » extrait de la vidéo (autour de la saisie)
fs.mkdirSync(GIF_OUT, { recursive: true });
const mp4 = path.join(OUT, 'demo.mp4');
const gif = path.join(GIF_OUT, 'fiche-ressource.gif');
const ss = Math.max(0, marks.fiche + 3);
const dur = Math.min(15, Math.max(8, marks.fiche_fin - ss + 0.5));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(ss), '-t', String(dur), '-i', mp4, '-vf',
  'fps=10,scale=1280:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle', gif]);
console.log(`fiche-ressource.gif : ${sizeMb(gif)} Mo (${dur.toFixed(1)} s)`);
console.log(apiErrors.length ? `ATTENTION, erreurs API pendant la prise :\n  ${apiErrors.join('\n  ')}` : 'Aucune erreur API pendant la prise.');
console.log('Repères (s) :', JSON.stringify(marks));
