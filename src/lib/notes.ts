/** Notes orateur : `n\`...\`` garde le texte tel quel (sans échappement) et retire les blancs autour. */
export const n = (strings: TemplateStringsArray, ...v: unknown[]) => String.raw({ raw: strings }, ...v).trim();

/** 135 → « 2:15 » */
export const mmss = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
