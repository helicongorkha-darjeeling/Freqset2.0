// Policy pages (privacy, terms, refunds): the site's fonts and styles, the WhatsApp link and the year.
import '@fontsource-variable/inter';
import '@fontsource-variable/outfit';
import './styles.css';
import { waLink, prettyNumber } from './config.js';

const number = prettyNumber();
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = waLink('Hi Freqset!');
});
document.querySelectorAll('[data-wa-number]').forEach((el) => {
  if (number) el.textContent = 'WhatsApp ' + number;
});
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
