import { $, state } from './helpers.js';
import { hooks } from './camera.js';

/* INTERESTS: a book you can leaf through */
const S = $('s-interests'),
  bk = $('book'),
  leaf = [...bk.querySelectorAll('.leaf')],
  base = [...bk.querySelectorAll('.bk>.pg')],
  N = leaf.length;
let n = 0,
  one = false;
const show = (v) => {
  n = Math.max(0, Math.min(one ? N * 2 : N * 2, v));
  if (!one && n % 2) n++;
  const t = Math.ceil(n / 2);
  leaf.forEach((l, i) => {
    const on = i < t;
    l.style.transform = `translateZ(${on ? i + 1 : N - i}px) rotateY(${on ? -180 : 0}deg)`;
    const [r, b] = l.children;
    r.inert = !(i === t && (!one || n % 2 === 0));
    b.inert = !(i === t - 1 && (!one || n % 2 === 1));
  });

  bk.style.transform = one ? `translateX(${n % 2 ? '' : '-'}${bk.offsetWidth / 4}px)` : '';
  $('pprev').disabled = n === 0;
  $('pnext').disabled = n >= N * 2;
  $('pnext').textContent = n >= N * 2 ? 'The end' : 'Turn the page';
};

const step = (d) => show(n + d * (one ? 1 : 2));
$('pnext').onclick = () => step(1);
$('pprev').onclick = () => step(-1);
bk.querySelectorAll('.chap').forEach((b) => (b.onclick = () => show(+b.dataset.n)));
let wheel = 0;
S.addEventListener(
  'wheel',
  (e) => {
    const t = performance.now();
    if (t - wheel < 950 || Math.abs(e.deltaY) < 8) return;
    wheel = t;
    step(Math.sign(e.deltaY));
  },
  { passive: true },
);
let sx = null;
S.addEventListener('pointerdown', (e) => (sx = e.target.closest('input') ? null : e.clientX));
S.addEventListener('pointerup', (e) => {
  if (sx !== null && Math.abs(e.clientX - sx) > 50) step(e.clientX < sx ? 1 : -1);
  sx = null;
});

addEventListener('keydown', (e) => {
  if (state.scene !== 'interests' || state.busy || e.target.type === 'range') return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});

$('rad').oninput = (e) => ($('demo').style.borderRadius = e.target.value + 'px');
$('demo').style.borderRadius = '8px';
let pr = 0;
$('demo').onclick = () =>
  ($('demo').textContent = ['Nice', 'Again?', 'Very round', 'OK, stop'][pr++ % 4]);
const D = [46, 82, 30, 97, 58, 71, 22];
let srt = false;
$('bars').innerHTML = D.map((h) => `<i style="height:${h}%"></i>`).join('');
const order = () => {
  const o = D.map((_, i) => i);
  if (srt) o.sort((a, b) => D[b] - D[a]);
  o.forEach((i, k) => {
    const b = $('bars').children[i];
    b.style.left = k * 14.6 + '%';
    b.classList.toggle('top', srt && k === 0);
  });

  $('sort').textContent = srt ? 'Mix it up' : 'Sort it';
  $('bmsg').textContent = srt
    ? 'There it is. Start with the red one.'
    : 'Which one matters most? Hard to say.';
};

$('sort').onclick = () => {
  srt = !srt;
  order();
};

order();
$('todo').onchange = () => {
  const c = $('todo').querySelectorAll(':checked').length;
  $('way').style.width = c * 25 + '%';
  $('pmsg').textContent =
    c === 4 ? 'Done, together. On to the next one.' : 'Tick the list and get us there.';
};

hooks.interests = {
  size() {
    one = innerWidth < innerHeight * 1.05 && innerWidth < 820;
    const mh = innerHeight - 150,
      pw = one ? Math.min(innerWidth * 0.86, mh * 0.8) : Math.min(innerWidth * 0.43, mh * 0.86),
      ph = Math.min(mh, pw * 1.42);
    bk.style.setProperty('--pw', pw + 'px');
    bk.style.setProperty('--ph', ph + 'px');
    show(n);
  },
};
