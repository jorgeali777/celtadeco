#!/usr/bin/env python3
"""Genera las páginas de interiorismo para hoteles por ciudad (/interiorismo-hoteles-madrid/, /interiorismo-hoteles-barcelona/).

Uso, desde la raíz del repo:  python3 _landings-src/build.py
Jekyll no publica esta carpeta porque empieza por guion bajo.
Reglas de contenido: las mismas que en _articulos-src/LEEME.md (sin cifras inventadas ni testimonios).
"""
import html
import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SITE = "https://celtadeco.com/"
TEL = "+34658037643"
e = lambda s: html.escape(s, quote=True)  # noqa: E731

CIUDADES = [
{
"slug": "interiorismo-hoteles-madrid",
"ciudad": "Madrid",
"title": "Interiorismo para hoteles en Madrid: diseño, FF&E y montaje | Celta Deco",
"desc": "Interiorista para hoteles y aparthoteles en Madrid: concepto, compras de FF&E, montaje y puesta a punto de habitaciones y zonas comunes, para abrir o renovar sin perder fechas.",
"h1": "Interiorismo para hoteles en Madrid",
"lead": "Diseño, compro y monto habitaciones y zonas comunes de hoteles y aparthoteles en Madrid, para que abran a tiempo o se renueven sin cerrar más de lo necesario. Con criterio de operación: lo que se elige tiene que limpiarse rápido, aguantar la rotación y poder reponerse.",
"img": "fuenlabrada-05", "img_w": 1800, "img_h": 1350,
"alt": "Estudio equipado del aparthotel Fuenlabrada Living, en Madrid",
"encargos": [
("Apertura de un hotel o aparthotel", "Del concepto a la última habitación revisada: fichas por tipología, compras, entregas escalonadas y montaje por plantas."),
("Renovación de habitaciones por fases", "Planta a planta o por bloques de habitaciones, para que el hotel siga vendiendo mientras se renueva."),
("Reposicionamiento de interiores", "Nuevo concepto, textiles, iluminación y mobiliario sobre el interior existente, para subir tarifa o cambiar de público."),
("Solo compras y montaje de FF&amp;E", "Si el diseño ya está hecho, me ocupo de proveedores, pedidos, plazos, recepción y montaje."),
],
"zonas_h": "Dónde trabajo en Madrid",
"zonas": "Centro, Salamanca, Chamberí, Retiro, Chamartín, Arganzuela y el resto de la ciudad, y el área metropolitana: Fuenlabrada, Leganés, Alcobendas, Pozuelo o Las Rozas. El aparthotel <a href=\"../proyectos/fuenlabrada-living/\">Fuenlabrada Living</a> y los apartamentos de <a href=\"../proyectos/salamanca-6d/\">Salamanca</a> y <a href=\"../proyectos/alfonso-xiii/\">Alfonso XIII</a> están en Madrid.",
"claves_h": "Lo que cambia al equipar un hotel en Madrid",
"claves": [
("Entregas en el centro", "La Zona de Bajas Emisiones de Distrito Centro limita el acceso según la etiqueta del vehículo y la carga y descarga tiene horarios. Cada entrega se cierra con el transportista: día, franja y punto de descarga."),
("Edificios antiguos", "En Centro, Chamberí o Salamanca abundan los ascensores pequeños y las escaleras estrechas. Mido portal, ascensor y escalera antes de elegir colchones, sofás o armarios."),
("Normativa turística", "La Comunidad de Madrid fija los requisitos por categoría y el Plan Reside del Ayuntamiento regula dónde pueden abrir nuevos alojamientos. La licencia la resuelven la propiedad y su equipo técnico; yo ajusto el equipamiento a la categoría ya definida."),
("Reposición rápida", "Con tiendas y almacenes de los grandes proveedores en el área metropolitana, una rotura o una falta se resuelve el mismo día. Lo tengo en cuenta al elegir cada referencia."),
],
"plazos": [
("3 meses", "Compras, entregas y montaje de todos los estudios de un aparthotel. <a href=\"../proyectos/fuenlabrada-living/\">Fuenlabrada Living</a>."),
("1 semana", "Interiorismo, compras y montaje de un apartamento completo. <a href=\"../proyectos/alfonso-xiii/\">Alfonso XIII</a> y <a href=\"../proyectos/salamanca-6d/\">Salamanca 6D</a>."),
],
"proyectos": [("fuenlabrada-living", "fuenlabrada-02", "Fuenlabrada Living, Madrid"), ("salamanca-6d", "salamanca-6d-02", "Salamanca 6D, Madrid"), ("alfonso-xiii", "alfonso-xiii-03", "Alfonso XIII, Madrid")],
"faq": [
("¿Trabajas con hoteles en toda la Comunidad de Madrid?", "Sí. En Madrid capital y en el área metropolitana, como Fuenlabrada, donde equipé el aparthotel Fuenlabrada Living."),
("¿Cuánto se tarda en equipar un hotel en Madrid?", "Depende del número de habitaciones, del estado de partida y de los plazos de los proveedores. Como referencia, el aparthotel Fuenlabrada Living llevó 3 meses desde el encargo hasta la apertura, y un apartamento completo, 1 semana."),
("¿Se puede renovar un hotel sin cerrarlo?", "Sí, por fases: se bloquean unas plantas o un grupo de habitaciones, se renuevan y se devuelven a la venta antes de pasar al siguiente bloque. Las compras se piden por fases para no llenar el hotel de cajas."),
("¿También haces la licencia o la obra?", "No. Trabajo sobre interiores existentes, sin proyectos de arquitectura, licencias ni cambios de distribución o estructura. Si el proyecto los necesita, me coordino con el equipo técnico de la propiedad."),
("¿Puedes encargarte solo de las compras de FF&E?", "Sí. Puedo partir del diseño de otro interiorista o arquitecto y ocuparme de proveedores, pedidos, entregas y montaje."),
],
"otra": ("../interiorismo-hoteles-barcelona/", "Interiorismo para hoteles en Barcelona"),
},
{
"slug": "interiorismo-hoteles-barcelona",
"ciudad": "Barcelona",
"title": "Interiorismo para hoteles en Barcelona: diseño, FF&E y montaje | Celta Deco",
"desc": "Interiorista para hoteles y aparthoteles en Barcelona: concepto, compras de FF&E, montaje y puesta a punto de habitaciones y zonas comunes, para renovar o abrir sin perder temporada.",
"h1": "Interiorismo para hoteles en Barcelona",
"lead": "Diseño, compro y monto habitaciones y zonas comunes de hoteles y aparthoteles en Barcelona, para que se renueven o abran sin perder temporada. Con criterio de operación: lo que se elige tiene que limpiarse rápido, aguantar la rotación y poder reponerse.",
"img": "sagrada-familia-01", "img_w": 1600, "img_h": 1068,
"alt": "Terraza de un piso equipado por Celta Deco junto a la Sagrada Família, Barcelona",
"encargos": [
("Renovación de habitaciones por fases", "Planta a planta o por bloques de habitaciones, en temporada baja si hace falta, para que el hotel siga vendiendo mientras se renueva."),
("Reposicionamiento de interiores", "Nuevo concepto, textiles, iluminación y mobiliario sobre el interior existente, para subir tarifa o cambiar de público sin tocar la licencia."),
("Apertura de un hotel o aparthotel", "Del concepto a la última habitación revisada: fichas por tipología, compras, entregas escalonadas y montaje por plantas."),
("Solo compras y montaje de FF&amp;E", "Si el diseño ya está hecho, me ocupo de proveedores, pedidos, plazos, recepción y montaje."),
],
"zonas_h": "Dónde trabajo en Barcelona",
"zonas": "Eixample, Ciutat Vella, Gràcia, Sant Martí y Poblenou, Sants y el resto de la ciudad, y el área metropolitana: L'Hospitalet, Badalona o Sant Cugat. Los proyectos de <a href=\"../proyectos/sagrada-familia/\">Sagrada Família</a>, <a href=\"../proyectos/cataluna-2-1/\">Cataluña 2-1</a> y <a href=\"../proyectos/cataluna-2-2/\">Cataluña 2-2</a> están en Barcelona.",
"claves_h": "Lo que cambia al equipar un hotel en Barcelona",
"claves": [
("Más renovación que obra nueva", "El Plan Especial Urbanístico de Alojamientos Turísticos (PEUAT) limita las nuevas plazas en buena parte de la ciudad, así que gran parte del trabajo está en renovar y reposicionar hoteles que ya operan. Se planifica por fases para no cerrar."),
("Entregas", "La Zona de Bajas Emisiones de las Rondas limita en días laborables la circulación de vehículos sin etiqueta, y en Ciutat Vella muchas calles son de acceso restringido. Transportista, día y punto de descarga se cierran antes del pedido."),
("Fincas del Eixample y del centro", "Techos altos, ventanales y balcones piden cortinas y estores a medida, y los ascensores añadidos en el hueco de la escalera suelen ser estrechos. Mido alturas de ventana y recorrido de entrada antes de pedir."),
("Señalética en catalán", "La señalización y la información fija de los establecimientos abiertos al público tiene que estar, como mínimo, en catalán. Lo tengo en cuenta en la señalética y en la información para el huésped."),
("Cerca del mar", "En terrazas y exteriores próximos a la costa, el salitre y la humedad castigan metales y tejidos. Para exterior elijo aluminio, acero tratado o madera apta para intemperie."),
],
"plazos": [
("3 semanas", "Interiorismo, compras y montaje de un piso completo en Barcelona. <a href=\"../proyectos/sagrada-familia/\">Sagrada Família</a>, <a href=\"../proyectos/cataluna-2-1/\">Cataluña 2-1</a> y <a href=\"../proyectos/cataluna-2-2/\">Cataluña 2-2</a>."),
("3 meses", "Compras, entregas y montaje de todos los estudios de un aparthotel. <a href=\"../proyectos/fuenlabrada-living/\">Fuenlabrada Living, Madrid</a>."),
],
"proyectos": [("sagrada-familia", "sagrada-familia-03", "Sagrada Família, Barcelona"), ("cataluna-2-2", "cataluna-2-2-02", "Cataluña 2-2, Barcelona"), ("cataluna-2-1", "cataluna-2-1-02", "Cataluña 2-1, Barcelona")],
"faq": [
("¿Trabajas con hoteles en toda el área de Barcelona?", "Sí. En Barcelona ciudad y en el área metropolitana, con hoteles, aparthoteles y apartamentos."),
("¿Cuánto se tarda en renovar las habitaciones de un hotel en Barcelona?", "Depende del número de habitaciones, de cuántas se pueden bloquear a la vez y de los plazos de los proveedores. Se organiza por fases para que el hotel siga vendiendo, y las compras se piden con antelación para no parar entre una fase y la siguiente."),
("¿Se puede renovar un hotel sin cerrarlo?", "Sí, por fases: se bloquean unas plantas o un grupo de habitaciones, se renuevan y se devuelven a la venta antes de pasar al siguiente bloque. En Barcelona suele concentrarse en temporada baja."),
("¿También haces la licencia o la obra?", "No. Trabajo sobre interiores existentes, sin proyectos de arquitectura, licencias ni cambios de distribución o estructura. Si el proyecto los necesita, me coordino con el equipo técnico de la propiedad."),
("¿Puedes encargarte solo de las compras de FF&E?", "Sí. Puedo partir del diseño de otro interiorista o arquitecto y ocuparme de proveedores, pedidos, entregas y montaje."),
],
"otra": ("../interiorismo-hoteles-madrid/", "Interiorismo para hoteles en Madrid"),
},
]

GUIAS = [
("../articulos/elegir-empresa-interiorismo-hoteles/", "Cómo elegir una empresa de interiorismo para hoteles"),
("../articulos/renovar-habitaciones-hotel-sin-cerrar/", "Cómo renovar las habitaciones de un hotel sin cerrar"),
("../articulos/habitacion-modelo-hotel/", "Habitación modelo de hotel"),
("../articulos/checklist-apertura-hotel-interiorismo/", "Checklist de apertura de un hotel"),
("../articulos/ffe-hoteles-madrid-barcelona/", "FF&amp;E para hoteles en Madrid y Barcelona"),
("../articulos/como-equipar-un-aparthotel/", "Cómo equipar un aparthotel"),
]


def ld(o):
    return '<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False) + "</script>"


def pagina(c):
    url = f"{SITE}{c['slug']}/"
    schema = [
        {"@context": "https://schema.org", "@type": "Service", "serviceType": "Interiorismo para hoteles",
         "name": c["h1"], "description": c["desc"], "url": url,
         "areaServed": {"@type": "City", "name": c["ciudad"]},
         "provider": {"@type": "ProfessionalService", "@id": SITE + "#celtadeco", "name": "Celta Deco", "url": SITE, "telephone": TEL}},
        {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in c["faq"]]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Celta Deco", "item": SITE},
            {"@type": "ListItem", "position": 2, "name": "Interiorismo para hoteles y aparthoteles", "item": SITE + "interiorismo-hoteles-aparthoteles/"},
            {"@type": "ListItem", "position": 3, "name": c["h1"], "item": url}]},
    ]
    li = lambda items: "".join(f"<li><h3>{h}</h3><p>{p}</p></li>" for h, p in items)  # noqa: E731
    claves = "".join(f"<li><strong>{h}.</strong> {p}</li>" for h, p in c["claves"])
    prjs = "".join(f'<a class="lp-prj" href="../proyectos/{s}/"><img src="../img/{im}-s.webp" alt="{e(n)}" loading="lazy" width="760" height="570"><span>{e(n)}</span></a>' for s, im, n in c["proyectos"])
    faq = "".join(f'<details><summary><span class="srv-name">{e(q)}</span></summary><p>{e(r)}</p></details>' for q, r in c["faq"])
    guias = "".join(f'<a href="{h}">{t}</a>' for h, t in GUIAS)
    otra_h, otra_t = c["otra"]
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(c['title'])}</title>
<meta name="description" content="{e(c['desc'])}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{e(c['title'])}">
<meta property="og:description" content="{e(c['desc'])}">
<meta property="og:image" content="{SITE}img/{c['img']}.webp">
<meta property="og:url" content="{url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#163F5E">
<link rel="icon" type="image/png" href="../brand/favicon.png">
<link rel="apple-touch-icon" href="../brand/icon-512.png">
<link rel="preload" href="../fonts/montserrat-var.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="../css/site.css">
<link rel="stylesheet" href="../css/menu.css?v=2">
{chr(10).join(ld(s) for s in schema)}
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
<header class="top is-scrolled">
  <a class="top__logo" href="../" aria-label="Celta Deco, inicio"><img src="../brand/logo-navy.png" width="180" height="64" alt="Celta Deco, interiorisme i decoració"></a>
  <nav class="top__nav" aria-label="Principal">
    <a href="../#servicios">Servicios</a><a href="../proyectos/">Proyectos</a><a href="../articulos/">Artículos</a><a href="../#metodo">Método</a><a href="../#colaborar">Colaborar</a><a href="../#jorge">Sobre mí</a>
  </nav>
  <div class="top__end"><a class="btn btn--solid btn--sm" href="../#brief">Enviar brief</a></div>
</header>
<main id="main">
  <nav class="crumbs" aria-label="Ruta"><a href="../">Inicio</a> <span aria-hidden="true">/</span> <a href="../interiorismo-hoteles-aparthoteles/">Hoteles y aparthoteles</a> <span aria-hidden="true">/</span> <span>{c['ciudad']}</span></nav>
  <section class="lp-hero">
    <div>
      <h1>{c['h1']}</h1>
      <p class="hero__lead">{c['lead']}</p>
      <div class="hero__actions">
        <a class="btn btn--solid" href="../#brief">Enviar el brief de tu hotel</a>
        <a class="btn btn--line" href="https://wa.me/34658037643" target="_blank" rel="noopener">Escribir por WhatsApp</a>
      </div>
    </div>
    <img class="lp-hero__img" src="../img/{c['img']}.webp" srcset="../img/{c['img']}-s.webp 760w, ../img/{c['img']}.webp {c['img_w']}w" sizes="(max-width: 1020px) 100vw, 50vw" width="{c['img_w']}" height="{c['img_h']}" alt="{e(c['alt'])}" fetchpriority="high">
  </section>
  <section class="lp-block">
    <h2>Qué encargos hago para hoteles en {c['ciudad']}</h2>
    <ol class="lp-list">{li(c['encargos'])}</ol>
  </section>
  <section class="lp-why">
    <div class="lp-why__inner"><h2>Diseño con criterio de operación</h2><p>Trabajo cada día en la operación de alojamientos. Por eso cada decisión estética se revisa con preguntas prácticas: cuánto se tarda en limpiar, qué se rompe primero, si se puede reponer en una semana y cuánto cuesta mantenerlo. Lo que llega al hotel se ve bien en las fotos y sigue funcionando meses después de la apertura.</p></div>
  </section>
  <section class="lp-block">
    <h2>{c['claves_h']}</h2>
    <ul class="art-points">{claves}</ul>
  </section>
  <section class="lp-block">
    <h2>{c['zonas_h']}</h2>
    <p class="prj-text">{c['zonas']}</p>
  </section>
  <section class="lp-block">
    <h2>Plazos de referencia</h2>
    <p class="prj-text">Plazos reales, desde el encargo hasta la apertura, de proyectos ya entregados. El de tu hotel dependerá del número de habitaciones, del estado de partida y de los plazos de los proveedores.</p>
    <ol class="lp-list lp-list--plain">{li(c['plazos'])}</ol>
  </section>
  <section class="lp-block">
    <h2>Proyectos</h2>
    <div class="lp-prjs">{prjs}</div>
  </section>
  <section class="lp-block">
    <h2>Preguntas frecuentes</h2>
    <div class="srv-list">{faq}</div>
    <p class="scope">Trabajo sobre interiores existentes: sin proyectos de arquitectura ni cambios de distribución o estructura.</p>
  </section>
  <section class="lp-cta">
    <h2>Cuéntame tu hotel.</h2>
    <p>Ubicación, número de habitaciones, estado de partida y fecha de apertura o de renovación. Con eso preparo una propuesta.</p>
    <a class="btn btn--light" href="../#brief">Enviar el brief</a>
  </section>
  <nav class="lp-more" aria-label="Guías"><h2>Guías para hoteles</h2>{guias}</nav>
  <nav class="lp-more lp-more--tight" aria-label="Servicios relacionados"><h2>Servicios relacionados</h2><a href="../interiorismo-hoteles-aparthoteles/">Interiorismo para hoteles y aparthoteles</a><a href="../compras-ffe-procurement/">Compras y FF&amp;E para hoteles</a><a href="{otra_h}">{otra_t}</a></nav>
</main>
<footer class="foot">
  <img src="../brand/logo-white.png" width="180" height="64" alt="Celta Deco" loading="lazy">
  <p>Barcelona y Madrid</p>
  <nav class="foot__legal" aria-label="Información legal"><a href="../legal/aviso-legal.html">Aviso legal</a><a href="../legal/privacidad.html">Privacidad</a><a href="../legal/cookies.html">Cookies</a></nav>
  <p>© 2026 Celta Deco</p>
</footer>
<script data-goatcounter="https://celtadeco.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script defer src="../js/menu.js?v=2"></script>
</body>
</html>
"""


def main():
    for c in CIUDADES:
        d = RAIZ / c["slug"]
        d.mkdir(exist_ok=True)
        (d / "index.html").write_text(pagina(c), encoding="utf-8")
    print(f"{len(CIUDADES)} páginas de ciudad generadas.")


if __name__ == "__main__":
    main()
