export const REPO = 'https://github.com/MATHIP6/umicraft';
export const REL = `${REPO}/releases/download/launcher`;
export const DISCORD = 'https://discord.gg/7EwBaNDag2';
export const links = {
  winExe: `${REL}/umicraft-launcher-windows-x86_64-setup.exe`,
  winZip: `${REL}/umicraft-launcher-windows-x86_64.zip`,
  linuxZip: `${REL}/umicraft-launcher-linux-x86_64.zip`,
  flatpak: `${REL}/umicraft-launcher-linux-x86_64.flatpak`,
};

// Source : crates/umicraft-builtin-mods/src/mods/
export const mods = [
  ['Keystrokes', 'HUD'], ['CPS', 'HUD'], ['FPS', 'HUD'], ['Ping', 'HUD'],
  ['Coordinates', 'HUD'], ['Direction HUD', 'HUD'], ['Armor Status', 'HUD'], ['Potion Effects', 'HUD'],
  ['Combo Counter', 'PvP'], ['Toggle Sprint', 'PvP'], ['Legacy Animations', 'PvP'], ['No Hurt Cam', 'PvP'],
  ['Zoom', 'Confort'], ['Fullbright', 'Confort'],
  ['Motion Blur', 'Visuel'], ['Skin Layers 3D', 'Visuel'], ['Capes', 'Visuel'], ['HUD Style', 'Visuel'],
  ['Scoreboard', 'Interface'], ['Better F3', 'Interface'], ['WorldEdit CUI', 'Build'],
] as const;

// Mesures réelles : docs/perf-log.md (bench-flight, GTX 1660, rayon 16, 30/11/2026).
export const bench = { umicraft: 842.5, label: 'GTX 1660 · distance de rendu 16 · 1280×720' };
