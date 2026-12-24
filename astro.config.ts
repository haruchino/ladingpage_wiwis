import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';

if (existsSync('.env')) process.loadEnvFile();

export default defineConfig({
  // El dominio .example es un marcador: define SITE_URL antes de publicar.
  site: process.env.SITE_URL || 'https://wiwis.example',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets', inlineStylesheets: 'never' },
  // Sin scripts incrustados, para que la CSP pueda exigir script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
});
