# Portafolio de Jorge Ulloa Roa

> Geografía para leer el mundo: análisis espacial, herramientas a medida, docencia y cartografía editorial.

[![pages-build-deployment](https://github.com/geoidegeoidal/geoidegeoidal.github.io/actions/workflows/dynamic/pages/pages-build-deployment/badge.svg)](https://github.com/geoidegeoidal/geoidegeoidal.github.io/actions/workflows/dynamic/pages/pages-build-deployment)

**Sitio en vivo → [julloa.space](https://julloa.space/)**

![Portada del sitio: «Jorge Ulloa Roa» junto a Sudamérica tejida en celdas de color con el sur arriba y Chile destacado](readme-assets/portada.jpg)

| Ruta | Contenido |
| --- | --- |
| [`/`](https://julloa.space/) | Portada con mapa tejido, perfil, cita, trabajo, trayectoria, cursos, ConMapas, herramientas y contacto |
| [`/maps.html`](https://julloa.space/maps.html) | Archivo ConMapas: cartografía editorial de autor |
| [`/code.html`](https://julloa.space/code.html) | Catálogo de código: aplicaciones, plugins y experimentos |
| [`/blog.html`](https://julloa.space/blog.html) | Bitácora con artículos técnicos |
| [`/terminal.html`](https://julloa.space/terminal.html) | El portafolio leído desde una terminal |
| [`/privacidad.html`](https://julloa.space/privacidad.html) | Política de Privacidad |

![Archivo ConMapas: titular «Otra forma de leer el territorio» y piezas de la serie](readme-assets/mapas.jpg)

## Desarrollo local

Requiere Ruby, Bundler y las herramientas de compilación de Ruby para tu sistema (RubyInstaller + DevKit en Windows).

```sh
bundle install
bundle exec jekyll serve
```

Abrir <http://localhost:4000>. La publicación continúa a través de la configuración existente de GitHub Pages; no se incorpora otro servicio de hosting.

En Windows, `jekyll serve --detach` no funciona porque Ruby Windows no implementa `fork`. Para automatización, construye `_site` y sírvelo temporalmente con `python -m http.server`.

## Verificación

Desde la raíz del repositorio:

```sh
bundle exec jekyll build
python tests/check_site.py _site
node tests/seo_check.cjs
```

`check_site.py` comprueba rutas locales, imágenes, anclas, metadatos, un H1 por página, textos alternativos y XML. Para verificar una instalación en subdirectorio:

```sh
bundle exec jekyll build --baseurl /portfolio
python tests/check_site.py _site --baseurl /portfolio
```

Suite completa (dependencias exclusivas de desarrollo). `run_all.cjs` sirve `_site` en un puerto libre y ejecuta todas las pruebas contra él:

```sh
cd tests
npm install
npx playwright install chromium
cd ..
bundle exec jekyll build
node tests/run_all.cjs
```

`node tests/run_all.cjs atlas_home` ejecuta solo las suites cuyo nombre contiene ese texto. Desde `tests/` también existen `npm test`, `npm run test:home`, `npm run test:pages` y `npm run test:terminal`.

| Prueba | Cubre |
| --- | --- |
| `check_site.py` | Enlaces, recursos y anclas locales, metadatos, un H1 por página, textos alternativos y XML |
| `seo_check.cjs` | JSON-LD, entidades enlazadas y noindex del 404 |
| `atlas_home_check.cjs` | Portada: nombre y mapa tejido con el sur arriba, lectura inversa de coordenadas, cita, bandas de color, secciones generadas desde `_data`, nudos de la trayectoria, carrusel, formulario (envío correcto y fallido), pausa de movimiento, mapa mundial, juego oculto, movimiento reducido, sin JavaScript, seis anchos y axe A/AA |
| `atlas_pages_check.cjs` | Mapas, código, bitácora, artículos, privacidad y 404: estructura, navegación, anclas, imágenes, barra de lectura, seis anchos, movimiento reducido, sin JavaScript y axe A/AA |
| `arcade_logic.cjs` | Transición, victoria, daño, derrota y pausa del arcade de tres etapas |
| `expedition_check.cjs` | Terminal: sistema de archivos, comandos, autocompletado, historial, errores, sin JS, axe y entrada desde la portada |
| `terminal_polish_check.cjs` | Guía contextual, edición de línea, recuperación y zoom 200% de la terminal |
| `terminal_personality_check.cjs` | Bienvenida y respuestas de la terminal sin esperas |
| `terminal_projects_check.cjs` | Las diez fichas de proyecto de la terminal |

`TEST_SITE_URL` cambia el servidor de las pruebas y `BROWSER_CHANNEL` elige un navegador instalado (por ejemplo `msedge`). Las solicitudes de Formspree se interceptan durante las pruebas y no llegan al servicio real.

Las pruebas automáticas no sustituyen la revisión en un teléfono físico ni con un lector de pantalla. **No enviar mensajes reales al formulario salvo autorización expresa del propietario.**

## Estructura

| Archivo | Rol |
| --- | --- |
| `index.html` | Portada: película de proyecciones, perfil, trabajo, trayectoria, cursos, ConMapas, herramientas y contacto |
| `maps.html` | Archivo ConMapas: láminas con método, fuente y créditos |
| `code.html` | Catálogo de proyectos y experimentos, con alcance, límites y documentación |
| `blog.html`, `_posts/` | Bitácora y artículos Markdown con `layout: post` |
| `privacidad.html` | Política de Privacidad |
| `terminal.html` | Lectura alternativa del portafolio en una terminal |
| `_data/projects.json` | Catálogo curado; `featured` controla la selección de portada |
| `_data/technologies.json` | Niveles declarados y uso demostrado por herramienta |
| `_data/trajectory.json` | Trayectoria profesional, fuente única de la portada y de la terminal |
| `_config.yml` | Nombre, descripción, correo, redes y URL pública |
| `_layouts/atlas.html` | Navegación, pie, metadatos y datos estructurados de todas las páginas salvo la terminal |
| `assets/css/atlas.css` | Tokens, película, secciones, páginas interiores y movimiento |
| `assets/js/atlas-film.js` | Película de proyecciones de la portada y «Ubicarme en el globo» |
| `assets/js/atlas-site.js` | Entradas, navegación por secciones, carrusel, formulario y pausa de movimiento |
| `assets/js/atlas-dotmap.js` | Mapa mundial de puntos del pie |
| `assets/data/atlas.json`, `detail.json` | Natural Earth 1:110m y detalle 1:10m de Sudamérica (fuente en `assets/data/README.md`) |

## Diseño

Dirección vigente: **atlas oscuro**. DM Sans para títulos y cuerpo y JetBrains Mono para datos y rótulos, ambas locales (licencias OFL en `assets/fonts/`). Sin dependencias JavaScript de producción ni peticiones a terceros al cargar.

| Función | Hex |
| --- | --- |
| Fondo | `#0E1012` |
| Panel | `#15171B` |
| Líneas | `#333943` |
| Texto secundario | `#8B96AA` |
| Texto | `#BBC2CE` |
| Títulos | `#FFFFFF` |
| Logo y acento de interfaz (el del favicon) | `#D6DE59` |
| Datos cartográficos: Chile, Santiago | `#007AFC` |

El logo «JU · Meridiano» aparece en la barra de la película, en la navegación y en el pie, en el verde lima del favicon. Ese mismo verde marca la interfaz: índices de sección, escena y página activas, barras de progreso, cargos vigentes, foco, selección de texto y los puntos del mapa mundial bajo el cursor. El azul queda reservado para los datos del mapa.

Las cartografías originales conservan sus colores: el sitio no las recolorea. Todo lo que se dibuja es dato real: los puntos y costas son de Natural Earth, las ciudades están en sus coordenadas y las barras de trayectoria salen de las fechas de cada cargo.

## Movimiento cartográfico

La portada dibuja Sudamérica en Canvas 2D con el sur arriba: cada país se teje en celdas de color, Chile va en achiote y Santiago en lima. El mapa aparece fila a fila, una lanzadera lo recorre y el cursor agranda las celdas y lee su coordenada con la proyección inversa. Junto a la cita, una franja de Chile (`detail.json`, o `atlas.json` si no carga) se enciende de sur a norte con el scroll. Sin JavaScript se muestra `atlas.svg` y todo el contenido queda visible.

Cada tipo de elemento tiene su entrada: las líneas se dibujan, los mapas se despliegan y las cifras suben desde su base. El pie de todas las páginas incluye un mapa mundial de puntos que responde al cursor. «Pausar movimiento» conserva la preferencia en el navegador y equivale a `prefers-reduced-motion`, que también se respeta.

## Decisiones y límites

- **Mejora progresiva**: navegación, galería y formulario operan sin JavaScript (el formulario usa POST nativo).
- **Formulario**: conserva el endpoint Formspree existente; la recepción final del correo depende de esa cuenta. Nunca reemplazar el endpoint ni el correo sin información del propietario.
- **Sin inventar datos**: las afirmaciones profesionales se mantienen del portafolio original. Antes de editar contenido, revisar vigencia de fechas y cifras y añadir evidencia a los resultados de proyectos.
- **Curaduría**: 27 repositorios revisados el 6–7 de septiembre de 2026. La portada prioriza LUZ·RM, Azimut, AutoAtlas Pro y HuellaRETC; ConMapas, IEMA e IDE-MMA mantienen su espacio profesional; tres experimentos se marcan «Work in Progress». Las notas de cada proyecto delimitan lo que demuestra el código revisado y no equivalen a una auditoría de la aplicación.
- **Publicación**: GitHub Pages desde `main`. `AGENTS.md` y `HANDOFF.md` son memoria de trabajo del repositorio y no se publican en el sitio, igual que `tests/` y `readme-assets/`.
- **`Gemfile.lock`** se ignora a propósito: el lock generado en Windows no se conserva.

## Contacto

- Sitio: [julloa.space/#contacto](https://julloa.space/#contacto)
- LinkedIn: [jorge-ulloa-roa](https://www.linkedin.com/in/jorge-ulloa-roa/)
- GitHub: [geoidegeoidal](https://github.com/geoidegeoidal)

Cartografía base del globo: Natural Earth. Trabajo editorial de mapas: [ConMapas](https://www.instagram.com/conmapas/).


### Consola alternativa

El portafolio clásico permanece en la raíz. `terminal.html` es la única vista alternativa: archivos de lectura con ls, cd, cat, pwd, tree y help; historial, autocompletado y ejemplos contextuales. JetBrains Mono local (OFL).

El RPG fue retirado por decisión del propietario el 2026-10-11. `explorar.html` solo redirige a la consola conservando la consulta; sin JavaScript ofrece enlaces directos. Código, imágenes, fuente y pruebas exclusivos del juego fueron eliminados; su historial sigue en Git. Los datos y templates que utiliza la terminal se conservan.

Pruebas: `node tests/expedition_check.cjs` y `node tests/terminal_polish_check.cjs`. La guía contextual permite explorar sin escribir; Tab muestra coincidencias, `cd -` vuelve a la carpeta anterior y los atajos de edición están documentados en la consola. Fijar `TEST_SITE_URL` al servidor de prueba.
