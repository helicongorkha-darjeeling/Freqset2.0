// Policy pages (privacy, terms, refunds): the site's fonts and styles, the WhatsApp link and the year.
import '@fontsource-variable/inter';
import '@fontsource-variable/outfit';
import './styles.css';
import { waLink, prettyNumber } from './config.js';
import { markOnline } from './wa.js';

markOnline();

const number = prettyNumber();
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = waLink('Hi Freqset!');
});
// "short" shows just the number (the dial says WhatsApp); the link still reads "WhatsApp" aloud.
document.querySelectorAll('[data-wa-number]').forEach((el) => {
  if (!number) return;
  if (el.dataset.waNumber === 'short') {
    el.textContent = number;
    const a = el.closest('a');
    if (a) a.setAttribute('aria-label', 'WhatsApp ' + number);
  } else {
    el.textContent = 'WhatsApp ' + number;
  }
});
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
