#!/usr/bin/env python3
"""Genera /articulos/ y /en/articles/ a partir de contenido.py.

Uso, desde la raíz del repo:  python3 _articulos-src/build.py
"""
import html
import json
import re
import sys
from datetime import date
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
sys.path.insert(0, str(AQUI))
from contenido import ARTICULOS  # noqa: E402

SITE = "https://celtadeco.com/"
MESES_ES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto",
            "septiembre", "octubre", "noviembre", "diciembre"]
MESES_EN = ["January", "February", "March", "April", "May", "June", "July", "August",
            "September", "October", "November", "December"]

T = {
    "es": {
        "base": "articulos/", "home": "", "lang": "es", "locale": "es_ES",
        "nav_label": "Principal", "nav": [("#servicios", "Servicios"), ("proyectos/", "Proyectos"), ("articulos/", "Artículos"), ("#metodo", "Método"), ("#colaborar", "Colaborar"), ("#jorge", "Sobre mí")],
        "brief_btn": "Contacto", "skip": "Saltar al contenido", "logo_label": "Celta Deco, inicio",
        "crumbs": "Ruta", "inicio": "Inicio", "blog": "Artículos",
        "blog_title": "Artículos sobre interiorismo de hoteles | Celta Deco",
        "blog_desc": "Guías prácticas para propietarios y operadores: cómo equipar un aparthotel, FF&E para hoteles, compras, montaje y apertura en Madrid y Barcelona.",
        "blog_h1": "Artículos",
        "blog_lead": "Guías prácticas para propietarios y operadores de hoteles, aparthoteles, serviced apartments y coliving: qué comprar, cómo elegirlo y cómo llegar a la apertura sin sorpresas.",
        "idx": "Índice de artículos", "temas": [("elegir", "Elegir con quién trabajar"), ("equipar", "Comprar y montar el FF&E"), ("abrir", "Abrir o renovar el hotel")],
        "read": "min de lectura", "by": "Jorge Ali", "pub": "Publicado", "toc": "En este artículo",
        "faq": "Preguntas frecuentes", "rel_prj": "Proyectos relacionados", "rel_srv": "Servicios relacionados",
        "more": "Más artículos", "all": "Todos los artículos", "read_more": "Leer el artículo",
        "cta_h": "Cuéntame tu proyecto.", "cta_p": "Tipología, ubicación, número de unidades y fecha de apertura. Con eso preparo una propuesta.",
        "cta_btn": "Enviar mensaje", "wa_btn": "Escribir por WhatsApp",
        "wa": "https://wa.me/34658037643?text=%C2%A1Hola%2C%20Jorge%21%20%F0%9F%91%8B%20He%20visto%20tu%20web%20y%20tengo%20un%20espacio%20que%20pide%20un%20cambio.%20%C2%BFHablamos%3F", "prj_base": "proyectos/",
        "foot_where": "Barcelona y Madrid", "legal_label": "Información legal",
        "legal": [("legal/aviso-legal.html", "Aviso legal"), ("legal/privacidad.html", "Privacidad"), ("legal/cookies.html", "Cookies")],
        "scope": "Trabajo sobre interiores existentes: sin proyectos de arquitectura ni cambios de distribución o estructura.",
    },
    "en": {
        "base": "en/articles/", "home": "en/", "lang": "en", "locale": "en_GB",
        "nav_label": "Main", "nav": [("en/#servicios", "Services"), ("en/projects/", "Projects"), ("en/articles/", "Articles"), ("en/#metodo", "Method"), ("en/#colaborar", "Work with me"), ("en/#jorge", "About")],
        "brief_btn": "Contact", "skip": "Skip to content", "logo_label": "Celta Deco, home",
        "crumbs": "Breadcrumb", "inicio": "Home", "blog": "Articles",
        "blog_title": "Articles on hotel interior design | Celta Deco",
        "blog_desc": "Practical guides for owners and operators: how to furnish an aparthotel, hotel FF&E, purchasing, installation and opening in Madrid and Barcelona.",
        "blog_h1": "Articles",
        "blog_lead": "Practical guides for owners and operators of hotels, aparthotels, serviced apartments and coliving: what to buy, how to choose it and how to reach opening day without surprises.",
        "idx": "Article index", "temas": [("elegir", "Choosing who to work with"), ("equipar", "Buying and installing FF&E"), ("abrir", "Opening or renovating the hotel")],
        "read": "min read", "by": "Jorge Ali", "pub": "Published", "toc": "In this article",
        "faq": "Frequently asked questions", "rel_prj": "Related projects", "rel_srv": "Related services",
        "more": "More articles", "all": "All articles", "read_more": "Read the article",
        "cta_h": "Tell me about your project.", "cta_p": "Property type, location, number of units and opening date. With that I can prepare a proposal.",
        "cta_btn": "Send a message", "wa_btn": "Message on WhatsApp",
        "wa": "https://wa.me/34658037643?text=Hi%20Jorge%21%20%F0%9F%91%8B%20I%27ve%20seen%20your%20website%20and%20I%20have%20a%20space%20that%20needs%20a%20fresh%20look.%20Shall%20we%20talk%3F", "prj_base": "en/projects/",
        "foot_where": "Barcelona and Madrid", "legal_label": "Legal information",
        "legal": [("legal/aviso-legal.html", "Legal notice"), ("legal/privacidad.html", "Privacy"), ("legal/cookies.html", "Cookies")],
        "scope": "I work on existing interiors: no architectural projects or changes to layout or structure.",
    },
}

e = lambda s: html.escape(s, quote=True)  # noqa: E731


def fecha_txt(iso, lang):
    d = date.fromisoformat(iso)
    return f"{d.day} de {MESES_ES[d.month - 1]} de {d.year}" if lang == "es" else f"{d.day} {MESES_EN[d.month - 1]} {d.year}"


def minutos(a):
    texto = " ".join(h for _, _, h in a["secciones"]) + " ".join(q + r for q, r in a["faq"]) + a["lead"]
    palabras = len(re.sub(r"<[^>]+>", " ", texto).split())
    return max(1, round(palabras / 200))


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False) + "</script>"


def head(lang, R, title, desc, canon, alt_es, alt_en, og_img, og_type, extra_ld):
    otro = alt_en if lang == "es" else alt_es
    otro_rel = R + otro.replace(SITE, "")
    lang_btn = (f'<a class="lang" href="{otro_rel}" hreflang="{"en" if lang == "es" else "es"}" lang="{"en" if lang == "es" else "es"}" '
                f'aria-label="{"English version" if lang == "es" else "Versión en español"}"><span data-l="es">ES</span><span data-l="en">EN</span></a>')
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{canon}">
<link rel="alternate" hreflang="es" href="{alt_es}">
<link rel="alternate" hreflang="en" href="{alt_en}">
<link rel="alternate" hreflang="x-default" href="{alt_es}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{SITE}img/{og_img}.webp">
<meta property="og:url" content="{canon}">
<meta property="og:type" content="{og_type}">
<meta property="og:locale" content="{T[lang]['locale']}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#163F5E">
<link rel="icon" type="image/png" href="{R}brand/favicon.png">
<link rel="apple-touch-icon" href="{R}brand/icon-512.png">
<link rel="preload" href="{R}fonts/montserrat-var.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="{R}css/site.css?v=5">
<link rel="stylesheet" href="{R}css/menu.css?v=2">
{extra_ld}
</head>
<body>
<a class="skip" href="#main">{T[lang]['skip']}</a>
<header class="top is-scrolled">
  <a class="top__logo" href="{R}{T[lang]['home']}" aria-label="{T[lang]['logo_label']}"><img src="{R}brand/logo-navy.png" width="180" height="64" alt="Celta Deco, interiorisme i decoració"></a>
  <nav class="top__nav" aria-label="{T[lang]['nav_label']}">
    {''.join(f'<a href="{R}{h}"' + (' aria-current="page"' if h == T[lang]['base'] else '') + f'>{t}</a>' for h, t in T[lang]['nav'])}
  </nav>
  <div class="top__end">{lang_btn}<a class="btn btn--solid btn--sm" href="{R}{T[lang]['home']}#brief">{T[lang]['brief_btn']}</a></div>
</header>
"""


def foot(lang, R):
    t = T[lang]
    return f"""<footer class="foot">
  <img src="{R}brand/logo-white.png" width="180" height="64" alt="Celta Deco" loading="lazy">
  <p>{t['foot_where']}</p>
  <nav class="foot__legal" aria-label="{t['legal_label']}">{''.join(f'<a href="{R}{h}">{x}</a>' for h, x in t['legal'])}</nav>
  <p>© 2026 Celta Deco</p>
</footer>
<script data-goatcounter="https://celtadeco.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script defer src="{R}js/menu.js?v=4"></script>
<script defer src="{R}js/whatsapp.js?v=2"></script>
</body>
</html>
"""


def url(lang, slug=None):
    return SITE + T[lang]["base"] + (f"{slug}/" if slug else "")


def articulo(art, lang, otros):
    a, t = art[lang], T[lang]
    other = "en" if lang == "es" else "es"
    R = "../" * (T[lang]["base"].count("/") + 1)
    canon = url(lang, a["slug"])
    u_es, u_en = url("es", art["es"]["slug"]), url("en", art["en"]["slug"])
    mins = minutos(a)
    schema = [
        {"@context": "https://schema.org", "@type": "Article", "headline": a["title"], "description": a["desc"],
         "image": f"{SITE}img/{art['img']}.webp", "datePublished": art["fecha"], "dateModified": art.get("modificado", art["fecha"]),
         "inLanguage": lang, "mainEntityOfPage": canon,
         "author": {"@type": "Person", "name": "Jorge Ali", "url": SITE + t["home"] + "#jorge"},
         "publisher": {"@type": "Organization", "name": "Celta Deco", "url": SITE, "logo": {"@type": "ImageObject", "url": SITE + "brand/icon-512.png"}}},
        {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in a["faq"]]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Celta Deco", "item": SITE + t["home"]},
            {"@type": "ListItem", "position": 2, "name": t["blog"], "item": url(lang)},
            {"@type": "ListItem", "position": 3, "name": a["h1"], "item": canon}]},
    ]
    out = head(lang, R, a.get("seo", a["title"]) + " | Celta Deco", a["desc"], canon, u_es, u_en, art["img"], "article", "\n".join(ld(s) for s in schema))
    toc = "".join(f'<li><a href="#{i}">{h}</a></li>' for i, h, _ in a["secciones"])
    body = "".join(f'<section class="art-sec" id="{i}"><h2>{h}</h2>{c.replace("{R}", R).strip()}</section>\n' for i, h, c in a["secciones"])
    faq = "".join(f'<details><summary><span class="srv-name">{e(q)}</span></summary><p>{e(r)}</p></details>' for q, r in a["faq"])
    prjs = "".join(f'<a class="lp-prj" href="{R}{t["prj_base"]}{s}/"><img src="{R}img/{im}-s.webp" alt="{e(n)}" loading="lazy" width="760" height="570"><span>{e(n)}</span></a>' for s, im, n in a["proyectos"])
    srvs = "".join(f'<a href="{R}{h}">{x}</a>' for h, x in a["servicios"])
    mas = "".join(f'<a href="{R}{T[lang]["base"]}{o[lang]["slug"]}/">{e(o[lang]["h1"])}</a>' for o in otros)
    w, h = art["img_w"], art["img_h"]
    out += f"""<main id="main">
  <nav class="crumbs" aria-label="{t['crumbs']}"><a href="{R}{t['home']}">{t['inicio']}</a> <span aria-hidden="true">/</span> <a href="../">{t['blog']}</a> <span aria-hidden="true">/</span> <span>{e(a['h1'])}</span></nav>
  <article class="art">
    <header class="art-head">
      <p class="art-kicker">{e(a['kicker'])}</p>
      <h1>{e(a['h1'])}</h1>
      <p class="hero__lead">{e(a['lead'])}</p>
      <dl class="art-meta">
        <div><dt>{t['pub']}</dt><dd><time datetime="{art['fecha']}">{fecha_txt(art['fecha'], lang)}</time></dd></div>
        <div><dt>{'Lectura' if lang == 'es' else 'Reading time'}</dt><dd>{mins} {t['read']}</dd></div>
        <div><dt>{'Autor' if lang == 'es' else 'Author'}</dt><dd><a href="{R}{t['home']}#jorge">{t['by']}</a></dd></div>
      </dl>
    </header>
    <figure class="art-hero"><img src="{R}img/{art['img']}.webp" srcset="{R}img/{art['img']}-s.webp 760w, {R}img/{art['img']}.webp {w}w" sizes="(max-width: 1360px) 100vw, 1360px" width="{w}" height="{h}" alt="{e(a['alt'])}" fetchpriority="high"></figure>
    <div class="art-grid">
      <nav class="art-toc" aria-label="{t['toc']}"><p>{t['toc']}</p><ol>{toc}<li><a href="#faq">{t['faq']}</a></li></ol></nav>
      <div class="art-body">
{body}        <section class="art-sec" id="faq"><h2>{t['faq']}</h2><div class="srv-list">{faq}</div><p class="scope">{t['scope']}</p></section>
      </div>
    </div>
  </article>
  <section class="lp-block">
    <h2>{t['rel_prj']}</h2>
    <div class="lp-prjs">{prjs}</div>
  </section>
  <section class="lp-cta">
    <h2>{t['cta_h']}</h2>
    <p>{t['cta_p']}</p>
    <div class="lp-cta__btns"><a class="btn btn--light" href="{R}{t['home']}#brief">{t['cta_btn']}</a><a class="btn btn--ghost" href="{t['wa']}" target="_blank" rel="noopener" data-goatcounter-click="whatsapp">{t['wa_btn']}</a></div>
  </section>
  <nav class="lp-more" aria-label="{t['rel_srv']}"><h2>{t['rel_srv']}</h2>{srvs}</nav>
  {f'<nav class="lp-more lp-more--tight" aria-label="{t["more"]}"><h2>{t["more"]}</h2>{mas}<a href="../">{t["all"]}</a></nav>' if mas else ''}
</main>
"""
    out += foot(lang, R)
    return out


def indice(lang):
    t = T[lang]
    R = "../" * T[lang]["base"].count("/")
    canon = url(lang)
    schema = [
        {"@context": "https://schema.org", "@type": "Blog", "name": t["blog_h1"] + " · Celta Deco", "description": t["blog_desc"], "url": canon, "inLanguage": lang,
         "publisher": {"@type": "Organization", "name": "Celta Deco", "url": SITE},
         "blogPost": [{"@type": "BlogPosting", "headline": a[lang]["title"], "url": url(lang, a[lang]["slug"]), "datePublished": a["fecha"]} for a in ARTICULOS]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Celta Deco", "item": SITE + t["home"]},
            {"@type": "ListItem", "position": 2, "name": t["blog"], "item": canon}]},
    ]
    out = head(lang, R, t["blog_title"], t["blog_desc"], canon, url("es"), url("en"), ARTICULOS[0]["img"], "website", "\n".join(ld(s) for s in schema))
    sin_tema = [a["es"]["slug"] for a in ARTICULOS if a.get("tema") not in dict(t["temas"])]
    if sin_tema:
        sys.exit(f"Artículos sin «tema» válido: {sin_tema}")
    idx = "".join(
        f'<div><h3>{e(nombre)}</h3><ul>' + "".join(f'<li><a href="{a[lang]["slug"]}/">{e(a[lang]["h1"])}</a></li>' for a in ARTICULOS if a["tema"] == clave) + "</ul></div>"
        for clave, nombre in t["temas"])
    items = ""
    for n, art in enumerate(ARTICULOS, 1):
        a = art[lang]
        items += f"""<li class="art-item">
        <a class="art-item__img" href="{a['slug']}/" tabindex="-1" aria-hidden="true"><img src="{R}img/{art['img']}-s.webp" alt="" loading="lazy" width="760" height="570"></a>
        <div><p class="art-kicker"><span>{n:02d}</span> {e(a['kicker'])}</p>
        <h2><a href="{a['slug']}/">{e(a['h1'])}</a></h2>
        <p>{e(a['card'])}</p>
        <p class="art-item__meta"><time datetime="{art['fecha']}">{fecha_txt(art['fecha'], lang)}</time> · {minutos(a)} {t['read']}</p></div>
      </li>
      """
    out += f"""<main id="main">
  <nav class="crumbs" aria-label="{t['crumbs']}"><a href="{R}{t['home']}">{t['inicio']}</a> <span aria-hidden="true">/</span> <span>{t['blog']}</span></nav>
  <header class="art-head art-head--index">
    <h1>{t['blog_h1']}</h1>
    <p class="hero__lead">{t['blog_lead']}</p>
  </header>
  <nav class="lp-block art-index" aria-labelledby="indice">
    <h2 id="indice">{t['idx']}</h2>
    <div class="art-index__cols">{idx}</div>
  </nav>
  <section class="lp-block">
    <ol class="art-items">
      {items.strip()}
    </ol>
  </section>
  <section class="lp-cta">
    <h2>{t['cta_h']}</h2>
    <p>{t['cta_p']}</p>
    <div class="lp-cta__btns"><a class="btn btn--light" href="{R}{t['home']}#brief">{t['cta_btn']}</a><a class="btn btn--ghost" href="{t['wa']}" target="_blank" rel="noopener" data-goatcounter-click="whatsapp">{t['wa_btn']}</a></div>
  </section>
</main>
"""
    out += foot(lang, R)
    return out


def sitemap():
    p = RAIZ / "sitemap.xml"
    xml = p.read_text(encoding="utf-8")
    xml = re.sub(r"\n  <url><loc>https://celtadeco\.com/(?:articulos|en/articles)/[^\n]*</url>", "", xml)
    hoy = max(a.get("modificado", a["fecha"]) for a in ARTICULOS)
    pares = [(url("es"), url("en"), hoy)] + [(url("es", a["es"]["slug"]), url("en", a["en"]["slug"]), a.get("modificado", a["fecha"])) for a in ARTICULOS]
    lineas = []
    for es, en, f in pares:
        alt = f'<xhtml:link rel="alternate" hreflang="es" href="{es}"/><xhtml:link rel="alternate" hreflang="en" href="{en}"/><xhtml:link rel="alternate" hreflang="x-default" href="{es}"/>'
        for loc in (es, en):
            lineas.append(f"  <url><loc>{loc}</loc><lastmod>{f}</lastmod>{alt}</url>")
    xml = xml.replace("</urlset>", "\n".join(lineas) + "\n</urlset>")
    p.write_text(xml, encoding="utf-8")


def main():
    for lang in ("es", "en"):
        base = RAIZ / T[lang]["base"]
        for art in ARTICULOS:
            otros = [o for o in ARTICULOS if o is not art][:3]
            d = base / art[lang]["slug"]
            d.mkdir(parents=True, exist_ok=True)
            (d / "index.html").write_text(articulo(art, lang, otros), encoding="utf-8")
        (base / "index.html").write_text(indice(lang), encoding="utf-8")
    sitemap()
    print(f"{len(ARTICULOS)} artículos generados en ES y EN; sitemap actualizado.")


if __name__ == "__main__":
    main()
