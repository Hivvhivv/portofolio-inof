import { GROUPS, PROJECTS, SKILL_SYMBOLS } from '../data/cards.js';
import { TECH } from '../data/tech.js';
import {
  $,
  E,
  bar,
  calm,
  cam,
  cl,
  glide,
  io,
  mouse,
  pic,
  play,
  room,
  root,
  sm,
  state,
} from './helpers.js';
import { light, nearest } from './desk.js';
import { leave } from './camera.js';

const ALL = GROUPS.flatMap(([, , k, L], g) => L.map((p, l) => ({ p, k, g, l })));
{
  let q = 0;
  ALL.forEach((c, i) => {
    if (c.g && !c.l) q += 0.45;
    c.at = i + q;
  });
}

const sec = $('tall'),
  osc = $('osc');
export const lap = $('lap');
const os = $('os'),
  veil = $('veil'),
  world = $('world'),
  cap = $('cap'),
  piles = $('piles'),
  head = sec.querySelector('.head');
world.innerHTML = ALL.map(
  ({ p, k }) =>
    `<a class="fc ${p.img ? 'p' : k}" href="#${p.id}" draggable="false">${p.img ? `<img src="${p.card ? 'img/' + p.card : pic(p, 1)}" alt="" draggable="false" style="background:${p.c};object-fit:${k === 'o' || p.id === 'cgroovy' || p.flat ? 'cover' : 'contain'}">` : k === 'c' ? `<div class="gl">${SKILL_SYMBOLS[p.id.slice(6)]}</div>` : '<i></i>'}<div class="t"><b>${E(p.n)}</b><span>${E(p.j)}</span></div></a>`,
).join('');
piles.innerHTML = GROUPS.map(
  (x) => `<button aria-label="Show ${x[4]}"><span>${x[4]}</span></button>`,
).join('');
export const cards = [...world.children];
const pb = [...piles.children],
  T0 = -0.75,
  T1 = ALL.at(-1).at + 0.8,
  DIR = [
    [-1, -0.35],
    [1, -0.6],
    [-0.6, 0.36],
    [0.72, 0.3],
    [-0.5, -0.95],
    [0.95, 0],
  ];
const rnd = (i, n) => {
  const v = Math.sin(i * 19.7 + n * 7.9) * 9301;
  return (v - Math.floor(v)) * 2 - 1;
};

export let now = -1;
let W,
  H,
  len = 1,
  PX = [],
  PY = 0,
  PS = 0.3,
  FS = 1,
  S = 0,
  pt = 0,
  mx = 0,
  my = 0,
  ax = 0,
  ay = 0;
const spotOf = (i) => ((ALL[i].at - T0) / (T1 - T0)) * len;
// final place of the laptop screen, and where its lid sits in the photo
let R = {};
const fit = () => {
  const w = innerWidth,
    h = innerHeight,
    nar = w < 760,
    fw = nar ? w - 12 : Math.min(w * 0.92, h * 1.52),
    fh = nar ? h - 44 : Math.min(h * 0.9, Math.max(fw / 1.68, 540));
  R = { w: fw, h: fh, x: (w - fw) / 2, y: nar ? 8 : (h - fh) / 2 - h * 0.012 };
  os.style.cssText = `left:${R.x}px;top:${R.y}px;width:${fw}px;height:${fh}px;--sh:${H || fh}px`;
};

const size = () => {
  root.classList.toggle('still', calm.matches);
  fit();
  W = osc.clientWidth;
  H = osc.clientHeight;
  os.style.setProperty('--sh', H + 'px');
  len = (T1 - T0) * 0.5 * H;
  sec.style.height = calm.matches ? '' : len + H + 'px';
  const nar = W < 760;
  PS = nar ? 0.27 : Math.min(0.36, H / 2300);
  const cw = 250 * PS,
    ch = 340 * PS,
    st = nar ? W / 3 : Math.max(cw + 34, 132),
    lh = 34;
  PY = H - (nar ? 30 : Math.max(28, H * 0.05)) - lh - ch / 2;
  FS = nar
    ? Math.max(0.5, Math.min(0.95, (H - 330) / 340))
    : Math.max(0.5, Math.min(1.15, (H - 150) / 370));
  PX = [0, 1, 2].map((g) =>
    nar ? st * (g + 0.5) : W - Math.max(W * 0.05, 20) - st * (2 - g) - st / 2,
  );
  pb.forEach(
    (b, g) =>
      (b.style.cssText = `left:${PX[g] - st / 2}px;top:${PY - ch / 2}px;width:${st}px;height:${ch + lh}px;--pw:${cw}px;--ph:${ch}px`),
  );
  if (calm.matches) {
    cards.forEach((c) => (c.style.cssText = ''));
    world.style.transform = '';
    now = -1;
    head.querySelector('h2').textContent = GROUPS[0][0];
    head.querySelector('p').textContent = GROUPS[0][1];
  }
};

const draw = (ms) => {
  requestAnimationFrame(draw);
  const dt = Math.min(0.05, (ms - pt) / 1000);
  pt = ms;
  if (lap.hidden || !$('detail').hidden || document.hidden || calm.matches) return;
  const y = osc.scrollTop;
  const T = ms / 1000,
    nar = W < 760;
  S += (y - S) * (1 - Math.exp(-dt * 7));
  if (Math.abs(y - S) > H * 3) S = y;
  ax += (mx - ax) * (1 - Math.exp(-dt * 4));
  ay += (my - ay) * (1 - Math.exp(-dt * 4));
  world.style.transform = `rotateY(${ax * 2.4}deg) rotateX(${-ay * 2}deg)`;
  const mun = sm((S + H * 0.52) / (H * 0.42));
  piles.style.opacity = mun;
  const raw = T0 + cl(S / len) * (T1 - T0);
  let bi = 0,
    bd = 9;
  ALL.forEach((c, i) => {
    const v = Math.abs(raw - c.at);
    if (v < bd) {
      bd = v;
      bi = i;
    }
  });

  const u = raw - ALL[bi].at,
    t = ALL[bi].at + (Math.abs(u) < 0.5 ? (Math.sign(u) * (Math.abs(u) * 2) ** 1.9) / 2 : u);
  cards.forEach((c, i) => {
    const { g, l, at } = ALL[i],
      d = at - t,
      fr = Math.max(0, d),
      e = sm(fr / 1.05),
      o = Math.max(0, -d),
      [cx, cy] = DIR[l % 6];
    // leave the pile, float, come to the front, then fly home
    const rel = sm((t - (at - l - 1.3) - l * 0.06) / 0.62),
      ret = sm((o - 0.12) / 0.78),
      k = rel * (1 - ret),
      arc = Math.sin(Math.PI * k),
      dir = ret ? 1 : -1;
    const fx = cx * e * W * (nar ? 0.33 : 0.3) * (1 + fr * 0.16) + (nar ? 0 : 0.06 * W),
      fy =
        -H * (nar ? 0.1 : 0.085) * (1 - e * 0.6) +
        cy * e * H * (nar ? 0.1 : 0.17) * (1 + fr * 0.1) +
        Math.sin(T * 0.6 + i * 1.9) * 6 * (0.3 + e),
      px = PX[g] - W / 2 + rnd(i, 1) * 3,
      py = PY - H / 2 + rnd(i, 2) * 3;
    c.style.transform = `translate3d(${px + (fx - px) * k + arc * dir * W * 0.05}px,${py + (fy - py) * k - arc * H * 0.05}px,${-fr * 330 * k - (1 - k) * l * 0.6 - (ret ? 30 * arc : 0)}px) rotateY(${k > 0 ? -cx * 20 * e + dir * arc * 26 : 0}deg) rotate(${rnd(i, 3) * 6 * (1 - k) + (cx * 7 * e + Math.sin(T * 0.5 + i) * 1.4) * k}deg) scale(${PS + (FS - PS) * k})`;
    c.style.opacity = mun * (1 - k + k * (d < 0.3 ? 1 : Math.max(0.3, 1 - (d - 0.3) * 0.24)));
    c.style.pointerEvents = k > 0.6 ? 'auto' : 'none';
  });

  if (bi !== now) {
    const g0 = now < 0 ? -1 : ALL[now].g;
    now = bi;
    const { p, g } = ALL[bi],
      a = cap.querySelector('a');
    cap.querySelector('h3').textContent = p.n;
    cap.querySelector('p').textContent = p.j;
    a.href = '#' + p.id;
    a.setAttribute('aria-label', 'Open the card ' + p.n);
    const pop = (x) => {
      x.classList.remove('pop');
      void x.offsetWidth;
      x.classList.add('pop');
    };
    pop(cap);
    if (g !== g0) {
      head.querySelector('h2').textContent = GROUPS[g][0];
      head.querySelector('p').textContent = GROUPS[g][1];
      pop(head);
      pb.forEach((b, i) => b.setAttribute('aria-current', i === g));
    }
  }

  cap.style.opacity = mun * cl(1.6 - bd * 1.7);
  cap.style.visibility = bd > 0.92 ? 'hidden' : '';
};

const jump = (i) => osc.scrollTo({ top: spotOf(i), behavior: 'smooth' });
pb.forEach((b, g) => (b.onclick = () => jump(ALL.findIndex((c) => c.g === g))));
cards.forEach((c, i) =>
  c.addEventListener('focus', () => {
    if (c.matches(':focus-visible') && !calm.matches) jump(i);
  }),
);
addEventListener(
  'pointermove',
  (e) => {
    if (e.pointerType === 'mouse') {
      mx = (e.clientX / W) * 2 - 1;
      my = (e.clientY / H) * 2 - 1;
    }
  },
  { passive: true },
);
addEventListener('resize', size);
calm.addEventListener('change', size);

// a card opens into its own page
const D = $('detail');
let from = null;

export const isCard = (id) => ALL.some((c) => c.p.id === id);
// The address follows the view, and the browser's Back button leads to the desk.
// history.state: h = steps back to the desk (unset after a direct link), up = the view before this one
export const keep = (id) => {
  const cur = location.hash.slice(1) || 'home',
    s = history.state,
    h = cur === 'home' ? 0 : s?.h;
  if (id === cur) return;
  try {
    if (id === 'home' && h > 0) history.go(-h);
    else if (id === 'projects' && isCard(cur) && s?.up === 'projects') history.back();
    else if (cur === 'home' || (isCard(id) && !isCard(cur)))
      history.pushState({ h: h === undefined ? h : h + 1, up: cur }, '', '#' + id);
    else history.replaceState(s, '', '#' + id);
  } catch {}
};

export const openCard = (id, box) => {
  const { p, k, g } = ALL.find((c) => c.p.id === id),
    L = GROUPS[g][3],
    i = L.indexOf(p),
    b = L[(i + 1) % L.length],
    was = D.hidden;
  if (was) from = document.activeElement;
  keep(id);
  const dl = [
      ['Type', k === 'c' ? 'Skill' : p.j],
      ['Team', p.team],
      ['Tools', k === 'c' ? p.j : p.tool || p.stack?.map(([t]) => TECH[t][0]).join(', ')],
    ].filter((x) => x[1]),
    fit2 = (x) => `style="background:${x.c || '#e2d1c0'}"`,
    img = (n, t) => `<div class="wd" ${fit2(p)}><img src="${pic(p, n)}" alt="${E(t)}"></div>`,
    rel = (p.r || []).map((r) => PROJECTS.find((x) => x.id === r));
  const duo = (h, t) => `<section class="dt dp"><h2>${h}</h2><p>${E(t)}</p></section>`,
    fig = (p.link
      ? `<a class="go" href="${E(p.link)}" target="_blank" rel="noopener">${p.link.includes('figma') ? 'Open in Figma' : 'Visit website'}</a>`
      : '') +
      (p.code
        ? `<a class="go alt" href="${E(p.code)}" target="_blank" rel="noopener">View code</a>`
        : ''),
    tech = p.stack
      ? `<section class="stp tech dp"><h2>Built with</h2><ul>${p.stack.map(([t, d]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${TECH[t][1]}"/></svg><div><h3>${TECH[t][0]}</h3><p>${E(d)}</p></div></li>`).join('')}</ul></section>`
      : '';
  D.innerHTML = `<div class="dbar"><i></i></div>
<header class="dhero pj ${k === 'c' ? 'sk1' : ''}" ${k === 'c' ? '' : fit2(p)}>${p.img ? `<div class="sh ${k === 'o' || p.id === 'cgroovy' || p.flat ? 'flat' : ''}"><img src="${pic(p, 1)}" alt="${E(p.n)}"></div>` : ''}<div class="tx" style="color:${['#ecd4c4', '#efe2b2'].includes(p.c) || p.flat || k === 'c' ? '#2a1a12' : '#fff'}"><h1>${E(p.n)}</h1><p>${E(p.s || p.a)}</p>${fig}</div></header>
<div class="dp"><dl class="meta">${dl.map((x) => `<div><dt>${x[0]}</dt><dd>${E(x[1])}</dd></div>`).join('')}</dl></div>
${k === 'c' ? '<div style="height:40px"></div>' : duo(k === 'p' ? 'What it is' : 'What it was', p.a) + (k === 'p' ? img(2, p.n + ' screens') : '') + duo(p.bh ? p.bh : k === 'o' ? 'What it gave me' : p.id === 'cgroovy' ? 'On the home page' : 'My part', p.b) + `<section class="stp dp" style="padding-bottom:56px"><h2>${p.wh || (k === 'p' ? 'What I worked on' : 'What I learned')}</h2><ol>${p.w.map((x) => `<li><h3>${E(x[0])}</h3><p>${E(x[1])}</p></li>`).join('')}</ol></section>` + tech}
${k === 'p' ? `<section class="pair dp" style="padding-block:0 64px">${img(3, p.n + ' screens')}<div><h2>${p.lh || 'What it taught me'}</h2><p style="margin-top:16px;font-size:19px">${E(p.l)}</p>${fig}</div></section>` : ''}
${rel.length ? `<section class="rel dp"><h2>I used this in</h2><div>${rel.map((x) => `<a href="#${x.id}"><img src="${pic(x, 1)}" alt="" style="background:${x.c};object-fit:${x.id === 'cgroovy' || x.flat ? 'cover' : 'contain'}"><b>${E(x.n)}</b>${E(x.j)}</a>`).join('')}</div></section>` : ''}
${L.length > 1 ? `<a class="dn" href="#${b.id}">${b.img ? `<img src="${pic(b, 2)}" alt="" loading="lazy">` : ''}<div class="dp"><span>Next card</span><b>${E(b.n)}</b></div></a>` : ''}`;
  D.hidden = false;
  D.scrollTop = 0;
  osc.inert = true;
  D.focus({ preventScroll: true });
  label(GROUPS[g][4] + ': ' + p.n);
  const v = D.getBoundingClientRect();
  if (was && box && !calm.matches)
    D.animate(
      [
        {
          clipPath: `inset(${Math.max(0, box.top - v.top)}px ${Math.max(0, v.right - box.right)}px ${Math.max(0, v.bottom - box.bottom)}px ${Math.max(0, box.left - v.left)}px round 10px)`,
          opacity: 0.4,
        },
        { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 },
      ],
      { duration: 800, easing: 'cubic-bezier(.2,.7,.2,1)' },
    );
};

// quiet: the laptop is closing too, so leave the address alone
export const shut = (quiet) => {
  if (D.hidden) return;
  D.hidden = true;
  osc.inert = false;
  if (!quiet) keep('projects');
  label();
  from?.focus?.({ preventScroll: true });
};

D.addEventListener(
  'scroll',
  () => {
    D.querySelector('.dbar i').style.transform =
      `scaleX(${D.scrollTop / Math.max(1, D.scrollHeight - D.clientHeight)})`;
  },
  { passive: true },
);
addEventListener('keydown', (e) => {
  if (lap.hidden || state.busy) return;
  if (e.key === 'Escape') D.hidden ? closeLap() : shut();
  else if (D.hidden && !calm.matches && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    e.preventDefault();
    jump(Math.min(ALL.length - 1, Math.max(0, now + (e.key === 'ArrowRight' ? 1 : -1))));
  }
});

const label = (t) => {
  $('ttl').textContent = t || 'Inof’s laptop';
  $('back').innerHTML =
    '<span aria-hidden="true" style="color:inherit">←</span>' +
    (t ? 'Back to the cards' : 'Back to the desk');
};

label();
$('back').onclick = () => (D.hidden ? closeLap() : shut());
$('off').onclick = () => closeLap();
lap.onclick = (e) => {
  if (e.target === lap || e.target === veil) closeLap();
};

lap.addEventListener(
  'wheel',
  (e) => {
    if (e.target === lap || e.target === veil) e.preventDefault();
  },
  { passive: false },
);

// z 0: the screen on the desk, z 1: screen fills the view. Room and laptop share one camera.
const LID = [823, 543, 261, 158];
let L0;
const measure = () => {
  cam.style.transform = '';
  const b = cam.getBoundingClientRect(),
    s = b.width / 1672;
  L0 = { x: b.left + LID[0] * s, y: b.top + LID[1] * s, w: LID[2] * s, h: LID[3] * s };
};

const pose = (z, show = 1) => {
  const mix = (a, b) => a * (b / a) ** z,
    w = mix(L0.w, R.w),
    h = mix(L0.h, R.h),
    k = Math.max(w / L0.w, h / L0.h),
    q = R.w === L0.w ? z : (w - L0.w) / (R.w - L0.w),
    ax0 = L0.x + L0.w / 2,
    ay0 = L0.y + L0.h / 2,
    cx = ax0 + (R.x + R.w / 2 - ax0) * q,
    cy = ay0 + (R.y + R.h / 2 - ay0) * q;
  cam.style.transformOrigin = `${(LID[0] + LID[2] / 2) / 16.72}% ${(LID[1] + LID[3] / 2) / 9.41}%`;
  cam.style.transform = `translate(${cx - ax0}px,${cy - ay0}px) scale(${k})`;
  veil.style.opacity = z * 0.5;
  os.style.opacity = show;
  os.style.transform =
    z === 1
      ? 'none'
      : `translate(${cx - R.x - R.w / 2}px,${cy - R.y - R.h / 2}px) scale(${w / R.w},${h / R.h})`;
  os.querySelector('.deck').style.opacity = cl(z * 3 - 1);
};

export const openLap = (card, quick) => {
  if (state.busy) return;
  if (!lap.hidden) {
    if (card) openCard(card);
    return;
  }

  if (state.scene) {
    leave(() => openLap(card));
    return;
  }

  state.busy = true;
  keep(card || 'projects');
  light('projects');
  const aim =
      room.scrollLeft +
      cam.getBoundingClientRect().left -
      room.getBoundingClientRect().left +
      ((LID[0] + LID[2] / 2) * cam.clientWidth) / 1672 -
      room.clientWidth / 2,
    go0 = Math.max(0, Math.min(room.scrollWidth - room.clientWidth, aim)),
    far = Math.abs(go0 - room.scrollLeft) > 30 && !quick && !calm.matches;
  room.scrollTo({ left: go0, behavior: far ? 'smooth' : 'instant' });
  setTimeout(
    () => {
      document.querySelector('main').inert = bar.inert = true;
      lap.hidden = false;
      D.hidden = true;
      osc.inert = false;
      label();
      size();
      osc.scrollTop = 0;
      S = 0;
      now = -1;
      measure();
      $('scrn').classList.add('on');
      $('home').classList.add('leaving');
      bar.style.opacity = 0;
      light(null);
      $('scrn').classList.add('on');
      const done = () => {
        pose(1);
        os.classList.add('lit');
        state.busy = false;
        osc.focus({ preventScroll: true });
        if (card) openCard(card);
      };
      if (calm.matches || quick) {
        osc.scrollTop = calm.matches ? 0 : spotOf(0);
        done();
        return;
      }
      pose(0, 0);
      play(
        2300,
        (p) => {
          const t = p * 2300;
          if (t > 900) os.classList.add('lit');
          pose(glide((t - 150) / 1500), sm((t - 250) / 500));
          osc.scrollTop = spotOf(0) * io((t - 1050) / 1200);
        },
        done,
      );
    },
    far ? 520 : 0,
  );
};

export const closeLap = (then) => {
  if (state.busy || lap.hidden) return;
  state.busy = true;
  shut(true);
  if (typeof then !== 'function') keep('home');
  const done = () => {
    lap.hidden = true;
    os.classList.remove('lit');
    os.style.transform = '';
    cam.style.transform = '';
    $('scrn').classList.remove('on');
    os.style.opacity = '';
    $('home').classList.remove('leaving');
    bar.style.opacity = '';
    document.querySelector('main').inert = bar.inert = false;
    state.busy = false;
    nearest();
    if (typeof then === 'function') {
      then();
      return;
    }
    if (mouse.matches) $('h-projects').focus({ preventScroll: true });
  };

  if (calm.matches) {
    done();
    return;
  }

  measure();
  pose(1);
  $('scrn').classList.add('on');
  play(
    1450,
    (p) => {
      const t = p * 1450;
      pose(1 - glide(t / 1400), 1 - sm((t - 850) / 450));
      if (t > 300) os.classList.remove('lit');
    },
    done,
  );
};

addEventListener('resize', () => {
  if (!lap.hidden && !state.busy) {
    measure();
    pose(1);
  }
});

size();
requestAnimationFrame(draw);
