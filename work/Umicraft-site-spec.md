# Umicraft — Spécification du site vitrine

Ce document décrit précisément le site vitrine d'Umicraft pour qu'un agent de code puisse l'implémenter. Il suit la maquette validée (canvas « Umicraft — Site »). **Reproduire la maquette fidèlement : mêmes textes, mêmes couleurs, mêmes espacements.** Ne pas ajouter de sections, d'animations décoratives, de dégradés, d'emojis ni de contenu inventé.

---

## 1. Contexte produit

- **Umicraft** : client indépendant pour Minecraft: Java Edition 1.8.x (protocole 47), écrit de zéro en Rust, rendu avec wgpu. Objectif : des performances bien supérieures aux clients traditionnels (Lunar…).
- Dépôt : https://github.com/MATHIP6/umicraft
- Licence : MIT ou Apache-2.0.
- Statut : alpha, en développement actif.
- Langue du site : **français** (`<html lang="fr">`).

---

## 2. Stack et livrable

- Site **statique**, une seule page (`index.html`), sans backend.
- Recommandé : **Astro** (ou HTML + CSS purs). Pas de framework UI lourd, pas de bibliothèque de composants, pas de Tailwind obligatoire (autorisé si l'agent préfère, à condition de respecter exactement les valeurs ci-dessous).
- JavaScript minimal : seulement le sélecteur de canal (section Téléchargement). Le site doit fonctionner entièrement sans JS (le sélecteur reste sur « Stable »).
- Déployable sur GitHub Pages / Netlify / Vercel.
- **Attention GitHub Pages** : le launcher lit déjà ses manifestes sur `https://mathip6.github.io/umicraft/channels/<canal>.json` (+ `.json.sig`). Si le site est déployé sur ce même GitHub Pages, il ne doit **jamais** écraser ni supprimer le dossier `/channels/` : le build doit le conserver tel quel, sinon les mises à jour du launcher cassent. Le site est alors servi sous `/umicraft/` : configurer le chemin de base (`base: '/umicraft/'` dans Astro).
- Lighthouse visé : ≥ 95 en Performance, Accessibilité, Bonnes pratiques, SEO.
- Ce site promeut un client « performance » : il doit être **léger** (images en AVIF/WebP avec fallback, `loading="lazy"` sauf l'image du hero, dimensions `width`/`height` renseignées pour éviter le CLS).

Arborescence suggérée :

```
/public
  /img
    logo.png
    lobby.jpg
    mods-menu.jpg
    mods-button-hud.jpg
    hud-editor.png
    title-screen.jpg
  favicon.png
/src
  index.astro (ou index.html)
  styles.css
```

---

## 3. Assets

| Fichier | Contenu | Source | Dimensions d'origine |
|---|---|---|---|
| `logo.png` | Silhouette blanche (tête de fille, cheveux courts) sur fond transparent | `docs/assets/logo.png` du dépôt, recadré sur la zone utile `(140,190)–(1132,1081)` | 1272×1272 (avant recadrage) |
| `lobby.jpg` | Capture en jeu : lobby d'un serveur practice, scoreboard, chat, hotbar | Capture fournie par le mainteneur | 1914×1191 |
| `mods-menu.jpg` | Menu « All mods » du client (cartes FPS, Better F3, Coordinates, CPS, Ping, Keystrokes) | Capture fournie | 1685×1001 |
| `mods-button-hud.jpg` | Bouton « MODS » par-dessus le jeu, widget Keystrokes sélectionné | Capture fournie | 1884×1161 |
| `hud-editor.png` | Éditeur de HUD (liste des widgets, presets Default / PvP / Minimal) | `reports/hud_editor_list.png` du dépôt | 1280×720 |
| `title-screen.jpg` | Écran titre : logo, « UMICRAFT », boutons Play / Options | Capture fournie | 1856×988 |

- Favicon : générer depuis `logo.png` (32×32 et 180×180 pour `apple-touch-icon`), sur fond `#0B0D11` pour rester lisible.
- Image Open Graph : `lobby.jpg` recadrée en 1200×630.
- **Aucun asset Mojang** ne doit être ajouté au dépôt du site (règle clean-room du projet). Les captures d'écran du client sont acceptées.

---

## 4. Design tokens

### Couleurs

```css
:root {
  --bg:            #0B0D11; /* fond de page */
  --surface:       #0E1116; /* cartes de téléchargement */
  --surface-2:     #11141A; /* fond derrière les images, survol des lignes */
  --line:          #1F242D; /* bordures et séparateurs principaux */
  --line-soft:     #1A1E26; /* séparateurs nav / footer, piste des barres */
  --line-strong:   #262C36; /* bordures des boutons secondaires et de la pastille */
  --line-btn:      #2C3340; /* bordure des boutons secondaires de téléchargement */

  --text:          #ECEEF2; /* texte principal */
  --text-2:        #C9CED7; /* texte secondaire fort (listes, boutons secondaires) */
  --muted:         #9AA3B2; /* paragraphes */
  --muted-2:       #8F98A8; /* légendes, étiquettes mono */
  --dim:           #7C8696; /* méta, flèches, catégories des mods */

  --accent:        #8DB8FF; /* bleu « umi » (mer) : unique accent */
  --accent-bg:     #1A2333; /* fond de l'étiquette ALPHA */
  --bar-muted:     #4A5263; /* barres des concurrents */

  --warn:          #F2B45A; /* icône d'avertissement */
  --warn-title:    #F5D7A8;
  --warn-text:     #B9AE9C;
  --warn-bg:       #14120E;
  --warn-border:   #3A2F1C;
}
```

> Note : l'interface du client utilise un accent **violet**. Le site est en bleu pour l'instant. Si le mainteneur demande d'aligner le site sur le client, remplacer seulement `--accent` et `--accent-bg` (garder un contraste ≥ 4.5:1 sur `--bg`).

### Typographie

- Polices Google Fonts : **Geist** (400, 500, 600, 700) et **Geist Mono** (400, 500).
  `https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap`
  (Option : auto-héberger les fichiers woff2 pour la performance.)
- Repli : `ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif` et `ui-monospace, SFMono-Regular, Menlo, monospace`.
- `-webkit-font-smoothing: antialiased`.

| Rôle | Taille | Graisse | Interligne | Interlettrage | Couleur |
|---|---|---|---|---|---|
| H1 hero | `clamp(48px, 7.2vw, 104px)` | 600 | 0.98 | -0.045em | `--text` |
| H2 section | `clamp(36px, 4.4vw, 56px)` | 600 | 1.04 | -0.035em | `--text` |
| H2 téléchargement | `clamp(40px, 5.6vw, 72px)` | 600 | 1 | -0.04em | `--text` |
| H2 open source | 36px | 600 | 1.1 | -0.03em | `--text` |
| H3 comparaison | 22px | 600 | — | -0.02em | `--text` |
| H3 piliers | 20px | 600 | — | -0.015em | `--text` |
| Chiffre clé | 48px | 600 | — | -0.04em | `--text` |
| Lead hero | 20px | 400 | 1.55 | — | `--muted` |
| Paragraphe section | 17px | 400 | 1.65 | — | `--muted` |
| Texte carte | 15px | 400 | 1.6 | — | `--muted` |
| Étiquette mono (eyebrow) | 13px, Geist Mono, MAJUSCULES | 400 | — | 0.08em | `--accent` (sections) / `--muted-2` (hero) |
| Légende | 13–14px | 400 | 1.5 | — | `--muted-2` |

Titres : `text-wrap: balance`. Paragraphes : `text-wrap: pretty`.

### Espacements et formes

- Conteneur : `max-width: 1200px; margin: 0 auto; padding-inline: 32px` (20px sous 640px).
- Espace entre sections : `padding-top: 160px` (120px pour l'avertissement et le footer). Sous 768px : diviser par ~1.6 (100px / 80px).
- Rayons : 14px (cartes, images), 10px (gros boutons, sélecteur), 9px (boutons des cartes de téléchargement), 8px (boutons de la nav), 7px (segments), 999px (pastilles).
- Bordures : toujours 1px pleines. Pas d'ombres portées.
- Icônes : SVG en trait, 24×24, `stroke-width: 1.6`, `stroke-linecap/linejoin: round`, couleur `--accent`. Décoratives : `aria-hidden="true"`.

### Interactions

- Liens de nav (`.lnk`) : `--muted` → `--text` au survol.
- Bouton principal : fond `--text`, texte `--bg`, graisse 600 → fond `#FFFFFF` au survol.
- Bouton secondaire : bordure `--line-strong`, texte `--text-2` → bordure `#3A4352`, texte `--text` au survol.
- Liens d'accent : `--accent`.
- Lignes de la liste communauté : fond `--surface-2` au survol.
- `:focus-visible` : contour 2px `--accent`, `outline-offset: 3px`, sur tous les éléments interactifs.
- Transitions : 150ms sur `color`, `background-color`, `border-color` uniquement. Désactivées sous `prefers-reduced-motion: reduce`.
- Défilement doux vers les ancres (`scroll-behavior: smooth`, désactivé sous reduced-motion) et `scroll-margin-top: 24px` sur les sections.

---

## 5. Structure de la page

Ordre exact :

1. Header / navigation
2. Hero
3. Performances (`#perf`)
4. Trois piliers
5. Mods intégrés (`#mods`)
6. Avertissement anti-cheat
7. Téléchargement (`#download`)
8. Open source / communauté
9. Footer

Utiliser les balises sémantiques : `<header>`, `<nav aria-label="Navigation principale">`, `<main>`, `<section>`, `<footer>`, `<figure>`/`<figcaption>`.

---

### 5.1 Header / navigation

- Bordure basse 1px `--line-soft`. Hauteur min. 72px, contenu centré verticalement, `justify-content: space-between`, `flex-wrap: wrap`, `gap: 16px`.
- **Gauche** : logo 28×28 (`alt=""`) + « Umicraft » (17px, 600, -0.01em), gap 12px, lien vers `#top`.
- **Centre** : liens 14px, gap 28px, classe `.lnk` :
  - Performances → `#perf`
  - Mods → `#mods`
  - Roadmap → `https://github.com/MATHIP6/umicraft/blob/main/ROADMAP.md`
  - Docs → `https://github.com/MATHIP6/umicraft/tree/main/docs`
  - Discord → `https://discord.gg/7EwBaNDag2`
- **Droite** (gap 10px) :
  - Bouton secondaire 40px de haut, padding 0 14px, 14px : icône `</>` (16px, chevrons) + « GitHub » → `https://github.com/MATHIP6/umicraft`
  - Bouton principal 40px, padding 0 16px, 14px 600 : « Télécharger » → `#download`
- **Mobile (< 768px)** : masquer les liens du centre derrière un bouton menu (`aria-label="Menu"`, `aria-expanded`), panneau déroulant plein largeur, fond `--bg`. Garder le bouton « Télécharger » visible.

### 5.2 Hero

- `padding-top: 112px`. Colonne alignée à gauche, `gap: 28px`.
- **Pastille** (lien → ROADMAP.md) : bordure `--line-strong`, rayon 999px, padding `6px 12px 6px 8px`, 13px `--text-2`, gap 10px. Contient :
  - étiquette `ALPHA` : Geist Mono 11px, 0.04em, fond `--accent-bg`, texte `--accent`, hauteur 20px, padding 0 8px, rayon 999px ;
  - texte : « En développement actif. Pas encore prêt pour jouer au quotidien. » ;
  - flèche « → » en `--dim` (`aria-hidden`).
- **Eyebrow** (mono, `--muted-2`) : « Minecraft: Java Edition 1.8 · Protocole 47 · Écrit en Rust »
- **H1** (max-width 1000px), retour à la ligne forcé : « Minecraft 1.8,<br>sans la JVM. »
- **Lead** (max-width 620px) : « Umicraft est un client 1.8 indépendant, écrit de zéro en Rust et rendu avec wgpu. Le comportement du client vanilla, avec un moteur pensé pour tenir des milliers d'images par seconde. »
- **Boutons** (gap 12px, `padding-top: 8px`, hauteur 52px, padding 0 22px, 16px, rayon 10px) :
  - principal : icône téléchargement 18px + « Télécharger pour Windows » → `https://github.com/MATHIP6/umicraft/releases/download/launcher/umicraft-launcher-windows-x86_64-setup.exe`
  - secondaire : « Voir le code source » → dépôt GitHub
  - Bonus : détecter l'OS en JS ; sous Linux, le bouton principal devient « Télécharger pour Linux » (lien .zip). Sans JS, garder Windows.
- **Ligne sous les boutons** (14px `--dim`) : « Aussi pour Linux, en .zip et en Flatpak. Gratuit, open source. » — « .zip » et « Flatpak » sont des liens soulignés (`text-underline-offset: 3px`) vers `#download`.
- **Image hero** : `margin-top: 72px`, `lobby.jpg`, pleine largeur du conteneur, `aspect-ratio: 16 / 10`, `object-fit: cover`, rayon 14px, bordure `--line`, fond `--surface-2`. Chargement prioritaire (`fetchpriority="high"`, pas de lazy).
  `alt` : « Umicraft en jeu dans le lobby d'un serveur practice, avec le scoreboard, le chat et la barre d'inventaire »

### 5.3 Performances (`id="perf"`)

- Bloc texte (max-width 720px, gap 20px) :
  - Eyebrow : « Performances »
  - H2 : « Chaque milliseconde est mesurée. »
  - Paragraphe : « Pas de machine virtuelle, pas de ramasse-miettes. Les chunks sont décodés et maillés sur des threads dédiés, le terrain caché derrière les grottes n'est jamais dessiné, et les chemins critiques n'ont plus aucun verrou. Chaque optimisation arrive avec ses chiffres avant / après. »
  - Lien accent 15px : « Lire le journal de performances → » → `https://github.com/MATHIP6/umicraft/blob/main/docs/perf-log.md`
- **Chiffres clés** : `margin-top: 72px`, bordure haute `--line`, grille `repeat(auto-fit, minmax(min(240px, 100%), 1fr))`. Chaque cellule : `padding: 32px 32px 0 0`, gap 8px, chiffre 48px + légende 15px `--muted` :
  1. « 0,45 ms » — « par image en moyenne sur la scène de bench »
  2. « 2,95× » — « plus rapide pour décoder une section de chunk après la passe mémoire »
  3. « 0 » — « Mutex dans les chemins critiques du jeu et du mailleur »
  (Chiffres réels tirés de `docs/perf-log.md`, mesures du 10/11/2026.)
- **Comparaison** : `margin-top: 96px`, carte bordure `--line`, rayon 14px, padding 36px, gap 28px.
  - En-tête (flex, `space-between`, wrap) : H3 « Face aux autres clients 1.8 » + méta 14px `--muted-2` « Même machine, même monde, même distance de vue · FPS moyen ».
  - 3 lignes (gap 18px), grille `120px minmax(0,1fr) 110px`, gap 20px :
    - « Umicraft » (600) — barre pleine `--accent` — valeur
    - « Lunar Client » (`--text-2`) — barre `--bar-muted` — valeur
    - « Vanilla 1.8.9 » (`--text-2`) — barre `--bar-muted` — valeur
    - Piste : hauteur 10px, rayon 5px, fond `--line-soft`. Valeurs en Geist Mono 14px, alignées à droite.
  - Note 13px `--muted-2` sous les barres.
  - **Les valeurs ne sont pas encore mesurées.** Les mettre dans un fichier de données (`src/data/benchmarks.json`) :
    ```json
    {
      "config": "[CPU] · [GPU] · [résolution]",
      "results": [
        { "name": "Umicraft", "fps": null },
        { "name": "Lunar Client", "fps": null },
        { "name": "Vanilla 1.8.9", "fps": null }
      ]
    }
    ```
    Largeur de chaque barre = `fps / max(fps) × 100 %`. Tant qu'une valeur est `null`, afficher « [FPS] » et une barre vide. Ne jamais inventer de chiffres.
  - Accessibilité : rendre chaque barre comme `<meter>` ou ajouter un texte lisible par les lecteurs d'écran (« Lunar Client : X FPS »).
  - Mobile : grille `90px minmax(0,1fr) 70px`.

### 5.4 Trois piliers

- Grille `repeat(auto-fit, minmax(min(320px, 100%), 1fr))`, `gap: 1px` sur fond `--line` (filets de séparation), bordure `--line`, rayon 14px, `overflow: hidden`. Chaque cellule : fond `--bg`, padding 36px, gap 14px, icône + H3 + texte.
  1. Icône écran — « Natif, partout » — « Un binaire Rust, rendu par wgpu : DirectX 12 sur Windows, Vulkan sur Linux, Metal sur macOS. Rien à installer à côté. »
  2. Icône lignes — « Fidèle au vanilla » — « Paquets, timings, physique et mouvements sont comparés au client 1.8.8 sur un vrai serveur Paper, scénario par scénario. »
  3. Icône bouclier coché — « Clean-room » — « Aucun asset Mojang dans le dépôt. Le launcher télécharge les fichiers officiels 1.8.8 sur ta machine et les vérifie par SHA-1. »

### 5.5 Mods intégrés (`id="mods"`)

- Bloc texte (max-width 720px, gap 20px) :
  - Eyebrow : « Mods intégrés »
  - H2 : « Tout ce qu'il faut pour le PvP, déjà dedans. »
  - Paragraphe : « Active un mod, place ses widgets à la souris dans l'éditeur de HUD, choisis un preset et sauvegarde. Les mods font partie du client : rien à télécharger, rien à mettre à jour séparément. »
- **Image principale** : `mods-menu.jpg`, `margin-top: 56px`, `aspect-ratio: 1685 / 1001`, cover, rayon 14px, bordure `--line`.
  `alt` : « Le menu des mods d'Umicraft : catégories HUD, Gameplay et Visual, et des cartes FPS, Better F3, Coordinates, CPS, Ping et Keystrokes avec leurs interrupteurs »
- **Deux images** : `margin-top: 16px`, grille `repeat(auto-fit, minmax(min(420px, 100%), 1fr))`, gap 16px. Chaque `<figure>` (gap 12px) : image `aspect-ratio: 16 / 10`, cover, rayon 14px, bordure ; `<figcaption>` 14px `--muted-2`.
  1. `mods-button-hud.jpg` — alt « Le bouton Mods par-dessus le jeu, avec le widget Keystrokes en cours de redimensionnement » — légende « Right Shift ouvre les mods, sans quitter la partie. »
  2. `hud-editor.png` — alt « L'éditeur de HUD : widgets FPS, Coordinates, CPS et Ping, et les presets Default, PvP et Minimal » — légende « L'éditeur de HUD : grille, presets, annuler et rétablir. »
- **Liste des 21 mods** : `margin-top: 48px`, grille `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`, `column-gap: 32px`, 15px. Chaque ligne : flex `space-between`, padding 14px 0, bordure haute `--line`, nom à gauche (`--text`), catégorie à droite (`--dim`). Générer depuis un tableau de données, 3 colonnes de 7, dans cet ordre :

  | Mod | Catégorie |
  |---|---|
  | Keystrokes | HUD |
  | CPS | HUD |
  | FPS | HUD |
  | Ping | HUD |
  | Coordinates | HUD |
  | Direction HUD | HUD |
  | Armor Status | HUD |
  | Potion Effects | HUD |
  | Combo Counter | PvP |
  | Toggle Sprint | PvP |
  | Legacy Animations | PvP |
  | No Hurt Cam | PvP |
  | Zoom | Confort |
  | Fullbright | Confort |
  | Motion Blur | Visuel |
  | Skin Layers 3D | Visuel |
  | Capes | Visuel |
  | HUD Style | Visuel |
  | Scoreboard | Interface |
  | Better F3 | Interface |
  | WorldEdit CUI | Build |

  (Source : `crates/umicraft-builtin-mods/src/mods/`.) Utiliser une vraie liste `<ul>` pour l'accessibilité.

### 5.6 Avertissement anti-cheat

- Section `padding-top: 120px`. Bloc `role="note"` : flex wrap, gap `16px 24px`, padding `24px 28px`, bordure `--warn-border`, fond `--warn-bg`, rayon 14px.
- Icône triangle d'avertissement 22px, trait `--warn` 1.8.
- Titre 15px 600 `--warn-title` : « Pas encore pour les gros serveurs publics »
- Texte 15px / 1.6 `--warn-text` : « Paquets, timings et mouvements sont aussi proches du vanilla que possible, mais pas encore identiques : un anti-cheat peut te kick ou te bannir. Joue sur ton propre serveur, ou là où tu as la permission. »

### 5.7 Téléchargement (`id="download"`)

- Bloc centré (gap 20px, `text-align: center`) :
  - Image `title-screen.jpg` : largeur 100 %, `max-width: 880px`, `aspect-ratio: 1856 / 988`, cover, rayon 14px, bordure `--line`, `margin-bottom: 36px`. alt « L'écran titre d'Umicraft, avec le logo et les boutons Play et Options »
  - H2 : « Télécharge le launcher. »
  - Paragraphe (max-width 560px) : « Il installe Umicraft, le garde à jour sur le canal que tu choisis et récupère les assets officiels 1.8.8 au premier lancement. »
  - **Sélecteur de canal** (`role="group" aria-label="Canal de mise à jour"`) : conteneur inline-flex, padding 4px, gap 4px, bordure `--line`, rayon 10px. Trois `<button aria-pressed>` de 36px, padding 0 16px, 14px, rayon 7px : « Stable » (actif : fond `--line-soft`, texte `--text`, 500), « Bêta », « Nightly » (inactifs : transparents, `--muted`).
    Comportement : met à jour `aria-pressed` et un texte d'aide sous les cartes (« Le canal se choisit dans le launcher après l'installation. »). Les fichiers téléchargés sont les mêmes pour les trois canaux (le canal est un réglage du launcher, cf. `docs/launcher.md`). Ne pas inventer d'URL par canal.
- **Cartes** : `margin-top: 48px`, grille `repeat(auto-fit, minmax(min(300px, 100%), 1fr))`, gap 16px. Chaque carte : flex colonne, gap 20px, padding 28px, bordure `--line`, rayon 14px, fond `--surface` ; nom 18px 600 ; méta Geist Mono 13px `--muted-2` ; description 14px / 1.6 `--muted` (`flex: 1` pour aligner les boutons en bas) ; boutons 44px de haut, padding 0 18px, 15px 600, rayon 9px.
  1. **Windows** — « x86_64 · installateur .exe » — « S'installe pour ton utilisateur, sans droits administrateur. Pas encore signé : SmartScreen demandera une confirmation. »
     - Bouton principal « Télécharger » → `https://github.com/MATHIP6/umicraft/releases/download/launcher/umicraft-launcher-windows-x86_64-setup.exe`
     - Lien `.lnk` « Version .zip » → `https://github.com/MATHIP6/umicraft/releases/download/launcher/umicraft-launcher-windows-x86_64.zip`
  2. **Linux** — « x86_64 · archive .zip » — « Décompresse, lance `./install.sh`. Sans root, avec une entrée « Umicraft » dans le menu des applications. »
     - Bouton secondaire (bordure `--line-btn`, texte `--text`) « Télécharger » → `https://github.com/MATHIP6/umicraft/releases/download/launcher/umicraft-launcher-linux-x86_64.zip`
  3. **Linux · Flatpak** — « x86_64 · .flatpak » — « Installe avec `flatpak install --user`. Pour mettre à jour, installe le nouveau fichier. »
     - Bouton secondaire « Télécharger » → `https://github.com/MATHIP6/umicraft/releases/download/launcher/umicraft-launcher-linux-x86_64.flatpak`
  - `<code>` dans les descriptions : Geist Mono, couleur `--text-2`.
- **Bandeau « Depuis les sources »** : `margin-top: 16px`, flex `space-between` wrap, gap 16px, padding `20px 28px`, bordure `--line`, rayon 14px. Gauche : « Depuis les sources » (15px `--text-2`). Droite : `cargo run --release -p umicraft-client` en Geist Mono 14px `--accent`, `white-space: nowrap`, `overflow-x: auto`. Ajouter un bouton « Copier » (`aria-label="Copier la commande"`) qui copie la commande dans le presse-papier et affiche brièvement « Copié ».
- Pas de carte macOS : aucun launcher macOS n'est publié.

### 5.8 Open source / communauté

- Section avec bordure haute `--line` et `padding-top: 48px` interne. Grille `repeat(auto-fit, minmax(min(440px, 100%), 1fr))`, gap 48px.
- Gauche : H2 « Open source, sous MIT ou Apache-2.0. » + paragraphe 16px (max-width 480px) « Rapports de bugs, idées, pull requests : tout est bienvenu. Les tâches ouvertes sont décrites dans les issues, avec leurs critères d'acceptation. »
- Droite : liste de liens 16px, chaque ligne flex `space-between`, padding `18px 4px`, bordure haute `--line` (la dernière a aussi une bordure basse), flèche « ↗ » `--dim` à droite, survol fond `--surface-2` :
  - « Rejoindre le Discord » → `https://discord.gg/7EwBaNDag2`
  - « Code source sur GitHub » → `https://github.com/MATHIP6/umicraft`
  - « Trouver une issue où contribuer » → `https://github.com/MATHIP6/umicraft/issues`
  - « Décisions d'architecture » → `https://github.com/MATHIP6/umicraft/blob/main/docs/decisions`
- Les liens externes ouvrent dans le même onglet (pas de `target="_blank"` imposé) ; si `target="_blank"` est utilisé, ajouter `rel="noopener"`.

### 5.9 Footer

- `padding: 120px 32px 56px`. Ligne flex `space-between` wrap, gap 20px, `padding-top: 28px`, bordure haute `--line-soft`.
- Gauche : logo 20×20 + « Umicraft » (14px 600).
- Droite : 13px `--dim` : « Umicraft n'est pas affilié à Mojang Studios ni à Microsoft. »

---

## 6. Responsive

Points de rupture : 1200px (conteneur), 768px (tablette), 480px (mobile).

- Toutes les grilles utilisent `repeat(auto-fit, minmax(min(Npx, 100%), 1fr))` et passent naturellement à une colonne.
- Le H1 et les H2 utilisent `clamp()` : vérifier qu'aucun mot ne déborde à 360px de large.
- Les boutons du hero passent en pleine largeur sous 480px.
- Les images gardent leur `aspect-ratio` ; aucune ne doit être recadrée au point de perdre le sujet (pour `lobby.jpg`, `object-position: center 40%`).
- Tester à 360, 390, 768, 1024, 1280 et 1440px.

---

## 7. Accessibilité

- Contraste ≥ 4.5:1 pour tout texte (les couleurs ci-dessus le respectent sur `--bg`).
- Un seul `<h1>`. Hiérarchie de titres sans saut.
- Toutes les images de contenu ont un `alt` descriptif (fournis ci-dessus) ; le logo décoratif a `alt=""` quand le nom « Umicraft » est écrit à côté.
- Cibles tactiles ≥ 44×44px.
- Lien d'évitement « Aller au contenu » en haut de page, visible au focus.
- Navigation complète au clavier, focus visible.
- Respecter `prefers-reduced-motion`.

---

## 8. SEO et métadonnées

```html
<title>Umicraft — Client Minecraft 1.8 écrit en Rust</title>
<meta name="description" content="Umicraft est un client Minecraft 1.8 indépendant, écrit en Rust et rendu avec wgpu, pensé pour la performance. Gratuit et open source.">
<meta name="theme-color" content="#0B0D11">
<meta property="og:title" content="Umicraft — Minecraft 1.8, sans la JVM.">
<meta property="og:description" content="Un client 1.8 indépendant, écrit de zéro en Rust. Gratuit et open source.">
<meta property="og:image" content="/img/og.jpg">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png">
```

`color-scheme: dark` sur `:root`.

---

## 9. À ne pas faire

- Pas de dégradés de fond, de halos lumineux, de glassmorphism, d'ombres portées colorées.
- Pas d'emojis.
- Pas de cartes avec bordure gauche colorée.
- Pas de carrousel, de compteur animé ni d'animation au défilement.
- Pas de chiffres de performance inventés : seules les valeurs de la section 5.3 (issues de `docs/perf-log.md`) et celles de `benchmarks.json` remplies par le mainteneur.
- Pas de témoignages, de logos de partenaires ou de nombre d'utilisateurs inventés.
- Pas d'asset Mojang (textures, sons, polices, logo Minecraft).
- Ne pas présenter le client comme prêt pour un usage quotidien : la pastille ALPHA et l'avertissement anti-cheat sont obligatoires.

---

## 10. Critères d'acceptation

- [ ] Les 9 sections sont présentes, dans l'ordre, avec les textes exacts de ce document.
- [ ] Les couleurs, tailles et rayons correspondent aux tokens.
- [ ] Les 6 images sont présentes, optimisées (WebP/AVIF), avec `width`/`height` et `alt`.
- [ ] Tous les liens de téléchargement pointent vers les URL GitHub Releases listées.
- [ ] La comparaison FPS est alimentée par `benchmarks.json` et affiche « [FPS] » tant que les valeurs sont `null`.
- [ ] Le sélecteur de canal et le bouton « Copier » fonctionnent ; la page reste utilisable sans JS.
- [ ] Mise en page correcte de 360px à 1440px, sans défilement horizontal.
- [ ] Lighthouse ≥ 95 sur les quatre catégories.
- [ ] Navigation au clavier complète, focus visible, reduced-motion respecté.
