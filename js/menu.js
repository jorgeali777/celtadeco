/* Menú de la cabecera para móvil y tablet */
(() => {
  const top = document.querySelector('.top');
  const nav = top && top.querySelector('.top__nav');
  const end = top && top.querySelector('.top__end');
  if (!nav || !end) return;
  const en = (document.documentElement.lang || 'es').startsWith('en');
  const L = en ? { menu: 'Menu', close: 'Close', open: 'Open menu', shut: 'Close menu', cta: 'Tell me about your project', wa: 'Message on WhatsApp', waHref: 'https://wa.me/34658037643?text=Hi%20Jorge%21%20%F0%9F%91%8B%20I%27ve%20seen%20your%20website%20and%20I%20have%20a%20space%20that%20needs%20a%20fresh%20look.%20Shall%20we%20talk%3F', note: 'Barcelona and Madrid' }
               : { menu: 'Menú', close: 'Cerrar', open: 'Abrir menú', shut: 'Cerrar menú', cta: 'Cuéntame tu proyecto', wa: 'Escribir por WhatsApp', waHref: 'https://wa.me/34658037643?text=%C2%A1Hola%2C%20Jorge%21%20%F0%9F%91%8B%20He%20visto%20tu%20web%20y%20tengo%20un%20espacio%20que%20pide%20un%20cambio.%20%C2%BFHablamos%3F', note: 'Barcelona y Madrid' };

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-btn';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'menu-drop');
  btn.setAttribute('aria-label', L.open);
  btn.innerHTML = '<span class="menu-btn__label">' + L.menu + '</span><span class="menu-btn__icon" aria-hidden="true"></span>';
  const label = btn.firstChild;

  const drop = document.createElement('nav');
  drop.id = 'menu-drop';
  drop.className = 'menu-drop';
  drop.setAttribute('aria-label', L.menu);
  const ul = document.createElement('ul');
  ul.className = 'menu-drop__list';
  nav.querySelectorAll('a').forEach((a, i) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = a.getAttribute('href');
    link.innerHTML = '<span>' + String(i + 1).padStart(2, '0') + '</span>';
    link.appendChild(document.createTextNode(a.textContent.trim()));
    li.appendChild(link);
    ul.appendChild(li);
  });
  drop.appendChild(ul);
  const brief = end.querySelector('.btn');
  const foot = document.createElement('div');
  foot.className = 'menu-drop__foot';
  if (brief) {
    const cta = document.createElement('a');
    cta.className = 'btn btn--solid';
    cta.href = brief.getAttribute('href');
    cta.textContent = L.cta;
    foot.appendChild(cta);
    const wa = document.createElement('a');
    wa.className = 'btn btn--line';
    wa.href = L.waHref;
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.textContent = L.wa;
    wa.addEventListener('click', () => { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'whatsapp', title: 'WhatsApp', event: true }); });
    foot.appendChild(wa);
  }
  const lang = end.querySelector('.lang');
  if (lang) {
    const row = document.createElement('div');
    row.className = 'menu-drop__row';
    row.appendChild(lang.cloneNode(true));
    foot.appendChild(row);
  }
  const note = document.createElement('p');
  note.textContent = L.note;
  (foot.querySelector('.menu-drop__row') || foot).appendChild(note);
  drop.appendChild(foot);
  drop.inert = true;

  end.appendChild(btn);
  top.after(drop);

  let open = false;
  const set = v => {
    open = v;
    if (v) drop.style.setProperty('--menu-top', Math.round(top.getBoundingClientRect().bottom) + 'px');
    drop.classList.toggle('is-open', v);
    drop.inert = !v;
    btn.classList.toggle('is-open', v);
    btn.setAttribute('aria-expanded', String(v));
    btn.setAttribute('aria-label', v ? L.shut : L.open);
    label.textContent = v ? L.close : L.menu;
    document.documentElement.classList.toggle('menu-lock', v);
    if (v) top.classList.add('is-scrolled');
    else top.classList.toggle('is-scrolled', scrollY > 8 || top.dataset.fixed === '1');
  };
  if (top.classList.contains('is-scrolled')) top.dataset.fixed = '1';
  btn.addEventListener('click', () => set(!open));
  drop.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { set(false); btn.focus(); } });
  matchMedia('(min-width: 1021px)').addEventListener('change', m => { if (m.matches && open) set(false); });
  addEventListener('resize', () => { if (open) drop.style.setProperty('--menu-top', Math.round(top.getBoundingClientRect().bottom) + 'px'); });
})();
