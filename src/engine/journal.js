import { NOTES } from '../data/notes.js';
import { $, cl, root } from './helpers.js';
import { hooks, view } from './camera.js';

/* MY SPACE: turn the clock, the light follows */
const S = $('s-journal'),
  [tint, beam, bulb] = S.children,
  H = $('hour');
const SKY = [
  [6, [70, 90, 140], 0.38, 0, 0.5],
  [7.5, [255, 205, 150], 0.12, 0.55, 0],
  [12, [255, 246, 225], 0.12, 0.3, 0],
  [16.5, [255, 170, 90], 0.12, 0.65, 0],
  [18.5, [190, 70, 30], 0.34, 0.25, 0.5],
  [20, [30, 28, 70], 0.55, 0, 1],
  [23, [8, 12, 36], 0.7, 0, 1],
];

$('ticks').innerHTML = Array.from(
  { length: 12 },
  (_, i) =>
    `<path d="M100 ${i % 3 ? 22 : 20}V${i % 3 ? 28 : 34}" transform="rotate(${i * 30} 100 100)" stroke-width="${i % 3 ? 3 : 5}"/>`,
).join('');
let cur = -1;
const set = (h) => {
  h = Math.min(23, Math.max(6, h));
  H.value = h;
  let i = SKY.findIndex((k) => k[0] >= h);
  i = Math.max(1, i < 0 ? SKY.length - 1 : i);
  const a = SKY[i - 1],
    b = SKY[i],
    k = cl((h - a[0]) / (b[0] - a[0])),
    m = (x, y) => x + (y - x) * k;
  tint.style.background = `rgb(${a[1].map((c, j) => Math.round(m(c, b[1][j])))})`;
  tint.style.opacity = m(a[2], b[2]);
  beam.style.opacity = m(a[3], b[3]);
  beam.style.transform = `translateX(${(h - 12) * -4.5}%)`;
  bulb.style.opacity = m(a[4], b[4]);
  $('hh').setAttribute('transform', `rotate(${h * 30} 100 100)`);
  $('mh').setAttribute('transform', `rotate(${(h * 360) % 360} 100 100)`);
  const mm = Math.floor(h * 60 + 0.01) % 60;
  $('jh').textContent =
    String(Math.floor(h + 0.0002)).padStart(2, '0') + '.' + String(mm).padStart(2, '0');
  H.setAttribute('aria-valuetext', $('jh').textContent);
  let n = 0;
  NOTES.forEach((x, j) => {
    if (h >= x[0]) n = j;
  });

  if (n !== cur) {
    cur = n;
    $('jt').textContent = NOTES[n][1];
    $('jp').textContent = NOTES[n][2];
  }
};

H.oninput = () => set(+H.value);
S.addEventListener('wheel', (e) => set(+H.value + e.deltaY * 0.0022), { passive: true });
let g = null;
const ang = (e) => {
  const b = $('clock').getBoundingClientRect();
  return (
    (Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)) / Math.PI) *
    180
  );
};

$('clock').onpointerdown = (e) => {
  g = ang(e);
  $('clock').setPointerCapture(e.pointerId);
};

$('clock').onpointermove = (e) => {
  if (g === null) return;
  const a = ang(e),
    d = ((a - g + 540) % 360) - 180;
  g = a;
  set(+H.value + d / 60);
};

$('clock').onpointerup = $('clock').onpointercancel = () => (g = null);
// the clock starts in the morning, or in the evening with the night light on
let night = null;
hooks.journal = {
  size() {
    const dark = root.classList.contains('night');
    if (dark !== night) {
      night = dark;
      H.value = dark ? 20.5 : 7;
    }

    const v = view('journal');
    S.style.setProperty('--lx', 50 + ((558 - v.x) / v.w) * 100 + '%');
    S.style.setProperty(
      '--ly',
      50 + ((450 - v.y) / ((v.w * innerHeight) / innerWidth)) * 100 + '%',
    );
    set(+H.value);
  },
};
