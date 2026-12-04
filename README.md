# Soutenance de mi-parcours — SAE ERP « IUT-Xpress » (équipe A)

Présentation **React + reveal.js** (Vite, Tailwind), entièrement utilisable **hors ligne** : polices, GIF et vidéo sont embarqués, sans CDN.
Soutenance : **lundi 7 décembre 2026**, 30 min de présentation + 20 min de questions.

## Présenter

```bash
npm install
npm run dev            # http://localhost:5173  (ou : npm run build && npm run preview)
```

- `→` / `espace` : étape suivante (chaque diagramme s'anime au clic) · `S` : vue orateur (notes, minutage, sources) · `F` : plein écran · `Échap` : vue d'ensemble.
- **Télécommande sur téléphone** : `npm run telecommande` (ou `npm run build && npm run preview -- --host`), puis scanner le QR code affiché dans le terminal ou sur `http://localhost:5173/__remote/qr`. Le PC et le téléphone doivent être sur le même Wi-Fi (sinon : partage de connexion du téléphone). Bouton **🔴 Pointeur** : la diapo s'affiche sur le téléphone ; le doigt posé dessus fait apparaître un pointeur laser au même endroit sur le PC, qui disparaît quand on lève le doigt. La clé du QR code est dans `.telecommande-key` (non commitée) : la supprimer pour en générer une nouvelle.
- Plan B : `export/soutenance-mi-parcours-secours.pdf` (une page par étape d'animation) et `export/demo.mp4`.

## Contenu

| Dossier | Rôle |
|---|---|
| `notes/` | `analyse.md` (analyse du code et de git), `plan.md` (plan minuté + grille du radar), `script_demo.md` (texte de la démo), `questions_jury.md` |
| `src/sections/` | **Les diapos + notes orateur**, un fichier par partie du sommaire (`00-ouverture` … `08-bilan`) |
| `src/components/` | Briques réutilisables : `Frame` (mise en page), `Card` (carte, `reveal` = apparaît au clic), `Hero`, `Media`, `BeforeAfterTable` |
| `src/` | `App.tsx` (config reveal.js + ordre des sections), `diagrams/` (SVG animés), `data/` (`chiffres.ts` sourcés, `sommaire.ts`, `contributions.ts`), `lib/` (helpers des notes) |
| `public/assets/` | `gif/` (4 GIF de l'application), `video/demo.mp4`, `maquettes/`, `captures/` |
| `export/` | PDF de secours, `diagrammes/` (chaque diagramme animé en GIF + MP4 pour PowerPoint / Google Slides) |
| `scripts/` | Playwright + ffmpeg : captures, export PDF, export des diagrammes, enregistrement de la démo |
| `sources/` | Dépôts clonés en lecture seule (IUT-Xpress d'origine, fork A, Syncadia) + maquette Claude Design |

## Régénérer les exports

```bash
npm run export:diagrammes   # serveur `npm run dev` lancé
npm run export:pdf          # serveur `npm run dev` lancé
cp .env.example .env        # identifiants de démo, jamais commités
IUTX_DIR=../IUT-Xpress npm run enregistrer:demo   # vidéo + GIF (voir notes/script_demo.md)
```

Prérequis : Chromium (`CHROMIUM_PATH` s'il n'est pas dans `/usr/bin/chromium`), ffmpeg, Python 3 + Pillow (PDF), Docker (démo).
