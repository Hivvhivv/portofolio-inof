import { PROJECTS } from '../data/cards.js';
import { $, calm, cl } from './helpers.js';
import { hooks } from './camera.js';

/* JOURNEY: a pencil draws the road while you scroll */
const sc = $('jsc'),
  svg = $('jst').firstElementChild,
  D = 1440, // where the goals begin: the road before them holds teaching and projects
  W0 = 3700 + D,
  road =
    'M120 700C330 760 430 560 640 600S900 760 1090 650S1300 380 1560 440S1820 720 2080 640S2340 760 2530 650S2740 380 3000 440S3260 720 3520 640S3770 330 4060 370S4390 560 4620 400L5000 210';
// at: how far along the road (x) the pencil must be before this appears
const T = (at, x, y, s, t) =>
    `<text data-at="${at}" x="${x}" y="${y}" font-size="${s}">${t}</text>`,
  // slim: the same for a narrow screen, where less of the road is in sight. dx: moves the drawing
  G = (at, h, slim = at, dx = 0) =>
    `<g class="dr ink" data-at="${at}" data-slim="${slim}" transform="translate(${dx} 0)">${h.replace(/<(path|circle|rect)/g, '<$1 pathLength="1"')}</g>`,
  box = (x, y, t) =>
    `<path d="M${x} ${y}l54 -3l3 55l-56 2z"/>` +
    (t ? `<path class="tk" d="M${x + 10} ${y + 24}l17 20l44 -62"/>` : '');
// the same words twice: long lines for wide screens, short ones for phones
const made = PROJECTS.length + ' projects so far',
  WIDE =
    T(0, 120, 224, 104, 'My journey') +
    T(0, 124, 284, 36, 'Science and IT at SMAI PB Soedirman,') +
    T(0, 124, 328, 36, '2020 to 2023, then Information') +
    T(0, 124, 372, 36, 'Systems at BINUS University.') +
    T(820, 800, 330, 74, 'Teaching in Palmerah') +
    T(900, 800, 775, 38, 'A volunteer at Fun Learning PAUD, with a team.') +
    T(900, 800, 823, 38, 'Children copy what you do.') +
    T(1600, 1565, 222, 74, made) +
    T(1680, 1565, 300, 38, 'Health websites, a music site with a friend,') +
    T(1680, 1565, 348, 38, 'and app designs in Figma.') +
    T(D + 830, D + 885, 352, 74, 'Study German') +
    T(D + 960, D + 820, 775, 38, 'A new language, one page at a time.') +
    T(D + 1700, D + 1645, 222, 74, 'Finish projects') +
    T(D + 1800, D + 1565, 300, 38, 'Starting is easy. I want to reach the flag.') +
    T(D + 2620, D + 2645, 182, 74, 'Be the best me :)') +
    T(D + 2750, D + 2570, 256, 38, 'No tick yet. This road keeps going.'),
  SLIM =
    T(0, 32, 190, 84, 'My journey') +
    T(0, 36, 240, 32, 'Science and IT at SMAI PB') +
    T(0, 36, 280, 32, 'Soedirman, 2020 to 2023,') +
    T(0, 36, 320, 32, 'then Information Systems') +
    T(0, 36, 360, 32, 'at BINUS University.') +
    T(700, 800, 330, 38, 'Teaching in Palmerah') +
    T(700, 800, 775, 32, 'A volunteer at Fun') +
    T(700, 800, 813, 32, 'Learning PAUD, with a team.') +
    T(1440, 1565, 170, 42, made) +
    T(1440, 1565, 222, 32, 'Health websites, a music') +
    T(1440, 1565, 260, 32, 'site with a friend, and') +
    T(1440, 1565, 298, 32, 'app designs in Figma.') +
    T(D + 700, D + 868, 344, 43, 'Study German') +
    T(D + 700, D + 810, 775, 34, 'A new language,') +
    T(D + 700, D + 810, 815, 34, 'one page at a time.') +
    T(D + 1440, D + 1628, 214, 42, 'Finish projects') +
    T(D + 1440, D + 1565, 290, 32, 'Starting is easy. I want') +
    T(D + 1440, D + 1565, 330, 32, 'to reach the flag.') +
    T(D + 2440, D + 2628, 174, 40, 'Be the best me :)') +
    T(D + 2440, D + 2565, 226, 32, 'No tick yet. This road') +
    T(D + 2440, D + 2565, 261, 32, 'keeps going.');
svg.setAttribute('viewBox', `0 0 ${W0} 900`);
svg.innerHTML =
  `<path d="${road}" class="ink" stroke-dasharray="2 22" opacity=".35"/><path id="rd" d="${road}" class="ink" style="stroke-width:9"/>` +
  `<g id="jwide">${WIDE}</g><g id="jslim">${SLIM}</g>` +
  G(200, '<path d="M150 690V560H270V690M130 565L210 500L292 565M195 690V630H228V690"/>') +
  // a blackboard
  G(
    820,
    '<path d="M850 392L1096 388L1100 556L854 560Z"/><path d="M896 560L878 612M1054 557L1074 608"/><path d="M880 584L1010 582"/>',
    700,
  ) +
  T(860, 896, 500, 72, 'A B C') +
  // a laptop
  G(
    1600,
    '<path d="M1590 610L1790 606L1794 734L1594 738Z"/><path d="M1594 738L1562 768L1826 764L1794 734"/>',
    1440,
  ) +
  T(1660, 1640, 694, 60, '&lt;/&gt;') +
  G(
    D + 830,
    box(800, 300, 1) +
      '<path d="M880 500C860 430 920 400 1000 402S1130 430 1120 490S1060 560 990 556L930 600L940 548C900 540 884 520 880 500Z"/>',
    D + 700,
    D,
  ) +
  T(D + 960, D + 932, 496, 50, 'Hallo!') +
  G(
    D + 1700,
    box(1560, 170, 1) +
      '<path d="M1840 610V430M1840 434C1880 410 1910 460 1960 436V520C1910 544 1880 494 1840 520"/><path d="M1740 620C1780 600 1900 600 1950 624"/>',
    D + 1440,
    D,
  ) +
  G(
    D + 2620,
    box(2560, 130, 0) +
      '<circle cx="3310" cy="200" r="58"/><path d="M3310 112V84M3388 128L3410 106M3232 128L3210 106M3218 200H3186M3402 200H3434"/><path d="M2860 800L3080 520L3180 640L3330 450L3600 800"/>',
    D + 2440,
    D,
  ) +
  `<g id="pen"><path d="M0 0L18 -46L150 -300L186 -282L56 -26Z" fill="#f2b04b" stroke="#2a1a12" stroke-width="5" stroke-linejoin="round"/><path d="M0 0L18 -46L56 -26Z" fill="#f1dcc4" stroke="#2a1a12" stroke-width="5" stroke-linejoin="round"/><path d="M0 0L8 -20L24 -12Z" fill="#2a1a12"/><path d="M150 -300L186 -282L198 -306L163 -324Z" fill="#c8553a" stroke="#2a1a12" stroke-width="5" stroke-linejoin="round"/></g>`;
const rd = $('rd'),
  L = rd.getTotalLength(),
  at = [...svg.querySelectorAll('[data-at]')];
rd.style.strokeDasharray = L;
let slim = false;
const draw2 = () => {
  const h = sc.clientHeight,
    w = sc.clientWidth,
    k = h / 900,
    p = calm.matches ? 1 : cl(sc.scrollTop / Math.max(1, sc.scrollHeight - h)),
    q = 0.012 + p * 0.988,
    a = rd.getPointAtLength(L * q);
  rd.style.strokeDashoffset = L * (1 - q);
  $('pen').setAttribute('transform', `translate(${a.x} ${a.y}) scale(${slim ? 0.24 : 1})`);
  svg.style.transform = calm.matches
    ? 'none' // no scroll drawing: the whole road scrolls sideways instead
    : `translateX(${-Math.max(0, Math.min(W0 * k - w, a.x * k - w * (w < h ? 0.42 : 0.5)))}px)`;
  for (const e of at) e.classList.toggle('on', +((slim && e.dataset.slim) || e.dataset.at) <= a.x);
  $('jtip').textContent = p > 0.97 ? 'To be continued.' : 'Scroll to draw the road';
};

sc.addEventListener('scroll', draw2, { passive: true });
hooks.journey = {
  size() {
    $('jst').style.height = sc.clientHeight + 'px';
    $('jtall').style.height = calm.matches ? '100%' : '780%';
    // fewer than 760 of the 900-high drawing's units across: use the short lines
    slim = (sc.clientWidth * 900) / sc.clientHeight < 760;
    $('jwide').style.display = slim ? 'none' : '';
    $('jslim').style.display = slim ? '' : 'none';
    svg.style.width = (W0 * sc.clientHeight) / 900 + 'px';
    draw2();
  },
  open() {
    sc.focus({ preventScroll: true });
  },
};

if (calm.matches) $('jst').style.overflowX = 'auto';
