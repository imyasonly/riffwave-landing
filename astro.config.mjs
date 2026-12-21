import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://riffwave.top',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
