# Portafolio de Jorge Ulloa Roa

> Del dato al territorio: aplicaciones, análisis espacial, docencia y mapas para decidir.

[![pages-build-deployment](https://github.com/geoidegeoidal/geoidegeoidal.github.io/actions/workflows/dynamic/pages/pages-build-deployment/badge.svg)](https://github.com/geoidegeoidal/geoidegeoidal.github.io/actions/workflows/dynamic/pages/pages-build-deployment)

**Sitio en vivo → [julloa.space](https://julloa.space/)**

![Portada: «Hola, soy Jorge» junto a su retrato dibujado con 12.522 puntos de color](readme-assets/portada.jpg)

| Ruta | Contenido |
| --- | --- |
| [`/`](https://julloa.space/) | Portada: del dato al territorio en seis pasos, trabajo, experiencia, herramientas, código, mapas, bootcamp, libros y notas |
| [`/sobre-mi/`](https://julloa.space/sobre-mi/) | Perfil, trayectoria completa, formación, herramientas con su nivel y terminal |
| [`/trabajo/`](https://julloa.space/trabajo/) | Proyectos ordenados por la necesidad que resuelven, cada uno con su página |
| [`/conmapas/`](https://julloa.space/conmapas/) | Cartografía de ConMapas, cada mapa con su página |
| [`/cursos/`](https://julloa.space/cursos/) | Bootcamp, formación para equipos y Recetario Geoespacial |
| [`/contacto/`](https://julloa.space/contacto/) | Formulario y correo |
| [`/bitacora/`](https://julloa.space/bitacora/) | Artículos e investigación |
| [`/terminal.html`](https://julloa.space/terminal.html) | El portafolio leído desde una terminal |
| [`/privacidad.html`](https://julloa.space/privacidad.html) | Política de Privacidad |

`/maps.html`, `/code.html` y `/blog.html` redirigen a las páginas nuevas. Con JavaScript, cada ancla antigua lleva a su página; sin él, `/maps.html#…` abre la página completa y las anclas retiradas de la portada se quedan en ella.

![ConMapas: «25,6 mil personas siguen mis mapas» y los últimos mapas](readme-assets/mapas.jpg)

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

`node tests/run_all.cjs home` ejecuta solo las suites cuyo nombre contiene ese texto. Desde `tests/` también existen `npm test`, `npm run test:home`, `npm run test:pages` y `npm run test:terminal`.

| Prueba | Cubre |
| --- | --- |
| `check_site.py` | Enlaces, recursos y anclas locales, metadatos, un H1 por página, textos alternativos y XML |
| `seo_check.cjs` | JSON-LD, entidades enlazadas y noindex del 404 |
| `home_check.cjs` | Contenido de la portada desde `_data`: trabajos, trayectoria, veinte herramientas, código, mapas, visor del bootcamp, libros, notas, juego oculto, teclado y axe A/AA |
| `home_motion_check.cjs` | Comportamiento de la portada: etapas de los puntos y sus cifras, menú, anclas antiguas, imágenes fijas sin WebGL ni datos, sin JavaScript, movimiento reducido y diez pantallas |
| `pages_check.cjs` | Todas las demás páginas: estructura, color contenido, un texto por fila, imágenes, perfil completo, contenido de cada proyecto y mapa, libros, formulario (envío correcto y fallido), artículos, privacidad, direcciones antiguas, sitemap, 404, siete anchos, sin JavaScript y axe A/AA |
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
| `index.html` | Portada |
| `sobre-mi/` | Perfil, trayectoria, formación y herramientas |
| `trabajo/`, `conmapas/` | Índice de cada sección y un archivo por proyecto o mapa (`layout: project` y `layout: map`) |
| `cursos/`, `contacto/`, `bitacora/` | Las otras secciones y la lista de artículos |
| `_posts/` | Artículos Markdown con `layout: post` |
| `maps.html`, `code.html`, `blog.html` | Direcciones antiguas (`layout: moved`) |
| `privacidad.html`, `404.html` | Política de Privacidad y página no encontrada |
| `terminal.html` | Lectura alternativa del portafolio en una terminal |
| `_data/nav.json` | Menú de la portada y nombre, dirección y color de cada sección |
| `_data/home.json` | Portada: trabajos, cargos resumidos, mapas, repositorios de GitHub y herramientas |
| `_data/projects.json` | Catálogo curado, fuente de las páginas y de la terminal |
| `_data/conmapas.json` | Seguidores, fecha de consulta y mapas |
| `_data/books.json` | Recetario: tomos, precios y muestras |
| `_data/technologies.json` | Niveles declarados y uso demostrado por herramienta |
| `_data/trajectory.json` | Trayectoria profesional, fuente única de «Sobre mí» y de la terminal |
| `_config.yml` | Nombre, descripción, correo, redes y URL pública |
| `_layouts/base.html` | Navegación, pie, metadatos y datos estructurados de todas las páginas salvo la terminal |
| `assets/css/site.css`, `assets/css/home.css` | Tokens y tipos de página; portada |
| `assets/js/dots.js`, `assets/js/home.js` | Motor de puntos en WebGL 2; etapas, herramientas y visor de la portada |
| `assets/js/menu.js` | Menú |
| `assets/data/territorio.json` | Puntos del retrato y del mapa, comunas y ferias (ver «Datos de la portada») |
| `assets/lib/` | GSAP y ScrollTrigger 3.15.1 |
| `assets/js/contact.js` | Envío del formulario sin salir de la página |

## Diseño

Dirección vigente: **del dato al territorio**. La portada parte con el retrato hecho de puntos; al bajar, los mismos puntos son un dato suelto, se ordenan por comuna, vuelven a su lugar en el mapa y sirven para decidir. Después, cada sección es un bloque de color y una pregunta.

Bricolage Grotesque variable para todo el sitio y JetBrains Mono en la terminal, ambas locales (licencias OFL en `assets/fonts/`). Sin peticiones a terceros al cargar.

| Uso | Hex |
| --- | --- |
| Texto y pie | `#2A1250` |
| Fondo | `#FBF6E9` |
| Trabajo | `#F7DC1B` |
| ConMapas | `#440F5F` |
| Cursos | `#14716B` |
| Bitácora | `#BFE6CB` |
| Sobre mí | `#C9D6EE` |
| Escríbeme | `#4FBF63` |

Los colores salen de las rampas que usan los mapas de ConMapas. En las páginas interiores el color va solo en el encabezado y el resto es crema. Se lee en una columna: el texto va siempre a la izquierda y nunca hay dos párrafos lado a lado.

Las cartografías originales conservan sus colores: el sitio no las recolorea.

## Movimiento

En la portada los puntos cambian de forma según el avance de la lectura, las tarjetas de trabajo se cubren una a otra y los mapas pasan de lado. `prefers-reduced-motion` deja los cambios sin transición y los mapas con desplazamiento manual. Sin WebGL 2, sin datos o sin JavaScript, cada etapa muestra una imagen fija (`assets/images/home/`).

## Datos de la portada

`assets/data/territorio.json` reúne 34 comunas del Gran Santiago: población del Censo 2024 (INE) y 394 ferias libres (ODEPA). Cada punto equivale a 500 personas y se reparte al azar dentro de su comuna: no representa domicilios. Los límites están simplificados a 45 m y recortados al oriente y al norte para mostrar la zona urbana. En amarillo, las comunas con menos de 4,2 ferias por cada 100 mil personas.

## Decisiones y límites

- **Mejora progresiva**: navegación, galería y formulario operan sin JavaScript (el formulario usa POST nativo).
- **Formulario**: conserva el endpoint Formspree existente; la recepción final del correo depende de esa cuenta. Nunca reemplazar el endpoint ni el correo sin información del propietario.
- **Sin inventar datos**: las afirmaciones profesionales se mantienen del portafolio original. Antes de editar contenido, revisar vigencia de fechas y cifras y añadir evidencia a los resultados de proyectos.
- **Curaduría**: 27 repositorios revisados el 6–7 de septiembre de 2026. Trabajo ordena los proyectos por necesidad; ConMapas, IEMA e IDE-MMA mantienen su espacio profesional; tres experimentos se marcan «Work in Progress». Las notas de cada proyecto delimitan lo que demuestra el código revisado y no equivalen a una auditoría de la aplicación.
- **Publicación**: GitHub Pages desde `main`. `AGENTS.md` y `HANDOFF.md` son memoria de trabajo del repositorio y no se publican en el sitio, igual que `tests/` y `readme-assets/`.
- **`Gemfile.lock`** se ignora a propósito: el lock generado en Windows no se conserva.

## Contacto

- Sitio: [julloa.space/contacto](https://julloa.space/contacto/)
- LinkedIn: [jorge-ulloa-roa](https://www.linkedin.com/in/jorge-ulloa-roa/)
- GitHub: [geoidegeoidal](https://github.com/geoidegeoidal)

Trabajo editorial de mapas: [ConMapas](https://www.instagram.com/conmapas/).


### Consola alternativa

El portafolio clásico permanece en la raíz. `terminal.html` es la única vista alternativa: archivos de lectura con ls, cd, cat, pwd, tree y help; historial, autocompletado y ejemplos contextuales. JetBrains Mono local (OFL).

El RPG fue retirado por decisión del propietario el 2026-10-11. `explorar.html` solo redirige a la consola conservando la consulta; sin JavaScript ofrece enlaces directos. Código, imágenes, fuente y pruebas exclusivos del juego fueron eliminados; su historial sigue en Git. Los datos y templates que utiliza la terminal se conservan.

Pruebas: `node tests/expedition_check.cjs` y `node tests/terminal_polish_check.cjs`. La guía contextual permite explorar sin escribir; Tab muestra coincidencias, `cd -` vuelve a la carpeta anterior y los atajos de edición están documentados en la consola. Fijar `TEST_SITE_URL` al servidor de prueba.
