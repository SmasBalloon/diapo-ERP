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
  await select(page, page.locator('#role'), { label: 'Vacataire' });
  await select(page, page.locator('#edit-iut'), { index: 1 });
  await click(page, page.getByRole('button', { name: 'Créer' }));
  await sleep(1600);
  await goto(page, '/settings');
  await click(page, page.locator('input[type=checkbox]').first().locator('xpath=..'));
  await sleep(1000);
  await goto(page, '/users-management');
  await sleep(2000);
}, { outDir: OUT, gif: true });
