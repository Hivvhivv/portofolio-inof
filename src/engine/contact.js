import { LINKS, MAIL } from '../data/contact.js';
import { $, calm } from './helpers.js';
import { hooks } from './camera.js';

/* CONTACT: ice cubes and a straw */
const S = $('s-contact'),
  st = $('straw'),
  sample = MAIL.endsWith('@example.com'),
  // a cube with an address is a real link, the others are buttons that only show a message
  I = LINKS.map(([n, u], i) => {
    const to = n === 'Email' ? (sample ? '' : 'mailto:' + MAIL) : u,
      e = document.createElement(to ? 'a' : 'button');
    if (to) {
      e.href = to;
      e.draggable = false;
      if (n !== 'Email') {
        e.target = '_blank';
        e.rel = 'noopener';
      }
    }

    e.className = 'ice';
    e.textContent = n;
    $('ices').append(e);
    return { e, i, x: 0, y: 0, vx: 0, vy: 0, a: (i - 1.5) * 9, va: 0 };
  });
let on = false,
  t0 = 0,
  s = 150,
  px = 0,
  py = 0,
  qx = 0,
  qy = 0,
  sx = 0,
  sy = 0,
  placed = false;
const say = (t) => ($('msg').textContent = t);
I.forEach(
  (c) =>
    (c.e.onclick = async () => {
      const [n, u] = LINKS[c.i];
      if (n === 'Email') {
        try {
          await navigator.clipboard.writeText(MAIL);
          say(MAIL + ' is copied.' + (sample ? ' Sample address.' : ''));
        } catch {
          say(MAIL + (sample ? ' (sample address)' : ''));
        }
      } else if (u) say('Opening ' + n + ' in a new tab.');
      else say(n + ' link goes here soon.');
    }),
);
const mv = (e) => {
  px = e.clientX;
  py = e.clientY;
};

S.addEventListener('pointermove', mv);
S.addEventListener('pointerdown', mv);
const put = () => {
  for (const c of I)
    c.e.style.transform = `translate(${c.x - s / 2}px,${c.y - s / 2}px) rotate(${c.a}deg)`;
  const lean = (sx / innerWidth - 0.5) * -26;
  st.style.transform = `translate(${sx}px,${sy}px) rotate(${lean}deg)`;
};

const loop = (t) => {
  if (!on) return;
  requestAnimationFrame(loop);
  const d = Math.min(2.4, (t - t0) / 16.7);
  t0 = t;
  sx += (px - sx) * 0.16 * d;
  sy += (py - sy) * 0.16 * d;
  const mx = (sx - qx) / d,
    my = (sy - qy) / d;
  qx = sx;
  qy = sy;
  const w = innerWidth,
    h = innerHeight,
    top = 70,
    bot = h * (w < h ? 0.68 : 0.66);
  for (const c of I) {
    const X = c.x - sx,
      Y = c.y - sy,
      r = Math.hypot(X, Y),
      near = Math.exp(-((r / (s * 1.5)) ** 2));
    c.vx += (mx * 0.09 * near + Math.sin(t / 1700 + c.i * 2) * 0.018) * d;
    c.vy += (my * 0.09 * near + Math.cos(t / 1400 + c.i * 1.7) * 0.022) * d;
    c.va += ((X * my - Y * mx) / (s * s)) * 0.5 * near * d;
    const f = 0.972 ** d;
    c.vx *= f;
    c.vy *= f;
    c.va *= f;
    c.x += c.vx * d;
    c.y += c.vy * d;
    c.a += c.va * d;
    c.a *= 0.996;
    const m = s * 0.56;
    if (c.x < m) {
      c.x = m;
      c.vx = Math.abs(c.vx) * 0.6;
    }
    if (c.x > w - m) {
      c.x = w - m;
      c.vx = -Math.abs(c.vx) * 0.6;
    }
    if (c.y < top + m * 0.6) {
      c.y = top + m * 0.6;
      c.vy = Math.abs(c.vy) * 0.6;
    }
    if (c.y > bot - m) {
      c.y = bot - m;
      c.vy = -Math.abs(c.vy) * 0.6;
    }
  }

  for (let i = 0; i < 4; i++)
    for (let j = i + 1; j < 4; j++) {
      const a = I[i],
        b = I[j],
        X = b.x - a.x,
        Y = b.y - a.y,
        r = Math.hypot(X, Y) || 1,
        o = s * 1.14 - r;
      if (o > 0) {
        const u = X / r,
          v = Y / r;
        a.x -= (u * o) / 2;
        a.y -= (v * o) / 2;
        b.x += (u * o) / 2;
        b.y += (v * o) / 2;
        const k = (b.vx - a.vx) * u + (b.vy - a.vy) * v;
        if (k < 0) {
          a.vx += u * k * 0.8;
          a.vy += v * k * 0.8;
          b.vx -= u * k * 0.8;
          b.vy -= v * k * 0.8;
        }
      }
    }
  put();
};

hooks.contact = {
  size() {
    const w = innerWidth,
      h = innerHeight;
    s = Math.max(104, Math.min(170, w * 0.29, h * 0.21));
    S.style.setProperty('--s', s + 'px');
    const nar = w < s * 5.4;
    if (!on || !placed) {
      I.forEach((c, i) => {
        c.x = nar ? w * (i % 2 ? 0.72 : 0.28) : w * (0.2 + 0.2 * i);
        c.y = nar ? h * (i < 2 ? 0.24 : 0.47) : h * (i % 2 ? 0.46 : 0.32);
      });
      px = sx = qx = w * 0.52;
      py = sy = qy = h * (nar ? 0.35 : 0.3);
      placed = true;
    }
    put();
  },
  open() {
    on = true;
    t0 = performance.now();
    if (!calm.matches) requestAnimationFrame(loop);
  },
  close() {
    on = false;
  },
};
