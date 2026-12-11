import { html, svg, render, nothing } from 'lit-html';
import { BOOK, fmtTime, fmtDate, range } from './i18n.js';
import { waLink } from './config.js';
import { quote, rupees, PRICE_PLACEHOLDER } from './price.js';

// Dial angle for each occasion, and the start time, hours and add-ons each one suggests.
const DEG = [150, 198, 246, 294, 342, 390];
const DEFAULTS = [
  { start: 1140, hours: 3, lights: false, op: false },
  { start: 540, hours: 3, lights: false, op: false },
  { start: 1140, hours: 3, lights: false, op: false },
  { start: 1080, hours: 4, lights: true, op: false },
  { start: 600, hours: 4, lights: false, op: true },
  { start: 1080, hours: 5, lights: true, op: true }
];
const TICK_OFF = 'rgba(20, 33, 61, 0.28)';
const ACCENT = '#0FA3A3';

const pad2 = (n) => String(n).padStart(2, '0');
const toKey = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const fromKey = (k) => {
  const a = k.split('-').map(Number);
  return new Date(a[0], a[1] - 1, a[2]);
};

const minusIco = html`<svg class="ico16" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10h11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></path></svg>`;
const plusIco = html`<svg class="ico16" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4.5v11M4.5 10h11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></path></svg>`;
const chatIco = html`<svg class="ico22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path><path d="M8.5 10.5h7M8.5 13.5h4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>`;
const person = (x, off) => svg`<g class=${off ? 'off' : ''}><circle cx=${x + 8} cy="6" r="4.5"></circle><path d=${'M' + (x + 0.5) + ' 21c0-5.2 3.3-8.4 7.5-8.4s7.5 3.2 7.5 8.4z'}></path></g>`;

export function createBooker(root, initialLang = 'en') {
  let L = initialLang;
  let timer = null;
  const fresh = () => ({ step: 1, occ: -1, day: '', other: false, g: -1, start: 1080, hours: 4, outdoor: false, lights: false, op: false, artist: 0, keep: {} });
  let s = fresh();

  const set = (patch) => {
    s = Object.assign({}, s, patch);
    draw();
  };
  const later = (fn, ms) => {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  };
  // Lights and operator the customer chose themselves (a toggle, or a "Book this" link) win over
  // what an occasion suggests, so picking the occasion afterwards doesn't undo their choice.
  const choose = (patch) => {
    const keep = Object.assign({}, s.keep);
    if ('lights' in patch) keep.lights = patch.lights;
    if ('op' in patch) keep.op = patch.op;
    return Object.assign({}, patch, { keep });
  };
  const nextStep = () => (s.occ < 0 ? 1 : !s.day ? 2 : s.g < 0 ? 3 : 4);
  const advance = (ms) => later(() => set({ step: nextStep() }), ms);

  function message(T, g, rangeTxt) {
    const extras = [];
    if (s.lights) extras.push(T.lightsW);
    if (s.op && g !== 3) extras.push(T.operatorW);
    if (s.artist > 0) extras.push(T.artistsW[s.artist]);
    const stop = L === 'en' ? '.' : '।';
    // The price the customer saw goes in the message, so both sides start from the same number.
    const total = quote({ kit: g, hours: s.hours, lights: s.lights, operator: s.op, artist: s.artist });
    return T.greet + ' ' + T.occ[s.occ] + ', ' + fmtDate(fromKey(s.day), L) + ', ' + rangeTxt + ', ' + T.gmsg[g] + ', ' +
      (s.outdoor ? T.outdoorsW : T.indoorsW) + stop + ' ' + T.kits[g] + (extras.length ? ' + ' + extras.join(' + ') : '') + stop +
      (total == null ? '' : ' ' + T.priceW + ' ' + rupees(total) + stop);
  }

  function stepOccasion(T) {
    const deg = s.occ >= 0 ? DEG[s.occ] : 270;
    const tick = (i) => (s.occ === i ? ACCENT : TICK_OFF);
    const lit = (i) => (s.occ === i ? 'lit' : '');
    return html`
      <h3 class="bk-q">${T.q1}</h3>
      <p class="bk-hint">${T.q1s}</p>
      <svg class="bk-dial" viewBox="20 28 280 236" role="img" aria-label=${T.title + ': ' + (s.occ >= 0 ? T.occ[s.occ] : T.q1)}>
        <g stroke="rgba(20, 33, 61, 0.2)" stroke-width="2" stroke-linecap="round"><line x1="53.48" y1="194.61" x2="45.87" y2="197.08"></line><line x1="48.61" y1="171.71" x2="40.66" y2="172.54"></line><line x1="48.61" y1="148.29" x2="40.66" y2="147.46"></line><line x1="63" y1="104" x2="56.08" y2="100"></line><line x1="76.77" y1="85.06" x2="70.83" y2="79.71"></line><line x1="94.17" y1="69.39" x2="89.46" y2="62.92"></line><line x1="136.71" y1="50.45" x2="135.05" y2="42.63"></line><line x1="160" y1="48" x2="160" y2="40"></line><line x1="183.29" y1="50.45" x2="184.95" y2="42.63"></line><line x1="225.83" y1="69.39" x2="230.54" y2="62.92"></line><line x1="243.23" y1="85.06" x2="249.17" y2="79.71"></line><line x1="257" y1="104" x2="263.92" y2="100"></line><line x1="271.38" y1="148.29" x2="279.34" y2="147.46"></line><line x1="271.38" y1="171.71" x2="279.34" y2="172.54"></line><line x1="266.52" y1="194.61" x2="274.13" y2="197.08"></line></g>
        <g stroke-width="6" stroke-linecap="round"><line class=${lit(0)} x1="66.47" y1="214" x2="52.61" y2="222" stroke=${tick(0)}></line><line class=${lit(1)} x1="57.28" y1="126.63" x2="42.07" y2="121.68" stroke=${tick(1)}></line><line class=${lit(2)} x1="116.08" y1="61.34" x2="109.57" y2="46.73" stroke=${tick(2)}></line><line class=${lit(3)} x1="203.92" y1="61.34" x2="210.43" y2="46.73" stroke=${tick(3)}></line><line class=${lit(4)} x1="262.72" y1="126.63" x2="277.93" y2="121.68" stroke=${tick(4)}></line><line class=${lit(5)} x1="253.53" y1="214" x2="267.39" y2="222" stroke=${tick(5)}></line></g>
        <defs>
          <linearGradient id="bk-face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C3F6A"></stop><stop offset="1" stop-color="#0F1A30"></stop></linearGradient>
          <linearGradient id="bk-house" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2D5DB"></stop><stop offset="1" stop-color="#F1F2F5"></stop></linearGradient>
          <radialGradient id="bk-well" cx="0.5" cy="0.58" r="0.6"><stop offset="0.78" stop-color="#CFD2D9"></stop><stop offset="1" stop-color="#AEB2BB"></stop></radialGradient>
          <linearGradient id="bk-cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset="1" stop-color="#E4E6EC"></stop></linearGradient>
        </defs>
        <circle cx="160" cy="160" r="106" fill="url(#bk-house)"></circle>
        <circle cx="160" cy="160" r="105.25" fill="none" stroke="rgba(15, 20, 30, 0.12)" stroke-width="1.5"></circle>
        <circle cx="160" cy="160" r="100" fill="url(#bk-well)"></circle>
        <circle class="face" cx="160" cy="160" r="92" fill="url(#bk-face)"></circle>
        <circle cx="160" cy="160" r="90.5" fill="none" stroke="rgba(255, 255, 255, 0.14)" stroke-width="1.5"></circle>
        <circle cx="160" cy="160" r="78" fill="none" stroke="rgba(251, 248, 243, 0.1)" stroke-width="2"></circle>
        <g transform="translate(160 160)"><g class="needle" style=${'transform: rotate(' + deg + 'deg)'}><line class=${s.occ >= 0 ? 'lit' : ''} x1="0" y1="0" x2="70" y2="0" stroke=${ACCENT} stroke-width="12" stroke-linecap="round"></line></g></g>
        <circle class="cap" cx="160" cy="160" r="14" fill="url(#bk-cap)"></circle>
      </svg>
      <div class="bk-chips">
        ${T.occ.map((label, i) => html`<button type="button" class="chip" aria-pressed=${s.occ === i ? 'true' : 'false'} @click=${() => { set(Object.assign({ occ: i }, DEFAULTS[i], s.keep)); advance(560); }}>${label}</button>`)}
      </div>`;
  }

  function stepDay(T, today, todayKey) {
    const days = [];
    let inStrip = false;
    for (let i = 0; i < 14; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const k = toKey(d);
      if (s.day === k) inStrip = true;
      days.push({ d, k, i });
    }
    const otherDay = !!s.day && !inStrip;
    const showInput = s.other || otherDay;
    return html`
      <h3 class="bk-q">${T.q2}</h3>
      <div class="bk-days">
        ${days.map(({ d, k, i }) => html`<button type="button" class="day" aria-pressed=${s.day === k ? 'true' : 'false'} aria-label=${(i === 0 ? T.today + ', ' : '') + fmtDate(d, L)} @click=${() => { set({ day: k, other: false }); advance(300); }}><span class="t">${i === 0 ? T.today : T.wd[d.getDay()]}</span><span class="n">${d.getDate()}</span><span class="m">${T.mo[d.getMonth()]}</span></button>`)}
      </div>
      <button type="button" class="bk-other" aria-expanded=${showInput ? 'true' : 'false'} @click=${() => set({ other: !s.other })}>${T.other}</button>
      ${showInput ? html`
        <label class="field-label" for="bk-other">${T.pickDate}</label>
        <input class="field" id="bk-other" type="date" min=${todayKey} .value=${otherDay ? s.day : ''} @change=${(e) => { const v = e.target.value; if (v) { set({ day: v, other: true }); advance(300); } }}>` : nothing}`;
  }

  function stepGuests(T) {
    return html`
      <h3 class="bk-q">${T.q3}</h3>
      <div class="bk-guests">
        ${T.guests.map((label, i) => html`<button type="button" class="guest" aria-pressed=${s.g === i ? 'true' : 'false'} @click=${() => { set({ g: i }); later(() => set({ step: 4 }), 300); }}>
          <svg class="people" viewBox="0 0 76 22" aria-hidden="true">${person(0, false)}${person(20, i < 1)}${person(40, i < 2)}${person(60, i < 3)}</svg>
          <span>${label}</span>
        </button>`)}
      </div>`;
  }

  function stepResult(T, g) {
    const end = s.start + s.hours * 60;
    const startTxt = fmtTime(s.start, L);
    const rangeTxt = range(startTxt, fmtTime(end, L), L);
    const late = s.outdoor && end > 22 * 60;
    const opIncl = g === 3;
    const total = quote({ kit: g, hours: s.hours, lights: s.lights, operator: s.op, artist: s.artist });
    const url = waLink(message(T, g, rangeTxt));
    // An ON/OFF switch: a clay thumb that slides across a recessed track, with an LED that lights when on.
    const toggle = (label, on, flip) => html`<button type="button" class="sw" role="switch" aria-checked=${on ? 'true' : 'false'} @click=${flip}><span class="sw-track" aria-hidden="true"><span class="sw-well"><span class="sw-thumb"><span class="led"></span></span></span></span><span class="sw-lbl">${label}</span></button>`;
    const stepper = (label, value, dec, inc, decDis, incDis, decAria, incAria) => html`
      <div class="stepper">
        <div class="k">${label}</div>
        <div class="ctl">
          <button type="button" ?disabled=${decDis} aria-label=${decAria} @click=${dec}>${minusIco}</button>
          <span class="v" aria-live="polite">${value}</span>
          <button type="button" ?disabled=${incDis} aria-label=${incAria} @click=${inc}>${plusIco}</button>
        </div>
      </div>`;
    return html`
      <div class="bk-kit">
        <div class="name">${T.kits[g]}</div>
        <div class="desc">${T.kdesc[g]}</div>
        <div class="for">${T.picked[g]}</div>
      </div>
      <div class="bk-time">
        <div class="row"><span class="k">${T.time}</span><span class="v">${rangeTxt}</span></div>
        <div class="steppers">
          ${stepper(T.start, startTxt, () => set({ start: Math.max(360, s.start - 30) }), () => set({ start: Math.min(1320, s.start + 30) }), s.start <= 360, s.start >= 1320, T.earlier, T.later)}
          ${stepper(T.hoursLbl, T.hrs(s.hours), () => set({ hours: Math.max(2, s.hours - 1) }), () => set({ hours: Math.min(10, s.hours + 1) }), s.hours <= 2, s.hours >= 10, T.fewer, T.more)}
        </div>
      </div>
      <div class="seg2" role="group" aria-label=${T.where}>
        <div class="seg2-well">
          <span class=${'seg2-thumb' + (s.outdoor ? ' r' : '')} aria-hidden="true"></span>
          <button type="button" aria-pressed=${!s.outdoor ? 'true' : 'false'} @click=${() => set({ outdoor: false })}>${T.indoors}</button>
          <button type="button" aria-pressed=${s.outdoor ? 'true' : 'false'} @click=${() => set({ outdoor: true })}>${T.outdoors}</button>
        </div>
      </div>
      <div class="bk-adds">
        ${toggle(T.lights, s.lights, () => set(choose({ lights: !s.lights })))}
        ${opIncl ? html`<span class="incl-chip">${T.opIncl}</span>` : toggle(T.operator, s.op, () => set(choose({ op: !s.op })))}
        <label class="artist">${T.artist}
          <select .value=${String(s.artist)} @change=${(e) => set({ artist: parseInt(e.target.value, 10) || 0 })}>
            ${T.artists.map((a, i) => html`<option value=${String(i)} ?selected=${s.artist === i}>${a}</option>`)}
          </select>
        </label>
      </div>
      ${late ? html`<p class="bk-late" role="alert">${T.late}</p>` : nothing}
      <div class="bk-price" aria-live="polite">
        <div><div class="k">${T.price}</div><div class="v">${total == null ? PRICE_PLACEHOLDER : rupees(total)}</div></div>
        <div class="for">${T.forHours(s.hours)}</div>
      </div>
      <p class="bk-incl">${T.incl}</p>
      ${late
        ? html`<button type="button" class="btn bk-send" disabled>${chatIco}${T.send}</button>`
        : html`<a class="btn btn-navy bk-send" href=${url} target="_blank" rel="noopener" @click=${() => later(() => set({ step: 5 }), 150)}>${chatIco}${T.send}</a>`}`;
  }

  function stepSent(T, g) {
    const end = s.start + s.hours * 60;
    const rangeTxt = range(fmtTime(s.start, L), fmtTime(end, L), L);
    const msg = message(T, g, rangeTxt);
    return html`
      <div class="bk-sent">
        <div class="badge"><svg class="ico28" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4.2 4L18.5 7.5" fill="none" stroke=${ACCENT} stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>
        <h3 class="bk-q">${T.sentTitle}</h3>
      </div>
      <div class="bubble">${msg}</div>
      <p class="bk-hint">${T.sentBody} <a href=${waLink(msg)} target="_blank" rel="noopener">${T.reopen}</a></p>
      <div class="bk-two">
        <button type="button" class="btn btn-navy" @click=${() => set({ step: 4 })}>${T.back}</button>
        <button type="button" class="btn btn-line" @click=${() => { clearTimeout(timer); s = fresh(); draw(); }}>${T.startOver}</button>
      </div>`;
  }

  function view() {
    const T = BOOK[L];
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayKey = toKey(today);
    const g = s.g < 0 ? 2 : s.g;
    const dayTxt = s.day ? (s.day === todayKey ? T.today : fmtDate(fromKey(s.day), L)) : '';
    const vals = [s.occ >= 0 ? T.occ[s.occ] : '', dayTxt, s.g >= 0 ? T.guests[s.g] : ''];
    const reach = [true, s.occ >= 0, s.occ >= 0 && !!s.day];
    return html`
      <div class=${'bk' + (L === 'en' ? '' : ' is-indic')} lang=${L}>
        <h2 class="bk-title">${T.title}</h2>
        <div class="bk-segs">
          ${T.steps.map((label, i) => html`<button type="button" class=${'bk-seg' + (vals[i] ? ' done' : '') + (s.step === i + 1 ? ' cur' : '')} ?disabled=${!reach[i]} aria-current=${s.step === i + 1 ? 'step' : 'false'} @click=${() => { if (reach[i]) set({ step: i + 1 }); }}><span class="bar"></span><span class="lbl">${label}</span><span class="val">${vals[i] || '—'}</span></button>`)}
        </div>
        ${s.step === 1 ? stepOccasion(T) : nothing}
        ${s.step === 2 ? stepDay(T, today, todayKey) : nothing}
        ${s.step === 3 ? stepGuests(T) : nothing}
        ${s.step === 4 ? stepResult(T, g) : nothing}
        ${s.step === 5 ? stepSent(T, g) : nothing}
        ${s.step !== 5 ? html`<p class="bk-note">${T.note}</p>` : nothing}
      </div>`;
  }

  function draw() {
    render(view(), root);
  }

  root.textContent = '';
  draw();

  return {
    setLang(lang) {
      L = lang;
      draw();
    },
    // Used by the "Book this kit" links: preset the guest count or add-ons, then carry on from where the customer is.
    preset(patch) {
      s = Object.assign({}, s, choose(patch));
      if (s.step !== 1) s.step = nextStep();
      draw();
    }
  };
}
