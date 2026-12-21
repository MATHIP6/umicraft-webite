# Umicraft — site vitrine

Site statique Astro (une page, JS minimal). Thème violet du client.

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

`public/img/*.webp` : rendus offscreen du client (`umicraft-client --hud-demo --hud-view mods_list|mods|hud-editor|hud-editor-list|options-amethyst|options-ember --width 1920 --height 1080 --screenshot …`) et deux captures réelles (`lobby`, `f3`). L'ancienne spec est dans `work/Umicraft-site-spec.md`.
