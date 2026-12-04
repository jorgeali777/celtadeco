(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Idiomas ---------- */
  const EN = {
    skip: 'Skip to content',
    'nav.services': 'Services', 'nav.projects': 'Projects', 'nav.method': 'Method', 'nav.about': 'About', 'nav.work': 'Work with me',
    'cta.brief': 'Send a brief', 'cta.briefLong': 'Send your asset brief', 'cta.whatsapp': 'Message on WhatsApp',
    'hero.title': 'Interiors ready to operate.',
    'hero.lead': 'I design the interior, handle purchasing, coordinate installation and get the space ready for the first guest. For hotels, aparthotels, serviced apartments and coliving in Barcelona and Madrid.',
    'hero.caption': 'Fuenlabrada Living, Madrid. Drag to compare the studio plan with the result.',
    'plan.living': 'Studio', 'plan.dining': 'Bathroom', 'plan.tag': 'Plan', 'plan.tagPhoto': 'Result', 'plan.aria': 'Compare plan and result',
    sectors: ['Hotels and aparthotels', 'Serviced apartments', 'Coliving and flexible living', 'Residential rentals', 'Interior repositioning'],
    'srv.title': 'From first idea to opening day, with one point of contact.',
    'srv.intro': 'Looking good is not enough. Every design decision has to be purchased, delivered, installed and on time.',
    'srv.1': 'Interior design and decoration', 'srv.1d': 'Interior concept, furniture, decorative lighting, materials, textiles and FF&E chosen for daily use and maintenance.',
    'srv.2': 'Supplier selection', 'srv.2d': 'Comparable options by cost, lead time, quality, warranty and ease of replacement.',
    'srv.3': 'Procurement and purchasing', 'srv.3d': 'Budget, orders, lead-time tracking and issue control through to delivery.',
    'srv.4': 'Implementation coordination', 'srv.4d': 'Delivery and installation schedule, coordination of suppliers and installers, and on-site review.',
    'srv.5': 'Operational launch', 'srv.5d': 'Final staging, equipment, quality control and opening support.',
    'srv.scope': 'I work on existing interiors: no architectural projects and no changes to layout or structure.',
    'ops.title': 'And once it opens, I manage the property.',
    'ops.intro': 'As an additional service, I make sure the asset runs well every day.',
    'ops.1': 'Opening and launch: procedures, inventories and suppliers ready for day one',
    'ops.2': 'Daily operations: check-in and check-out, guest communication and occupancy',
    'ops.3': 'Maintenance and issues: repairs, replacements and the condition of every unit',
    'ops.4': 'Coordination of cleaning, maintenance and external supplier teams',
    'ops.5': 'Property and asset management',
    'ops.cta': 'Talk about managing your asset',
    'prj.title': 'Projects', 'prj.all': 'All', 'prj.filterAria': 'Filter by city',
    'role.style': 'Execution and interior styling', 'role.proc': 'Procurement and implementation',
    'm.title': 'Five phases. Each one reduces uncertainty before the next.',
    'm.1': 'Audit and brief', 'm.1d': 'Asset, user, positioning, investment and scope boundaries.',
    'm.2': 'Concept and curation', 'm.2d': 'Interior identity, materials, furniture, lighting and FF&E.',
    'm.3': 'Suppliers and purchasing', 'm.3d': 'Comparisons, budget, orders, lead times and follow-up.',
    'm.4': 'Implementation', 'm.4d': 'Deliveries, installation, coordination and outstanding items.',
    'm.5': 'Staging and opening', 'm.5d': 'Setup, final review and operational handover.',
    'c.title': 'What is decided, who supplies it, when it arrives and what is still open.',
    'c.intro': 'Owner, operator and installation team see the same status for every item, so issues are solved before they affect the opening.',
    'c.deliverables': 'Deliverables depending on scope: asset brief, interior proposal, supplier matrix, procurement tracker and installation checklist.',
    'c.aria': 'Example procurement tracker showing the status of each item',
    'c.h1': 'Item', 'c.h2': 'Delivery', 'c.h3': 'Status',
    'c.r1': 'Beds and headboards', 'c.r2': 'Decorative lighting', 'c.r3': 'Textiles and bedding', 'c.r4': 'Kitchenware and equipment', 'c.r5': 'Signage',
    'c.w1': 'Week 1', 'c.w2': 'Week 2', 'c.w3': 'Week 2', 'c.w4': 'Week 3', 'c.w5': 'Week 3',
    'c.s1': 'Installed', 'c.s2': 'In transit', 'c.s3': 'Ordered', 'c.s4': 'Pending', 'c.note': 'Illustrative example',
    'w.title': 'How to work with me.', 'w.intro': 'The scope adapts to where your asset is. You can hire the full process or only the part you need.',
    'w.1': 'Full project', 'w.1f': 'For assets opening or being repositioned.', 'w.1d': 'From brief to opening: interior concept, suppliers, purchasing, installation and launch with one point of contact.',
    'w.2': 'Procurement and installation', 'w.2f': 'For owners who already have the design.', 'w.2d': 'I compare suppliers, purchase, track lead times, coordinate deliveries and installation, and leave the space ready to operate.',
    'w.3': 'By phase', 'w.3f': 'For specific needs.', 'w.3d': 'Concept and furniture selection only, staging and opening only, or an audit of the condition of the units.',
    'w.4': 'Property management', 'w.4f': 'For assets already in operation.', 'w.4d': 'An ongoing agreement covering daily operations, maintenance, teams, and property and asset management.',
    'w.s1': 'Tell me about your asset', 'w.s1d': 'Type, location, condition, operator, timeline and goal.',
    'w.s2': 'We align the scope', 'w.s2d': 'What needs to be designed, purchased, coordinated and made ready.',
    'w.s3': 'You receive a proposal', 'w.s3d': 'Phases, deliverables, responsibilities and collaboration model.',
    'a.role': 'Operations Manager and freelance founder of Celta Deco',
    'a.p1': 'I work in accommodation operations every day. I know what breaks, what is costly to replace and what guests notice. That is why every piece of furniture, textile and supplier I choose is meant for day 300, not just for the photo.',
    'a.p2': 'As a freelancer, I work with owners and operators from the brief to the opening, and afterwards on property management. One direct point of contact throughout, between Barcelona and Madrid.',
    'a.deck': 'Download the deck (PDF)', 'a.deckHref': 'docs/celtadeco-presentacion-servicios-b2b-en.pdf',
    'b.title': 'Tell me about your asset.',
    'b.intro': 'With these details I prepare a proposal with phases, deliverables and a way of working together.',
    'b.mail': 'Email', 'b.phone': 'Phone and WhatsApp',
    'f.type': 'Asset type', 'f.choose': 'Choose an option', 'f.t1': 'Hotel or aparthotel', 'f.t3': 'Coliving', 'f.t4': 'Residential rental', 'f.t5': 'Other',
    'f.city': 'City', 'f.units': 'Number of units or rooms', 'f.date': 'Planned opening', 'f.need': 'What you need',
    'f.n1': 'Interior design', 'f.n2': 'Purchasing', 'f.n3': 'Installation', 'f.n4': 'Launch', 'f.n5': 'Property management',
    'f.name': 'Name and company', 'f.email': 'Email', 'f.msg': 'Anything else I should know', 'f.send': 'Send brief',
    'foot.where': 'Barcelona and Madrid', 'foot.l1': 'Legal notice', 'foot.l2': 'Privacy', 'foot.l3': 'Cookies',
    'f.consent': 'I have read and accept the <a href="legal/privacidad.html" target="_blank" rel="noopener">privacy policy</a> (in Spanish).',
    'f.note': 'Controller: Jorge Ali Fernandez Celta (Celta Deco). Purpose: to answer your request and prepare a proposal. Data is not shared with third parties unless required by law. You can exercise your rights of access, rectification, erasure and others by writing to jorge.ali@celtadeco.com. More in the <a href="legal/privacidad.html" target="_blank" rel="noopener">privacy policy</a>.',
    'g.close': 'Close', 'g.prev': 'Previous', 'g.next': 'Next',
    errRequired: 'Fill in asset type, city, name and a valid email to send the brief.',
    errConsent: 'Accept the privacy policy to send the brief.',
    sentNote: 'Your email app will open with the brief ready. Send it to finish.'
  };
  const ES_EXTRA = {
    errRequired: 'Completa tipo de activo, ciudad, nombre y un email válido para enviar el brief.',
    errConsent: 'Acepta la política de privacidad para enviar el brief.',
    sentNote: 'Se abrirá tu app de correo con el brief preparado. Envíalo para terminar.'
  };
  const original = new Map();
  let lang = 'es';
  const t = (k) => (lang === 'en' ? EN[k] : ES_EXTRA[k]);

  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    $$('[data-i18n]').forEach(el => {
      if (!original.has(el)) original.set(el, el.textContent);
      const k = el.dataset.i18n;
      el.textContent = l === 'en' && EN[k] ? EN[k] : original.get(el);
    });
    $$('[data-i18n-html]').forEach(el => {
      if (!original.has(el)) original.set(el, el.innerHTML);
      el.innerHTML = l === 'en' && EN[el.dataset.i18nHtml] ? EN[el.dataset.i18nHtml] : original.get(el);
    });
    $$('[data-i18n-aria]').forEach(el => {
      if (!original.has(el)) original.set(el, el.getAttribute('aria-label'));
      el.setAttribute('aria-label', l === 'en' ? EN[el.dataset.i18nAria] : original.get(el));
    });
    $$('[data-i18n-href]').forEach(el => {
      if (!el.dataset.esHref) el.dataset.esHref = el.getAttribute('href');
      el.setAttribute('href', l === 'en' ? EN[el.dataset.i18nHref] : el.dataset.esHref);
    });
    $$('[data-i18n-list]').forEach(ul => {
      if (!ul.dataset.es) ul.dataset.es = JSON.stringify($$('li', ul).map(li => li.textContent));
      const items = l === 'en' ? EN[ul.dataset.i18nList] : JSON.parse(ul.dataset.es);
      $$('li', ul).forEach((li, i) => (li.textContent = items[i]));
    });
    try { localStorage.setItem('cd-lang', l); } catch (e) {}
  }
  let saved = null;
  try { saved = localStorage.getItem('cd-lang'); } catch (e) {}
  const nav = (navigator.language || 'es').toLowerCase();
  const initial = saved || (nav.startsWith('es') || nav.startsWith('ca') ? 'es' : 'en');
  if (initial === 'en') setLang('en');
  $('.lang').addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));

  /* ---------- Cabecera ---------- */
  const top = $('.top');
  const onScroll = () => top.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Portada: plano → resultado ---------- */
  const cmp = $('.compare');
  const range = $('.compare__range');
  const setSplit = v => { cmp.style.setProperty('--split', v + '%'); range.value = v; };
  range.addEventListener('input', () => { cmp.classList.add('is-ready'); setSplit(range.value); });

  function reveal() {
    if (reduce) { setSplit(50); cmp.classList.add('is-ready'); return; }
    cmp.classList.add('is-drawing');
    setTimeout(() => {
      const start = performance.now(), from = 100, to = 46, dur = 1300;
      const ease = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
      (function step(now) {
        const p = Math.min(1, (now - start) / dur);
        setSplit(from + (to - from) * ease(p));
        if (p < 1) requestAnimationFrame(step); else cmp.classList.add('is-ready');
      })(start);
    }, 3000);
  }
  const photo = $('.compare__photo');
  if (photo.complete) reveal(); else photo.addEventListener('load', reveal, { once: true });

  /* ---------- Fotos: barrido al entrar en pantalla ---------- */
  const wipes = $$('.wipe');
  if (reduce || !('IntersectionObserver' in window)) wipes.forEach(w => w.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    wipes.forEach(w => io.observe(w));
  }

  /* ---------- Filtro de proyectos ---------- */
  const grid = $('.grid');
  $$('.filter button').forEach(btn => btn.addEventListener('click', () => {
    const c = btn.dataset.city;
    $$('.filter button').forEach(b => b.setAttribute('aria-pressed', b === btn));
    grid.classList.toggle('is-filtered', c !== 'all');
    $$('.tile', grid).forEach(tile => (tile.hidden = c !== 'all' && tile.dataset.city !== c));
  }));

  /* ---------- Galería ---------- */
  const dlg = $('.gallery'), track = $('.gallery__track'), count = $('.gallery__count');
  let imgs = [];
  function current() {
    const tr = track.getBoundingClientRect(), mid = tr.left + tr.width / 2;
    let best = 0, d = Infinity;
    imgs.forEach((im, i) => { const r = im.getBoundingClientRect(); const dd = Math.abs(r.left + r.width / 2 - mid); if (dd < d) { d = dd; best = i; } });
    return best;
  }
  const updateCount = () => (count.textContent = `${current() + 1} / ${imgs.length}`);
  $$('.tile').forEach(tile => tile.addEventListener('click', () => {
    const { set, n, name } = tile.dataset;
    const skip = (tile.dataset.skip || '').split(',').map(Number);
    track.innerHTML = '';
    for (let i = 1; i <= +n; i++) {
      if (skip.includes(i)) continue;
      const id = String(i).padStart(2, '0');
      const im = new Image();
      im.src = `img/${set}-${id}.webp`;
      im.alt = `${name}, ${lang === 'en' ? 'photo' : 'foto'} ${track.children.length + 1}`;
      im.decoding = 'async';
      track.appendChild(im);
    }
    imgs = [...track.children];
    imgs.forEach(im => im.addEventListener('load', updateCount, { once: true }));
    $('.gallery__title').textContent = name;
    dlg.showModal();
    track.scrollLeft = 0;
    updateCount();
    track.focus();
  }));
  const go = dir => { const i = Math.max(0, Math.min(imgs.length - 1, current() + dir)); imgs[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); };
  $('.gallery__next').addEventListener('click', () => go(1));
  $('.gallery__prev').addEventListener('click', () => go(-1));
  $('.gallery__close').addEventListener('click', () => dlg.close());
  track.addEventListener('scroll', () => requestAnimationFrame(updateCount), { passive: true });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });

  /* ---------- Método: progreso con el scroll ---------- */
  const wrap = $('.phases-wrap'), bar = $('.track'), phases = $$('.phases li');
  function methodProgress() {
    const r = wrap.getBoundingClientRect();
    const vh = innerHeight;
    const p = Math.max(0, Math.min(1, (vh * 0.75 - r.top) / (r.height + vh * 0.25)));
    bar.style.setProperty('--p', reduce ? 1 : p.toFixed(3));
    phases.forEach((li, i) => li.classList.toggle('is-on', reduce || p >= i / phases.length + 0.02));
  }
  addEventListener('scroll', () => requestAnimationFrame(methodProgress), { passive: true });
  addEventListener('resize', methodProgress);
  methodProgress();

  /* ---------- Brief ---------- */
  const form = $('#briefForm'), err = $('.form__error');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const req = $$('[required]', form);
    let ok = true;
    req.forEach(f => { const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)); f.setAttribute('aria-invalid', bad); if (bad) ok = false; });
    const consent = $('#consent');
    consent.closest('label').classList.toggle('is-invalid', !consent.checked);
    if (ok && !consent.checked) { err.textContent = t('errConsent'); err.hidden = false; err.style.color = ''; consent.focus(); return; }
    if (!ok) { err.textContent = t('errRequired'); err.hidden = false; req.find(f => f.getAttribute('aria-invalid') === 'true').focus(); return; }
    const d = new FormData(form);
    const needs = d.getAll('necesita').join(', ') || '-';
    const lines = [
      `Tipo de activo: ${d.get('tipo')}`, `Ciudad: ${d.get('ciudad')}`, `Unidades: ${d.get('unidades') || '-'}`,
      `Apertura prevista: ${d.get('apertura') || '-'}`, `Necesita: ${needs}`, `Nombre y empresa: ${d.get('nombre')}`,
      `Email: ${d.get('email')}`, '', d.get('mensaje') || ''
    ];
    const subject = `Brief: ${d.get('tipo')} en ${d.get('ciudad')}`;
    err.textContent = t('sentNote'); err.hidden = false; err.style.color = 'var(--navy)';
    location.href = `mailto:jorge.ali@celtadeco.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  });
})();
