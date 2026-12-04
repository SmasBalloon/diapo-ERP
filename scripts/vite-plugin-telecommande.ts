/**
 * Télécommande sur téléphone : relais entre le deck (navigateur du PC) et remote.html (téléphone).
 *
 *   téléphone ──POST /__remote/cmd──▶ serveur ──SSE /__remote/deck──▶ deck
 *   deck ──POST /__remote/state──▶ serveur ──SSE /__remote/events──▶ téléphone
 *
 * Fonctionne avec `vite` et `vite preview`. Le téléphone doit connaître la clé (dans le QR code),
 * sinon n'importe qui sur le même Wi-Fi pourrait faire défiler les diapos.
 */
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import type { IncomingMessage, Server, ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { networkInterfaces } from 'node:os';
import { resolve } from 'node:path';
import QRCode from 'qrcode';
import type { Connect, Plugin } from 'vite';

const ACTIONS = new Set(['next', 'prev', 'first', 'last', 'goto', 'pause', 'pointer']);

/** Clé conservée entre deux redémarrages, pour ne pas devoir rescanner le QR code. */
function loadKey(root: string): string {
  const file = resolve(root, '.telecommande-key');
  if (existsSync(file)) {
    const k = readFileSync(file, 'utf8').trim();
    if (/^[a-z0-9]{8,}$/.test(k)) return k;
  }
  const k = randomBytes(6).toString('hex');
  writeFileSync(file, k + '\n');
  return k;
}

/** IPv4 du réseau local, sans les interfaces Docker / VPN / ponts virtuels. */
function lanAddresses(): string[] {
  const out: string[] = [];
  for (const [name, list] of Object.entries(networkInterfaces())) {
    if (/^(docker|br-|veth|virbr|vmnet|vboxnet|tun|tap|wg)/.test(name)) continue;
    for (const a of list ?? []) if (a.family === 'IPv4' && !a.internal) out.push(a.address);
  }
  return out;
}

const isLoopback = (req: IncomingMessage) => {
  const a = req.socket.remoteAddress ?? '';
  return a === '127.0.0.1' || a === '::1' || a === '::ffff:127.0.0.1';
};

function readBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((ok, ko) => {
    let s = '';
    req.setEncoding('utf8');
    req.on('data', (c: string) => {
      s += c;
      if (s.length > 1_000_000) req.destroy();
    });
    req.on('end', () => {
      try { ok(JSON.parse(s || '{}')); } catch (e) { ko(e); }
    });
    req.on('error', ko);
  });
}

export default function telecommande(): Plugin {
  let key = '';
  const decks = new Set<ServerResponse>();
  const remotes = new Set<ServerResponse>();
  let lastState: unknown = null;

  const send = (res: ServerResponse, msg: unknown) => res.write(`data: ${JSON.stringify(msg)}\n\n`);
  const broadcast = (to: Set<ServerResponse>, msg: unknown) => to.forEach((r) => send(r, msg));
  const status = () => broadcast(remotes, { type: 'status', decks: decks.size });

  setInterval(() => [...decks, ...remotes].forEach((r) => r.write(': ping\n\n')), 15_000).unref();

  function openStream(req: IncomingMessage, res: ServerResponse, pool: Set<ServerResponse>) {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.write('retry: 1500\n\n');
    pool.add(res);
    req.on('close', () => {
      pool.delete(res);
      status();
    });
  }

  function remoteUrls(httpServer: Server | null, base: string): { urls: string[]; exposed: boolean } {
    const addr = httpServer?.address() as AddressInfo | null;
    if (!addr) return { urls: [], exposed: false };
    const exposed = !['127.0.0.1', '::1', 'localhost'].includes(addr.address);
    const urls = lanAddresses().map((ip) => `http://${ip}:${addr.port}${base}remote.html?k=${key}`);
    return { urls, exposed };
  }

  function middleware(getServer: () => Server | null, base: string): Connect.NextHandleFunction {
    return (req, res, next) => {
      const url = new URL(req.url ?? '/', 'http://x');
      if (!url.pathname.startsWith('/__remote/')) return next();
      const route = url.pathname.slice('/__remote/'.length);
      const authed = url.searchParams.get('k') === key;

      // Deck → reçoit les commandes
      if (route === 'deck' && req.method === 'GET') {
        openStream(req, res, decks);
        status();
        return;
      }
      // Deck → publie son état (seulement depuis le PC lui-même)
      if (route === 'state' && req.method === 'POST') {
        if (!isLoopback(req)) { res.statusCode = 403; return res.end(); }
        readBody(req).then((s) => {
          lastState = s;
          broadcast(remotes, { type: 'state', state: s });
          res.statusCode = 204;
          res.end();
        }, () => { res.statusCode = 400; res.end(); });
        return;
      }
      // Téléphone → reçoit l'état
      if (route === 'events' && req.method === 'GET') {
        if (!authed) { res.statusCode = 403; return res.end('clé invalide'); }
        openStream(req, res, remotes);
        send(res, { type: 'status', decks: decks.size });
        if (lastState) send(res, { type: 'state', state: lastState });
        return;
      }
      // Téléphone → envoie une commande
      if (route === 'cmd' && req.method === 'POST') {
        if (!authed) { res.statusCode = 403; return res.end(); }
        readBody(req).then((c) => {
          const cmd = c as { action?: string; h?: number; v?: number; x?: number; y?: number; on?: boolean };
          if (!cmd.action || !ACTIONS.has(cmd.action)) { res.statusCode = 400; return res.end(); }
          const unit = (n: unknown) => Math.min(1, Math.max(0, Number(n) || 0));
          broadcast(decks, cmd.action === 'pointer'
            ? { action: 'pointer', x: unit(cmd.x), y: unit(cmd.y), on: cmd.on === true }
            : { action: cmd.action, h: Number(cmd.h) || 0, v: Number(cmd.v) || 0 });
          res.statusCode = 204;
          res.end();
        }, () => { res.statusCode = 400; res.end(); });
        return;
      }
      // PC → page avec le QR code à scanner
      if (route === 'qr' && req.method === 'GET') {
        if (!isLoopback(req)) { res.statusCode = 403; return res.end(); }
        const { urls, exposed } = remoteUrls(getServer(), base);
        Promise.all(urls.map((u) => QRCode.toString(u, { type: 'svg', margin: 2 }))).then((svgs) => {
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(qrPage(urls, svgs, exposed));
        });
        return;
      }
      res.statusCode = 404;
      res.end();
    };
  }

  function announce(httpServer: Server | null, base: string, cmd: string) {
    httpServer?.once('listening', () => {
      setTimeout(async () => {
        const { urls, exposed } = remoteUrls(httpServer, base);
        const port = (httpServer.address() as AddressInfo).port;
        const c = (n: number, s: string) => `\x1b[${n}m${s}\x1b[0m`;
        console.log('\n  ' + c(1, '📱 Télécommande'));
        if (!exposed || urls.length === 0) {
          console.log(`     Serveur visible seulement sur ce PC : lancer ${c(36, cmd)}`);
          return;
        }
        console.log(`     QR code sur le PC : ${c(36, `http://localhost:${port}/__remote/qr`)}`);
        urls.forEach((u) => console.log(`     ${c(36, u)}`));
        console.log(await QRCode.toString(urls[0], { type: 'terminal', small: true }));
      }, 50);
    });
  }

  return {
    name: 'telecommande',
    configResolved(cfg) {
      key = loadKey(cfg.root);
    },
    configureServer(server) {
      server.middlewares.use(middleware(() => server.httpServer as Server | null, server.config.base));
      announce(server.httpServer as Server | null, server.config.base, 'npm run telecommande');
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware(() => server.httpServer as Server, server.config.base));
      announce(server.httpServer as Server, server.config.base, 'npm run preview -- --host');
    },
  };
}

function qrPage(urls: string[], svgs: string[], exposed: boolean): string {
  const body = !exposed || urls.length === 0
    ? `<p>Le serveur n'est visible que depuis ce PC.<br>Relancer avec <code>npm run telecommande</code>.</p>`
    : urls.map((u, i) => `<figure>${svgs[i]}<figcaption>${u}</figcaption></figure>`).join('');
  return `<!doctype html><html lang="fr"><meta charset="utf-8"><title>Télécommande · QR code</title>
<style>
  body{font-family:system-ui,sans-serif;background:#1a0a0c;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;margin:0;gap:24px;text-align:center}
  h1{margin:0;font-size:28px} figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:12px}
  svg{width:min(70vh,80vw);height:auto;background:#fff;border-radius:16px}
  figcaption{font-family:ui-monospace,monospace;font-size:14px;opacity:.7;word-break:break-all;max-width:80vw}
  code{background:#ffffff22;padding:2px 6px;border-radius:4px}
</style>
<h1>📱 Scanner avec le téléphone (même Wi-Fi)</h1>${body}</html>`;
}
