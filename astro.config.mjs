import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://oshkoshsmiles.com',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false }
});
