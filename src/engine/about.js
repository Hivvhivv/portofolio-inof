import { $, calm } from './helpers.js';
import { hooks, view } from './camera.js';

/* ABOUT: the desk lamp finds the story */
const S = $('s-about'),
  F = [...S.querySelectorAll('.fact:not(.open)')],
  R0 = () => Math.min(innerWidth, innerHeight) * 0.27;
let x = 0,
  y = 0,
  gx = 0,
  gy = 0,
  idle = 0,
  on = false,
  t0 = 0;
const say = () => {
  const n = F.filter((f) => f.classList.contains('lit')).length;
  S.classList.toggle('all', n === F.length);
  $('found').textContent =
    n === F.length
      ? 'That’s me. Nice to meet you.'
      : `Move the lamp light to find more. ${n} of ${F.length} found.`;
  $('lights').hidden = n === F.length;
  S.style.cursor = n === F.length ? 'auto' : '';
};

const all = () => {
  F.forEach((f) => f.classList.add('lit'));
  say();
};

const loop = (t) => {
  if (!on) return;
  requestAnimationFrame(loop);
  const dt = Math.min(50, t - t0);
  t0 = t;
  idle += dt;
  if (idle > 4500) {
    const f = F.find((f) => !f.classList.contains('lit'));
    if (f) {
      const b = f.getBoundingClientRect();
      gx = b.left + b.width / 2;
      gy = b.top + b.height / 2;
    }
  }

  const k = 1 - Math.exp(-dt / (idle > 4500 ? 900 : 90));
  x += (gx - x) * k;
  y += (gy - y) * k;
  const r = R0();
  S.style.setProperty('--mx', x + 'px');
  S.style.setProperty('--my', y + 'px');
  S.style.setProperty('--r', r * 1.35 + 'px');
  for (const f of F)
    if (!f.classList.contains('lit')) {
      const b = f.getBoundingClientRect();
      if (Math.hypot(b.left + b.width / 2 - x, b.top + b.height / 2 - y) < r * 0.62) {
        f.classList.add('lit');
        say();
      }
    }
};

const mv = (e) => {
  gx = e.clientX;
  gy = e.clientY;
  idle = 0;
};

S.addEventListener('pointermove', mv);
S.addEventListener('pointerdown', mv);
$('lights').onclick = all;
hooks.about = {
  size() {
    if (!on) {
      const v = view('about');
      x = gx = innerWidth / 2 + ((575 - v.x) * innerWidth) / v.w;
      y = gy = innerHeight / 2 + ((470 - v.y) * innerWidth) / v.w;
      S.style.setProperty('--mx', x + 'px');
      S.style.setProperty('--my', y + 'px');
      S.style.setProperty('--r', R0() * 1.35 + 'px');
    }
    say();
  },
  open() {
    on = true;
    idle = 0;
    t0 = performance.now();
    calm.matches ? all() : requestAnimationFrame(loop);
  },
  close() {
    on = false;
  },
};
