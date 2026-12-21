# Umicraft — site vitrine

Site statique Astro (JS minimal), thème violet du client. Bilingue : anglais par défaut (`/`), français (`/fr/`). Les textes sont dans `src/i18n.ts`, la page dans `src/components/Page.astro`.

```
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # → dist/
```

## Déploiement sur GitHub Pages (mathip6.github.io/umicraft)

```
SITE_BASE=/umicraft/ pnpm build
```

Ne **jamais** supprimer ni écraser `/channels/` sur la branche de publication : le launcher y lit ses manifestes.

## Données

- `src/data/benchmarks.json` — FPS d'Umicraft (mesure réelle de `docs/perf-log.md`). Aucun concurrent n'est chiffré : le visiteur compare avec ses propres FPS.
- `src/data/site.ts` — liens, liste des mods.

## Captures

Toutes les images de `public/img/` sont des rendus offscreen du client Umicraft (branche `feat/offscreen-site-shots` du dépôt umicraft : fondu du chat dans l'offscreen et option `--theme`).

- Menus : `umicraft-client --hud-demo --hud-view <vue> [--theme ember] --width 1920 --height 1080 --screenshot out.png` (`mods_list`, `mods`, `hud-editor`, `hud-editor-list`, `menu`).
- En jeu (`world`, `terrain`) : serveur Paper/Panda 1.8.8 local, `online-mode=false`, `view-distance: 12` dans `spigot.yml`, seed `3927834`, `time set 6000`. Une plateforme en blocs barrière (invisibles) sous le joueur, puis `tp umicraft 246.5 108 249.5 85 20` pendant que le client tourne avec `127.0.0.1 25600 --view-distance 12 --collect-secs 30 --width 1920 --height 1080 --screenshot out.png`.

L'ancienne spec est dans `work/Umicraft-site-spec.md`.

## Docker

Image multi-étapes : build Astro (Node 22 + pnpm), puis nginx non-root sur le port 8080 (gzip, cache long sur `/_astro/`, en-têtes de sécurité, healthcheck).

```
docker build -t umicraft-website .
docker run -d -p 8080:8080 umicraft-website
# servi sous un sous-chemin :
docker build --build-arg SITE_BASE=/umicraft/ -t umicraft-website .
```
