import { html, svg, render, nothing } from 'lit-html';
import { TRACK, fmtTime, fmtDate, range } from './i18n.js';

const ACCENT = '#0FA3A3';
const STAGES = [
  ['Booking confirmed', 'When your advance is in'],
  ['Gear checked and loaded', 'With a photo of every piece'],
  ['On the way', 'With a live arrival time'],
  ['Setting up', 'Speakers, mixer and lights going in'],
  ['Ready and sound-checked', '30 minutes before you start'],
  ["Party's on", 'Your technician stays close by'],
  ['Packed and picked up', 'Every piece counted']
];
// Sample times in minutes after midnight for steps 2 to 7, for an event that starts at 6 pm.
const MINS = [0, 950, 965, 1000, 1050, 1080, 1360];
const TICKS = [[-38.1, 22, -46.8, 27], [-43.3, -7.6, -53.2, -9.4], [-28.3, -33.7, -34.7, -41.4], [0, -44, 0, -54], [28.3, -33.7, 34.7, -41.4], [43.3, -7.6, 53.2, -9.4], [38.1, 22, 46.8, 27]];

const checkDark = html`<svg class="ico14" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3L15 7" fill="none" stroke="#14213D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
const playIco = html`<svg class="ico18" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="#0FA3A3"></path></svg>`;
const pauseIco = html`<svg class="ico18" viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="4" width="3.5" height="12" rx="1" fill="#0FA3A3"></rect><rect x="11.5" y="4" width="3.5" height="12" rx="1" fill="#0FA3A3"></rect></svg>`;
const thumb = html`<svg class="tk-thumb" viewBox="0 0 56 42" aria-hidden="true"><rect width="56" height="42" rx="8" fill="#E9E2D6"></rect><rect x="10" y="12" width="14" height="24" rx="2" fill="none" stroke="#14213D" stroke-width="1.6"></rect><circle cx="17" cy="28" r="4" fill="none" stroke="#14213D" stroke-width="1.6"></circle><circle cx="17" cy="17" r="1.8" fill="#14213D"></circle><rect x="30" y="16" width="14" height="20" rx="2" fill="none" stroke="#14213D" stroke-width="1.6"></rect><circle cx="37" cy="29" r="3.5" fill="none" stroke="#14213D" stroke-width="1.6"></circle><circle cx="48" cy="8" r="3" fill="#0FA3A3"></circle></svg>`;
const logo = html`<svg class="tk-logo" viewBox="-3 4 96 120" aria-hidden="true"><circle cx="52" cy="60" r="32" fill="none" stroke="#14213D" stroke-width="12"></circle><rect x="78" y="60" width="12" height="62" rx="6" fill="#14213D"></rect><line x1="52" y1="60" x2="62.9" y2="47" stroke="#0FA3A3" stroke-width="8" stroke-linecap="round"></line></svg>`;

export function createTracker({ list, phone, play }) {
  if (!list || !phone || !play) return { setLang() {} };
  let L = 'en';
  let stage = 3;
  let timer = null;

  const stop = () => {
    clearInterval(timer);
    timer = null;
  };
  const go = (k) => {
    stop();
    stage = k;
    draw();
  };
  const toggle = () => {
    if (timer) {
      stop();
      draw();
      return;
    }
    if (stage >= 7) stage = 1;
    timer = setInterval(() => {
      if (stage >= 7) {
        stop();
      } else {
        stage += 1;
      }
      draw();
    }, 1600);
    draw();
  };

  function listView() {
    const finished = stage === 7;
    return html`${STAGES.map(([name, note], i) => {
      const k = i + 1;
      const done = k < stage || finished;
      const cur = k === stage && !finished;
      return html`<li><button type="button" class=${'stage' + (done ? ' done' : '') + (cur ? ' cur' : '')} aria-current=${cur ? 'step' : 'false'} @click=${() => go(k)}>
        <span class="dot">${done ? checkDark : k}</span>
        <span class="txt"><span class="nm">${name}</span><span class="nt">${note}</span></span>
      </button></li>`;
    })}`;
  }

  function phoneView() {
    const K = TRACK[L];
    const finished = stage === 7;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const booked = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2);
    const times = MINS.map((m, i) => (i === 0 ? fmtDate(booked, L) : fmtTime(m, L)));
    const details = K.details.map((d, i) => (i === 2 ? K.eta(fmtTime(995, L)) : d));
    return html`
      <div class=${'tk' + (L === 'en' ? '' : ' is-indic')} lang=${L}>
        <div class="tk-head">
          <div class="tk-brand">${logo}<span>freqset</span></div>
          <span class=${'tk-badge' + (finished ? ' done' : '')}><i></i>${finished ? K.done : K.live}</span>
        </div>
        <div class="tk-body">
          <div class="tk-l1">${K.occ + ', ' + fmtDate(today, L)}</div>
          <div class="tk-l2">${range(fmtTime(1080, L), fmtTime(1320, L), L) + ', ' + K.kit + ' ' + K.withLights}</div>
          <div class="tk-status">
            <svg class="tk-gauge" viewBox="-60 -60 120 120" aria-hidden="true">
              <g stroke-width="5" stroke-linecap="round">${TICKS.map((t, i) => svg`<line x1=${t[0]} y1=${t[1]} x2=${t[2]} y2=${t[3]} stroke=${i + 1 <= stage ? ACCENT : 'rgba(251, 248, 243, 0.28)'}></line>`)}</g>
              <circle r="36" fill="#FBF8F3"></circle>
              <g class="needle" style=${'transform: rotate(' + (150 + (stage - 1) * 40) + 'deg)'}><line x1="0" y1="0" x2="27" y2="0" stroke=${ACCENT} stroke-width="7" stroke-linecap="round"></line></g>
              <circle r="6" fill="#14213D"></circle>
            </svg>
            <div class="tk-now">
              <div class="k">${K.stepOf(stage)}</div>
              <div class="nm">${K.names[stage - 1]}</div>
              <div class="dt">${details[stage - 1]}</div>
            </div>
          </div>
          <ol class="tk-list">
            ${K.names.map((name, i) => {
              const k = i + 1;
              const done = k < stage || finished;
              const cur = k === stage && !finished;
              const upcoming = !done && !cur;
              const photo = done && (k === 2 || k === 5 || k === 7);
              return html`<li class=${'tk-item' + (done ? ' done' : '') + (cur ? ' cur' : '') + (upcoming ? ' up' : '')}>
                <span class="rail"><span class="dot">${done ? checkDark : cur ? html`<i></i>` : nothing}</span>${i < 6 ? html`<span class="line" style=${'background:' + (k + 1 <= stage ? ACCENT : '#E4DDD2')}></span>` : nothing}</span>
                <div class="tk-item-body">
                  <div class="row"><span class="nm">${name}</span><span class="tm">${upcoming ? '' : times[i]}</span></div>
                  ${cur ? html`<div class="dt">${details[i]}</div>` : nothing}
                </div>
                ${photo ? thumb : nothing}
              </li>`;
            })}
          </ol>
          <div class="tk-tech">
            <span class="av"><svg class="ico22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="4" fill="none" stroke="#FBF8F3" stroke-width="1.8"></circle><path d="M4.5 20c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" fill="none" stroke="#FBF8F3" stroke-width="1.8" stroke-linecap="round"></path></svg></span>
            <div class="who"><div class="k">${K.tech}</div><div class="v">${K.techName}</div></div>
            <span class="ic"><svg class="ico20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4-2 1.4a11 11 0 0 0 6.5 6.5l1.4-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" fill="none" stroke="#14213D" stroke-width="1.8" stroke-linejoin="round"></path></svg></span>
            <span class="ic dark"><svg class="ico20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="#0FA3A3" stroke-width="1.8" stroke-linejoin="round"></path><path d="M8.5 10.5h7M8.5 13.5h4.5" fill="none" stroke="#FBF8F3" stroke-width="1.8" stroke-linecap="round"></path></svg></span>
          </div>
        </div>
      </div>`;
  }

  // The LED on the button lights while the sample day is playing.
  function playView() {
    return html`<span class=${'led' + (timer ? ' on' : '')} aria-hidden="true"></span>${timer ? pauseIco : playIco}<span>${timer ? 'Pause' : 'Play a sample day'}</span>`;
  }

  function draw() {
    render(listView(), list);
    render(phoneView(), phone);
    render(playView(), play);
  }

  list.textContent = '';
  phone.textContent = '';
  play.textContent = '';
  play.addEventListener('click', toggle);
  draw();

  return {
    setLang(lang) {
      L = lang;
      draw();
    }
  };
}
