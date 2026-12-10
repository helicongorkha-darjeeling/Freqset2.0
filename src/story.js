// The scroll story: one scene, drawn on a 1440 x 900 stage, played by scroll position (0 to 1).
// Tap the dial, the van arrives, the speakers rise, a sound check, then lights and the crowd.

const ACC = '#0FA3A3';
const CREAM = '#FBF8F3';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const r1 = (v) => Math.round(v * 10) / 10;
const r2 = (v) => Math.round(v * 100) / 100;

const PART_AT = { lb: 0.4, rb: 0.415, lt: 0.43, rt: 0.445, mx: 0.46, ls: 0.475, rs: 0.49 };
const LAMPS = [
  { x: 850, b: -28, c: 'rgba(45, 212, 191, 0.55)', ph: 0 },
  { x: 910, b: -10, c: 'rgba(251, 248, 243, 0.45)', ph: 0.5 },
  { x: 1130, b: 10, c: 'rgba(251, 248, 243, 0.45)', ph: 0.25 },
  { x: 1190, b: 28, c: 'rgba(45, 212, 191, 0.55)', ph: 0.75 }
];
const TARGETS = [0.16, 0.36, 0.56, 0.76, 1];

export function initStory(section, { ScrollTrigger, lenis, reduced }) {
  if (!section) return;
  const pin = section.querySelector('.story-pin');
  const scene = section.querySelector('.story-scene');
  const $ = (sel) => section.querySelector(sel);
  const $$ = (sel) => Array.from(section.querySelectorAll(sel));

  const refs = {
    glow: $('[data-glow]'),
    dial: $('[data-dial]'),
    needle: $('[data-needle]'),
    labels: $('[data-dial-labels]'),
    tickB: $('[data-tick-b]'),
    bday: $('[data-bday]'),
    ripple: $('[data-ripple]'),
    van: $('[data-van]'),
    cps: $('[data-cps]'),
    cp: $$('[data-cp]'),
    cpl: $$('[data-cpl]'),
    cpLine: $('[data-cp-line]'),
    parts: Object.keys(PART_AT).map((k) => [k, $('[data-part="' + k + '"]')]),
    cables: $$('[data-cable]'),
    lamps: $$('[data-lamp]'),
    badge: $('[data-badge]'),
    chD: $$('.story-copy-d [data-ch]'),
    chM: $$('.story-copy-m [data-ch]'),
    checks: $$('[data-check]'),
    dots: $$('[data-go]')
  };

  const make = (box, cls) => {
    const el = document.createElement('div');
    el.className = cls;
    box.appendChild(el);
    return el;
  };
  const beams = LAMPS.map((l) => {
    const el = make($('[data-beams]'), 'beam');
    el.style.left = l.x + 'px';
    el.style.top = '296px';
    el.style.background = 'linear-gradient(to top, ' + l.c + ', rgba(251, 248, 243, 0))';
    return el;
  });
  const waves = [];
  [[765, 400], [1275, 400]].forEach((c) => {
    for (let k = 0; k < 3; k++) {
      const el = make($('[data-waves]'), 'wave');
      el.style.left = c[0] + 'px';
      el.style.top = c[1] + 'px';
      waves.push(el);
    }
  });
  const crowd = [];
  for (let i = 0; i < 11; i++) {
    const el = make($('[data-crowd]'), 'person' + (i % 3 === 1 ? ' arms' : ''));
    el.style.left = 790 + i * 56 + 'px';
    el.style.top = 752 + ((i * 5) % 3) * 14 + 'px';
    el.innerHTML = '<i class="arm l"></i><i class="arm r"></i><i class="body"></i><i class="head"></i>';
    crowd.push(el);
  }
  const confetti = [];
  const colours = [ACC, CREAM, '#2DD4BF'];
  for (let i = 0; i < 26; i++) {
    const el = make($('[data-confetti]'), 'bit');
    el.style.background = colours[i % 3];
    confetti.push(el);
  }

  // Phones see a narrower slice of the stage, so the dial, the van and the checkpoints move into it.
  let phone = false;
  let cpX = [110, 300, 490];
  function placeCheckpoints() {
    cpX = phone ? [700, 880, 1060] : [110, 300, 490];
    cpX.forEach((x, i) => {
      refs.cp[i].setAttribute('cx', x);
      refs.cpl[i].setAttribute('x', x);
    });
    refs.cpLine.setAttribute('x1', cpX[0]);
    refs.cpLine.setAttribute('x2', cpX[2]);
  }

  let lastChapter = -1;
  let lastP = 0;
  function render(p) {
    lastP = p;
    const seg = (a, b) => clamp((p - a) / (b - a), 0, 1);

    const sweep = ease(seg(0.03, 0.14));
    const mv = ease(seg(0.17, 0.27));
    const dx = phone ? 1020 : 820 + (150 - 820) * mv;
    const dy = phone ? 470 - 60 * mv : 430 + (116 - 430) * mv;
    const ds = phone ? 1 - 0.3 * mv : 1 + (0.3 - 1) * mv;
    refs.dial.setAttribute('transform', 'translate(' + r1(dx) + ' ' + r1(dy) + ') scale(' + Math.round(ds * 1000) / 1000 + ')');
    refs.dial.setAttribute('opacity', phone ? r2(1 - mv) : 1);
    refs.needle.setAttribute('transform', 'rotate(' + r1(170 + 124 * sweep) + ')');
    refs.labels.setAttribute('opacity', r2(1 - seg(0.16, 0.22)));
    const arrived = sweep > 0.97;
    refs.tickB.setAttribute('stroke', arrived ? ACC : 'rgba(251, 248, 243, 0.35)');
    refs.bday.setAttribute('fill', arrived ? ACC : 'rgba(251, 248, 243, 0.7)');
    refs.bday.setAttribute('font-weight', arrived ? '600' : '400');
    const rip = seg(0.12, 0.2);
    refs.ripple.setAttribute('r', r1(12 + 46 * rip));
    refs.ripple.setAttribute('opacity', rip > 0 && rip < 1 ? r2((1 - rip) * 0.9) : 0);

    const vanX = -300 + (phone ? 1160 : 720) * ease(seg(0.21, 0.37));
    const vanOut = phone ? 1 - seg(0.37, 0.41) : 1 - seg(0.78, 0.84);
    refs.van.setAttribute('transform', 'translate(' + r1(vanX) + ' 0)');
    refs.van.setAttribute('opacity', r2(vanOut));
    refs.cps.setAttribute('opacity', r2(seg(0.18, 0.23) * vanOut));
    cpX.forEach((x, i) => {
      const lit = vanX + 256 >= x;
      refs.cp[i].setAttribute('fill', lit ? ACC : '#14213D');
      refs.cpl[i].setAttribute('fill', lit ? CREAM : '#8C97AE');
    });

    refs.parts.forEach(([k, el]) => {
      const t = ease(seg(PART_AT[k], PART_AT[k] + 0.06));
      el.setAttribute('transform', 'translate(0 ' + r1((1 - t) * 420) + ')');
      el.setAttribute('opacity', r2(t));
    });
    const cableOpacity = r2(ease(seg(0.46, 0.52)));
    const cableOffset = r1(320 * (1 - ease(seg(0.5, 0.56))));
    refs.cables.forEach((c) => {
      c.style.strokeDashoffset = cableOffset;
      c.setAttribute('opacity', cableOpacity);
    });

    const wv = seg(0.6, 0.8) * 3;
    const env = seg(0.6, 0.63) * (1 - seg(0.77, 0.81));
    waves.forEach((el, j) => {
      const f = (wv + (j % 3) / 3) % 1;
      const r = 50 + f * 200;
      el.style.width = el.style.height = r1(r * 2) + 'px';
      el.style.marginLeft = el.style.marginTop = r1(-r) + 'px';
      el.style.opacity = r2((1 - f) * 0.6 * env);
    });

    const on = seg(0.8, 0.85);
    const tt = seg(0.8, 1) * 2;
    beams.forEach((el, i) => {
      const l = LAMPS[i];
      el.style.transform = 'rotate(' + r1(l.b + Math.sin((tt + l.ph) * Math.PI * 2) * 16) + 'deg)';
      el.style.opacity = r2(on * 0.95);
    });
    refs.lamps.forEach((el, i) => el.setAttribute('fill', on > 0.5 ? (i === 0 || i === 3 ? ACC : CREAM) : '#0F1A30'));
    refs.glow.setAttribute('opacity', r2(on));

    const bob = seg(0.85, 1) * 4;
    crowd.forEach((el, i) => {
      const a = 0.82 + i * 0.006;
      const t = ease(seg(a, a + 0.08));
      const by = Math.sin((bob + i * 0.37) * Math.PI * 2) * 5 * t;
      el.style.transform = 'translateY(' + r1((1 - t) * 240 + by) + 'px)';
      el.style.opacity = r2(Math.min(1, t * 4));
    });

    const cf = seg(0.84, 1);
    const ce = ease(cf);
    const co = r2(seg(0.84, 0.87));
    confetti.forEach((el, i) => {
      const x = 660 + ((i * 131) % 760) + Math.sin(i * 1.7 + cf * 6) * 18;
      const y = -30 - ((i * 47) % 260) + ce * (760 + (i % 5) * 60);
      const rot = Math.round(i * 37 + cf * 540 * (i % 2 ? 1 : -1));
      el.style.transform = 'translate(' + r1(x) + 'px, ' + r1(y) + 'px) rotate(' + rot + 'deg)';
      el.style.opacity = co;
    });

    refs.badge.style.opacity = r2(seg(0.24, 0.3));

    const chap = (a, b, first, last) => {
      const fi = first ? 1 : seg(a, a + 0.035);
      const fo = last ? 1 : 1 - seg(b - 0.035, b);
      return { o: Math.min(fi, fo), y: (1 - fi) * 28 - (1 - fo) * 28 };
    };
    const C = [chap(0, 0.2, true, false), chap(0.2, 0.4), chap(0.4, 0.6), chap(0.6, 0.8), chap(0.8, 1, false, true)];
    [refs.chD, refs.chM].forEach((list) => list.forEach((el, i) => {
      el.style.opacity = r2(C[i].o);
      el.style.transform = 'translateY(' + r1(C[i].y) + 'px)';
      el.style.visibility = C[i].o > 0.01 ? 'visible' : 'hidden';
    }));

    const at = [0.64, 0.69, 0.74];
    refs.checks.forEach((el) => el.classList.toggle('on', p >= at[Number(el.dataset.check)]));

    const chapter = Math.min(4, Math.floor(p / 0.2 + 0.0001));
    if (chapter !== lastChapter) {
      lastChapter = chapter;
      refs.dots.forEach((b, i) => b.setAttribute('aria-current', i === chapter ? 'step' : 'false'));
    }
  }

  // Fit the 1440 x 900 stage to the screen. On phones the words sit above a smaller stage.
  function layout() {
    const w = pin.clientWidth;
    const h = pin.clientHeight;
    const wasPhone = phone;
    phone = w < 820 || w / h < 1.05;
    section.classList.toggle('is-phone', phone);
    let s, x, y;
    if (!phone) {
      s = Math.min(w / 1440, h / 900);
      x = (w - 1440 * s) / 2;
      y = (h - 900 * s) / 2;
    } else {
      // Words take the top third; the busy part of the stage (y 260 to 900) is centred in the rest.
      const top = h * 0.36;
      const avail = h - 76 - top;
      s = Math.min(w / 760, avail / 640);
      x = w / 2 - 1020 * s;
      y = top + (avail - 640 * s) / 2 - 260 * s;
    }
    if (phone !== wasPhone || !refs.cpLine.dataset.placed) {
      refs.cpLine.dataset.placed = '1';
      placeCheckpoints();
      render(lastP);
    }
    scene.style.transform = 'translate(' + r1(x) + 'px, ' + r1(y) + 'px) scale(' + Math.round(s * 10000) / 10000 + ')';
    pin.style.setProperty('--story-left', r1(x + 96 * s) + 'px');
  }

  layout();
  window.addEventListener('resize', layout);

  if (reduced) {
    section.classList.add('is-static');
    render(1);
    return;
  }

  const trigger = ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: () => '+=' + Math.round(window.innerHeight * 3),
    pin,
    scrub: true,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => {
      layout();
      render(self.progress);
    }
  });
  render(trigger.progress || 0);

  refs.dots.forEach((b, i) => b.addEventListener('click', () => {
    const y = trigger.start + (trigger.end - trigger.start) * TARGETS[i];
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  }));
}
