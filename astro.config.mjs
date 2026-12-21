import { defineConfig } from 'astro/config';

// When served from https://mathip6.github.io/umicraft/, build with SITE_BASE=/umicraft/
// and NEVER delete /channels/ there: the launcher reads its update manifests from it.
export default defineConfig({
  base: process.env.SITE_BASE ?? '/',
  build: { inlineStylesheets: 'auto' },
});
