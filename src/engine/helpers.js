export const $ = (i) => document.getElementById(i);
export const room = $('room'),
  cam = $('cam'),
  bar = $('bar'),
  root = document.documentElement;
export const calm = matchMedia('(prefers-reduced-motion: reduce)'),
  mouse = matchMedia('(hover:hover)');
// shared by the desk, the laptop and the camera
export const state = { busy: false, scene: null };
export const E = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`),
  cl = (v) => Math.min(1, Math.max(0, v)),
  sm = (v) => (v = cl(v)) * v * (3 - 2 * v),
  pic = (p, i) => 'img/' + p.img[i - 1];
export const play = (ms, f, end) => {
  let t0;
  const st = (n) => {
    t0 ??= n;
    const p = Math.min(1, (n - t0) / ms);
    f(p);
    p < 1 ? requestAnimationFrame(st) : end();
  };

  requestAnimationFrame(st);
};

export const glide = (v) => (v = cl(v)) * v * v * (v * (v * 6 - 15) + 10);
export const io = (v) => ((v = cl(v)) < 0.5 ? 4 * v * v * v : 1 - (-2 * v + 2) ** 3 / 2);
