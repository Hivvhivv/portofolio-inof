import { $, bar, calm, cam, glide, mouse, play, room, sm, state } from './helpers.js';
import { light, nearest } from './desk.js';
import { cards, closeLap, isCard, keep, lap, now, openCard, openLap, shut } from './laptop.js';

/* ==== CAMERA: a view is a centre x, y and a width w, in picture pixels ==== */
const VIEWS = {
  about: (r) =>
    r > 1 ? { x: 455, y: 385, w: Math.min(680, 560 * r) } : { x: 400, y: 400, w: 620 * r },
  journey: (r) => ({ x: 1166, y: 308, w: Math.min(158, 128 * r) }),
  interests: (r) => ({ x: 1412, y: 645, w: Math.min(226, 108 * r) }),
  journal: (r) =>
    r > 1 ? { x: 335, y: 455, w: Math.min(670, 600 * r) } : { x: 290, y: 430, w: 600 * r },
  contact: (r) => ({ x: 1193, y: 656, w: Math.min(78, 86 * r) }),
};

export const view = (id) => {
  const r = innerWidth / innerHeight,
    v = VIEWS[id](r);
  v.w = Math.min(v.w, 1672, 941 * r);
  const h = v.w / r;
  v.x = Math.min(1672 - v.w / 2, Math.max(v.w / 2, v.x));
  v.y = Math.min(941 - h / 2, Math.max(h / 2, v.y));
  return v;
};

let B, C; // B: the picture at rest, C: where the camera is
const rest = () => {
  cam.style.transform = '';
  const b = cam.getBoundingClientRect();
  B = { x: b.left, y: b.top, s: b.width / 1672 };
};

const homeView = () => ({
  x: (innerWidth / 2 - B.x) / B.s,
  y: (innerHeight / 2 - B.y) / B.s,
  w: innerWidth / B.s,
});

const aim = (v) => {
  C = v;
  const k = innerWidth / v.w / B.s;
  cam.style.transformOrigin = '0 0';
  cam.style.transform = `translate(${innerWidth / 2 - B.x - v.x * B.s * k}px,${innerHeight / 2 - B.y - v.y * B.s * k}px) scale(${k})`;
};

const lay3 = (id, v, o) => {
  const t = view(id),
    k = t.w / C.w,
    el = $('s-' + id);
  el.style.opacity = o;
  el.style.transform =
    k === 1 && t.x === C.x
      ? 'none'
      : `translate(${((t.x - C.x) * innerWidth) / C.w}px,${((t.y - C.y) * innerWidth) / C.w}px) scale(${k})`;
};

const ORDER = ['about', 'journey', 'projects', 'interests', 'journal', 'contact'],
  NAME = {
    about: 'About me',
    journey: 'My journey',
    projects: 'My projects',
    interests: 'My interests',
    journal: 'My space',
    contact: 'Contact',
  };

export const hooks = {}; // per place: open(), close(), size()
const lock = (on) => {
  document.querySelector('main').inert = bar.inert = on;
  $('home').classList.toggle('leaving', on);
  bar.style.opacity = on ? 0 : '';
};

const fly = (id, quick) => {
  // home -> place, place -> place, or place -> home (id null)
  const was = state.scene,
    to = id ? view(id) : homeView(),
    from = { ...C },
    out = was && $('s-' + was),
    z = Math.log(to.w / from.w),
    hop = was && id ? Math.log(Math.max(1, Math.min(1100 / Math.max(to.w, from.w), 9))) : 0;
  state.scene = id;
  if (id) {
    $('s-' + id).hidden = false;
    hooks[id]?.size?.();
  }

  const nx = id && ORDER[ORDER.indexOf(id) + 1];
  if (id) {
    $('snext').innerHTML = nx
      ? `${NAME[nx]}<span aria-hidden="true">→</span>`
      : 'Start again<span aria-hidden="true">→</span>';
    $('snext').dataset.to = nx || 'about';
  }

  $('sbar').hidden = false;
  $('sbar').style.opacity = 0;
  if (was) hooks[was]?.close?.();
  const end = () => {
    if (out) out.hidden = true;
    state.busy = false;
    if (id) {
      aim(to);
      lay3(id, to, 1);
      $('sbar').style.opacity = 1;
      $('s-' + id).focus({ preventScroll: true });
      hooks[id]?.open?.();
    } else {
      cam.style.transform = '';
      $('sbar').hidden = true;
      lock(false);
      nearest();
      const h = $('h-' + was);
      if (mouse.matches) h.focus({ preventScroll: true });
      const t = after;
      after = null;
      t?.();
    }
  };

  if (quick || calm.matches) {
    aim(to);
    end();
    return;
  }

  state.busy = true;
  play(
    was && id ? 2100 : 1700,
    (p) => {
      const e = glide(p),
        w = Math.exp(Math.log(from.w) + z * e + hop * Math.sin(Math.PI * e)),
        q = hop || Math.abs(z) < 0.01 ? e : (w - from.w) / (to.w - from.w);
      aim({ x: from.x + (to.x - from.x) * q, y: from.y + (to.y - from.y) * q, w });
      if (out) lay3(was, 0, 1 - sm(p / (hop ? 0.3 : 0.45)));
      if (id) lay3(id, 0, sm((p - 0.58) / 0.3));
    },
    end,
  );
};

let after = null;

export const enter = (id, quick) => {
  if (state.busy || state.scene === id) return;
  keep(id);
  if (id === 'projects') {
    state.scene ? leave(() => openLap()) : openLap(null, quick);
    return;
  }

  if (!lap.hidden) {
    closeLap(() => enter(id));
    return;
  }

  if (state.scene) {
    fly(id, quick);
    return;
  }

  const go0 = () => {
    lock(true);
    light(null);
    rest();
    C = homeView();
    fly(id, quick);
  };

  // phones: bring the object into sight first
  const v = view(id),
    s = cam.clientWidth / 1672,
    l = Math.max(0, Math.min(room.scrollWidth - room.clientWidth, v.x * s - room.clientWidth / 2)),
    far = Math.abs(l - room.scrollLeft) > 30 && !quick && !calm.matches;
  if (room.scrollWidth - room.clientWidth > 8)
    room.scrollTo({ left: l, behavior: far ? 'smooth' : 'instant' });
  if (far) {
    state.busy = true;
    setTimeout(() => {
      state.busy = false;
      go0();
    }, 480);
  } else go0();
};

export const leave = (then) => {
  if (state.busy || !state.scene) return;
  after = then || null;
  if (!then) keep('home');
  fly(null);
};

$('sback').onclick = () => leave();
$('snext').onclick = () => enter($('snext').dataset.to);
addEventListener('resize', () => {
  if (state.scene && !state.busy) {
    rest();
    const v = view(state.scene);
    aim(v);
    lay3(state.scene, v, 1);
    hooks[state.scene]?.size?.();
  } else if (!state.scene && !state.busy) nearest();
});

addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.scene && !state.busy) leave();
});

export const route = (id, quick) => {
  if (isCard(id)) {
    if (!lap.hidden) openCard(id);
    else if (state.scene) leave(() => openLap(id));
    else openLap(id, quick);
  } else if (id === 'projects' && !lap.hidden) shut();
  else if (ORDER.includes(id)) enter(id, quick);
  else if (state.scene) leave();
  else if (!lap.hidden) closeLap();
};

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  const id = a.hash.slice(1);
  if (isCard(id) && !lap.hidden) {
    openCard(
      id,
      (a.classList.contains('fc') ? a : cards[Math.max(0, now)]).getBoundingClientRect(),
    );
    return;
  }

  if (a.classList.contains('hot') && !mouse.matches && !state.busy) {
    light(id);
    setTimeout(() => route(id), 350);
  } else route(id);
});

// Back or Forward during a camera move: follow once the move is done
let late = 0;
const follow = () => {
  clearTimeout(late);
  if (state.busy) late = setTimeout(follow, 80);
  else route(location.hash.slice(1));
};

addEventListener('hashchange', follow);
// scrolling down at the desk starts the tour
let push = 0;
$('home').addEventListener(
  'wheel',
  (e) => {
    if (state.busy || state.scene || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    push = Math.max(0, push + e.deltaY);
    if (push > 120) {
      push = 0;
      enter('about');
    }
  },
  { passive: true },
);
let ty = 0,
  tx = 0;
$('home').addEventListener(
  'touchstart',
  (e) => {
    ty = e.touches[0].clientY;
    tx = e.touches[0].clientX;
  },
  { passive: true },
);
$('home').addEventListener(
  'touchend',
  (e) => {
    const t = e.changedTouches[0];
    if (ty - t.clientY > 70 && ty - t.clientY > Math.abs(tx - t.clientX) * 1.3) enter('about');
  },
  { passive: true },
);
