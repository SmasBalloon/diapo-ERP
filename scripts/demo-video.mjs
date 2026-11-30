// Vidéo de démonstration principale (MP4 sans son, ~2 min 30) + GIF « fiche ressource » extrait.
// Scénario : l'admin crée un enseignant et le rend référent de R1.01, ajoute une permission,
// l'enseignant remplit sa fiche, l'admin la valide et l'exporte en PDF.
// Prérequis : base de démo neuve + preparer-donnees.mjs (voir scripts/enregistrer-tout.sh).
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { record, env, click, type, select, caption, login, goto, sleep, ROOT, sizeMb } from './lib.mjs';

const OUT = path.join(ROOT, 'public/assets/video');
const GIF_OUT = path.join(ROOT, 'public/assets/gif');
const T = env.DEMO_TEACHER_ID;
const HOLD = 4000; // pause aux moments clés, pour laisser le temps de commenter

const marks = await record('demo', async (page, mark) => {
  // ── 1. Administrateur ───────────────────────────────────────────
  await page.goto(env.APP_URL + '/login');
  await page.waitForSelector('#username');
  mark('start');
  await caption(page, '1', "L'administrateur se connecte");
  await login(page, env.DEMO_ADMIN_ID);
  await sleep(HOLD);

  // ── 2. Création de l'utilisateur ────────────────────────────────
  mark('utilisateur');
  await caption(page, '2', 'Il crée le compte d’un enseignant');
  await goto(page, '/users-management');
  await click(page, page.getByText('Ajouter un utilisateur'));
  await type(page, page.locator('#username'), T);
  await select(page, page.locator('#role'), { label: 'Professeur' });
  await select(page, page.locator('#edit-iut'), { index: 1 });
  await sleep(600);
  await click(page, page.getByRole('button', { name: 'Créer' }));
  await sleep(HOLD);

  // ── 3. Fiche enseignant du département ──────────────────────────
  mark('enseignant');
  await caption(page, '3', 'Puis sa fiche « enseignant du département »');
  await goto(page, '/organisational-note/team');
  await click(page, page.locator('a,button').filter({ hasText: 'Ajouter un enseignant' }).first());
  await page.waitForSelector('#connectionId');
  await select(page, page.locator('#connectionId'), { label: T });
  await select(page, page.locator('#but'), { label: 'Oui' });
  await select(page, page.locator('[id="activity.2026"]'), { label: 'Actif' });
  await click(page, page.getByRole('button', { name: 'Enregistrer' }));
  await sleep(1500);

  // ── 4. Référent de R1.01 (écran issu de la maquette) ────────────
  mark('referent');
  await caption(page, '4', 'Il le désigne référent de la ressource R1.01');
  await goto(page, '/organisational-note/link-teacher');
  await sleep(1200);
  await page.evaluate(() => document.getElementById('__demo-caption')?.classList.remove('on'));
  await sleep(400);
  await page.screenshot({ path: path.join(ROOT, 'public/assets/captures/notes-organisationnelles.png') });
  await page.evaluate(() => document.getElementById('__demo-caption')?.classList.add('on'));
  await click(page, page.getByRole('button', { name: 'Équipe pédagogique de R1.01' }));
  await select(page, page.locator('#team-teacher'), { label: T });
  await click(page, page.getByRole('button', { name: 'Ajouter' }));
  await sleep(HOLD);
  await page.keyboard.press('Escape');
  await sleep(500);

  // ── 5. Permission ajoutée au rôle Professeur ────────────────────
  mark('permission');
  await caption(page, '5', 'Il donne au rôle Professeur l’accès aux MCCC');
  await goto(page, '/role-management');
  const roles = await page.locator('h3').allInnerTexts();
  await click(page, page.locator('button[title=Modifier]').nth(roles.indexOf('Professeur')));
  await sleep(600);
  await click(page, page.locator('div.border-dashed').filter({ hasText: 'Gestion des MCCC' }).locator('div.cursor-pointer'));
  await sleep(900);
  await click(page, page.getByRole('button', { name: 'Enregistrer' }));
  await sleep(1500);

  // ── 6. L'enseignant se connecte ─────────────────────────────────
  mark('connexion_enseignant');
  await caption(page, '6', 'L’enseignant se connecte : il voit ses fiches et les MCCC');
  await login(page, T);
  await sleep(HOLD);
  await click(page, page.getByText('MCCC', { exact: true }).last());
  await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
  await sleep(HOLD + 800);

  // ── 7. Remplissage de la fiche ressource ────────────────────────
  mark('fiche');
  await caption(page, '7', 'Il remplit la fiche ressource de R1.01');
  await goto(page, '/home');
  await click(page, page.getByText('Fiche ressources'));
  await sleep(900);
  await click(page, page.getByText('Remplir une fiche', { exact: false }).first());
  await sleep(900);
  await click(page, page.getByText('R1.01').first());
  await page.waitForSelector('#cm-hours');
  await sleep(800);
  await type(page, page.locator('#academic-year-start'), '2026');
  for (const [id, v] of [['cm', '10'], ['td', '20'], ['tp', '30'], ['ds', '4']]) await type(page, page.locator(`#${id}-hours`), v, { delay: 80 });
  await sleep(700);
  await type(page, page.locator('[id="CM-0"]'), 'Variables, conditions, boucles', { delay: 25 });
  await type(page, page.locator('[id="TP-0"]'), 'Premiers programmes en Python', { delay: 25 });
  const editor = page.locator('[contenteditable=true]').first();
  await editor.scrollIntoViewIfNeeded();
  await click(page, editor);
  await page.keyboard.type('Bon niveau général, TP à rééquilibrer.', { delay: 25 });
  await sleep(500);
  await click(page, page.getByRole('button', { name: 'Valider la saisie' }));
  await sleep(HOLD);
  mark('fiche_fin');
  await page.getByRole('button', { name: 'Retour au menu' }).click().catch(() => {});

  // ── 8. Validation et PDF par l'administrateur ───────────────────
  mark('validation');
  await caption(page, '8', 'L’administrateur valide la fiche et l’exporte en PDF');
  await login(page, env.DEMO_ADMIN_ID);
  await goto(page, '/history');
  await sleep(1500);
  await click(page, page.locator('[title="Valider la fiche"]').first());
  await sleep(700);
  await click(page, page.getByRole('button', { name: 'Oui, valider' }));
  await sleep(HOLD);
  await click(page, page.getByRole('button', { name: 'OK', exact: true }));
  await sleep(800);
  const dl = page.waitForEvent('download', { timeout: 15000 }).catch(() => null);
  await click(page, page.locator('[title="Exporter en PDF"]').first());
  const download = await dl;
  if (download) await download.saveAs(path.join(ROOT, 'export/fiche-ressource-R1.01-demo.pdf'));
  await sleep(HOLD);

  // ── 9. Thème sombre (fin) ───────────────────────────────────────
  mark('theme');
  await caption(page, '9', 'Et l’interface existe aussi en thème sombre');
  await goto(page, '/settings');
  await click(page, page.locator('input[type=checkbox]').first().locator('xpath=..'));
  await sleep(1200);
  await goto(page, '/home');
  await sleep(HOLD);
  await caption(page, '', '');
  mark('fin');
  await sleep(800);
}, { outDir: OUT, mp4: true });

// GIF « fiche ressource » extrait de la vidéo (12 s autour de la saisie)
fs.mkdirSync(GIF_OUT, { recursive: true });
const mp4 = path.join(OUT, 'demo.mp4');
const gif = path.join(GIF_OUT, 'fiche-ressource.gif');
const ss = Math.max(0, marks.fiche + 3);
const dur = Math.min(15, Math.max(8, marks.fiche_fin - ss + 0.5));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(ss), '-t', String(dur), '-i', mp4, '-vf',
  'fps=10,scale=1280:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle', gif]);
console.log(`fiche-ressource.gif : ${sizeMb(gif)} Mo (${dur.toFixed(1)} s)`);
console.log('Repères (s) :', JSON.stringify(marks));
