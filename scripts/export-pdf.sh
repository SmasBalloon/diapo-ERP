#!/usr/bin/env bash
# PDF de secours : une page par étape d'animation (captures Playwright assemblées).
# Prérequis : `npm run dev` lancé (http://localhost:5173), Python 3 + Pillow.
set -euo pipefail
cd "$(dirname "$0")/.."
URL="${1:-http://localhost:5173/}"
rm -rf export/etapes
node scripts/capture-etapes.mjs "$URL" export/etapes
python3 - <<'PY'
import glob
from PIL import Image
files = sorted(glob.glob('export/etapes/*.png'))
pages = [Image.open(f).convert('RGB') for f in files]
pages[0].save('export/soutenance-mi-parcours-secours.pdf', save_all=True, append_images=pages[1:], resolution=144)
print(f'export/soutenance-mi-parcours-secours.pdf : {len(pages)} pages')
PY
