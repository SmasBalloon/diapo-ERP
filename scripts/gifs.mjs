// GIF courts (5–15 s, 1280 px, < 10 Mo) pour les diapos. À lancer APRÈS demo-video.mjs
// (l'enseignant de démo doit exister et être référent de R1.01).
import path from 'node:path';
import { record, env, click, type, select, login, goto, sleep, ROOT } from './lib.mjs';

const OUT = path.join(ROOT, 'public/assets/gif');
const only = process.argv[2];
const run = (name) => !only || only === name;

// 1. Connexion et accueil selon le rôle (diapo « Qui utilise l'ERP ? »)
if (run('connexion-roles')) await record('connexion-roles', async (page, mark) => {
  await page.goto(env.APP_URL + '/login');
  await page.waitForSelector('#username');
  mark('start');
  await login(page, env.DEMO_ADMIN_ID);
  await sleep(2200);
  await login(page, env.DEMO_TEACHER_ID);
  await sleep(2400);
}, { outDir: OUT, gif: true });

// 2. Une permission cochée → un nouveau menu (diapo Permissions)
if (run('permission-menu')) await record('permission-menu', async (page, mark) => {
  await page.goto(env.APP_URL + '/login');
  await page.fill('#username', env.DEMO_ADMIN_ID);
  await page.click('button[type=submit]');
  await page.waitForURL(/\/home/);
  await goto(page, '/role-management');
  mark('start');
  await sleep(600);
  const roles = await page.locator('h3').allInnerTexts();
  await click(page, page.locator('button[title=Modifier]').nth(roles.indexOf('Professeur')));
  await sleep(500);
  await click(page, page.locator('div.border-dashed').filter({ hasText: 'Gestion des SAE' }).locator('div.cursor-pointer'));
  await sleep(700);
  await click(page, page.getByRole('button', { name: 'Enregistrer' }));
  await sleep(900);
  await login(page, env.DEMO_TEACHER_ID);
  await sleep(2600);
}, { outDir: OUT, gif: true });

// 3. Création d'un utilisateur + thème sombre
if (run('utilisateur-theme')) await record('utilisateur-theme', async (page, mark) => {
  await page.goto(env.APP_URL + '/login');
  await page.fill('#username', env.DEMO_ADMIN_ID);
  await page.click('button[type=submit]');
  await page.waitForURL(/\/home/);
  await goto(page, '/users-management');
  mark('start');
  await sleep(500);
  await click(page, page.getByText('Ajouter un utilisateur'));
  await type(page, page.locator('#username'), 'demo.vacataire');
  await type(page, page.locator('#firstname'), 'Alex', { delay: 20 });
  await type(page, page.locator('#lastname'), 'Durand', { delay: 20 });
  await type(page, page.locator('#mail'), 'alex.durand@demo.local', { delay: 20 });
  await select(page, page.locator('#role'), { label: 'Vacataire' });
  await click(page, page.locator('label').filter({ hasText: 'Informatique — IUT de Limoges' }).locator('input[type=checkbox]'));
  await click(page, page.getByRole('button', { name: 'Créer' }));
  await sleep(1600);
  await goto(page, '/settings');
  await click(page, page.locator('input[type=checkbox]').first().locator('xpath=..'));
  await sleep(1000);
  await goto(page, '/users-management');
  await sleep(2000);
}, { outDir: OUT, gif: true });

// 4. Organigramme : consulter les tâches d'une case, puis le modifier (sous-diapo des contributions de Mathis)
if (run('organigramme')) await record('organigramme', async (page, mark) => {
  const box = async (loc) => { const b = await loc.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
  /** Glisser-déposer visible (curseur affiché) d'un élément vers un point ou un autre élément. */
  const drag = async (from, to) => {
    const a = await box(from);
    const b = typeof to.boundingBox === 'function' ? await box(to) : to;
    await page.mouse.move(a.x, a.y, { steps: 15 });
    await sleep(250);
    await page.mouse.down();
    await page.mouse.move(b.x, b.y, { steps: 30 });
    await sleep(250);
    await page.mouse.up();
  };
  const node = (title) => page.locator('div.group.absolute', { hasText: title });

  await page.goto(env.APP_URL + '/login');
  await page.fill('#username', env.DEMO_ADMIN_ID);
  await page.click('button[type=submit]');
  await page.waitForURL(/\/home/);
  page.on('dialog', (d) => d.accept());   // confirmation « Remplacer toutes les tâches ? »
  await goto(page, '/organisational-note/chart');
  await node('Équipe pédagogique').waitFor();

  // Rejouable : on retire la case créée par un enregistrement précédent (hors vidéo)
  if (await node('Référent R1.01').count()) {
    await page.getByRole('button', { name: "Modifier l'organigramme" }).click();
    await node('Référent R1.01').locator('button').first().click();
    await page.getByRole('button', { name: 'Supprimer la case' }).click();
    await page.getByRole('button', { name: 'Terminer' }).click();
    await page.getByRole('button', { name: "Modifier l'organigramme" }).waitFor();
    await sleep(3000);   // laisse disparaître le toast
  }
  await page.evaluate(() => window.scrollTo(0, 230));
  mark('start');
  await sleep(1000);

  // Import des tâches (Excel fictif) : les compteurs des cases se remplissent
  const importLabel = page.locator('label', { hasText: 'Importer les tâches' });
  const l = await box(importLabel);
  await page.mouse.move(l.x, l.y, { steps: 18 });
  await sleep(400);
  await importLabel.locator('input[type=file]').setInputFiles(path.join(ROOT, 'scripts/donnees-demo/taches-organigramme-demo.xlsx'));
  await page.getByText(/tâches importées/).waitFor();
  await sleep(1800);

  // Lecture : une case → ses tâches
  await click(page, node('Équipe pédagogique').locator('button').first());
  await sleep(2800);
  await page.keyboard.press('Escape');
  await sleep(500);

  // Modification : nouvelle case, renommée, reliée, déplacée
  await click(page, page.getByRole('button', { name: "Modifier l'organigramme" }));
  await sleep(500);
  await click(page, page.getByRole('button', { name: 'Ajouter une case' }));
  await sleep(500);
  await type(page, page.locator('aside input[type=text]').first(), 'Référent R1.01');
  await click(page, page.locator('aside ul button').first());
  await sleep(600);
  await drag(node('Référent R1.01').locator('span[title^="Glisser"]').nth(2), node('Direction des études BUT'));
  await sleep(700);
  const card = node('Référent R1.01').locator('button').first();
  const c = await box(card);
  await drag(card, { x: c.x + 250, y: c.y });
  await sleep(500);
  await click(page, page.getByRole('button', { name: 'Terminer' }));
  await sleep(2200);
}, { outDir: OUT, gif: true });
