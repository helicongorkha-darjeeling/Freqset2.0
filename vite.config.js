import { defineConfig } from 'vite';

// Relative asset paths, so the built site works at any URL (Vercel, a preview link or a sub-folder).
export default defineConfig({
  base: './',
  build: {
    target: 'es2020'
  }
});
