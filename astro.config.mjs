import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mikryukoff.github.io',
  base: '/portfolio',
  output: 'static',
  trailingSlash: 'always',
});
