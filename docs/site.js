/* Motion plan (see SPEC.md)
   Load:   the planned route draws itself once, spawn to exit.
   Scroll: the camera and the marker follow that route; each article names its spot (data-cam) and how far along it is (data-at).
   Input:  see common.js.
   Reduced motion: the map cuts from spot to spot, with nothing travelling. */
import { clamp, damp, reducedMotion, onReducedMotion, onScroll } from './kit/motion-core.js?v=c8d500fe';
import { $, $$ } from './common.js?v=c8d500fe';

// ---- the route on the map
const MAP = { w: 1074, h: 990 };
const ROUTE = [[707, 213], [689, 486], [657, 550], [427, 717], [337, 612], [381, 439], [541, 874]];
const PINS = [0, 1, 3, 4, 5], EXIT = { cam: [541, 800, 2], at: 0.95 };   // stops short, so the marker never hides the word
const far = [0];
ROUTE.slice(1).forEach((p, i) => far.push(far[i] + Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1])));
const at = (i) => far[i] / far.at(-1);
function walk(t) {                                   // the points passed so far, ending where you are
  const d = clamp(t) * far.at(-1); let i = 1;
  while (i < far.length - 1 && far[i] < d) i++;
  const [a, b] = [ROUTE[i - 1], ROUTE[i]], u = (d - far[i - 1]) / (far[i] - far[i - 1]);
  return { points: [...ROUTE.slice(0, i), [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]], turn: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 90 };
}

const raid = $('.raid'), field = $('.field'), img = $('img', field), svg = $('svg', field);
const [casing, plan, done, you] = ['.case', '.plan', '.done', '.you'].map((s) => $(s, svg)), pins = $$('.pin', svg), out = $('.out', svg);
const spots = $$('[data-cam]').map((el) => ({ el, cam: el.dataset.cam.split(' ').map(Number), at: +el.dataset.at }));
let box = { w: 1, h: 1 }, now = null, goal = null, drawn = 1, drawStart = 0, raf = 0, last = 0;

function paint() {
  const [x, y, zoom, t] = now, s = Math.min(box.w / MAP.w, box.h / MAP.h) * 0.94 * Math.exp(zoom);
  const put = (p) => [(box.w / 2 + (p[0] - x) * s).toFixed(1), (box.h / 2 + (p[1] - y) * s).toFixed(1)];
  const line = (points) => 'M' + points.map((p) => put(p).join(' ')).join('L'), move = (el, p, extra = '') => el.setAttribute('transform', `translate(${put(p).join(' ')})${extra}`);
  const [ox, oy] = put([0, 0]), me = walk(t), ahead = line(walk(drawn).points);
  img.style.transform = `translate(${ox}px,${oy}px) scale(${s / 2})`;     // the picture is laid out at twice the map's units
  casing.setAttribute('d', ahead); plan.setAttribute('d', ahead); done.setAttribute('d', line(me.points));
  pins.forEach((pin, i) => { move(pin, ROUTE[PINS[i]]); pin.style.opacity = drawn >= at(PINS[i]) - 1e-6 ? 1 : 0; });
  move(out, ROUTE.at(-1)); out.style.opacity = drawn >= 1 ? 1 : 0;
  move(you, me.points.at(-1), ` rotate(${me.turn.toFixed(1)})`);
}

const target = ({ cam, at: t }) => [cam[0], cam[1], Math.log(cam[2]), t];
function aim(vh) {
  const top = raid.getBoundingClientRect(), line = vh * (innerWidth > 900 ? 0.5 : 0.75);
  // how far each spot is past the reading line; the exit is reached as the map lets go
  const past = [...spots.map((s) => line - s.el.getBoundingClientRect().top), vh - top.bottom];
  past[0] = Math.max(0, past[0]);
  const stops = [...spots, EXIT]; let i = 0;
  while (i < stops.length - 1 && past[i + 1] >= 0) i++;
  let to = target(stops[i]);
  if (!reducedMotion() && i < stops.length - 1) {
    const u = past[i] / (past[i] - past[i + 1]), k = clamp((u - 0.4) / 0.6), e = k * k * (3 - 2 * k), next = target(stops[i + 1]);
    to = to.map((v, n) => v + (next[n] - v) * e);
  }
  goal = to;
  const here = spots[Math.min(i, spots.length - 1)].el.closest('section[id]')?.id;
  $$('.way').forEach((a) => (a.hash === '#' + here && past.at(-1) < vh / 2 ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  if (!now || reducedMotion()) { now = goal; paint(); if (drawn < 1) wake(); } else wake();
}
function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
function tick(ms) {
  const dt = last ? Math.min(0.1, (ms - last) / 1000) : 1 / 60; last = ms; raf = 0;
  if (drawn < 1) { drawStart ||= ms + 200; const u = clamp((ms - drawStart) / 1900); drawn = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; }
  now = now.map((v, n) => damp(v, goal[n], 9, dt));
  const still = Math.hypot(now[0] - goal[0], now[1] - goal[1]) < 0.05 && Math.abs(now[2] - goal[2]) < 1e-4 && Math.abs(now[3] - goal[3]) < 1e-4;
  if (still) now = goal;
  paint();
  if (!still || drawn < 1) raf = requestAnimationFrame(tick);
}

svg.removeAttribute('viewBox'); you.removeAttribute('visibility'); field.classList.add('live');
new ResizeObserver(() => { box = { w: field.clientWidth, h: field.clientHeight }; if (now) paint(); }).observe(field);
box = { w: field.clientWidth, h: field.clientHeight };
if (!reducedMotion()) drawn = 0;
onScroll(aim);
onReducedMotion((calm) => { if (calm) { drawn = 1; if (goal) { now = goal; paint(); } } });
