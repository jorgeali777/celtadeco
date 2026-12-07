(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Idioma (cada idioma tiene su propia página) ---------- */
  const lang = (document.documentElement.lang || 'es').slice(0, 2);
  const MSG = {
    es: { doneTitle: 'Brief recibido.', doneText: 'Gracias. Te respondo por email para preparar la propuesta.', sendFail: 'No se ha podido enviar desde la web. Se abrirá tu correo con el brief preparado.', errRequired: 'Completa tipo de activo, ciudad, nombre y un email válido para enviar el brief.', errConsent: 'Acepta la política de privacidad para enviar el brief.', sentNote: 'Se abrirá tu app de correo con el brief preparado. Envíalo para terminar.', photo: 'foto' },
    en: { doneTitle: 'Brief received.', doneText: 'Thank you. I will reply by email to prepare the proposal.', sendFail: 'The form could not be sent. Your email app will open with the brief ready.', errRequired: 'Fill in asset type, city, name and a valid email to send the brief.', errConsent: 'Accept the privacy policy to send the brief.', sentNote: 'Your email app will open with the brief ready. Send it to finish.', photo: 'photo' }
  };
  const t = k => (MSG[lang] || MSG.es)[k];
  const FORM_KEY = '0439e525-19c5-4ef1-86d4-a0415651a2cb';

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
  const whenVisible = () => {
    if (!('IntersectionObserver' in window)) return reveal();
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); reveal(); } }, { threshold: .35 });
    io.observe(cmp);
  };
  if (photo.complete) whenVisible(); else photo.addEventListener('load', whenVisible, { once: true });

  /* ---------- Sectores: cinta en movimiento ---------- */
  const sec = $('.sectors');
  if (sec && !reduce) {
    const wrap = document.createElement('div');
    wrap.className = 'sectors is-running';
    sec.className = 'sectors__run';
    sec.parentNode.insertBefore(wrap, sec);
    wrap.appendChild(sec);
    const items = [...sec.children];
    for (let k = 0; k < 3; k++) items.forEach(li => {
      const c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('a').forEach(a => a.tabIndex = -1);
      sec.appendChild(c);
    });
  }

  /* ---------- Franja: parallax ---------- */
  const band = $('.band'), bandImg = $('.band__img');
  if (band) {
    if ('IntersectionObserver' in window) {
      const bo = new IntersectionObserver(es => { if (es[0].isIntersecting) { band.classList.add('is-in'); bo.disconnect(); } }, { threshold: .3 });
      bo.observe(band);
    } else band.classList.add('is-in');
    if (!reduce) {
      const par = () => {
        const r = band.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height);
        bandImg.style.transform = 'translate3d(0, ' + (p * -18).toFixed(2) + '%, 0)';
      };
      addEventListener('scroll', () => requestAnimationFrame(par), { passive: true });
      par();
    }
  }

  /* ---------- Fotos: barrido al entrar en pantalla ---------- */
  const wipes = $$('.wipe');
  if (reduce || !('IntersectionObserver' in window)) wipes.forEach(w => w.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    wipes.forEach(w => io.observe(w));
  }

  /* ---------- Proyectos: carrusel ---------- */
  const grid = $('.grid');
  const L = lang === 'en' ? { view: 'View project', prev: 'Previous project', next: 'Next project' } : { view: 'Ver proyecto', prev: 'Proyecto anterior', next: 'Proyecto siguiente' };
  $$('.tile', grid).forEach((tile, i) => {
    const im = $('img', tile);
    const box = document.createElement('span');
    box.className = 'tile__img';
    box.dataset.view = L.view;
    tile.insertBefore(box, im);
    box.appendChild(im);
    box.style.aspectRatio = im.getAttribute('width') + ' / ' + im.getAttribute('height');
    const small = im.getAttribute('src');
    im.srcset = small + ' 760w, ' + small.replace('-s.webp', '.webp') + ' 1800w';
    im.sizes = '(max-width: 640px) 90vw, 60vw';
    const n = document.createElement('span');
    n.className = 'tile__n';
    n.textContent = String(i + 1).padStart(2, '0');
    $('.tile__meta', tile).prepend(n);
  });
  const arrow = d => '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const tools = document.createElement('div');
  tools.className = 'projects__tools';
  const pnav = document.createElement('div');
  pnav.className = 'pnav';
  pnav.innerHTML = '<button type="button" aria-label="' + L.prev + '">' + arrow('M12 4l-6 6 6 6') + '</button><button type="button" aria-label="' + L.next + '">' + arrow('M8 4l6 6-6 6') + '</button>';
  const filt = $('.filter');
  filt.parentNode.insertBefore(tools, filt);
  tools.append(filt, pnav);
  const pbar = document.createElement('div');
  pbar.className = 'pbar';
  pbar.setAttribute('aria-hidden', 'true');
  pbar.innerHTML = '<span></span>';
  grid.after(pbar);
  const [bPrev, bNext] = $$('button', pnav);
  const step = () => { const t = $$('.tile', grid).find(x => !x.hidden); return t ? t.offsetWidth + 20 : 400; };
  bPrev.addEventListener('click', () => grid.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  bNext.addEventListener('click', () => grid.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  const pUpdate = () => {
    const max = grid.scrollWidth - grid.clientWidth;
    const vis = grid.clientWidth / grid.scrollWidth;
    const pp = max > 0 ? vis + (1 - vis) * (grid.scrollLeft / max) : 1;
    pbar.style.setProperty('--pp', pp.toFixed(3));
    bPrev.disabled = grid.scrollLeft < 4;
    bNext.disabled = grid.scrollLeft > max - 4;
  };
  grid.addEventListener('scroll', () => requestAnimationFrame(pUpdate), { passive: true });
  addEventListener('resize', pUpdate);
  addEventListener('load', pUpdate);
  pUpdate();
  /* arrastrar con el ratón */
  let drag = null, moved = false;
  grid.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, l: grid.scrollLeft }; moved = false; });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 5) { moved = true; grid.style.scrollSnapType = 'none'; grid.scrollLeft = drag.l - dx; } });
  addEventListener('pointerup', () => { if (!drag) return; drag = null; grid.style.scrollSnapType = ''; });
  grid.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  grid.addEventListener('dragstart', e => e.preventDefault());

  /* ---------- Filtro de proyectos ---------- */
  $$('.filter button').forEach(btn => btn.addEventListener('click', () => {
    const c = btn.dataset.city;
    $$('.filter button').forEach(b => b.setAttribute('aria-pressed', b === btn));
    grid.classList.toggle('is-filtered', c !== 'all');
    $$('.tile', grid).forEach(tile => (tile.hidden = c !== 'all' && tile.dataset.city !== c));
    grid.scrollLeft = 0; pUpdate();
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
    const base = $('img', tile).getAttribute('src').replace(/[^/]*$/, '');
    track.innerHTML = '';
    for (let i = 1; i <= +n; i++) {
      if (skip.includes(i)) continue;
      const id = String(i).padStart(2, '0');
      const im = new Image();
      im.src = `${base}${set}-${id}.webp`;
      im.alt = `${name}, ${t('photo')} ${track.children.length + 1}`;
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
    const fields = {
      'Tipo de activo': d.get('tipo'), 'Ciudad': d.get('ciudad'), 'Unidades': d.get('unidades') || '-',
      'Apertura prevista': d.get('apertura') || '-', 'Necesita': needs, 'Nombre y empresa': d.get('nombre'),
      'Email': d.get('email'), 'Mensaje': d.get('mensaje') || '-', 'Idioma': lang
    };
    const subject = `Brief web: ${d.get('tipo')} en ${d.get('ciudad')}`;
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; err.hidden = true;
    const mailto = () => {
      const body = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join('\n');
      location.href = `mailto:jorge.ali@celtadeco.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: FORM_KEY, subject, from_name: 'Web Celta Deco', replyto: d.get('email'), botcheck: d.get('botcheck') ? true : '', ...fields })
    }).then(r => r.json()).then(res => {
      if (!res.success) throw new Error(res.message);
      form.classList.add('is-sent');
      const done = document.createElement('div');
      done.className = 'form__done'; done.setAttribute('role', 'status');
      const s = document.createElement('strong'); s.textContent = t('doneTitle');
      const p = document.createElement('p'); p.textContent = t('doneText');
      done.append(s, p); form.append(done);
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'brief-enviado', title: 'Brief enviado', event: true });
    }).catch(() => {
      btn.disabled = false;
      err.textContent = t('sendFail'); err.hidden = false; err.style.color = '';
      mailto();
    });
  });
})();
