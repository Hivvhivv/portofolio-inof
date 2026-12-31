// Runs once, after React has put the page in the document.
import { $, cam, root } from './helpers.js';
import { nearest } from './desk.js';
import { route } from './camera.js';
import './about.js';
import './journey.js';
import './interests.js';
import './journal.js';
import './contact.js';

nearest();
const start = location.hash.slice(1);
if (start && start !== 'home') route(start, true);
// the night photo is only downloaded once someone turns the night light on
let dark = null;
const nightPhoto = () => {
  if (dark) return;
  dark = new Image();
  dark.className = 'nightpic';
  dark.alt = '';
  dark.onload = () => {
    cam.querySelector('img').after(dark);
    void dark.offsetWidth; // so that it fades in
    root.classList.add('nightready');
  };
  dark.onerror = () => (dark = null); // the dimmed day photo stays, the next click tries again
  dark.src = 'room-night.webp';
};

$('sun').onclick = () => {
  const on = root.classList.toggle('night');
  $('sun').setAttribute('aria-pressed', on);
  if (on) nightPhoto();
  try {
    localStorage.setItem('night', on ? '1' : '0');
  } catch {}
};

if (root.classList.contains('night')) {
  $('sun').setAttribute('aria-pressed', true);
  nightPhoto();
}
// swap in the large photo once it has loaded; phones get the same photo in a lighter file
const large = new Image();
large.onload = () => (cam.querySelector('img').src = large.src);
large.src = matchMedia('(max-width: 820px), (max-height: 500px)').matches
  ? 'room2-phone.webp'
  : 'room2.jpg';
