/* Menú desplegable de la cabecera en pantallas estrechas */
(() => {
  const top = document.querySelector('.top');
  const nav = top && top.querySelector('.top__nav');
  const end = top && top.querySelector('.top__end');
  if (!nav || !end) return;
  const en = (document.documentElement.lang || 'es').startsWith('en');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'menu-drop');
  btn.innerHTML = '<span>' + (en ? 'Menu' : 'Menú') + '</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><svg class="menu-burger" viewBox="0 0 18 12" aria-hidden="true"><path d="M0 1h18M0 6h18M0 11h18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  btn.setAttribute('aria-label', en ? 'Open menu' : 'Abrir menú');
  const drop = document.createElement('nav');
  drop.id = 'menu-drop';
  drop.className = 'menu-drop';
  drop.setAttribute('aria-label', en ? 'Menu' : 'Menú');
  drop.hidden = true;
  nav.querySelectorAll('a').forEach(a => drop.appendChild(a.cloneNode(true)));
  end.appendChild(btn);
  top.appendChild(drop);
  const set = open => {
    drop.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.classList.toggle('is-open', open);
  };
  btn.addEventListener('click', e => { e.stopPropagation(); set(drop.hidden); });
  drop.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', e => { if (!drop.hidden && !top.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !drop.hidden) { set(false); btn.focus(); } });
  matchMedia('(min-width: 1021px)').addEventListener('change', m => { if (m.matches) set(false); });
})();
