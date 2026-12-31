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
$('sun').onclick = () => $('sun').setAttribute('aria-pressed', root.classList.toggle('night'));
// swap in the large photo once it has loaded; phones get the same photo in a lighter file
const large = new Image();
large.onload = () => (cam.querySelector('img').src = large.src);
large.src = matchMedia('(max-width: 820px), (max-height: 500px)').matches
  ? 'room2-phone.webp'
  : 'room2.jpg';
