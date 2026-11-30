// Capture de l'écran « Notes organisationnelles » (diapo maquette → écran réalisé).
import path from 'node:path';
import { launch, env, goto, sleep, ROOT } from './lib.mjs';
const { browser, page } = await launch();
await page.goto(env.APP_URL + '/login');
await page.fill('#username', env.DEMO_ADMIN_ID);
await page.click('button[type=submit]');
await page.waitForURL(/\/home/);
await goto(page, '/organisational-note/link-teacher');
await sleep(1200);
await page.screenshot({ path: path.join(ROOT, 'public/assets/captures/notes-organisationnelles.png') });
await browser.close();
console.log('capture ok');
