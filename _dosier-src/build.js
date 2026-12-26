/* Genera los dosieres PDF de docs/ (español e inglés).
   Uso, desde la raíz del repo:  node _dosier-src/build.js
   Necesita Playwright con Chromium. Las fotos salen de img/.
   Reglas de contenido: las mismas que en _articulos-src/LEEME.md (sin cifras inventadas ni testimonios). */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const RAIZ = path.resolve(__dirname, '..');
const b64 = f => fs.readFileSync(path.join(RAIZ, f)).toString('base64');

const T = {
  es: {
    out: 'docs/celtadeco-presentacion-servicios-b2b-es.pdf', title: 'Celta Deco · Presentación de servicios', web: 'https://celtadeco.com/', base: 'https://celtadeco.com/', prj: 'proyectos/',
    cover: ['Interiores listos desde el primer día.', 'Interiorista especializado en hoteles y operación. También viviendas, pisos de alquiler, coliving y serviced apartments.', 'Madrid y Barcelona'],
    who: ['Diseño con la cabeza de quien lo opera.', ['Soy Jorge Ali. Trabajo cada día en la operación de alojamientos y dirijo Celta Deco, mi estudio de interiorismo.', 'Sé qué se rompe, qué cuesta reponer y qué nota quien llega. Por eso elijo cada mueble, cada textil y cada proveedor pensando en el día 300, no solo en la foto.', 'Hablas siempre conmigo, desde la primera visita hasta la entrega.']],
    spaces: ['Mi especialidad son los hoteles. El método sirve para cualquier espacio.', [
      ['fuenlabrada-01', 'Hoteles y aparthoteles', 'Habitaciones y zonas comunes, para abrir o renovar por fases.'],
      ['salamanca-6d-05', 'Viviendas y hogares', 'Tu casa completa o una sola estancia, lista para entrar.'],
      ['sagrada-familia-03', 'Coliving y pisos compartidos', 'Habitaciones para vivir y trabajar, y zonas comunes que aguantan.'],
      ['salamanca-2br-03', 'Residencial y serviced apartments', 'Pisos de alquiler equipados, del sofá al menaje.']]],
    srv: ['Diseño, compro, monto y entrego.', [
      ['Interiorismo y decoración', 'Concepto, mobiliario, iluminación decorativa, materiales, textiles y FF&amp;E.'],
      ['Selección de proveedores', 'Alternativas comparables por coste, plazo, calidad, garantía y reposición.'],
      ['Compras', 'Presupuesto, pedidos, seguimiento de plazos y control de incidencias.'],
      ['Montaje', 'Calendario de entregas, coordinación de instaladores y revisión en el sitio.'],
      ['Puesta en marcha', 'Colocación final, equipamiento, control de calidad y apoyo en la apertura.']],
      'Trabajo sobre interiores existentes: sin proyectos de arquitectura ni cambios de distribución o estructura.'],
    met: ['Cinco fases, y siempre sabes en cuál estamos.', [
      ['Visita', 'Espacio, quién lo va a usar, inversión y fechas.'], ['Concepto', 'Estilo, materiales, mobiliario, luz y FF&amp;E.'], ['Compras', 'Comparativas, presupuesto y pedidos.'], ['Montaje', 'Entregas, instalación y pendientes.'], ['Entrega', 'Puesta a punto y revisión final.']],
      'Recibes, según el alcance: ficha del proyecto, propuesta interior, matriz de proveedores, control de compras y checklist de montaje.'],
    case: ['Fuenlabrada Living, un aparthotel equipado en 3 meses.', 'Partí de un diseño ya definido. Comparé proveedores, compré, controlé los plazos y coordiné entregas y montaje, hasta dejar cada estudio listo para el primer huésped.', [['3 meses', 'del encargo a la apertura'], ['Alcance', 'compras, montaje y puesta en marcha']], 'Ver el proyecto', 'fuenlabrada-living/'],
    res: ['Pisos de alquiler listos en 1 semana.', 'Tres apartamentos en Madrid, decorados y equipados de principio a fin: concepto, compras, montaje y entrega.', [['salamanca-6d-05', 'Salamanca 6D', 'salamanca-6d/'], ['alfonso-xiii-02', 'Alfonso XIII', 'alfonso-xiii/'], ['salamanca-2br-06', 'Salamanca 2BR', 'salamanca-2br/']]],
    col: ['Pisos compartidos completos en 3 semanas.', 'Habitaciones con cama, almacenaje y zona de trabajo, y zonas comunes para varias personas. Los tres están en Barcelona.', [['sagrada-familia-03', 'Sagrada Família', 'sagrada-familia/'], ['cataluna-2-1-02', 'Cataluña 2-1', 'cataluna-2-1/'], ['cataluna-2-2-03', 'Cataluña 2-2', 'cataluna-2-2/']]],
    mod: ['Contrata todo el proceso o solo la parte que necesitas.', [
      ['Proyecto completo', 'De la primera visita a la entrega: diseño, compras, montaje y puesta en marcha.'],
      ['Compras y montaje', 'Si ya tienes el diseño, me ocupo de proveedores, pedidos, plazos e instalación.'],
      ['Por fases', 'Solo concepto y selección de mobiliario, solo la puesta a punto o una auditoría del estado del espacio.'],
      ['Gestión de la propiedad', 'Después de abrir: operación diaria, mantenimiento y coordinación de equipos.']]],
    end: ['Cuéntame tu proyecto.', 'Qué espacio es, dónde está, cómo está ahora y para cuándo lo quieres. Con eso preparo una propuesta con fases, entregables y plazos.', 'Escribir por WhatsApp', '¡Hola, Jorge! 👋 He visto tu dosier y tengo un espacio que pide un cambio. ¿Hablamos?'],
  },
  en: {
    out: 'docs/celtadeco-presentacion-servicios-b2b-en.pdf', title: 'Celta Deco · Services presentation', web: 'https://celtadeco.com/en/', base: 'https://celtadeco.com/en/', prj: 'projects/',
    cover: ['Interiors that work from day one.', 'Interior designer specialised in hotels and operations. Also homes, rental flats, coliving and serviced apartments.', 'Madrid and Barcelona'],
    who: ['Designed with an operator’s mind.', ['I am Jorge Ali. I work in accommodation operations every day and run Celta Deco, my interior design studio.', 'I know what breaks, what is costly to replace and what people notice on arrival. That is why I choose every piece of furniture, textile and supplier for day 300, not just for the photo.', 'You always deal with me, from the first visit to handover.']],
    spaces: ['Hotels are my speciality. The method works for any space.', [
      ['fuenlabrada-01', 'Hotels and aparthotels', 'Rooms and common areas, to open or renovate in phases.'],
      ['salamanca-6d-05', 'Homes', 'Your whole home or a single room, ready to move into.'],
      ['sagrada-familia-03', 'Coliving and shared flats', 'Rooms to live and work in, and shared areas that last.'],
      ['salamanca-2br-03', 'Residential and serviced apartments', 'Rental flats equipped from the sofa to the kitchenware.']]],
    srv: ['I design, purchase, install and hand over.', [
      ['Interior design and decoration', 'Concept, furniture, decorative lighting, materials, textiles and FF&amp;E.'],
      ['Supplier selection', 'Comparable options by cost, lead time, quality, warranty and replacement.'],
      ['Purchasing', 'Budget, orders, lead-time tracking and issue control.'],
      ['Installation', 'Delivery schedule, coordination of installers and on-site checks.'],
      ['Launch', 'Final styling, equipment, quality control and opening support.']],
      'I work on existing interiors: no architectural projects and no changes to layout or structure.'],
    met: ['Five phases, and you always know which one we are in.', [
      ['Visit', 'The space, who will use it, investment and dates.'], ['Concept', 'Style, materials, furniture, lighting and FF&amp;E.'], ['Purchasing', 'Comparisons, budget and orders.'], ['Installation', 'Deliveries, fitting and open items.'], ['Handover', 'Finishing touches and final review.']],
      'Depending on scope, you receive: project fact sheet, interior proposal, supplier matrix, procurement tracker and installation checklist.'],
    case: ['Fuenlabrada Living, an aparthotel equipped in 3 months.', 'I worked from an existing design. I compared suppliers, purchased, tracked lead times and coordinated deliveries and installation until every studio was ready for its first guest.', [['3 months', 'from brief to opening'], ['Scope', 'purchasing, installation and launch']], 'See the project', 'fuenlabrada-living/'],
    res: ['Rental flats ready in 1 week.', 'Three apartments in Madrid, decorated and equipped from start to finish: concept, purchasing, installation and handover.', [['salamanca-6d-05', 'Salamanca 6D', 'salamanca-6d/'], ['alfonso-xiii-02', 'Alfonso XIII', 'alfonso-xiii/'], ['salamanca-2br-06', 'Salamanca 2BR', 'salamanca-2br/']]],
    col: ['Complete shared flats in 3 weeks.', 'Bedrooms with bed, storage and a desk, and common areas for several people. All three are in Barcelona.', [['sagrada-familia-03', 'Sagrada Família', 'sagrada-familia/'], ['cataluna-2-1-02', 'Cataluña 2-1', 'cataluna-2-1/'], ['cataluna-2-2-03', 'Cataluña 2-2', 'cataluna-2-2/']]],
    mod: ['Hire the full process or only the part you need.', [
      ['Full project', 'From first visit to handover: design, purchasing, installation and launch.'],
      ['Purchasing and installation', 'If you already have the design, I take care of suppliers, orders, lead times and fitting.'],
      ['By phase', 'Concept and furniture selection only, final set-up only, or an audit of the condition of the space.'],
      ['Property management', 'After opening: daily operations, maintenance and team coordination.']]],
    end: ['Tell me about your project.', 'What the space is, where it is, what it is like now and when you need it. With that I prepare a proposal with phases, deliverables and timelines.', 'Message on WhatsApp', "Hi Jorge! 👋 I've seen your presentation and I have a space that needs a fresh look. Shall we talk?"],
  },
};

const CSS = `
@font-face { font-family: M; src: url(data:font/woff;base64,${b64('fonts/montserrat-var.woff')}); font-weight: 100 900; }
@page { size: 1280px 720px; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 400 19px/1.5 M, sans-serif; color: #1e2930; -webkit-print-color-adjust: exact; }
a { color: inherit; }
.s { position: relative; width: 1280px; height: 720px; overflow: hidden; break-after: page; padding: 72px 80px; background: #fff; }
.s:last-child { break-after: auto; }
h1, h2 { font-weight: 500; letter-spacing: -.03em; line-height: 1.06; color: #163f5e; text-wrap: balance; }
h1 { font-size: 70px; } h2 { font-size: 46px; max-width: 21ch; }
h3 { font-size: 21px; font-weight: 600; line-height: 1.25; color: #163f5e; }
.navy { background: #163f5e; color: #dbe5ec; } .navy h1, .navy h2, .navy h3 { color: #fff; }
.pale { background: #e7edf0; }
img { display: block; object-fit: cover; }
.n { position: absolute; right: 80px; bottom: 32px; font-size: 13px; color: #6f8fa5; } .navy .n { color: #a9bccb; }
.lead { margin-top: 22px; font-size: 20px; max-width: 62ch; }
.half { position: absolute; top: 0; right: 0; width: 560px; height: 720px; }
.row { position: absolute; left: 80px; right: 80px; display: grid; gap: 20px; }
.c4 { grid-template-columns: repeat(4, 1fr); } .c5 { grid-template-columns: repeat(5, 1fr); } .c3 { grid-template-columns: repeat(3, 1fr); }
.row p { font-size: 16.5px; line-height: 1.45; margin-top: 8px; }
.line h3, .c5 h3 { font-size: 22px; } .line p, .c5 p { font-size: 18.5px !important; }
.line > div { border-top: 1.5px solid currentColor; padding-top: 20px; }
.foot { position: absolute; left: 80px; bottom: 60px; right: 160px; font-size: 16px; }
.btn { display: inline-block; padding: 15px 26px; background: #fff; color: #163f5e; text-decoration: none; font-weight: 600; font-size: 18px; border-radius: 2px; }
`;

function html(L, img, logo) {
  const n = i => `<p class="n">Celta Deco · ${i}</p>`;
  const three = (d, i, cls) => `<section class="s ${cls}"><h2>${d[0]}</h2><p class="lead">${d[1]}</p><div class="row c3" style="top:290px">${d[2].map(([f, t, u]) => `<a href="${L.base}${L.prj}${u}" style="text-decoration:none"><img src="${img(f)}" style="width:100%;height:290px"><h3 style="margin-top:14px">${t}</h3></a>`).join('')}</div>${n(i)}</section>`;
  const wa = 'https://wa.me/34658037643?text=' + encodeURIComponent(L.end[3]);
  return `<!DOCTYPE html><html lang="${L === T.es ? 'es' : 'en'}"><head><meta charset="utf-8"><title>${L.title}</title><style>${CSS}</style></head><body>
<section class="s navy"><img class="half" style="width:600px" src="${img('fuenlabrada-hero')}"><img src="${logo.white}" style="width:200px"><h1 style="margin-top:96px;width:560px;font-size:62px">${L.cover[0]}</h1><p class="lead" style="width:500px">${L.cover[1]}</p><p style="position:absolute;left:80px;bottom:60px">${L.cover[2]}</p></section>
<section class="s"><img class="half" style="width:500px;object-position:50% 20%" src="${img('jorge-ali')}"><h2 style="width:600px">${L.who[0]}</h2><div style="width:580px;margin-top:36px">${L.who[1].map(p => `<p style="margin-top:18px;font-size:20px">${p}</p>`).join('')}</div><p style="position:absolute;left:80px;bottom:60px"><a href="https://www.linkedin.com/in/jorgecelta/">LinkedIn</a></p></section>
<section class="s pale"><h2 style="max-width:26ch">${L.spaces[0]}</h2><div class="row c4" style="top:250px">${L.spaces[1].map(([f, t, d]) => `<div><img src="${img(f)}" style="width:100%;height:220px"><h3 style="margin-top:18px">${t}</h3><p>${d}</p></div>`).join('')}</div>${n(3)}</section>
<section class="s"><h2>${L.srv[0]}</h2><div class="row c5 line" style="top:250px;color:#163f5e">${L.srv[1].map(([t, d]) => `<div><h3>${t}</h3><p style="color:#1e2930">${d}</p></div>`).join('')}</div><p class="foot">${L.srv[2]}</p>${n(4)}</section>
<section class="s navy"><h2>${L.met[0]}</h2><div class="row c5" style="top:260px;gap:0">${L.met[1].map(([t, d], i) => `<div style="padding-right:22px"><div style="display:flex;align-items:center"><b style="flex:none;width:46px;height:46px;border-radius:50%;background:#fff;color:#163f5e;display:grid;place-items:center;font-weight:600">${i + 1}</b>${i < 4 ? '<i style="flex:1;height:1.5px;background:#6f8fa5;margin-right:-22px"></i>' : ''}</div><h3 style="margin-top:22px">${t}</h3><p>${d}</p></div>`).join('')}</div><p class="foot">${L.met[2]}</p>${n(5)}</section>
<section class="s"><img class="half" style="width:620px;height:430px" src="${img('fuenlabrada-01')}"><img src="${img('fuenlabrada-08')}" style="position:absolute;right:320px;bottom:0;width:300px;height:280px"><img src="${img('fuenlabrada-05')}" style="position:absolute;right:0;bottom:0;width:310px;height:280px"><h2 style="width:510px;font-size:42px">${L.case[0]}</h2><p style="width:500px;margin-top:24px">${L.case[1]}</p><div style="width:500px;margin-top:30px">${L.case[2].map(([a, b]) => `<p style="border-top:1px solid #d6d4ce;padding:12px 0;display:flex;gap:20px"><b style="width:110px;flex:none;font-weight:600;color:#163f5e">${a}</b><span>${b}</span></p>`).join('')}</div><p style="position:absolute;left:80px;bottom:60px"><a href="${L.base}${L.prj}${L.case[4]}">${L.case[3]}</a></p></section>
${three(L.res, 7, 'pale')}
${three(L.col, 8, '')}
<section class="s pale"><h2>${L.mod[0]}</h2><div class="row c4 line" style="top:260px;color:#163f5e;gap:28px">${L.mod[1].map(([t, d]) => `<div><h3>${t}</h3><p style="color:#1e2930">${d}</p></div>`).join('')}</div>${n(9)}</section>
<section class="s navy"><img class="half" style="width:480px" src="${img('fuenlabrada-02')}"><img src="${logo.white}" style="width:200px"><h1 style="margin-top:64px;width:620px;font-size:58px">${L.end[0]}</h1><p class="lead" style="width:580px">${L.end[1]}</p><p style="margin-top:34px"><a class="btn" href="${wa}">${L.end[2]}</a></p><p style="position:absolute;left:80px;bottom:56px;font-size:18px;line-height:1.7"><a href="tel:+34658037643">+34 658 03 76 43</a><br><a href="mailto:jorge.ali@celtadeco.com">jorge.ali@celtadeco.com</a> · <a href="${L.web}">celtadeco.com</a></p></section>
</body></html>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  /* Las fotos van en JPEG a 1200 px: Chrome guarda los WebP sin comprimir en el PDF */
  const cache = {};
  const names = [...new Set((JSON.stringify(T) + 'fuenlabrada-hero fuenlabrada-02 fuenlabrada-05 fuenlabrada-08 jorge-ali').match(/(?:fuenlabrada|salamanca|alfonso|sagrada|cataluna|jorge)-[a-z0-9-]*(?:\d\d|hero|ali)\b/g))];
  for (const f of names) {
    if (!fs.existsSync(path.join(RAIZ, `img/${f}.webp`))) continue;
    cache[f] = await p.evaluate(async src => {
      const i = new Image(); i.src = src; await i.decode();
      const k = Math.min(1, 1200 / Math.max(i.width, i.height)), c = document.createElement('canvas');
      c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      return c.toDataURL('image/jpeg', .82);
    }, `data:image/webp;base64,${b64(`img/${f}.webp`)}`);
  }
  const logo = { white: 'data:image/png;base64,' + b64('brand/logo-white.png') };
  for (const L of Object.values(T)) {
    await p.setContent(html(L, f => { if (!cache[f]) throw new Error('Falta la foto ' + f); return cache[f]; }, logo), { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(RAIZ, L.out), width: '1280px', height: '720px', printBackground: true, tagged: true });
    console.log(L.out, Math.round(fs.statSync(path.join(RAIZ, L.out)).size / 1024) + ' KB');
  }
  await b.close();
})();
