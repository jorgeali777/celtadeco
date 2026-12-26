#!/usr/bin/env python3
"""Genera las páginas de interiorismo para hoteles por ciudad, en español (/interiorismo-hoteles-madrid/, /interiorismo-hoteles-barcelona/)
y en inglés (/en/hotel-interior-design-madrid/, /en/hotel-interior-design-barcelona/).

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
"desc": "Interiorista y decorador de hoteles y aparthoteles en Madrid: diseño, compras de FF&E y montaje, para abrir o renovar sin perder fechas.",
"h1": "Interiorismo para hoteles en Madrid",
"lead": "Como interiorista y decorador de hoteles, diseño, compro y monto habitaciones y zonas comunes de hoteles y aparthoteles en Madrid, para que abran a tiempo o se renueven sin cerrar más de lo necesario. Con criterio de operación: lo que se elige tiene que limpiarse rápido, aguantar la rotación y poder reponerse.",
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
("¿Eres decorador o interiorista de hoteles?", "Las dos cosas: además de definir el estilo, compro el mobiliario, la iluminación y los textiles y los monto hasta dejar cada habitación lista para venderse. Es lo que suelen necesitar los hoteles que buscan un decorador en Madrid."),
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
"desc": "Interiorista y decorador de hoteles y aparthoteles en Barcelona: diseño, compras de FF&E y montaje, para renovar o abrir sin perder temporada.",
"h1": "Interiorismo para hoteles en Barcelona",
"lead": "Como interiorista y decorador de hoteles, diseño, compro y monto habitaciones y zonas comunes de hoteles y aparthoteles en Barcelona, para que se renueven o abran sin perder temporada. Con criterio de operación: lo que se elige tiene que limpiarse rápido, aguantar la rotación y poder reponerse.",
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
("¿Eres decorador o interiorista de hoteles?", "Las dos cosas: además de definir el estilo, compro el mobiliario, la iluminación y los textiles y los monto hasta dejar cada habitación lista para venderse. Es lo que suelen necesitar los hoteles que buscan un decorador en Barcelona."),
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
("../articulos/decorador-hoteles-madrid-barcelona/", "Decorador de hoteles en Madrid y Barcelona"),
("../articulos/instalacion-ffe-hoteles/", "Instalación de FF&amp;E en hoteles"),
("../articulos/elegir-empresa-interiorismo-hoteles/", "Cómo elegir una empresa de interiorismo para hoteles"),
("../articulos/renovar-habitaciones-hotel-sin-cerrar/", "Cómo renovar las habitaciones de un hotel sin cerrar"),
("../articulos/habitacion-modelo-hotel/", "Habitación modelo de hotel"),
("../articulos/checklist-apertura-hotel-interiorismo/", "Checklist de apertura de un hotel"),
("../articulos/ffe-hoteles-madrid-barcelona/", "FF&amp;E para hoteles en Madrid y Barcelona"),
("../articulos/como-equipar-un-aparthotel/", "Cómo equipar un aparthotel"),
]


# Versiones en inglés (mismas reglas: sin cifras inventadas ni testimonios). "es" = slug de la versión en español.
CIUDADES_EN = [
{
"es": "interiorismo-hoteles-madrid",
"slug": "en/hotel-interior-design-madrid",
"ciudad": "Madrid",
"title": "Hotel interior design in Madrid: design, FF&E and installation | Celta Deco",
"desc": "Hotel and aparthotel interior designer in Madrid: concept, FF&E procurement and installation, to open or renovate without missing dates.",
"h1": "Hotel interior design in Madrid",
"lead": "I design, purchase and install rooms and common areas for hotels and aparthotels in Madrid, so they open on time or are renovated without closing longer than necessary. With an operator's eye: everything chosen has to clean quickly, withstand guest turnover and be easy to replace.",
"img": "fuenlabrada-05", "img_w": 1800, "img_h": 1350,
"alt": "Furnished studio at the Fuenlabrada Living aparthotel, Madrid",
"encargos": [
("Opening a hotel or aparthotel", "From concept to the last room checked: specifications by room type, purchasing, staggered deliveries and floor-by-floor installation."),
("Phased room renovation", "Floor by floor or in blocks of rooms, so the hotel keeps selling while it is renovated."),
("Interior repositioning", "A new concept, textiles, lighting and furniture over the existing interior, to raise rates or reach a different guest."),
("FF&amp;E procurement and installation only", "If the design is already done, I take care of suppliers, orders, lead times, receiving and installation."),
],
"zonas_h": "Where I work in Madrid",
"zonas": "Centro, Salamanca, Chamberí, Retiro, Chamartín, Arganzuela and the rest of the city, plus the metropolitan area: Fuenlabrada, Leganés, Alcobendas, Pozuelo or Las Rozas. The <a href=\"../projects/fuenlabrada-living/\">Fuenlabrada Living</a> aparthotel and the <a href=\"../projects/salamanca-6d/\">Salamanca</a> and <a href=\"../projects/alfonso-xiii/\">Alfonso XIII</a> apartments are in Madrid.",
"claves_h": "What is different about fitting out a hotel in Madrid",
"claves": [
("Deliveries in the city centre", "The Distrito Centro low-emission zone restricts access depending on the vehicle's environmental label, and loading and unloading have set hours. Every delivery is agreed with the carrier: day, time slot and drop-off point."),
("Older buildings", "Centro, Chamberí and Salamanca are full of small lifts and narrow staircases. I measure the entrance, lift and stairs before choosing mattresses, sofas or wardrobes."),
("Tourism regulations", "The Community of Madrid sets the requirements for each category, and the City Council's Plan Reside regulates where new accommodation can open. The licence is handled by the owner and their technical team; I match the fit-out to the category already defined."),
("Fast replacement", "With the big suppliers' stores and warehouses in the metropolitan area, a breakage or a missing item can be solved the same day. I factor that in when choosing each product."),
],
"plazos": [
("3 months", "Purchasing, deliveries and installation of every studio in an aparthotel. <a href=\"../projects/fuenlabrada-living/\">Fuenlabrada Living</a>."),
("1 week", "Interior design, purchasing and installation of a complete apartment. <a href=\"../projects/alfonso-xiii/\">Alfonso XIII</a> and <a href=\"../projects/salamanca-6d/\">Salamanca 6D</a>."),
],
"proyectos": [("fuenlabrada-living", "fuenlabrada-02", "Fuenlabrada Living, Madrid"), ("salamanca-6d", "salamanca-6d-02", "Salamanca 6D, Madrid"), ("alfonso-xiii", "alfonso-xiii-03", "Alfonso XIII, Madrid")],
"faq": [
("Do you work with hotels across the Madrid region?", "Yes. In the city of Madrid and in the metropolitan area, such as Fuenlabrada, where I fitted out the Fuenlabrada Living aparthotel."),
("How long does it take to fit out a hotel in Madrid?", "It depends on the number of rooms, the starting point and supplier lead times. As a reference, the Fuenlabrada Living aparthotel took 3 months from brief to opening, and a complete apartment took 1 week."),
("Can a hotel be renovated without closing?", "Yes, in phases: a few floors or a group of rooms are taken out of inventory, renovated and put back on sale before moving on to the next block. Purchases are ordered in phases so the hotel does not fill up with boxes."),
("Do you also handle the licence or building works?", "No. I work on existing interiors, without architectural projects, licences or changes to layout or structure. If the project needs them, I coordinate with the owner's technical team."),
("Can you handle just the FF&E procurement?", "Yes. I can start from another designer's or architect's scheme and take care of suppliers, orders, deliveries and installation."),
],
"otra": ("../hotel-interior-design-barcelona/", "Hotel interior design in Barcelona"),
},
{
"es": "interiorismo-hoteles-barcelona",
"slug": "en/hotel-interior-design-barcelona",
"ciudad": "Barcelona",
"title": "Hotel interior design in Barcelona: design, FF&E and installation | Celta Deco",
"desc": "Hotel and aparthotel interior designer in Barcelona: concept, FF&E procurement and installation, to renovate or open without losing a season.",
"h1": "Hotel interior design in Barcelona",
"lead": "I design, purchase and install rooms and common areas for hotels and aparthotels in Barcelona, so they are renovated or opened without losing a season. With an operator's eye: everything chosen has to clean quickly, withstand guest turnover and be easy to replace.",
"img": "sagrada-familia-01", "img_w": 1600, "img_h": 1068,
"alt": "Bedroom fitted out by Celta Deco near the Sagrada Família, Barcelona",
"encargos": [
("Phased room renovation", "Floor by floor or in blocks of rooms, in the low season if needed, so the hotel keeps selling while it is renovated."),
("Interior repositioning", "A new concept, textiles, lighting and furniture over the existing interior, to raise rates or reach a different guest without touching the licence."),
("Opening a hotel or aparthotel", "From concept to the last room checked: specifications by room type, purchasing, staggered deliveries and floor-by-floor installation."),
("FF&amp;E procurement and installation only", "If the design is already done, I take care of suppliers, orders, lead times, receiving and installation."),
],
"zonas_h": "Where I work in Barcelona",
"zonas": "Eixample, Ciutat Vella, Gràcia, Sant Martí and Poblenou, Sants and the rest of the city, plus the metropolitan area: L'Hospitalet, Badalona or Sant Cugat. The <a href=\"../projects/sagrada-familia/\">Sagrada Família</a>, <a href=\"../projects/cataluna-2-1/\">Cataluña 2-1</a> and <a href=\"../projects/cataluna-2-2/\">Cataluña 2-2</a> projects are in Barcelona.",
"claves_h": "What is different about fitting out a hotel in Barcelona",
"claves": [
("More renovation than new build", "The Special Tourist Accommodation Plan (PEUAT) limits new beds across much of the city, so a large part of the work is renovating and repositioning hotels that are already operating. It is planned in phases to avoid closing."),
("Deliveries", "The Rondas low-emission zone restricts vehicles without an environmental label on weekdays, and many streets in Ciutat Vella have restricted access. Carrier, day and drop-off point are agreed before the order is placed."),
("Eixample and old-town buildings", "High ceilings, tall windows and balconies call for made-to-measure curtains and blinds, and lifts added into the stairwell are often narrow. I measure window heights and the way in before ordering."),
("Signage in Catalan", "Signage and fixed information in establishments open to the public must be, at a minimum, in Catalan. I take this into account in signage and guest information."),
("Close to the sea", "On terraces and outdoor areas near the coast, salt air and humidity wear down metals and fabrics. For outdoor use I choose aluminium, treated steel or weather-resistant timber."),
],
"plazos": [
("3 weeks", "Interior design, purchasing and installation of a complete flat in Barcelona. <a href=\"../projects/sagrada-familia/\">Sagrada Família</a>, <a href=\"../projects/cataluna-2-1/\">Cataluña 2-1</a> and <a href=\"../projects/cataluna-2-2/\">Cataluña 2-2</a>."),
("3 months", "Purchasing, deliveries and installation of every studio in an aparthotel. <a href=\"../projects/fuenlabrada-living/\">Fuenlabrada Living, Madrid</a>."),
],
"proyectos": [("sagrada-familia", "sagrada-familia-03", "Sagrada Família, Barcelona"), ("cataluna-2-2", "cataluna-2-2-02", "Cataluña 2-2, Barcelona"), ("cataluna-2-1", "cataluna-2-1-02", "Cataluña 2-1, Barcelona")],
"faq": [
("Do you work with hotels across the Barcelona area?", "Yes. In the city of Barcelona and the metropolitan area, with hotels, aparthotels and apartments."),
("How long does it take to renovate the rooms of a hotel in Barcelona?", "It depends on the number of rooms, how many can be taken out of inventory at once and supplier lead times. It is organised in phases so the hotel keeps selling, and purchases are ordered in advance so there is no gap between one phase and the next."),
("Can a hotel be renovated without closing?", "Yes, in phases: a few floors or a group of rooms are taken out of inventory, renovated and put back on sale before moving on to the next block. In Barcelona this is usually concentrated in the low season."),
("Do you also handle the licence or building works?", "No. I work on existing interiors, without architectural projects, licences or changes to layout or structure. If the project needs them, I coordinate with the owner's technical team."),
("Can you handle just the FF&E procurement?", "Yes. I can start from another designer's or architect's scheme and take care of suppliers, orders, deliveries and installation."),
],
"otra": ("../hotel-interior-design-madrid/", "Hotel interior design in Madrid"),
},
]

GUIAS_EN = [
("../articles/hotel-decorator-madrid-barcelona/", "Hotel decorator in Madrid and Barcelona"),
("../articles/hotel-ffe-installation/", "Hotel FF&amp;E installation"),
("../articles/renovate-hotel-rooms-without-closing/", "How to renovate a hotel while open"),
("../articles/hotel-model-room/", "Hotel model room"),
("../articles/hotel-opening-checklist-interiors/", "Hotel opening checklist"),
("../articles/hotel-ffe-madrid-barcelona/", "Hotel FF&amp;E in Madrid and Barcelona"),
("../articles/how-to-furnish-an-aparthotel/", "How to furnish an aparthotel"),
]

EN_DE = {c["es"]: c["slug"] for c in CIUDADES_EN}

# Textos fijos de la plantilla, por idioma. R = ruta relativa a la raíz del sitio.
T = {
"es": dict(lang="es", locale="es_ES", R="../", home="", skip="Saltar al contenido", logo_label="Celta Deco, inicio",
    nav_label="Principal", nav=[("#servicios", "Servicios"), ("proyectos/", "Proyectos"), ("articulos/", "Artículos"), ("#metodo", "Método"), ("#colaborar", "Colaborar"), ("#jorge", "Sobre mí")],
    brief_btn="Contacto", lang_label="English version", crumbs_label="Ruta", crumb_home="Inicio",
    padre=("interiorismo-hoteles-aparthoteles/", "Hoteles y aparthoteles", "Interiorismo para hoteles y aparthoteles"),
    service_type="Interiorismo para hoteles", prj_base="proyectos/",
    hero_btn="Cuéntame tu hotel", wa_btn="Escribir por WhatsApp",
    wa="https://wa.me/34658037643?text=%C2%A1Hola%2C%20Jorge%21%20%F0%9F%91%8B%20He%20visto%20tu%20web%20y%20tengo%20un%20espacio%20que%20pide%20un%20cambio.%20%C2%BFHablamos%3F",
    encargos_h="Qué encargos hago para hoteles en {ciudad}",
    why_h="Diseño con criterio de operación",
    why="Trabajo cada día en la operación de alojamientos. Por eso cada decisión estética se revisa con preguntas prácticas: cuánto se tarda en limpiar, qué se rompe primero, si se puede reponer en una semana y cuánto cuesta mantenerlo. Lo que llega al hotel se ve bien en las fotos y sigue funcionando meses después de la apertura.",
    plazos_h="Plazos de referencia",
    plazos_txt="Plazos reales, desde el encargo hasta la apertura, de proyectos ya entregados. El de tu hotel dependerá del número de habitaciones, del estado de partida y de los plazos de los proveedores.",
    prj_h="Proyectos", faq_h="Preguntas frecuentes",
    scope="Trabajo sobre interiores existentes: sin proyectos de arquitectura ni cambios de distribución o estructura.",
    cta_h="Cuéntame tu hotel.", cta="Ubicación, número de habitaciones, estado de partida y fecha de apertura o de renovación. Con eso preparo una propuesta.", cta_btn="Enviar mensaje",
    guias_label="Guías", guias_h="Guías para hoteles", rel_label="Servicios relacionados", rel_h="Servicios relacionados",
    rel=[("interiorismo-hoteles-aparthoteles/", "Interiorismo para hoteles y aparthoteles"), ("compras-ffe-procurement/", "Compras y FF&amp;E para hoteles")],
    foot_cities="Barcelona y Madrid", legal_label="Información legal", legal=("Aviso legal", "Privacidad", "Cookies")),
"en": dict(lang="en", locale="en_GB", R="../../", home="en/", skip="Skip to content", logo_label="Celta Deco, home",
    nav_label="Main", nav=[("en/#servicios", "Services"), ("en/projects/", "Projects"), ("en/articles/", "Articles"), ("en/#metodo", "Method"), ("en/#colaborar", "Work with me"), ("en/#jorge", "About")],
    brief_btn="Contact", lang_label="Versión en español", crumbs_label="Breadcrumb", crumb_home="Home",
    padre=("en/hotel-aparthotel-interior-design/", "Hotels and aparthotels", "Hotel and aparthotel interior design"),
    service_type="Hotel interior design", prj_base="en/projects/",
    hero_btn="Tell me about your hotel", wa_btn="Message on WhatsApp",
    wa="https://wa.me/34658037643?text=Hi%20Jorge%21%20%F0%9F%91%8B%20I%27ve%20seen%20your%20website%20and%20I%20have%20a%20space%20that%20needs%20a%20fresh%20look.%20Shall%20we%20talk%3F",
    encargos_h="What I do for hotels in {ciudad}",
    why_h="Design with an operator's eye",
    why="I work in accommodation operations every day. So every aesthetic decision is checked against practical questions: how long it takes to clean, what breaks first, whether it can be replaced within a week and what it costs to maintain. What reaches the hotel looks good in the photos and still works months after opening.",
    plazos_h="Reference timelines",
    plazos_txt="Actual timelines, from brief to opening, of projects already delivered. Yours will depend on the number of rooms, the starting point and supplier lead times.",
    prj_h="Projects", faq_h="Frequently asked questions",
    scope="I work on existing interiors: no architectural projects and no changes to layout or structure.",
    cta_h="Tell me about your hotel.", cta="Location, number of rooms, starting point and opening or renovation date. With that I can prepare a proposal.", cta_btn="Send a message",
    guias_label="Guides", guias_h="Guides for hotels", rel_label="Related services", rel_h="Related services",
    rel=[("en/hotel-aparthotel-interior-design/", "Hotel and aparthotel interior design"), ("en/ffe-procurement/", "Procurement and FF&amp;E for hotels")],
    foot_cities="Barcelona and Madrid", legal_label="Legal", legal=("Legal notice", "Privacy", "Cookies")),
}

def ld(o):
    return '<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False) + "</script>"


def pagina(c, lang):
    t = T[lang]
    R = t["R"]
    if lang == "es":
        u_es, u_en = f"{SITE}{c['slug']}/", f"{SITE}{EN_DE[c['slug']]}/"
        guias_l = GUIAS
    else:
        u_es, u_en = f"{SITE}{c['es']}/", f"{SITE}{c['slug']}/"
        guias_l = GUIAS_EN
    url = u_es if lang == "es" else u_en
    otro_rel = R + (u_en if lang == "es" else u_es)[len(SITE):]
    otro_lang = "en" if lang == "es" else "es"
    p_href, p_corto, p_largo = t["padre"]
    schema = [
        {"@context": "https://schema.org", "@type": "Service", "serviceType": t["service_type"],
         "name": c["h1"], "description": c["desc"], "url": url, "inLanguage": lang,
         "areaServed": {"@type": "City", "name": c["ciudad"]},
         "provider": {"@type": "ProfessionalService", "@id": SITE + "#celtadeco", "name": "Celta Deco", "url": SITE, "telephone": TEL}},
        {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": r}} for q, r in c["faq"]]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Celta Deco", "item": SITE + t["home"]},
            {"@type": "ListItem", "position": 2, "name": p_largo, "item": SITE + p_href},
            {"@type": "ListItem", "position": 3, "name": c["h1"], "item": url}]},
    ]
    li = lambda items: "".join(f"<li><h3>{h}</h3><p>{p}</p></li>" for h, p in items)  # noqa: E731
    claves = "".join(f"<li><strong>{h}.</strong> {p}</li>" for h, p in c["claves"])
    prjs = "".join(f'<a class="lp-prj" href="{R}{t["prj_base"]}{s}/"><img src="{R}img/{im}-s.webp" alt="{e(n)}" loading="lazy" width="760" height="570"><span>{e(n)}</span></a>' for s, im, n in c["proyectos"])
    faq = "".join(f'<details><summary><span class="srv-name">{e(q)}</span></summary><p>{e(r)}</p></details>' for q, r in c["faq"])
    guias = "".join(f'<a href="{h}">{x}</a>' for h, x in guias_l)
    rel = "".join(f'<a href="{R}{h}">{x}</a>' for h, x in t["rel"])
    otra_h, otra_t = c["otra"]
    nav = "".join(f'<a href="{R}{h}">{x}</a>' for h, x in t["nav"])
    lang_btn = (f'<a class="lang" href="{otro_rel}" hreflang="{otro_lang}" lang="{otro_lang}" aria-label="{t["lang_label"]}">'
                '<span data-l="es">ES</span><span data-l="en">EN</span></a>')
    l1, l2, l3 = t["legal"]
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(c['title'])}</title>
<meta name="description" content="{e(c['desc'])}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="es" href="{u_es}">
<link rel="alternate" hreflang="en" href="{u_en}">
<link rel="alternate" hreflang="x-default" href="{u_es}">
<meta property="og:title" content="{e(c['title'])}">
<meta property="og:description" content="{e(c['desc'])}">
<meta property="og:image" content="{SITE}img/{c['img']}.webp">
<meta property="og:url" content="{url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="{t['locale']}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#163F5E">
<link rel="icon" type="image/png" href="{R}brand/favicon.png">
<link rel="apple-touch-icon" href="{R}brand/icon-512.png">
<link rel="preload" href="{R}fonts/montserrat-var.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="{R}css/site.css?v=6">
<link rel="stylesheet" href="{R}css/menu.css?v=2">
{chr(10).join(ld(s) for s in schema)}
</head>
<body>
<a class="skip" href="#main">{t['skip']}</a>
<header class="top is-scrolled">
  <a class="top__logo" href="{R}{t['home']}" aria-label="{t['logo_label']}"><img src="{R}brand/logo-navy.png" width="180" height="64" alt="Celta Deco, interiorisme i decoració"></a>
  <nav class="top__nav" aria-label="{t['nav_label']}">
    {nav}
  </nav>
  <div class="top__end">{lang_btn}<a class="btn btn--solid btn--sm" href="{R}{t['home']}#brief">{t['brief_btn']}</a></div>
</header>
<main id="main">
  <nav class="crumbs" aria-label="{t['crumbs_label']}"><a href="{R}{t['home']}">{t['crumb_home']}</a> <span aria-hidden="true">/</span> <a href="{R}{p_href}">{p_corto}</a> <span aria-hidden="true">/</span> <span>{c['ciudad']}</span></nav>
  <section class="lp-hero">
    <div>
      <h1>{c['h1']}</h1>
      <p class="hero__lead">{c['lead']}</p>
      <div class="hero__actions">
        <a class="btn btn--solid" href="{R}{t['home']}#brief">{t['hero_btn']}</a>
        <a class="btn btn--line" href="{t['wa']}" target="_blank" rel="noopener" data-goatcounter-click="whatsapp">{t['wa_btn']}</a>
      </div>
    </div>
    <img class="lp-hero__img" src="{R}img/{c['img']}.webp" srcset="{R}img/{c['img']}-s.webp 760w, {R}img/{c['img']}.webp {c['img_w']}w" sizes="(max-width: 1020px) 100vw, 50vw" width="{c['img_w']}" height="{c['img_h']}" alt="{e(c['alt'])}" fetchpriority="high">
  </section>
  <section class="lp-block">
    <h2>{t['encargos_h'].format(ciudad=c['ciudad'])}</h2>
    <ol class="lp-list">{li(c['encargos'])}</ol>
  </section>
  <section class="lp-why">
    <div class="lp-why__inner"><h2>{t['why_h']}</h2><p>{t['why']}</p></div>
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
    <h2>{t['plazos_h']}</h2>
    <p class="prj-text">{t['plazos_txt']}</p>
    <ol class="lp-list lp-list--plain">{li(c['plazos'])}</ol>
  </section>
  <section class="lp-block">
    <h2>{t['prj_h']}</h2>
    <div class="lp-prjs">{prjs}</div>
  </section>
  <section class="lp-block">
    <h2>{t['faq_h']}</h2>
    <div class="srv-list">{faq}</div>
    <p class="scope">{t['scope']}</p>
  </section>
  <section class="lp-cta">
    <h2>{t['cta_h']}</h2>
    <p>{t['cta']}</p>
    <div class="lp-cta__btns"><a class="btn btn--light" href="{R}{t['home']}#brief">{t['cta_btn']}</a><a class="btn btn--ghost" href="{t['wa']}" target="_blank" rel="noopener" data-goatcounter-click="whatsapp">{t['wa_btn']}</a></div>
  </section>
  <nav class="lp-more" aria-label="{t['guias_label']}"><h2>{t['guias_h']}</h2>{guias}</nav>
  <nav class="lp-more lp-more--tight" aria-label="{t['rel_label']}"><h2>{t['rel_h']}</h2>{rel}<a href="{otra_h}">{otra_t}</a></nav>
</main>
<footer class="foot">
  <img src="{R}brand/logo-white.png" width="180" height="64" alt="Celta Deco" loading="lazy">
  <p>{t['foot_cities']}</p>
  <nav class="foot__legal" aria-label="{t['legal_label']}"><a href="{R}legal/aviso-legal.html">{l1}</a><a href="{R}legal/privacidad.html">{l2}</a><a href="{R}legal/cookies.html">{l3}</a></nav>
  <p>© 2026 Celta Deco</p>
</footer>
<script data-goatcounter="https://celtadeco.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script defer src="{R}js/menu.js?v=4"></script>
<script defer src="{R}js/whatsapp.js?v=2"></script>
</body>
</html>
"""


def main():
    n = 0
    for lang, lista in (("es", CIUDADES), ("en", CIUDADES_EN)):
        for c in lista:
            d = RAIZ / c["slug"]
            d.mkdir(parents=True, exist_ok=True)
            (d / "index.html").write_text(pagina(c, lang), encoding="utf-8")
            n += 1
    print(f"{n} páginas de ciudad generadas (ES y EN).")


if __name__ == "__main__":
    main()
