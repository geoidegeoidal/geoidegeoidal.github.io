## 2026-12-23 · Del dato al territorio (rama feat/del-dato-al-territorio)

- Reemplaza a «paneles» por decisión del propietario: eligió la propuesta 1 de diez («Aplausos»), pidió sumar bootcamp, herramientas y GitHub, y autorizó pasarla al sitio en una rama («Sí, pásala»). Las notas de paneles más abajo siguen vigentes en datos, direcciones antiguas y formulario; no en franjas, colores ni tipografía.
- Lo que el propietario rechazó: letra condensada y pesada, mucho texto a la vez, secciones que no se distinguen, párrafos lado a lado, que todo sea un mapa. Regla: una columna de lectura, texto a la izquierda, un color por sección. `pages_check.cjs` comprueba que no haya párrafos lado a lado.
- Portada (`index.html`): etapas `.st` con `data-s` de 0 a 6 y secciones `#obra`, `#experiencia`, `#herramientas`, `#codigo`, `#mapas`, `#bootcamp`, `#libros`, `#notas`, `#hola`. El texto completo del propietario (perfil, trayectoria, formación, herramientas con nivel, terminal y cita) está en `/sobre-mi/`.
- Contenido de la portada: `_data/home.json`. Un trabajo nuevo necesita `id` de `projects.json` con `demo`, `repo` e `image`. Una herramienta necesita `text` con el uso real, y `image` o `words` con `ink`; `advanced` debe coincidir con `technologies.json`. Los `jobs` van en el orden de `trajectory.json`. `github.repos` debe ser igual a la suma de `languages`; revisado el día de `checked`.
- Menú y colores de sección: `_data/nav.json`. Cada página declara `section:` con el `id`.
- Sin fechas ni precios del bootcamp en la portada: cambian por cohorte.
- `assets/data/territorio.json`: Censo 2024 (INE) y ferias (ODEPA), 34 comunas, EPSG:32719, simplificado a 45 m, recortado en -70,475 y -33,305. Un punto son 500 personas al azar dentro de la comuna. Si cambian los datos, revisar las frases y las imágenes fijas `assets/images/home/etapa-*.webp`. La población suma 6.260.194: se escribe «6,3 millones».
- Tarjetas `.card`: caben en la pantalla sobre 800 px; en teléfono pueden ser más altas y `--t` (home.js) las fija cuando se ve su final. No volver a `top:0` fijo: tapaba el texto y los botones. El margen de 60vh entre tarjetas es el tiempo de lectura; sin él, la siguiente tapa el texto casi de inmediato.
- Teléfono vertical: dibujo arriba, texto abajo; el tamaño del dibujo sale del texto más alto. El texto que sube se desvanece y el retrato final sube junto con su texto. Acostado usa las dos mitades de la pantalla ancha.
- Las barras nombran siempre las 34 comunas, también en teléfono: el propietario rechazó mostrar solo algunas (2026-12-24, «quizás era mejor poner las letras más pequeñas»). `small()` en home.js usa todo el alto libre sobre el texto; letra de 9 a 13 px, y dos columnas si en una bajaría de 9.
- «20,8 millones de registros» sale del README de `gbif-human-obs-dashboard` (reino Animalia, GBIF). Conservar «no peligrosos» en HuellaRETC y «distancia lineal» en SERVEL.
- `home_motion_check.cjs` compara cada etapa con su imagen fija a 1440x1000: si cambia el dibujo, hay que rehacer `etapa-*.webp` a ese tamaño.
- Anclas de la portada anterior (`bio`, `tech`, `terminal`, `proyectos`, `cursos`, `conmapas`, `contacto`, `storytelling-11s`): script en `_layouts/base.html`. No borrarlo.
- Favicon: fondo violeta, JU blanco y punto amarillo, misma geometría del logo. Son tres archivos: `favicon.svg`, `apple-touch-icon.png` y `/favicon.ico`.
- GSAP 3.15.1 local en `assets/lib` (licencia gratuita de GSAP). Los puntos usan WebGL 2 sin biblioteca. Al medir la portada en pruebas, esperar `data-g` en `html`.
- Validación: `bundle exec jekyll build` y `node tests/run_all.cjs` (diez suites).

## 2026-12-22 · Diseño paneles (rama feat/paneles)

- Reemplaza a «telar» y su estructura por decisión del propietario («no me convence el diseño ni su estructura»; aprobó fusionar las propuestas 3 y 5). Las notas de atlas y telar más abajo describen archivos que ya no existen; siguen vigentes sus reglas sobre datos, terminal, cita, logo y formulario.
- Estructura: cinco paneles (`_data/panels.json`): Jorge `/`, Trabajo `/trabajo/`, ConMapas `/conmapas/`, Cursos `/cursos/`, Contacto `/contacto/`. Cada proyecto, mapa y artículo tiene página propia. La portada pregunta «Necesito un geógrafo» o «Quiero aprender».
- Color contenido, pedido por el propietario («que no satura?», «cálmalas»): solo en franja, encabezado `.hd` y botón principal. Interiores crema, seis tamaños de texto (`--t1` a `--t6`), mapas nunca sobre rojo. La portada conserva todo el color. `pages_check.cjs` lo comprueba.
- Agregar un proyecto: entrada en `_data/projects.json` (con `short`, `year`, `url` y, si hay captura, `image`, `width`, `height`, `alt`), archivo `trabajo/<slug>.html` con `layout: project` y una tarjeta en `trabajo/index.html`. Agregar un mapa: entrada en `_data/conmapas.json`, archivo `conmapas/<slug>.html` con `layout: map` y tarjeta en `conmapas/index.html`. Título, descripción e imagen salen de `_data`. La suite falla si falta la página o el enlace.
- Seguidores y me gusta: `_data/conmapas.json` (`followers`, `checked`, `likes`), leídos del perfil el 2026-12-22. Actualizar los tres a la vez. Libros y precios: `_data/books.json`; la venta ocurre en el repositorio `recetario` (`/recetario/`).
- `julloa.space/recetario/` es otro repositorio. No crear aquí una carpeta con el nombre de un repositorio que tenga Pages: se taparían.
- Direcciones antiguas: `maps.html`, `code.html` y `blog.html` usan `layout: moved` y llevan cada ancla a su página nueva; las anclas de la portada anterior se resuelven en `_layouts/panel.html`. No borrarlos. Los pares ancla-destino están escritos a mano en `pages_check.cjs` para que renombrar un `id` de `_data` falle. Los artículos conservan su dirección.
- `credit` de cada mapa repite la firma visible en la lámina: Los Bronces, bomberos, homecenter y zarapito solo dicen ConMapas. `captured` fecha las capturas de proyectos.
- Sin almacenamiento en el navegador: se retiró «Pausar movimiento» junto con las animaciones que pausaba. El movimiento que queda (paso entre páginas y retrato) respeta `prefers-reduced-motion`. La política de privacidad lo describe así.
- HuellaRETC cubre 2014–2025 según su README y la aplicación; el sitio decía 2021–2024.
- Validación: `bundle exec jekyll build` y `node tests/run_all.cjs`. `home_check.cjs` y `pages_check.cjs` sustituyen a las suites atlas. En un worktree sin `tests/node_modules`, usar `NODE_PATH`.

## 2026-12-10 · Logo y verde lima en el diseño atlas

- Logo «JU · Meridiano» en `_includes/logo.html` (misma geometría que favicon.svg, `currentColor`): barra de la película, navegación y pie (con «Geografía, datos y territorio.», texto del pie clásico). No redibujarlo ni cambiar su punto superior.
- `--lime:#d6de59` (el del favicon) es el acento de interfaz: índices, escena/página activa, barras de progreso, cargo vigente, foco, selección, flechas al pasar y botón de envío al pasar (texto oscuro sobre lima). `--blue:#007afc` queda solo para datos del mapa en canvas (Chile, Santiago). No volver a usar azul para la interfaz ni colorear palabras de titulares.
- Las suites comprueban el logo en lima en todas las páginas y la marca de índice y escena activa.

## 2026-12-06 · Diseño atlas (rama feat/atlas-redesign)

- Portada, mapas, código, bitácora, artículos, 404 y privacidad usan el layout `atlas` y `assets/css/atlas.css`. La terminal conserva su layout propio. `default.html`, `style.css`, `motion.css` y los archivos `monograph.*` se eliminaron por no tener páginas que los usen. propuesta.html, página archivada del diseño anterior, se retiró el 2026-12-06 por decisión del propietario junto con `propuesta.css`, `site.js`, `motion.js` y `propuesta_check.cjs`; las notas históricas sobre ella más abajo ya no describen archivos vigentes.
- Diseño «telar» (rama feat/telar, 2026-12-10, aprobado por el propietario sobre maqueta): noche cálida `#150f1d`, color lleno (lima, achiote, ocre, magenta, selva, añil, violeta), titulares en Archivo alojada en `assets/fonts`, bandas a sangre cerradas con la franja tejida (`.band`), marcos redondeados de un color por pieza. La portada abre con `.hero`: nombre del propietario como h1 y Sudamérica tejida en celdas con el sur arriba (`atlas-home.js`, plate carrée invertida, lectura inversa del cursor). La película de proyecciones (`atlas-film.js`) y «Ubicarme en el globo» se retiraron por decisión del propietario el 2026-12-10. La franja de Chile junto a la cita usa `assets/data/detail.json` y degrada a `atlas.json`.
- El estilo es piel del contenido del propietario. No agregar paneles que expliquen el concepto, referencias, cartas celestes, cintas en movimiento ni adornos: el propietario los rechazó («parece un museo»). La única pieza no propia es la cita de Gabriela Mistral («Contadores de patrias», La Nación de Buenos Aires, 27 de abril de 1941), leída del escaneo de Memoria Chilena; no alterar su texto ni su atribución. La trayectoria muestra periodos (inicio a término) con un nudo por año cumplido.
- Solo contenido real. Proyectos y herramientas salen de `_data`; la trayectoria sale de `_data/trajectory.json` (inicio y término en años decimales para dibujar las barras, `badge` opcional). `_includes/trajectory.html` la recorre para la terminal con el mismo marcado de antes: es la única fuente; no volver a escribir cargos en HTML.
- Cifras de cursos confirmadas por el propietario el 2026-12-06: +120 personas y 6 cohortes. Sustituyen las del 2026-09-22. Países y satisfacción no fueron actualizados.
- Conservar los ids `bio`, `proyectos`, `cursos`, `conmapas`, `experiencia`, `tech`, `contacto`, `storytelling-11s`, los de maps.html (`san-cristobal`, `memoria-territorial`, `conmapas-cotidiano`, `conmapas-ferias`, `conmapas-micheladas`, `conmapas-ipec`) y `investigacion` en blog.html: otros archivos y enlaces antiguos apuntan a ellos.
- `article` en `_data/projects.json` muestra «Cómo lo construí» en la portada (proyectos destacados) y en Código. Cada artículo nuevo se añade a `routes` en `tests/atlas_pages_check.cjs`.
- No reutilizar el nombre de clase `prog` para la barra de lectura: es el bloque del programa de cursos. La barra es `.readbar`.
- Movimiento: cada tipo de elemento tiene su entrada (líneas que se dibujan, láminas que se despliegan, cifras que suben). «Pausar movimiento» guarda `portfolio-motion` en localStorage y equivale a prefers-reduced-motion. Sin JS el contenido es visible y el carrusel vuelve a ser un desplazamiento nativo.
- privacidad.html describe lo que el sitio hace: sin cookies ni analítica, formulario vía Formspree, IP registrada por GitHub Pages y la preferencia de movimiento en localStorage. Si se agrega analítica, geolocalización u otro almacenamiento, actualizar esa página en el mismo cambio. La Ley 21.719 rige desde el 2027-10-15 (Ley 21.855).
- Portada: los cuatro proyectos `featured` usan el componente `.proj` con «Qué permite hacer», límite, tecnologías y captura si existe; el resto va en la lista compacta. Sin JS la portada muestra `atlas.svg`, la cita queda legible y la franja de Chile se oculta.
- Textos del propietario: al rediseñar se omitieron por error la invitación a la terminal, la formación a medida, el segundo párrafo de ConMapas, la nota de herramientas y otros. Están restaurados. Antes de dar por terminada una página, comparar su texto con la versión anterior y justificar cada omisión.
- Accesibilidad: el texto en espera de la frase de perfil usa `#7b8598` (no el gris de líneas) para cumplir contraste; los enlaces dentro de párrafos llevan subrayado real; en `dl`, `dt` va antes que `dd` y el orden visual se resuelve con CSS.
- Validación: `bundle exec jekyll build` y `node tests/run_all.cjs` (sirve `_site` y ejecuta las nueve suites). `atlas_home_check.cjs` y `atlas_pages_check.cjs` sustituyen a browser_check, motion_check, art_direction_check, monograph_check, map_selector_check, research_layout_check y responsive_reading_check, que describían el marcado eliminado. Las suites leen `_data` para contar proyectos, herramientas y cargos: no fijar esos números a mano. El ejecutor lanza cada suite de forma asíncrona; un `spawnSync` bloquearía también el servidor que sirve el sitio. Las láminas del carrusel fuera de pantalla se revelan al llegar a ellas, por eso la comprobación de entradas las excluye hasta recorrerlo.
## 2026-10-13 · Caso LUZ·RM y enlace editorial

- _data/projects.json puede incluir article, ruta interna opcional al caso técnico; portada y Código usan relative_url. La terminal continúa leyendo los campos comunes de ficha, sin duplicar contenido.
- LUZ·RM tiene artículo en /bitacora/luz-rm-cortes-energia-territorio/. No equiparar disparo cada cinco minutos con datos nuevos garantizados ni abrir WhatsApp con aviso registrado. Borrador local, consentimiento para WhatsApp/Meta y envío/confirmación con Enel; sin afiliación.
- Los posts pueden tener permalink sin fecha en la URL; SEO debe comprobar BlogPosting también para /bitacora/. Añadir nuevos artículos a la cobertura existente de navegador/SEO, sin cambiar el layout editorial.

## 2026-10-11 · Proyectos legibles en consola

- _data/projects.json conserva campos clásicos; problem/contribution son paráfrasis editoriales del contenido existente para la consola, sin métricas ni responsabilidades inventadas. Nuevos proyectos deben incluir ambos y conservar note/status/demo/repo reales.
- projectButton es la fila común de ls/cd y proyectos/filtros: nombre, archivo y propósito. cat/abrir/enlace directo reutilizan el template con Problema, Mi aporte y Ver el resultado. Tecnología y descripción original en details nativo; límites siempre fuera del desplegable.
- No demo implica acceso al repositorio, sin simular aplicación web. Enlaces de proyecto en nueva pestaña, rel noopener noreferrer y aviso visible/accesible para preservar sesión.
- shell-output debe mantener position:relative: los spans .sr absolutos de enlaces en el transcript, sin contenedor posicionado, pueden inflar la altura exterior al acumular fichas. Verificar altura exterior además de overflow horizontal.
- tests/terminal_projects_check.cjs recorre las diez fichas, filas/filtros, vínculos, nota/técnica, conservación de borrador/sesión, rutas directas, axe/320–1440px y 200%. Axe necesita browser.newContext() explícito.

## 2026-10-11 · Personalidad y movimiento de consola

- La petición vigente permite una firma ASCII JU al entrar (560ms), nunca simulación de red/procesos/carga ni espera de escritura. Sustituye la prohibición genérica anterior de arranque decorativo; todos los textos y comandos están disponibles de inmediato.
- Feedback de 240ms solo en eco del comando más reciente, contenido siempre opaco y seleccionable. Sin timers, loops ni dependencias. Pausa/reduced conservan estado estático; la firma no se reproduce al reactivar. Pestaña oculta pausa CSS.
- Respuestas usan rutas/conteos reales y cada eco conserva su salida. readFile/list comunican resumen mediante dataset del resultado; errores no alteran cwd y ofrecen recuperación. No introducir texto de entrada como HTML.
- tests/terminal_personality_check.cjs congela animación y verifica resultado síncrono, conteos, rutas, salidas, repetición y pausa/reduced. Capturas esperan fin del gesto decorativo para no confundir firma todavía en dibujo con un hueco definitivo.

## 2026-10-11 · Consola guiada refinada

- Conservar grafito/JetBrains Mono y DOM seleccionable; prompt nativo de 16px, fichas a 72ch y ruta visible. Pistas con propósito antes del comando, basadas en lastRead o cwd, ocultables sin ocultar ayuda/autocompletado. No volver a texto fantasma superpuesto ni arranque simulado.
- Tab solo completa al final de la línea. Varias coincidencias son botones que rellenan sin ejecutar y no atrapan Tab. Escape cierra coincidencias antes de vaciar. cd - y alias ir comparten changeDirectory; no duplicar actualización de carpeta anterior.
- Acciones con puntero no fuerzan foco al input ni borran un borrador pendiente; teclado y submit sí vuelven al prompt. Usar geometría relativa de rectángulos para alinear scroll del último resultado, no offsetTop con padres diferentes.
- Añadir checks a tests/terminal_polish_check.cjs para guía, cd -, edición Ctrl+A/E/U/K, recuperación, foco táctil, borradores y zoom; expedition_check.cjs conserva regresión de comandos/noJS/reduced/axe y enlace antiguo.

## 2026-10-11 · RPG retirado por el propietario

- Decisión vigente: portada clásica en / y consola como única alternativa. Sustituye todas las instrucciones históricas de conservar/desarrollar el RPG. No reintroducirlo sin petición expresa.
- explorar.html solo mantiene compatibilidad de enlaces: location.replace a terminal.html con consulta, canonical terminal, noindex y sitemap:false; sin JS enlaces accesibles. No aceptar destinos de redirección desde parámetros.
- Motor, CSS, sprites, Pixelify y pruebas exclusivas del RPG eliminados. _data/expedition.json y expedition-templates.html siguen siendo fuentes de la consola; conservar sus IDs para enlaces antiguos. mapa se retira de ejecución, ayuda y autocompletado juntos.
- Validar con tests/expedition_check.cjs y check_site.py; no ejecutar suites RPG retiradas. El historial de especificaciones/revisiones RPG es archivo, no comportamiento vigente.

## 2026-10-06 · Música descubrible y pueblo habitado

- Entrada RPG: página inicial silenciosa, elección explícita Entrar con música / Entrar sin sonido. La primera crea/reanuda audio por ese gesto; la segunda no lo crea. Botón de música visible fuera del detalle Volumen. Esta decisión sustituye la entrada siempre muda con música oculta del refinamiento anterior.
- Audio original Costa de las ideas, armonía/eco/mar/efectos con un AudioContext y scheduler acotado. rpg:playstate controla pausa; rpg:environment modifica mezcla sin reiniciar scheduler; rpg:cue responde a pasos/puerta/conversación. Tests miden señal de salida y silencio a volumen cero, no solo state=running.
- Sol y Bruno reutilizan primeras tres filas de rpg-actors.png con recortes opacos medidos, espalda sin sangrado de fila inferior. No dibujar visitante antes de cargar assets. Guías mantienen identidad/posición; paseantes son ficticios, paran cerca de Jorge, conversan y respetan la misma geometría.
- walkable/move/findPath aceptan blockers opcionales, por defecto NPC originales. Juego pasa NPC+paseantes; rutas automáticas se recalculan si aparece un bloqueo. No mover coordenadas estáticas de W.npcs para animar.
- Mar/río/viento/pétalos/chimenea usan el único reloj del juego; mundo se congela en pausa, diálogo y pestaña oculta. Reduced motion detiene vida ambiental/paseantes, conserva caminar, conversar y leer. No añadir un segundo RAF o timers por partícula.

## 2026-10-06 · Cámara y orientación del RPG

- Cámara exterior abierta: escala base .95 escritorio, .75 móvil y .65 para área de juego de altura <360; zoom relativo .65–1.35. La geometría y posición del personaje nunca cambian al hacer zoom. Usar el mismo origen de cámara redondeado al dibujar y convertir clics.
- rpg-model.camera mantiene zona tranquila 38–62%, seguimiento exponencial y límites centrados si el viewport supera el mundo. Cambios de escena/resize y reduced-motion ajustan sin interpolación.
- Nombres de edificios son botones DOM a escala de pantalla, cortos con rol debajo; probar posiciones alternativas evitando controles/actores y omitir solo si ninguna cabe. Plano accesible conserva los cinco destinos. Dimensiones de rótulos se miden solo al redimensionar/cargar fuentes, no en cada frame.
- El plano usa el mismo render ilustrado, cacheado una vez. Seleccionar destino usa findPath existente, camina y entra; cancelar o dirección manual limpia ruta. Dibujar ruta y destino también en minimapa para conservar orientación fuera de encuadre. No borrar una ruta recién iniciada en el evento asíncrono close del diálogo: abrir diálogo ya detiene entradas previas.
- tests/rpg_navigation_check.cjs comprueba cámara, límites/transformaciones de zoom, rutas entre edificios, cancelación manual/táctil, etiquetas y accesibilidad del plano. En pruebas esperar próximo cuadro para datasets del Canvas; no confundir estado renderizado con evento síncrono.

## 2026-10-06 · Experiencias con contenido y consola de archivos

- La raíz SIEMPRE es el portafolio clásico. RPG y terminal son alternativas voluntarias desde la invitación posterior al hero; no recordar una vista para redirigir la entrada.
- Terminal independiente en _layouts/terminal.html, terminal.css/js y terminal-model.js. Sistema de archivos virtual de lectura con ls/cd/cat/pwd/tree; conservar semántica de rutas, historial, Tab sin trampa de foco, Ctrl+C/L y sugerencias contextuales. Nunca eval/shell ni HTML de entradas. Validar keys de mapas de URL con Object.hasOwn (constructor no es destino).
- RPG conserva Jorge de cuerpo más gordito. rpg-rooms.png es atlas de interiores 3×2; límites de paredes/muebles en rpg-model.js deben coincidir. Cuaderno rpg-evidence.html comparte datos reales, conversaciones van abajo; no quitar fuentes/estados/límites.
- Música original rpg-audio.js: AudioContext solo tras gesto, apagada al entrar, un contexto reutilizado, volumen, silencio, suspensión pausa/hidden. Contador de revisión descarta reanudaciones asíncronas antiguas.
- Consola estática antigua (_includes/expedition.html, expedition.css/js) retirada por quedar sin referencias. Se conservan expedition-templates.html y _data/expedition.json como datos/fuentes compartidas.
- Verificación de recursos publicados: Git puede convertir LF a CRLF en Windows al cambiar de rama. Normalizar solo saltos de línea al comparar hashes de texto con Pages; los PNG se comparan byte a byte.
- Pruebas: expedition_check.cjs para consola, rpg_logic/rpg_check para juego, rpg_audio_check para audio. Esperar evento de media query en pruebas de reduced-motion; no assert inmediato tras emulateMedia.

## 2026-10-06 · Mundo jugable y personaje del propietario

- La primera versión del mapa (PR #1) fue rechazada por ser un selector estático y repetir estética oscura/cobre/sidebar. La dirección de explorar.html es ahora un pueblo costero luminoso y jugable: Canvas, cámara, movimiento continuo, colisiones, NPC y cinco interiores. Esta decisión sustituye las instrucciones de mapa finito y estética océano/cobre; la terminal conserva su diseño.
- Personaje principal: Jorge a partir de sus referencias, pelo a hombros, lentes, barba corta, chaqueta verde y cuerpo más gordito por corrección explícita. Usar assets/images/rpg-jorge.png; no volver a la variante delgada ni publicar las fotos privadas de referencia como recursos del juego.
- Layout game independiente: no cargar site.js/motion.js porque requieren la estructura del layout clásico. Canvas usa rpg-model.js como única geometría para colisiones/rutas/pruebas. Diálogos e índice permanecen DOM accesible, sin bloquear evidencia detrás del juego.
- Sprites generados no son una cuadrícula exacta: usar límites opacos medidos para actores y recorte específico de estantería, no asumir gutters iguales. Anclar pies a la posición lógica; dibujar indicadores de suelo antes de actores. Los PNG conservan alpha y metadatos de procedencia.
- Plantillas factuales compartidas en _includes/expedition-templates.html. NPC son guías ficticios, no colaboradores reales. Cuaderno visita/lee cualquier lugar; no inventar logros ni quitar límites de proyectos.
- Validar tests/rpg_logic.cjs y tests/rpg_check.cjs para mapa; expedition_check.cjs ahora conserva regresión de terminal. Capturas en .impeccable/review ignoradas, no regenerar assets versionados dentro de tests.

# Instrucciones del proyecto

- Experiencias aprobadas 2026-10-06: mapa RPG/pixel en explorar.html y terminal local en terminal.html. Clientes/equipos y comunidad/alumnos tienen el mismo protagonismo (respuesta explícita). Mantener portada clásica y entrada a ambas experiencias; proyectos provienen de _data/projects.json, destinos de _data/expedition.json y trayectoria de _includes/trajectory.html compartida con portada.
- Flujo solicitado 2026-10-06: ramas de trabajo, commits por avances, push y deploy autorizados para esta implementación. Usar OpenSpec para cambios de comportamiento e Impeccable para diseño/revisión; instalar guías locales no implica publicarlas. openspec, PRODUCT y DESIGN excluidos de Jekyll; .agents y capturas/cachés de .impeccable ignorados en Git; conservar .impeccable/design.json como contexto versionado.
- Expedición: estado lugar/proyecto validado en querystring, navegación entre cinco destinos sin contenido bloqueado, movimiento finito integrado con portfolio:motion. Consola de comandos curados sin eval, innerHTML de entradas ni peticiones externas. Texto no confiable siempre textContent. Restaurar foco tras sustituir botones del cuaderno en ambas vistas.
- Arte de expedición: isla imaginaria original generada con ImageGen, prompt incrustado en PNG; no representa datos o cartografía real. No alterar los mapas originales. DESIGN.md documenta paleta de océano/cobre y tipografía DM Sans. Destinos son headings, narrativa debajo; categorías de proyectos después del título.
- Pruebas nuevas: tests/expedition_check.cjs; requiere TEST_SITE_URL cuando el puerto difiere del predeterminado. Las suites antiguas mezclan defaults 4000/4176: fijar TEST_SITE_URL explícitamente para todas. Elementos #site-nav necesitan selector con ID para superar estilos heredados; permitir wrap en cabecera al ampliar 200%.


- HTTPS resuelto 2026-09-22: julloa.space y www.julloa.space tienen certificado aprobado y https_enforced=true. HTTP y www redirigen con 301 a https://julloa.space/. Si un certificado queda pendiente pese a Pages health válido/sin error CAA, el procedimiento oficial es retirar y volver a guardar el dominio una vez; esto genera commits de CNAME que deben integrarse sin force-push.

- Dirección artística aprobada 2026-09-22: atlas impreso en movimiento. Globo turquesa/violeta, aro cromático CSS lento (100 s), superficies arena/lila/salvia y retrato con sombra de tinta violeta. Conservar DM Sans, textos y cartografías originales; Cursos sigue amarillo plano sin ondas. El aro solo corre con data-motion=on e is-in-view, se pausa con tab-hidden y queda estático sin JS/reduced-motion. Reutilizar el IntersectionObserver del atlas; no crear otro loop. Proyectos y áreas tecnológicas usan reveal existente, con foco inmediato sin transición. Ver tests/art_direction_check.cjs y tests/UX_ART_REVIEW.md.

- Auditoría Laws of UX 2026-09-19 y correcciones 2026-09-22: objetivos táctiles ≥44 px en móvil (bloque al final de style.css + motion.css), nombres accesibles únicos en CTAs repetidos (aria-label con tool.name/project.name) y nav unificado a «Perfil» (ruta `/` y ancla `#bio` conservadas). Pendiente editorial: densidad de Herramientas en móvil (matriz de 20 herramientas es diseño aprobado, no tocar sin petición). Portada tiene canvas de globo y arcade; las pruebas del globo deben seleccionar `.atlas-canvas`. Servir imágenes de la galería social en WebP (originales JPG conservados, excluidos los no referenciados: imagen_jorge.png e infidelidad-santiago.jpg).
- Pruebas locales en Windows: Ruby 3.3 y Jekyll 3.10 funcionan. `jekyll serve --detach` no funciona porque Ruby Windows no implementa `fork`; para automatización construir `_site` y servirlo temporalmente con `python -m http.server`. `monograph_check.cjs` omite la edición monográfica mientras permanezca archivada.

- Arcade de naves reemplaza minigolf por petición (2026-09-11). Tres etapas Andes/Pacífico/Órbita, 18 enemigos cada una, dives y disparos más difíciles, tres vidas e invulnerabilidad temporal. Assets vectoriales originales. Disparo automático, teclas A/D/flechas y pad táctil; pausa explícita al ocultar pestaña/perder foco. tests/arcade_logic.cjs cubre transición, victoria y derrota.

- Footer compacto: padding24px escritorio/20px móvil; coordenada secreta dentro de footer-links, sin franja adicional debajo. Mantener área táctil44px y wrap de enlaces.

- Minigolf sustituye Snake por petición del usuario (2026-09-11). Tres campos, rumbo/fuerza, rebotes y contador acumulado. Curvas de nivel son decoración, no pendientes físicas. Mantener acceso en coordenada, dialog y retorno de foco. No retomar Snake.

- Easter egg: coordenada al pie solo en portada abre Snake en dialog nativo. Inicia por gesto, pausa al ocultar pestaña, detiene timer al cerrar y retorna foco. Teclado flechas/WASD y pad táctil; sin dependencia ni almacenamiento. Mantener descubierto por teclado y nombre accesible.

- Tecnologías 2026-09-11: _data/technologies.json separa niveles declarados de uso demostrado en proyectos/formación. Perfil público LinkedIn declara Python, PostgreSQL/PostGIS y HTML/CSS avanzados; no extender ese nivel a JavaScript ni inferir niveles desde repositorios. Mantener niveles anteriores para otras herramientas ya publicadas. Lista completa de aptitudes pendiente: LinkedIn pide sesión y Edge no disponible en CUA. No afirmar cobertura total.
- Storytelling-11s es especial de ConMapas: integrar en esa sección y catálogo Código, no como colectivo distinto ni sustituir sus cinco mapas. Repo y demo verificados; 11 entradas, autor Jorge Ulloa; no convertir fecha de publicación del repo en fecha de autoría de mapas.

- Dirección vigente 2026-09-11: el propietario prefiere la versión anterior a las reediciones, tras quitar cursivas y rótulos. Index restaurado desde 39d7d42 (tipografía e4a3876 + miniaturas). Portada «Geografía para leer el mundo», globo principal y orden perfil/proyectos/cursos/ConMapas/trayectoria/tecnologías/contacto. Esta decisión sustituye monografía y propuestas como dirección activa. Mantener fixes compartidos de controles, botones, selector y enlaces; no reactivar edition:monograph. Propuesta queda archivada como comparación, no promoverla sin petición.

- Propuesta completa (2026-09-11) sustituye la propuesta de caso único rechazada: identidad personal, desarrollo, instituciones, formación, ConMapas, perfil, trayectoria e investigación, tecnologías y contacto. Reutiliza site.js/motion.js y datos curados; CSS independiente. Index permanece como versión anterior hasta evaluación. No reducir el portafolio a mapas.
- En CSS de propuesta usar separación vertical fija y porcentajes solo en column-gap. Tests de contención de proyectos deben excluir descendientes de details cerrados; esperar fin de transiciones al auditar contraste y evento de media query al comprobar reduced-motion.

- Propuesta paralela `propuesta.html` (2026-09-10): portada y caso completo de ConMapas, estilos/scripts independientes, no sustituye index. Noindex y sitemap:false; sitemap respeta exclusión. Dirección de color violeta/naranja/lima inspirada en la obra; logo aprobado conservado.
- El visor de la propuesta amplía una imagen existente con vistas norte/centro/sur, no calcula isócronas ni consulta ubicaciones. No presentar como aplicación GIS. Mantener fuente ODEPA, crédito Jorge Ulloa y acceso a lámina íntegra. Validar tests/propuesta_check.cjs.

- Cursos: el propietario rechazó las ondas decorativas animadas. Mantener fondo amarillo plano y espaciado original; no reintroducir círculos/ondas de influencia en esa sección. Movimiento cromático de portada conservado.

- Fondos animados autorizados: color superpuesto al detalle de portada (original intacto) y ondas SVG decorativas en cabecera Cursos. Animación CSS solo cuando sección visible y data-motion=on; pausa global, pestaña oculta y reduced-motion respetados. Texto sobre superficie plana. Cambio de lámina ConMapas 620ms con recorte y escala suave.

- Investigación cierra la lista timeline como último li, no fila grid aparte. Trayectoria usa row-gap en px y column-gap porcentual: gap:8% causaba desborde vertical por dimensionamiento intrínseco. Encabezado sticky solo desde 1000px y altura700, en columna separada. Regresión tests/research_layout_check.cjs.

- Proyectos de portada: un proyecto completo por fila en orden DOM; identidad a izquierda, explicación/enlaces a derecha, apilados en móvil. No volver al mosaico con AutoAtlas ocupando dos filas ni esquema antes del nombre. Fondo violeta uniforme; captura LUZ dentro de su bloque.

- Revisión responsiva: probar contenido interno con tests/responsive_reading_check.cjs (320–1920), no solo scrollWidth del documento: overflow:clip ocultaba recortes de Cursos. CTA multilínea y columnas minmax(0,1fr). Miniaturas en tres columnas hasta 480 px.
- Control de movimiento en flujo normal bajo cabecera, nunca flotando encima de textos; z-index:auto. El fondo oscuro de enlaces sociales se aplica solo a enlaces con imagen (:has(img)), no a enlaces textuales.

- Fondos por tema (2026-09-10): ConMapas y herramientas en salvia #d1e2d6, proyectos violeta claro #e4ddec, AutoAtlas violeta #d2c5df, perfil arena #f0d5bb, cursos amarillo, trayectoria papel y contacto turquesa. Metadatos de AutoAtlas en #35464b para contraste AA.

- Edición monográfica (2026-09-10), autorizada para probar un cambio amplio y reversible: portada con detalle de San Cristóbal ampliable y globo secundario; orden ConMapas, herramientas, perfil, cursos, trayectoria, herramientas técnicas y contacto. Sustituye el orden anterior. Mantener miniaturas + visor único, láminas completas sin rótulos superpuestos.
- La edición se activa mediante `edition: monograph` y carga monograph.css/js solo en portada. Punto de retorno: tag `respaldo-antes-monografia-20260910` (39d7d42). El zoom es una ampliación de imagen, no consulta geográfica ni nueva capa de datos; accesible con teclado.
- En el visor ConMapas fijar width:100%, min-width:0 y aspect-ratio:auto: el antiguo aspect-ratio:1 combinando altura fija desbordaba las columnas de tablet.

- ConMapas: selector con cinco miniaturas dentro de la columna de texto, visor único. Esperar decode antes de sustituir imagen, conservar selección ante error y descartar respuestas antiguas. Transición por recorte respeta pausa y movimiento reducido; validar con tests/map_selector_check.cjs y motion_check.cjs.
- Decoración basada en assets propios: fragmento de conmapas.webp detrás del retrato y marco fino del visor. Proyectos incluyen contexto nativo details; no presentar capturas estáticas como demos animadas.

- Dirección tipográfica vigente (2026-09-09): DM Sans local para títulos y cuerpo, sin cursiva ni palabras coloreadas en titulares. Títulos directos y descriptivos, sin rótulos numerados que repitan la sección. Metadatos útiles legibles en caja normal. Mantener paleta ConMapas, logo, globo y composición del visor. Esta decisión sustituye las indicaciones anteriores de Georgia y violeta en títulos.
- Referencias revisadas: UI UX Pro Max en ../work/skills/ui-ux-pro-max (consultas de sistema y jerarquía), Refero/Osmo para protagonismo tipográfico y superficies planas. Son referencias de criterio; no copiar sus etiquetas minúsculas, estructura SaaS ni tipografías propietarias.

- SEO: `_includes/structured-data.html` define Person, WebSite, ProfilePage en portada y BlogPosting en artículos. Mantener datos respaldados por el contenido visible y validar con tests/seo_check.cjs. El token opcional google_site_verification debe provenir de Search Console del propietario.
- Logo aprobado: propuesta 01 «JU · Meridiano» (../outputs/logo-a.svg), aplicada en cabecera y favicon. Conservar su geometría y punto superior; favicon amarillo sobre carbón para contraste en pestañas claras y oscuras. Analítica open source evaluada (Umami recomendado), no instalada ni activada.

- ConMapas en portada conserva la composición original de texto y visor único. Cinco opciones en el selector: relieve, memoria, ferias, micheladas e IPEC. No añadir una galería debajo: el propietario rechazó esa composición. Reservar espacio para rótulos sin tapar las láminas.

- La nota de investigación de Trayectoria ocupa la columna derecha en escritorio y la única columna en móvil; no extenderla bajo el encabezado sticky, porque se superponen al hacer scroll.

- Leer este archivo y HANDOFF.md antes de modificar el sitio. Al cerrar una sesión con cambios, anteponer una entrada a HANDOFF.md con objetivo, trabajo realizado, decisiones, bloqueos, próximos pasos y commits.
- Preferir las herramientas del grafo codebase-memory-mcp para descubrir código si el proyecto está indexado. Si no hay índice disponible, usar lecturas directas y rg.
- Sitio Jekyll en español para GitHub Pages. Conservar las rutas de Bio (/), Mapas (/maps.html), Código (/code.html), Blog (/blog.html) y los artículos. Mantener las anclas experiencia, proyectos, tech y contacto.
- Dirección vigente (2026-09-08): atlas editorial, autorizada por la crítica del usuario a la repetición de tarjetas y paleta oscura. Paleta ConMapas aprobada: papel #F3F0E7, carbón #121B20, turquesa #06766F, amarillo #D6DE59, violeta #783D9B y naranja #E88D42; Georgia para títulos y DM Sans local para cuerpo. Sustituye la aplicación estricta de Mapbox y los radios de tarjetas/botones.
- Comprobar contraste de texto y estados hover por superficie. Los CTA ahora usan fondos amarillos con tinta oscura; no recolorear las cartografías originales.
- HTML/Liquid, CSS compartido y JavaScript nativo. Las dependencias npm de tests son solo de desarrollo, no agregar un framework ni una fase de build JavaScript sin necesidad.
- Usar relative_url y absolute_url en recursos y enlaces internos. El contacto desde cualquier página apunta a la raíz + #contacto.
- Conservar las imágenes originales PNG y usar WebP optimizado para las vistas. La galería muestra imágenes completas; la portada puede recortar su vista previa.
- Mantener la mejora progresiva: navegación y enlaces originales de mapas disponibles sin JS; formulario con POST nativo a su endpoint existente.
- No inventar datos, métricas, roles, disponibilidad de repositorios o publicaciones. Mantener explícita la contribución personal (fundador, responsable, liderazgo). Los antiguos placeholders de incendios y Spatial SQL se retiraron al curar proyectos verificables; no asociarlos a repositorios por semejanza de nombre.
- No enviar mensajes de prueba reales. Interceptar Formspree al probar éxito y error. Nunca reemplazar el endpoint ni el correo sin información del propietario.
- Verificar con Jekyll, tests/check_site.py y, para interacciones, tests/browser_check.cjs. Revisar escritorio y móvil, Escape y retorno del foco en el visor, movimiento reducido, teclado y enlaces desde páginas secundarias.
- Los bloques pre de los artículos incluyen tabindex=0 para permitir desplazamiento horizontal con teclado.
- Excluir instrucciones, handoffs, tests y herramientas locales de la publicación. No hacer push ni publicar por inferencia de una petición de rediseño local.
- En este entorno Windows, los commits locales pueden pertenecer al usuario del sandbox. Si un comando autenticado marca dubious ownership, usar safe.directory solo para la ruta de este repo y para ese comando; no añadir excepciones globales.

- La ampliación de movimiento fue solicitada expresamente: conservar el globo Canvas de Natural Earth, las entradas por scroll y microinteracciones. Mantener pausa global persistente, prefers-reduced-motion, fallback SVG y arrastre directo.
- motion.js limita DPR a 1.5 y FPS a 30/20; suspende Canvas fuera de pantalla y en pestañas ocultas. El globo rota continuamente (~84 s/vuelta) salvo pausa, arrastre, fuera de pantalla o pestaña oculta.
- La ubicación del visitante se obtiene solo mediante Geolocation API tras pulsar «Ubicarme en el globo». Usarla únicamente en memoria para centrar y marcar el punto: no solicitarla al cargar, no consultar IP, no guardar ni transmitir coordenadas. Mantener rechazo, indisponibilidad y fallo como estados recuperables.
- En escritorio, mantener al menos 16 px entre el crédito del atlas y `.hero-bottom`; `tests/browser_check.cjs` cubre esta separación. En móvil ambos elementos vuelven al flujo normal.
- Ejecutar tests/motion_check.cjs al modificar movimiento. No añadir dependencias 3D para esta escena ortográfica.

- Selector Relieve/Memoria oculto sin JS, enlaces originales disponibles. Probar ambos mapas y sus anclas. Evitar simulaciones decorativas de interacción: el selector cambia cartografía real y el globo admite arrastre táctil horizontal conservando scroll vertical.

- Curaduría vigente: _data/projects.json alimenta portada (featured) y Código. Cuatro destacados: LUZ·RM, Azimut, AutoAtlas Pro y HuellaRETC. Nueve proyectos de catálogo y tres experimentos. Mantener ConMapas, IEMA e IDE-MMA como evidencia profesional.
- Marraquetómetro, HoloSynth y MR_ROBOT son trabajos no terminados. Mantener visible «Work in Progress» en cada entrada de la sección de experimentos.
- Distinguir demo comprobada de código disponible. AutoAtlas se declara experimental en metadata. No prometer privacidad totalmente local en Azimut: sus fallbacks consultan servicios externos. HuellaRETC usa datos históricos 2021–2024.
- La captura LUZ·RM procede del README del proyecto y no representa el estado actual de sus datos. Conservar atribuciones y leyenda de captura.

- Recorrido de lectura vigente: presentación, perfil, proyectos (propios e institucionales diferenciados), cursos/formación, ConMapas/cartografía, trayectoria, herramientas, contacto. Índice y numeración deben reflejar ese orden. Conservar #cursos y #conmapas; evitar duplicar ConMapas en proyectos institucionales.
- La propuesta de ../outputs/paleta-conmapas.html fue aprobada y aplicada el 2026-09-08. Es una interpretación de ConMapas, no una marca oficial extraída. Usar violeta en títulos sobre papel, amarillo para acciones y turquesa en contacto; adaptar enlaces y foco a cada superficie.

- Revisión LinkedIn/Instagram (2026-09-08): MINCAP desde agosto 2026 y MMA figuran ambos vigentes en LinkedIn público indexado. No inferir una salida de MMA. Servel: diferenciar contribución individual y resultados del equipo; porcentajes son distancia lineal.
- Investigación verificada: Peña y Ulloa, Revista de Teledetección 50, 37–48, DOI 10.4995/raet.2017.7931. Publicación 2017-12-26; 2017-12-11 es aceptación.
- ConMapas es colectivo: verificar la firma en cada imagen. La selección vigente usa las tres publicaciones propias con más likes entre 353 URLs de ConMapas inventariadas el 2026-09-08: ferias (19,7 mil), micheladas (18,9 mil) e índice IPEC (13,7 mil), todas con firma visible de Jorge Ulloa. Siete colaboraciones/republicaciones externas quedaron fuera del ranking. El mapa de puntos críticos recuperado en outputs está firmado por Eduardo Carvajal y no es obra individual de Jorge. Servir copias locales optimizadas, nunca el CDN temporal. Cifra aproximada de 19,5 mil seguidores fechada septiembre 2026.
- Citar entre comillas los valores de front matter YAML que contengan dos puntos seguidos por espacio.
- ConMapas es el proyecto editorial que reúne todo el archivo de maps.html. San Cristóbal, Memoria Territorial y la selección por alcance son series de una misma práctica; no presentarlas como proyectos o categorías separadas.
- Dominio propio `julloa.space` (comprado en Porkbun, 2026-09-22) apuntando al portafolio en GitHub Pages mediante CNAME. `_config.yml` `url` es la fuente de canonical/OG/sitemap/JSON-LD: mantenerla en `https://julloa.space`. Las demos de otros repos (`geoidegeoidal.github.io/luz-rm/`, `/azimut/`, `/retc-map/`, `/ferias-chile/`, `/humedales_version3/`, `/storytelling-11s/`, `/spatial-ia-web/`) son project pages y conservan su URL github.io; no migrarlas. `geoidegeoidal.github.io` sigue sirviendo el sitio como respaldo con canonical hacia el dominio.

- Oferta formativa verificada en https://geoidegeoidal.github.io/spatial-ia-web/: Bootcamp Desarrollo Web Territorial con IA, desarrollo asistido por IA, MapLibre/Leaflet, Turf.js y GitHub Pages. Evidencia del propietario al 2026-09-22: +100 personas que han cursado, 5 cohortes (la quinta en curso); se mantienen 10+ países y 4,9/5 de la evidencia publicada del 2026-09-08 hasta nueva actualización. Mantener fechas y precios fuera del portafolio general porque cambian por cohorte.

- Pitfalls resueltos de vida RPG: validar cada spawn/waypoint con walkable; una prueba agregada de visitantes puede ocultar uno inmóvil. Tras await AudioContext.resume, aplicar primero el estado deseado de silencio/pausa/hidden y luego revision; una reanudación vieja puede activar el mar aunque el scheduler esté cancelado. tests/rpg_audio_race.cjs cubre las tres carreras. Reservar cajas Canvas reales en positionLabels y ofrecer separación alternativa antes de ocultar destinos.
