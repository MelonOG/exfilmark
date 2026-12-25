/* Shared by every page: motion state, price tag switch, picture choices, full screenshots, download buttons. */
import { reducedMotion, onReducedMotion, inView, signal } from './kit/motion-core.js?v=c8d500fe';

export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// a slide between pages that the browser gives up on isn't an error
for (const e of ['pageswap', 'pagereveal']) addEventListener(e, ({ viewTransition: v }) => { for (const p of [v?.ready, v?.finished, v?.updateCallbackDone]) p?.catch(() => {}); });

onReducedMotion((calm) => signal(calm ? 'reduced' : 'ready'));

// ---- header menus: CSS opens them on hover and Tab. Here, Escape closes them and a first tap opens instead of following the link.
$$('.group').forEach((g) => {
  $('.way', g).addEventListener('click', (e) => { if (e.pointerType === 'touch' && g.classList.toggle('open')) e.preventDefault(); });
  for (const e of ['pointerleave', 'focusout']) g.addEventListener(e, () => g.classList.remove('shut'));
});
addEventListener('click', (e) => $$('.group.open').forEach((g) => g.contains(e.target) || g.classList.remove('open')));
addEventListener('keydown', (e) => e.key === 'Escape' && $$('.group').forEach((g) => {
  g.classList.remove('open');
  if (g.contains(document.activeElement)) $('.way', g).focus();
  if (g.matches(':hover, :focus-within')) g.classList.add('shut');
}));

// ---- price tags on the main page: they appear once when you reach them, then the button is yours
const loot = $('.loot');
if (loot) {
  const toggle = $('button', loot), show = (on) => { loot.classList.toggle('off', !on); toggle.setAttribute('aria-pressed', on); };
  toggle.hidden = false;
  toggle.onclick = () => show(loot.classList.contains('off'));
  if (!reducedMotion()) { show(false); inView($('div', loot), () => setTimeout(() => show(true), 700), { amount: 0.6 }); }
}

// ---- one picture with choices: each radio button's value is the picture to show
$$('.choose').forEach((figure) => {
  const img = $('img', figure), set = $('fieldset', figure);
  set.hidden = false;
  $(':checked', set) || ($('input', set).checked = true);
  const pick = async () => {
    const on = $(':checked', set), next = new Image(); next.src = on.value;
    await next.decode().catch(() => {});
    if (on.checked) { img.src = on.value; img.alt = on.dataset.alt; }
  };
  set.addEventListener('change', pick); pick();
});

// ---- full screenshots
const shots = $$('[data-full]');
if (shots.length) {
  document.body.insertAdjacentHTML('beforeend', '<dialog aria-label="Full screenshot"><form method="dialog"><button>Close</button></form><div tabindex="0" role="group" aria-label="Screenshot, scrolls sideways on small screens"><img alt=""></div></dialog>');
  const dialog = $('dialog'), big = $('img', dialog);
  shots.forEach((a) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); big.src = a.href; big.alt = $('img', a).alt; dialog.showModal();
  }));
  dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
}

// ---- point the buttons at the newest zip. If GitHub can't be reached they keep opening the release page.
const REPO = 'MelonOG/exfilmark';
fetch(`https://api.github.com/repos/${REPO}/releases/latest`).then((r) => (r.ok ? r.json() : Promise.reject())).then((r) => {
  const zip = r.assets.find((a) => a.name.endsWith('-windows.zip'));
  if (!zip?.browser_download_url.startsWith(`https://github.com/${REPO}/releases/download/`)) return;
  $$('[data-dl]').forEach((a) => (a.href = zip.browser_download_url));
  $$('[data-ver]').forEach((p) => (p.textContent = `Version ${r.tag_name.replace(/^v/, '')}, ${Math.round(zip.size / 1048576)} MB zip. Free, no account needed`));
}).catch(() => {});
