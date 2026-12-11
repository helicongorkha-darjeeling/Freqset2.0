import '@fontsource-variable/inter';
import '@fontsource-variable/outfit';
import '@fontsource/hind/400.css';
import '@fontsource/hind/500.css';
import '@fontsource/hind/600.css';
import '@fontsource/hind/700.css';
import '@fontsource/hind-siliguri/400.css';
import '@fontsource/hind-siliguri/500.css';
import '@fontsource/hind-siliguri/600.css';
import '@fontsource/hind-siliguri/700.css';
import 'lenis/dist/lenis.css';
import './styles.css';

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LANG_CODES, PAGE } from './i18n.js';
import { CONFIG, waLink, prettyNumber } from './config.js';
import { priceList, priceText } from './price.js';
import { createBooker } from './booker.js';
import { createTracker } from './tracker.js';
import { initStory } from './story.js';
import { markOnline } from './wa.js';

gsap.registerPlugin(ScrollTrigger);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scrolling, kept in step with GSAP so the scroll story stays locked to the page.
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Same-page links scroll smoothly and move keyboard focus to where they land.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  const target = id.length > 1 ? document.querySelector(id) : null;
  if (!target) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(target, { offset: -12 });
  else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});

// Language: the visitor's last choice, else their phone or browser language, else English.
const stored = (() => {
  try {
    return localStorage.getItem('freqset-lang');
  } catch (e) {
    return null;
  }
})();
const detect = () => {
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  for (const l of list) {
    const code = String(l).slice(0, 2).toLowerCase();
    if (code === 'hi' || code === 'bn' || code === 'ne') return code;
  }
  return 'en';
};
let lang = LANG_CODES.includes(stored) ? stored : detect();

const booker = createBooker(document.querySelector('[data-booker]'), lang);
const tracker = createTracker({
  list: document.querySelector('[data-stages]'),
  phone: document.querySelector('[data-phone]'),
  play: document.querySelector('[data-play]')
});

function applyLang(l) {
  lang = l;
  const t = PAGE[l];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = t[el.dataset.i18n];
    if (v) el.textContent = v.replace('{from}', priceText(priceList().from));
  });
  document.querySelectorAll('[data-i18n-scope]').forEach((el) => el.setAttribute('lang', l));
  document.documentElement.dataset.script = l === 'en' ? 'latin' : 'indic';
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  // Slide the clay thumb under the chosen language.
  document.querySelectorAll('.langs').forEach((g) => g.style.setProperty('--li', String(LANG_CODES.indexOf(l))));
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waLink(t.hello);
  });
  document.querySelectorAll('.wa-float').forEach((a) => a.setAttribute('aria-label', t.wa));
  booker.setLang(l);
  tracker.setLang(l);
  try {
    localStorage.setItem('freqset-lang', l);
  } catch (e) {
    /* private mode: the choice just isn't remembered */
  }
}
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  applyLang(b.dataset.lang);
  ScrollTrigger.refresh();
}));
applyLang(lang);

// WhatsApp number, once it is set in config.js.
const number = prettyNumber();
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

// "Book this kit" links fill in the booking card on the way up.
document.querySelectorAll('[data-preset]').forEach((a) => a.addEventListener('click', () => {
  const v = a.dataset.preset;
  if (v === 'lights') booker.preset({ lights: true });
  else if (v === 'djnight') booker.preset({ g: 2, lights: true, artist: 1 });
  else if (v !== '') booker.preset({ g: Number(v) });
}));

// Event clips, once real ones are in public/clips.
const clips = document.querySelector('[data-clips]');
if (clips && CONFIG.showClips) {
  clips.hidden = false;
  clips.querySelectorAll('[data-clip]').forEach((tile) => {
    const video = tile.querySelector('video');
    const button = tile.querySelector('button');
    video.poster = video.dataset.poster;
    video.src = video.dataset.src;
    button.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        button.setAttribute('aria-pressed', 'true');
      } else {
        video.pause();
        button.setAttribute('aria-pressed', 'false');
      }
    });
  });
}

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// WhatsApp buttons: the light glows during reply hours. The floating one steps aside while the
// booking card or the scroll story is on screen, so it never covers them.
markOnline();
const waFloat = document.querySelector('.wa-float');
if (waFloat && 'IntersectionObserver' in window) {
  const onScreen = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
    waFloat.classList.toggle('is-hidden', onScreen.size > 0);
  });
  ['.book-card', '#story'].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) io.observe(el);
  });
}

initStory(document.querySelector('#story'), { ScrollTrigger, lenis, reduced });

if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
