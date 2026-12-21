# Umicraft website

The landing page of [Umicraft](https://github.com/MATHIP6/umicraft), an independent Minecraft 1.8 client written in Rust.

A static [Astro](https://astro.build) site with minimal JavaScript, in the client's violet theme. It is bilingual: English by default (`/`) and French (`/fr/`). Both languages are built from one page, `src/components/Page.astro`, and all copy lives in `src/i18n.ts`.

## Development

Requires Node 22 and pnpm 12 (pinned in `package.json`).

```
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # → dist/
pnpm preview    # serves dist/
```

## Data

- `src/data/benchmarks.json`: the FPS comparison.
  - `umicraft` and the machine fields are a real measurement from `docs/perf-log.md` in the umicraft repository.
  - `multiplier` is the factor the Umicraft bar shows over the visitor's FPS (×3). It is a claim, not a measurement yet: back it with a benchmark against other clients before relying on it.
  - `yoursMax` and `yoursDefault` set the range and starting point of the visitor's slider.
- `src/data/site.ts`: links (repository, Discord, release downloads) and the list of built-in mods.

## Deploying to GitHub Pages (mathip6.github.io/umicraft)

```
SITE_BASE=/umicraft/ pnpm build
```

**Never** delete or overwrite `/channels/` on the publishing branch: the launcher reads its update manifests (`channels/<channel>.json` and `.json.sig`) from there.

## Docker

A multi-stage image: an Astro build on Node 22 with pnpm, then the static files served by unprivileged nginx on port 8080. It enables gzip, caches `/_astro/` for a year, and sets security headers and a health check.

```
docker build -t umicraft-website .
docker run -d -p 8080:8080 umicraft-website
# served under a sub-path:
docker build --build-arg SITE_BASE=/umicraft/ -t umicraft-website .
```

## Screenshots

Every image in `public/img/` is an offscreen render of the Umicraft client. Two fixes on the umicraft branch `feat/offscreen-site-shots` are needed: the chat fades in offscreen captures, and `--hud-demo` accepts `--theme`.

- **Menus:** run `umicraft-client --hud-demo --hud-view <view> [--theme ember] --width 1920 --height 1080 --screenshot out.png`. The views used are `mods_list`, `mods`, `hud-editor`, `hud-editor-list` and `menu`.
- **In game** (`world`, `terrain`):
  1. Run a local Paper/Panda 1.8.8 server with `online-mode=false`, `view-distance: 12` in `spigot.yml`, seed `3927834`, and `time set 6000`.
  2. Fill a platform of barrier blocks, which are invisible in game, under the camera position.
  3. Start the client with `127.0.0.1 25600 --view-distance 12 --collect-secs 30 --width 1920 --height 1080 --screenshot out.png`.
  4. While it collects, run `tp umicraft 246.5 108 249.5 85 20` from the server console.

The original design spec is in `work/Umicraft-site-spec.md` (in French).

## License

Umicraft is licensed under MIT or Apache-2.0. Umicraft is not affiliated with Mojang Studios or Microsoft.
