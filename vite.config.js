import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { priceList, priceText } from './src/price.js';

// Fills {{price:name}} in the pages from the prices in src/config.js, so the numbers are in the
// HTML itself (for search engines and link previews) and config.js stays the only place to edit.
function fillPrices() {
  return {
    name: 'freqset-prices',
    transformIndexHtml(html) {
      const list = priceList();
      return html.replace(/\{\{price:(\w+)\}\}/g, (token, name) => {
        if (!(name in list)) throw new Error('Unknown price in HTML: ' + token);
        return priceText(list[name]);
      });
    }
  };
}

// Relative asset paths, so the built site works at any URL (Vercel, a preview link or a sub-folder).
// Four pages: the home page and the three policy pages.
export default defineConfig({
  base: './',
  plugins: [fillPrices()],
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
