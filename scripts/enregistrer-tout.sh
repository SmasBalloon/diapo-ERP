#!/usr/bin/env bash
# Rejoue tous les enregistrements de l'application (vidéo de démo + GIF) sur une base de démo NEUVE.
#
# - Crée/recrée un conteneur MariaDB séparé « erp_db_demo » sur le port 3307
#   (votre base de développement « erp_db » sur 3306 n'est PAS touchée).
# - Relance le back IUT-Xpress (profil dev, connexion test) avec DB_PORT=3307.
# - Lance le front s'il ne tourne pas, importe la MCCC fictive, enregistre la vidéo puis les GIF.
#
# Usage : IUTX_DIR=../IUT-Xpress ./scripts/enregistrer-tout.sh
# Prérequis : Docker démarré, Java 17, Node 20+, ffmpeg, Chromium (CHROMIUM_PATH si ailleurs que /usr/bin/chromium),
#             fichier .env rempli (voir .env.example).
set -euo pipefail

HERE="$(cd "$(dirname "$0")/.." && pwd)"
IUTX_DIR="$(cd "${IUTX_DIR:-$HERE/../IUT-Xpress}" && pwd)"
LOGS="$HERE/export/logs"; mkdir -p "$LOGS"
BACK_ENV="$IUTX_DIR/erp_back/.env"
val() { grep "^$1=" "$BACK_ENV" | cut -d= -f2- | tr -d '"'; }

echo "▶ Base de démo neuve (erp_db_demo, port 3307)"
docker rm -f erp_db_demo >/dev/null 2>&1 || true
if [[ "$(val DB_USERNAME)" == "root" ]]; then
  docker run -d --name erp_db_demo -p 3307:3306 -e MARIADB_ROOT_PASSWORD="$(val DB_PASSWORD)" -e MARIADB_DATABASE="$(val DB_NAME)" mariadb:11.4 >/dev/null
else
  docker run -d --name erp_db_demo -p 3307:3306 -e MARIADB_ROOT_PASSWORD=demo-root -e MARIADB_DATABASE="$(val DB_NAME)" \
    -e MARIADB_USER="$(val DB_USERNAME)" -e MARIADB_PASSWORD="$(val DB_PASSWORD)" mariadb:11.4 >/dev/null
fi
until docker exec erp_db_demo healthcheck.sh --connect >/dev/null 2>&1; do sleep 1; done

echo "▶ Back sur la base de démo"
for pid in $(ss -ltnp "sport = :8449" 2>/dev/null | grep -o 'pid=[0-9]*' | cut -d= -f2 | sort -u); do kill "$pid" 2>/dev/null || true; done
sleep 2
(cd "$IUTX_DIR/erp_back" && DB_PORT=3307 nohup ./gradlew bootRun --no-daemon > "$LOGS/back.log" 2>&1 &)
until grep -qE "Started .*Application|APPLICATION FAILED|BUILD FAILED" "$LOGS/back.log" 2>/dev/null; do sleep 2; done
grep -q "Started" "$LOGS/back.log" || { echo "Le back n'a pas démarré : voir $LOGS/back.log" >&2; exit 1; }

if ! ss -ltn "sport = :5174" | grep -q 5174; then
  echo "▶ Front"
  [[ -d "$IUTX_DIR/erp_front/node_modules" ]] || (cd "$IUTX_DIR/erp_front" && npm install)
  (cd "$IUTX_DIR/erp_front" && nohup npm run dev > "$LOGS/front.log" 2>&1 &)
  until grep -q "Local:" "$LOGS/front.log" 2>/dev/null; do sleep 1; done
fi

cd "$HERE"
echo "▶ Données de démo";  node scripts/preparer-donnees.mjs
echo "▶ Vidéo de démo";    node scripts/demo-video.mjs
echo "▶ GIF";              node scripts/gifs.mjs
rm -rf export/.webm
echo "✔ Terminé : public/assets/video/demo.mp4, public/assets/gif/*.gif"
echo "  Le back tourne toujours sur la base de démo (port 3307). Pour revenir à votre base : relancez start.sh."
