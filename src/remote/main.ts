/** Page téléphone de la télécommande (remote.html). Le relais est dans scripts/vite-plugin-telecommande.ts. */
import '@fontsource-variable/plus-jakarta-sans';
import './remote.css';
import type { DeckState } from '../lib/telecommande';
import { mmss } from '../lib/notes';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

// ---------------------------------------------------------------- clé (QR code)
const params = new URLSearchParams(location.search);
const key = params.get('k') ?? localStorage.getItem('tc-key') ?? '';
if (params.get('k')) {
  localStorage.setItem('tc-key', key);
  history.replaceState(null, '', location.pathname); // la clé ne reste pas dans l'historique
}

// ---------------------------------------------------------------- notes : orateur + minutage
type Head = { who: string; cumul: number | null };
const toSec = (s: string) => {
  const [m, sec] = s.split(':').map(Number);
  return m * 60 + sec;
};
function parseHead(line: string): Head | null {
  const m = /^ORATEURS?\s*:\s*([^·\n]+?)\s*·.*?(?:cumul\s+(\d+:\d{2}))?\)?\s*$/.exec(line.trim());
  return m ? { who: m[1].trim(), cumul: m[2] ? toSec(m[2]) : null } : null;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
function renderNotes(body: string): string {
  return body
    .split('\n')
    .map((l) => {
      let h = esc(l).replace(/\[(clic[^\]]*|sous-diapo[^\]]*|↓[^\]]*)\]/gi, '<mark>$1</mark>');
      if (/^SOURCES?\s*:/i.test(l)) return `<p class="src">${h}</p>`;
      if (/^•/.test(l)) h = h.replace(/^•\s*/, '');
      return l.trim() ? `<p${/^•/.test(l) ? ' class="li"' : ''}>${h}</p>` : '';
    })
    .join('');
}

// ---------------------------------------------------------------- chrono (survit au rechargement)
type Clock = { start: number | null; acc: number };
let clock: Clock = JSON.parse(localStorage.getItem('tc-clock') ?? 'null') ?? { start: null, acc: 0 };
const saveClock = () => localStorage.setItem('tc-clock', JSON.stringify(clock));
const elapsed = () => Math.floor((clock.acc + (clock.start ? Date.now() - clock.start : 0)) / 1000);
let goal: number | null = null;

function toggleClock() {
  if (clock.start) clock = { start: null, acc: clock.acc + Date.now() - clock.start };
  else clock = { ...clock, start: Date.now() };
  saveClock();
  tick();
}
function tick() {
  const t = elapsed();
  const timer = $('timer');
  timer.textContent = mmss(t);
  timer.classList.toggle('running', !!clock.start);
  const delta = $('delta');
  if (goal == null) {
    delta.textContent = '';
    $('goal').textContent = '';
    return;
  }
  const d = t - goal; // > 0 : en retard sur la fin prévue de cette diapo
  $('goal').textContent = `fin prévue ${mmss(goal)}`;
  delta.textContent = d > 0 ? `+${mmss(d)} retard` : `${mmss(-d)} d'avance`;
  delta.className = 'delta ' + (d > 30 ? 'late' : d > 0 ? 'warn' : 'ok');
}
setInterval(tick, 500);

// ---------------------------------------------------------------- taille du texte
let size = Number(localStorage.getItem('tc-size')) || 19;
const applySize = () => {
  document.documentElement.style.setProperty('--notes', `${size}px`);
  localStorage.setItem('tc-size', String(size));
};
applySize();
$('smaller').onclick = () => { size = Math.max(13, size - 2); applySize(); };
$('bigger').onclick = () => { size = Math.min(34, size + 2); applySize(); };

// ---------------------------------------------------------------- commandes
const banner = (msg: string | null) => {
  const b = $('banner');
  b.hidden = !msg;
  b.textContent = msg ?? '';
};

async function cmd(action: string, extra: Record<string, number> = {}) {
  navigator.vibrate?.(12);
  if (action === 'next' && !clock.start && elapsed() === 0) toggleClock(); // le chrono part au 1er « suivant »
  try {
    const r = await fetch(`/__remote/cmd?k=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, ...extra }),
    });
    if (r.status === 403) banner('Clé invalide : rescanner le QR code affiché sur le PC.');
  } catch {
    banner('PC injoignable : vérifier le Wi-Fi.');
  }
}

const press = (id: string, action: string) => {
  const el = $(id);
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    el.classList.add('down');
    void cmd(action);
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(ev, () => el.classList.remove('down'));
};
press('next', 'next');
press('prev', 'prev');
$('pause').onclick = () => void cmd('pause');
$('timer').onclick = toggleClock;
$('reset').onclick = () => {
  if (!confirm('Remettre le chrono à zéro ?')) return;
  clock = { start: null, acc: 0 };
  saveClock();
  tick();
};

// Balayage sur les notes : gauche = suivant, droite = précédent
let sx = 0, sy = 0;
$('notes').addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
$('notes').addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) void cmd(dx < 0 ? 'next' : 'prev');
});

// ---------------------------------------------------------------- pointeur laser
// La diapo est affichée dans une iframe (le vrai diaporama, en mode miroir) ; un calque
// transparent par-dessus capte le doigt et envoie sa position (0…1) au PC.
type MirrorWin = Window & { Reveal?: { isReady(): boolean; slide(h: number, v: number, f?: number): void } };
const mirror = $<HTMLIFrameElement>('mirror');
let mirrorReady = false;

function syncMirror() {
  const R = (mirror.contentWindow as MirrorWin | null)?.Reveal;
  if (mirrorReady && R && state) R.slide(state.h, state.v, state.f);
}

function loadMirror() {
  if (mirror.src) return;
  const at = state ? `#/${state.h}/${state.v}` : '';
  mirror.src = `/?receiver&mirror${at}`; // « receiver » : pas de télécommande ; « mirror » : voir App.tsx
  mirror.onload = () => {
    const wait = setInterval(() => {
      const R = (mirror.contentWindow as MirrorWin | null)?.Reveal;
      if (!R?.isReady?.()) return;
      clearInterval(wait);
      mirrorReady = true;
      syncMirror();
    }, 100);
  };
}

$('pointer').onclick = () => {
  const on = $('stage').hidden === true;
  $('stage').hidden = !on;
  $('pointer').classList.toggle('on', on);
  $('app').classList.toggle('pointing', on);
  if (on) loadMirror();
};

// Envoi coalescé : une seule requête en vol, on envoie toujours la dernière position.
let pending: { x: number; y: number; on: boolean } | null = null;
let inflight = false;
async function flushPointer() {
  if (inflight || !pending) return;
  const p = pending;
  pending = null;
  inflight = true;
  try {
    await fetch(`/__remote/cmd?k=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'pointer', ...p }),
    });
  } catch { /* réseau : la position suivante repartira */ }
  inflight = false;
  void flushPointer();
}

const touch = $('touch');
const dot = document.createElement('div');
dot.className = 'finger';
dot.hidden = true;
touch.appendChild(dot);

function pointerAt(e: PointerEvent, on: boolean) {
  const r = touch.getBoundingClientRect();
  const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  dot.hidden = !on;
  dot.style.left = `${x * 100}%`;
  dot.style.top = `${y * 100}%`;
  pending = { x, y, on };
  void flushPointer();
}
let finger: number | null = null; // pointerId du doigt posé
touch.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  finger = e.pointerId;
  try { touch.setPointerCapture(e.pointerId); } catch { /* le doigt reste suivi via « finger » */ }
  navigator.vibrate?.(8);
  pointerAt(e, true);
});
touch.addEventListener('pointermove', (e) => { if (e.pointerId === finger) pointerAt(e, true); });
for (const ev of ['pointerup', 'pointercancel'] as const) {
  touch.addEventListener(ev, (e) => {
    if (e.pointerId !== finger) return;
    finger = null;
    pointerAt(e, false);
  });
}

// ---------------------------------------------------------------- « Aller à… »
let state: DeckState | null = null;
const sheet = $<HTMLDialogElement>('sheet');
$('jump').onclick = () => {
  if (!state) return;
  const list = $('list');
  list.innerHTML = state.slides
    .map((s, i) => `<li class="${s.v > 0 ? 'sub' : ''}${i + 1 === state!.index ? ' here' : ''}" data-h="${s.h}" data-v="${s.v}"><span>${i + 1}</span>${esc(s.title)}</li>`)
    .join('');
  sheet.showModal();
  list.querySelector('.here')?.scrollIntoView({ block: 'center' });
};
$('close').onclick = () => sheet.close();
$('list').onclick = (e) => {
  const li = (e.target as HTMLElement).closest('li');
  if (!li) return;
  void cmd('goto', { h: Number(li.dataset.h), v: Number(li.dataset.v) });
  sheet.close();
};

// ---------------------------------------------------------------- affichage de l'état
function render(s: DeckState) {
  state = s;
  $('count').textContent = `${s.index} / ${s.total}`;
  $('kicker').textContent = s.kicker;
  $('title').textContent = s.title;
  $('frags').innerHTML = s.fragments.count
    ? `<span>clics</span>` + Array.from({ length: s.fragments.count }, (_, i) => `<i class="${i < s.fragments.done ? 'on' : ''}"></i>`).join('')
    : '';

  const lines = s.notes.split('\n');
  const head = parseHead(lines[0] ?? '');
  const body = head ? lines.slice(1).join('\n') : s.notes;
  const sp = $('speaker');
  sp.hidden = !head;
  sp.textContent = head?.who ?? '';
  if (head?.cumul != null) goal = head.cumul; // une sous-diapo sans cumul garde l'objectif précédent
  $('notes').innerHTML = renderNotes(body) || '<p class="empty">Pas de notes pour cette diapo.</p>';
  $('notes').scrollTop = 0;

  const nh = parseHead(s.nextHead);
  const change = nh && head && nh.who !== head.who ? ` · <b>à ${esc(nh.who)}</b>` : '';
  $('nextline').innerHTML = s.next ? `Ensuite : ${esc(s.next)}${change}` : 'Dernière diapo';
  $('pause').classList.toggle('on', s.paused);
  $('next').toggleAttribute('disabled', s.last);
  syncMirror();
  tick();
}

// ---------------------------------------------------------------- connexion
function connect() {
  if (!key) {
    banner('Ouvrir cette page en scannant le QR code affiché sur le PC.');
    return;
  }
  const es = new EventSource(`/__remote/events?k=${encodeURIComponent(key)}`);
  es.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.type === 'state') render(msg.state as DeckState);
    if (msg.type === 'status') {
      $('dot').className = 'dot ' + (msg.decks > 0 ? 'ok' : 'warn');
      banner(msg.decks > 0 ? null : 'Connecté au PC, mais le diaporama n\'est pas ouvert.');
    }
  };
  es.onerror = () => {
    $('dot').className = 'dot ko';
    if (es.readyState === EventSource.CLOSED) {
      banner('Connexion refusée (clé ?) : rescanner le QR code.');
      setTimeout(connect, 3000);
    } else banner('Reconnexion…');
  };
}
connect();

// ---------------------------------------------------------------- écran toujours allumé (si le navigateur le permet)
type WakeLockNav = Navigator & { wakeLock?: { request(t: 'screen'): Promise<unknown> } };
const keepAwake = () => (navigator as WakeLockNav).wakeLock?.request('screen').catch(() => {});
void keepAwake();
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && keepAwake());
