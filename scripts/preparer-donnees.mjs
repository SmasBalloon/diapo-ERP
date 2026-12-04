// Prépare la base de démo (non filmé) :
// 1. import de la MCCC fictive scripts/donnees-demo/mccc-demo.csv ;
// 2. création de l'enseignant de démo, de sa fiche « enseignant du département », et désignation comme référent de R1.01
//    (le référent peut remplir ET valider la fiche) ;
// 3. permission « Gestion des MCCC » donnée au rôle Professeur (utilisée par les GIF) ;
// 4. capture de l'écran « Notes organisationnelles » pour les diapos.
import path from 'node:path';
import { launch, env, goto, ROOT, sleep, click, type, select } from './lib.mjs';

const T = env.DEMO_TEACHER_ID;
const NAME = 'Camille'; // prénom fictif de l'enseignant de démo (les listes affichent « Nom Prénom »)
/** Choisit l'option dont le texte contient `text`. */
const pick = async (page, locator, text) => {
  const value = await locator.locator('option').filter({ hasText: text }).first().getAttribute('value');
  await select(page, locator, value);
};
const { browser, page } = await launch();
await page.goto(env.APP_URL + '/login');
await page.fill('#username', env.DEMO_ADMIN_ID);
await page.click('button[type=submit]');
await page.waitForURL(/\/home/);

// 1. MCCC
await goto(page, '/mccc-resource');
await sleep(1000);
if (!(await page.getByText('Initiation au développement').count())) {
  await page.setInputFiles('input[type=file]', path.join(ROOT, 'scripts/donnees-demo/mccc-demo.csv'));
  await sleep(2500);
}
const ok = await page.getByText('Initiation au développement').count();
console.log(ok ? 'MCCC de démo importée.' : 'ATTENTION : import MCCC non confirmé.');

// 2. Enseignant
await goto(page, '/users-management');
await sleep(800);
if (!(await page.getByText(T, { exact: true }).count())) {
await click(page, page.getByText('Ajouter un utilisateur'));
await type(page, page.locator('#username'), T, { delay: 0 });
await type(page, page.locator('#firstname'), 'Camille', { delay: 0 });
await type(page, page.locator('#lastname'), 'Martin', { delay: 0 });
await type(page, page.locator('#mail'), 'camille.martin@demo.local', { delay: 0 });
await select(page, page.locator('#role'), { label: 'Professeur' });
await click(page, page.locator('label').filter({ hasText: 'Informatique — IUT de Limoges' }).locator('input[type=checkbox]'));
await sleep(400);
await click(page, page.getByRole('button', { name: 'Créer' }));
await sleep(1200);
}

await goto(page, '/organisational-note/team');
await sleep(800);
if (!(await page.getByText(NAME).count())) {
await click(page, page.locator('a,button').filter({ hasText: 'Ajouter un enseignant' }).first());
await page.waitForSelector('#connectionId');
await pick(page, page.locator('#connectionId'), NAME);
await select(page, page.locator('#but'), { label: 'Oui' });
await select(page, page.locator('[id="activity.2026"]'), { label: 'Actif' });
await click(page, page.getByRole('button', { name: 'Enregistrer' }));
await sleep(1500);
}

await goto(page, '/organisational-note/link-teacher');
await sleep(1200);
await page.screenshot({ path: path.join(ROOT, 'public/assets/captures/notes-organisationnelles.png') });
await click(page, page.getByRole('button', { name: 'Équipe pédagogique de R1.01' }).first());
await sleep(600);
if (await page.locator('#team-teacher option').filter({ hasText: NAME }).count()) {
  await pick(page, page.locator('#team-teacher'), NAME);
  await click(page, page.getByRole('button', { name: 'Ajouter' }));
  await sleep(1500);
}
await page.keyboard.press('Escape');
console.log(`Enseignant ${T} créé et référent de R1.01.`);

// 3. Permissions du rôle Professeur :
//    - « Gestion des MCCC » (utilisée par les GIF) ;
//    - « Gestion des départements » et « Afficher les parcours » : l'en-tête de l'application charge la liste
//      des départements et des parcours pour tous les rôles ; sans ces droits, le professeur voit des
//      notifications d'erreur (403) à chaque page.
const PERMS = ['Gestion des MCCC', 'Gestion des départements', 'Afficher les parcours'];
await goto(page, '/role-management');
const roles = await page.locator('h3').allInnerTexts();
await click(page, page.locator('button[title=Modifier]').nth(roles.indexOf('Professeur')));
await sleep(600);
for (const label of PERMS) {
  const toggle = page.locator('div.border-dashed').filter({ has: page.getByText(label, { exact: true }) }).first().locator('div.cursor-pointer');
  if (!(await toggle.evaluate((e) => e.classList.contains('is-on')))) {
    await click(page, toggle);
    await sleep(400);
  }
}
await click(page, page.getByRole('button', { name: 'Enregistrer' }));
await sleep(1200);
console.log(`Rôle Professeur : ${PERMS.join(', ')}.`);

await browser.close();
