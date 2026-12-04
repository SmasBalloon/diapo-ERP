import type { RevealApi } from 'reveal.js';

/** État envoyé au téléphone (voir src/remote/main.ts). */
export type DeckState = {
  h: number;
  v: number;
  f: number;
  index: number; // position linéaire (1…total)
  total: number;
  fragments: { done: number; count: number };
  kicker: string;
  title: string;
  notes: string;
  next: string; // titre de la diapo suivante
  nextHead: string; // 1re ligne des notes de la suivante (orateur)
  paused: boolean;
  last: boolean;
  slides: { h: number; v: number; title: string }[];
};

type Cmd =
  | { action: 'next' | 'prev' | 'first' | 'last' | 'goto' | 'pause'; h: number; v: number }
  | { action: 'pointer'; x: number; y: number; on: boolean };

/** Pointeur laser affiché sur la diapo, aux coordonnées (0…1) du doigt sur le téléphone. */
function laser(deck: RevealApi) {
  const dot = document.createElement('div');
  dot.className = 'tc-laser';
  dot.hidden = true;
  deck.getSlidesElement()?.appendChild(dot); // dans le canevas 1280×720 : suit la mise à l'échelle
  let hideTimer = 0;
  return (x: number, y: number, on: boolean) => {
    clearTimeout(hideTimer);
    if (!on) { dot.hidden = true; return; }
    const { width, height } = deck.getConfig() as { width: number; height: number };
    dot.style.transform = `translate(${x * width}px, ${y * height}px)`;
    dot.hidden = false;
    hideTimer = window.setTimeout(() => { dot.hidden = true; }, 4000); // doigt levé mais message perdu
  };
}

const text = (el: Element | null | undefined) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();

function titleOf(slide: HTMLElement | undefined): string {
  if (!slide) return '';
  return text(slide.querySelector('h2, h1, h3')) || text(slide.querySelector('.kicker')) || 'Diapo sans titre';
}

function notesOf(deck: RevealApi, slide: HTMLElement | undefined): string {
  const html = slide ? deck.getSlideNotes(slide) : null;
  if (!html) return '';
  return new DOMParser().parseFromString(html, 'text/html').body.textContent?.trim() ?? '';
}

function snapshot(deck: RevealApi): DeckState {
  const slides = deck.getSlides();
  const cur = deck.getCurrentSlide();
  const pos = cur ? slides.indexOf(cur) : 0;
  const { h, v, f } = deck.getIndices();
  const frags = cur ? cur.querySelectorAll('.fragment') : [];
  const done = cur ? cur.querySelectorAll('.fragment.visible').length : 0;
  return {
    h, v, f: f ?? -1,
    index: pos + 1,
    total: slides.length,
    fragments: { done, count: frags.length },
    kicker: text(cur?.querySelector('.kicker')),
    title: titleOf(cur),
    notes: notesOf(deck, cur),
    next: slides[pos + 1] ? titleOf(slides[pos + 1]) : '',
    nextHead: notesOf(deck, slides[pos + 1]).split('\n')[0] ?? '',
    paused: deck.isPaused(),
    last: deck.isLastSlide() && !deck.availableFragments().next,
    slides: slides.map((s) => {
      const i = deck.getIndices(s);
      return { h: i.h, v: i.v, title: titleOf(s) };
    }),
  };
}

/**
 * Branche le deck sur le relais de la télécommande (scripts/vite-plugin-telecommande.ts).
 * Ne fait rien dans les iframes de la vue orateur ni en export PDF.
 */
export function connectTelecommande(deck: RevealApi) {
  if (window.self !== window.top) return;
  if (/print-pdf|receiver/.test(location.search)) return;

  let timer = 0;
  const publish = () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      fetch('/__remote/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot(deck)),
      }).catch(() => {});
    }, 30);
  };

  for (const ev of ['slidechanged', 'fragmentshown', 'fragmenthidden', 'paused', 'resumed', 'overviewhidden']) {
    deck.on(ev, publish);
  }

  const point = laser(deck);
  const es = new EventSource('/__remote/deck');
  es.onopen = publish; // renvoie l'état à chaque (re)connexion
  es.onmessage = (e) => {
    const cmd = JSON.parse(e.data) as Cmd;
    if (cmd.action === 'pointer') return point(cmd.x, cmd.y, cmd.on);
    if (deck.isOverview()) deck.toggleOverview(false);
    switch (cmd.action) {
      case 'next': deck.next(); break;
      case 'prev': deck.prev(); break;
      case 'first': deck.slide(0, 0, -1); break;
      case 'last': deck.slide(Number.MAX_SAFE_INTEGER, 0); break;
      case 'goto': deck.slide(cmd.h, cmd.v, -1); break;
      case 'pause': deck.togglePause(); break;
    }
    publish();
  };
}
