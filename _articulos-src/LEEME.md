# Artículos (blog) de celtadeco.com

Las páginas de `/articulos/` y `/en/articles/` se generan con `build.py` a partir de los textos de `contenido.py`.
Jekyll no publica esta carpeta porque empieza por guion bajo.

Para añadir un artículo:

1. Añade un diccionario nuevo al principio de la lista `ARTICULOS` en `contenido.py` (los más recientes van primero), con su versión `es` y `en` y su `tema` (`elegir`, `equipar` o `abrir`), que decide en qué columna del índice sale.
2. Ejecuta `python3 _articulos-src/build.py` desde la raíz del repo. Regenera los artículos, los dos índices y las entradas del blog en `sitemap.xml`.
3. Revisa en local y abre un PR.

Reglas de contenido: sin cifras inventadas, sin testimonios, sin publicar Getafe ni cifras de Fuenlabrada (solo el plazo de 3 meses, que ya es público), y sin atribuir arquitectura, licencias ni cambios de distribución.
