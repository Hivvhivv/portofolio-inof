import { $, room, cam, mouse, state } from './helpers.js';
import { lap } from './laptop.js';

// object on the desk -> place: x, y, w, h in picture pixels
const spots = [
  ['journal', 'My Space', 20, 545, 480, 390],
  ['about', 'About Me', 495, 350, 275, 340],
  ['projects', 'My Projects', 823, 543, 260, 205],
  ['journey', 'My Journey', 1076, 232, 182, 150],
  ['contact', 'Contact Me', 1140, 505, 106, 225],
  ['interests', 'My Interests', 1262, 470, 285, 242],
];
const dim = cam.querySelector('.dim');
let lit = null;

export const light = (id) => {
  if (id === lit) return;
  lit = id;
  for (const [k, , x, y, w, h] of spots) {
    const on = k === id;
    $('m-' + k).classList.toggle('on', on);
    $('h-' + k).classList.toggle('on', on);
    if (k === 'projects') $('scrn').classList.toggle('on', on || (state.busy && !lap.hidden));
    if (on) {
      dim.style.setProperty('--hx', (x + w / 2) / 16.72 + '%');
      dim.style.setProperty('--hy', (y + h / 2) / 9.41 + '%');
    }
  }

  cam.classList.toggle('lit', !!id);
};

for (const [id, name, x, y, w, h] of spots) {
  const a = document.createElement('a');
  a.className = 'hot';
  a.id = 'h-' + id;
  a.href = '#' + id;
  a.setAttribute('aria-label', name);
  a.style.cssText = `left:${x / 16.72}%;top:${y / 9.41}%;width:${w / 16.72}%;height:${h / 9.41}%`;
  a.onpointerenter = (e) => {
    if (e.pointerType === 'mouse' && !state.busy) light(id);
  };

  a.onpointerleave = (e) => {
    if (e.pointerType === 'mouse' && !state.busy) light(null);
  };

  a.onfocus = () => {
    if (a.matches(':focus-visible')) light(id);
  };

  a.onblur = () => {
    if (!state.busy && mouse.matches) light(null);
  };

  cam.append(a);
}

// phones: the object nearest the middle of the screen gets its arrow

export const nearest = () => {
  if (mouse.matches || state.busy || state.scene) return;
  const m = room.scrollLeft + room.clientWidth / 2,
    s = cam.clientWidth / 1672;
  let best = null,
    d = room.clientWidth * 0.42;
  for (const [id, , x, , w] of spots) {
    const q = Math.abs((x + w / 2) * s - m);
    if (q < d) {
      d = q;
      best = id;
    }
  }

  light(best);
};

room.addEventListener('scroll', nearest, { passive: true });
// narrow windows with a mouse: the room pans with the pointer
let want = 0,
  panning = false;
const pan = () => {
  const d = want - room.scrollLeft;
  if (Math.abs(d) < 2 || state.busy || state.scene) {
    panning = false;
    return;
  }

  room.scrollLeft += Math.sign(d) * Math.max(1, Math.abs(d) * 0.08);
  requestAnimationFrame(pan);
};

room.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  const over = room.scrollWidth - room.clientWidth;
  if (over < 8) return;
  want = over * Math.min(1, Math.max(0, (e.clientX / room.clientWidth - 0.15) / 0.7));
  if (!panning) {
    panning = true;
    requestAnimationFrame(pan);
  }
});
