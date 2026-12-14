// Language menu shared by every Sunimori site: a disclosure button and a 2 × 6 list filled
// column-first. Each item is an ordinary link to the same page in that language. This script
// only opens, closes and moves focus; it stores nothing and never looks at the browser language.
(() => {
  const menu = document.querySelector('.locale');
  if (!menu) return;
  const button = menu.querySelector('.locale-button');
  const panel = menu.querySelector('.language-list');
  const items = [...panel.querySelectorAll('a')];
  const rows = Math.ceil(items.length / 2);
  const header = menu.closest('header');
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';
  // On narrow screens the panel is position:fixed just under the header.
  const place = () => menu.style.setProperty('--menu-top', Math.round(header.getBoundingClientRect().bottom) + 'px');

  function toggle(open, returnFocus) {
    if (open === isOpen()) return;
    if (open) place();
    button.setAttribute('aria-expanded', String(open));
    if (open) (panel.querySelector('[aria-current="true"]') || items[0]).focus({ preventScroll: true });
    else if (returnFocus) button.focus({ preventScroll: true });
  }

  button.addEventListener('click', () => toggle(!isOpen()));
  panel.addEventListener('keydown', (e) => {
    const i = items.indexOf(document.activeElement);
    const last = items.length - 1;
    const target = { ArrowDown: i + 1, ArrowUp: i - 1, ArrowRight: i + rows, ArrowLeft: i - rows, Home: 0, End: last }[e.key];
    if (target === undefined || i < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    items[(target + items.length) % items.length].focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      toggle(false, true);
    }
  });
  document.addEventListener('focusin', (e) => { if (!menu.contains(e.target)) toggle(false); });
  document.addEventListener('pointerdown', (e) => { if (!menu.contains(e.target)) toggle(false); });
  window.addEventListener('resize', () => { if (isOpen()) place(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) toggle(false); });
  menu.dataset.ready = '';
})();
