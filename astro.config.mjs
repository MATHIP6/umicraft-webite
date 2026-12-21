import { defineConfig } from 'astro/config';

// Si le site est servi sur https://mathip6.github.io/umicraft/, lancer le build avec
// SITE_BASE=/umicraft/ et ne JAMAIS supprimer /channels/ (manifestes du launcher).
export default defineConfig({
  base: process.env.SITE_BASE ?? '/',
  build: { inlineStylesheets: 'auto' },
});
