import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Relative asset paths, so the built site works at any URL (Vercel, a preview link or a sub-folder).
// Four pages: the home page and the three policy pages.
export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        terms: resolve(__dirname, 'terms.html'),
        refunds: resolve(__dirname, 'refunds.html')
      }
    }
  }
});
