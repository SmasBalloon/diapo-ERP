// Prépare la base de démo (non filmé) : import de la MCCC fictive scripts/donnees-demo/mccc-demo.csv.
import path from 'node:path';
import { launch, env, goto, ROOT, sleep } from './lib.mjs';

const { browser, page } = await launch();
await page.goto(env.APP_URL + '/login');
await page.fill('#username', env.DEMO_ADMIN_ID);
await page.click('button[type=submit]');
await page.waitForURL(/\/home/);
await goto(page, '/mccc-resource');
await page.setInputFiles('input[type=file]', path.join(ROOT, 'scripts/donnees-demo/mccc-demo.csv'));
await sleep(2500);
const ok = await page.getByText('Initiation au développement').count();
console.log(ok ? 'MCCC de démo importée.' : 'ATTENTION : import MCCC non confirmé.');
await browser.close();
