## 2026-12-23 · Del dato al territorio en rama

**Objetivo:** llevar al sitio la propuesta 1, elegida por el propietario entre diez. **Hecho:** rama feat/del-dato-al-territorio desde main; portada nueva con puntos en WebGL 2; bootcamp, herramientas y GitHub en la portada; página «Sobre mí» con el texto completo; páginas interiores en el mismo estilo; favicon nuevo; redirección de anclas antiguas; suites de portada y páginas reescritas. **Decisiones del propietario:** partir de cero, una columna de lectura, pocas palabras, un color por sección. **Correcciones durante el trabajo:** 6,2 a 6,3 millones de personas; tarjetas más altas que la pantalla que ocultaban sus botones. **Pendiente del propietario:** revisar en un teléfono; confirmar los textos de los mapas nuevos; el sitio del bootcamp aún anuncia la edición de noviembre; decidir si se publica. **Bloqueos:** ninguno.

## 2026-12-22 · Diseño paneles en rama

**Objetivo:** llevar al sitio la fusión aprobada de las propuestas Paneles y Dos caminos. **Hecho:** rama feat/paneles desde main; cinco paneles y una página por proyecto, mapa y artículo; retrato en dos tintas; Recetario en Cursos; seis mapas nuevos y seguidores al día; redirección de las direcciones antiguas; política de privacidad actualizada; suites de portada y páginas reescritas. **Decisiones del propietario:** fusionar 3 y 5, calmar los interiores, sumar los libros junto a las clases. **Verificación:** ver `odd/tasks/paneles.md`. **Sin verificar:** teléfono físico, lector de pantalla, envío real del formulario. **Siguiente:** revisión del propietario; publicación cuando lo indique. **Pendiente ajeno a la rama:** la captura de Ferias Chile muestra 1.764 ferias; renovarla cuando se publique la depuración a 1.301.

## 2026-12-10 · Diseño telar en rama

**Objetivo:** llevar al sitio la maqueta aprobada por el propietario (`outputs/propuesta-cruce`): identidad latinoamericana cruzada con lo técnico, sin perder el foco en mostrar su trabajo. **Hecho:** rama feat/telar sobre feat/logo-lime; paleta de noche cálida y color lleno; Archivo alojada en `assets/fonts`; portada `.hero` con su nombre y Sudamérica tejida con el sur arriba (`atlas-home.js`); cita de Gabriela Mistral con franja de Chile; bandas con franja tejida en Trabajo y Contacto; proyectos destacados, cifras, láminas y trayectoria con color y marcos redondeados; nudos por año cumplido; páginas interiores heredan paleta y tipografía. **Decisiones del propietario:** reemplazar la película de proyecciones y retirar «Ubicarme en el globo» (política de privacidad actualizada); descargar Archivo; conservar todo el contenido y el carrusel. **Verificación:** build y `node tests/run_all.cjs` (nueve suites) pasan; revisión visual a 1440 y 375 px. **Sin verificar:** teléfono físico, lector de pantalla, envío real del formulario. **Siguiente:** revisión del propietario; PR y fusión cuando lo indique. **Bloqueos:** ninguno.

## 2026-12-06 · propuesta.html retirada

**Objetivo:** retirar la página archivada del diseño anterior, por indicación del propietario. **Hecho:** eliminados propuesta.html, propuesta.css, site.js, motion.js y propuesta_check.cjs, que solo ella usaba; rama remota feat/atlas-redesign borrada tras su fusión. **Verificación:** build y `node tests/run_all.cjs` (nueve suites) pasan; el sitemap no la incluía. **Siguiente:** tras publicar, /propuesta.html responde con la 404 del sitio. **Bloqueos:** ninguno.

## 2026-12-06 · Cierre: diseño atlas publicado

**Objetivo:** publicar el rediseño «De la tabla al territorio» y confirmar su funcionamiento en producción. **Completado:** PR #10 integrada en 4680770; Pages 47700480022 success (build, deploy y report-build-status). **Verificación pública:** https://julloa.space responde 200 en portada, maps, code, blog, privacidad, terminal, el artículo de LUZ·RM, `assets/data/detail.json` y `assets/js/atlas-film.js`; atlas_home_check, atlas_pages_check, expedition_check, terminal_polish_check, terminal_personality_check y terminal_projects_check pasan con `TEST_SITE_URL=https://julloa.space`, incluidos axe A/AA, seis anchos, movimiento reducido y sin JavaScript. **Decisiones:** fusión por indicación del propietario; el formulario se probó con Formspree interceptado, sin mensajes reales. **Bloqueos:** ninguno. **Siguiente:** el propietario prueba un envío real del formulario y la vista en teléfono; decide si retira propuesta.html y la rama remota feat/atlas-redesign. No probado en dispositivo físico ni lector de pantalla. Este cierre es documental.

## 2026-12-06 · Diseño atlas completo y con pruebas actuales

**Objetivo:** dejar el rediseño sin pendientes, con pruebas vigentes. **Hecho:** proyectos destacados con detalle, límite y captura en la portada; «Ubicarme en el globo» portado a la escena del globo; globo estático sin JavaScript; trayectoria con fuente única en `_data/trajectory.json` (terminal sin cambios en su HTML generado); textos del propietario omitidos, restaurados; cifras de cursos también en propuesta.html; layout y estilos clásicos sin uso eliminados; README con estructura, diseño, pruebas y capturas actuales. **Pruebas:** siete suites del diseño anterior retiradas y sustituidas por atlas_home_check y atlas_pages_check; `node tests/run_all.cjs` ejecuta diez suites y las diez pasan, con axe A/AA a 1440 y 375 px en ocho páginas, seis anchos, movimiento reducido y sin JavaScript. **Decisiones:** propuesta.html se conserva como archivo noindex; su retiro es decisión del propietario. **Bloqueos:** ninguno. **Siguiente:** revisión del propietario; push y PR cuando lo decida. No verificable desde aquí: teléfono físico, lector de pantalla y la recepción real de un mensaje en Formspree (el envío se prueba con el servicio interceptado).

## 2026-12-06 · Diseño atlas listo para revisar en rama

**Objetivo:** llevar al sitio el rediseño «De la tabla al territorio» con el mismo cuidado en cada página. **Hecho:** rama feat/atlas-redesign; layout atlas; portada con película de proyecciones y siete secciones desde `_data`; mapas, código, bitácora, artículos y 404 rediseñados; Política de Privacidad nueva; formulario de contacto conservado; carrusel de ConMapas con flechas, marcas y arrastre; mapa mundial de puntos en el pie; juego oculto conservado en la coordenada del pie. **Decisiones:** contenido solo real; URLs y anclas anteriores conservadas; terminal, propuesta y explorar sin cambios; cifras de cursos +120 y 6 cohortes por indicación del propietario. **Verificación:** build, check_site.py (11 páginas) y seo_check pasan; revisión visual a 1440 px y ancho sin desborde a 375 px en ocho páginas. **Bloqueos:** ninguno. **Siguiente:** revisión del propietario; adaptar o retirar las suites de navegador del diseño clásico; decidir push y PR. No probado en teléfono físico, lector de pantalla ni envío real del formulario. Se retiraron de la portada «Ubicarme en el globo», las imágenes de proyectos y el bloque «Qué permite hacer».
## 2026-10-13 · LUZ·RM actualizado y artículo técnico

**Objetivo:** actualizar el portafolio con las mejoras de LUZ·RM y explicar beneficios, abordaje y tecnologías; preparar dos piezas para LinkedIn.
**Completado:** ficha común de portada/catálogo/terminal actualizada con PDF, disparador cada cinco minutos y preparación de aviso con consentimiento. Artículo en /bitacora/luz-rm-cortes-energia-territorio/, enlazado desde portada y Código y listado automáticamente en Blog/feed/sitemap. Dos JPG 1080×1350 con capturas reales y texto/alternativas para LinkedIn en el workspace LUZ·RM (output/linkedin).
**Decisiones:** reutilizar el layout de post y la fuente _data/projects.json. article es un enlace interno opcional con relative_url. Conservar URLs de demos github.io, independencia respecto de Enel, límites del snapshot y diferencia entre programación, publicación de datos y recepción del aviso. No cambiar diseños ni niveles profesionales.
**Verificación:** Jekyll, check_site (11 páginas), SEO/JSON-LD, browser_check (7 rutas×4 anchos, sin errores ni violaciones axe), terminal_projects_check (diez fichas, 320–1440px y 200%). Inspección de artículo en escritorio/390px y de ambas piezas sin recortes a 1080×1350.
**Bloqueantes:** ninguno. LinkedIn queda preparado para publicación por el propietario; no se enviaron formularios ni avisos reales.
**Publicación:** implementación `dafc3f1` en main; Pages `38488765532` completado con éxito. Artículo y ficha de Código verificados en producción; enlace Cómo lo construí abre la ruta correcta. Captura pública en output/linkedin/articulo-publicado.jpg del workspace LUZ·RM.
**Siguiente:** sin implementación pendiente; entregar piezas/copy al propietario. Rama codex/luz-rm-project-story. No se probó en hardware móvil ni lector de pantalla real.

## 2026-10-11 · Cierre: proyectos de consola publicados

**Objetivo:** que cada proyecto explique problema, aporte y acceso sin perder lenguaje de terminal. **Completado:** PR #9 integrada en 3d4a96c; Pages 38191237061 success. **Verificación pública:** terminal_projects_check y regresiones de consola/personalidad/refinamiento pasan en https://julloa.space; diez fichas, filas comunes, filtros, links/notas/técnica, sesión/borrador, rutas directas, 320–1440px/axe, 200%, noJS y compatibilidad. CSS/JS públicos coinciden con checkout normalizando CRLF/LF. **Decisiones:** catálogo original conservado, briefs aditivos, detalle técnico desplegable, límites visibles y enlaces externos seguros en nueva pestaña. **Bloqueos:** ninguno. **Siguiente:** recoger valoración; no queda implementación pendiente. **Commits:** ebc7e43 spec, 3542456 implementación, 3d4a96c merge. No probado en hardware/lector de pantalla real ni operación interna de apps externas. Este cierre es documental.

## 2026-10-11 · Fichas de proyectos listas para publicar

**Objetivo:** entender problema, aporte y acceso de cada proyecto dentro de la consola. **Hecho:** rama feat/terminal-projects; diez briefs editoriales basados en catálogo, filas con nombre/propósito/archivo compartidas por ls/cd/proyectos y filtros, ficha Problema/Mi aporte/Ver el resultado, acceso web o repo según disponibilidad, límites visibles y contexto técnico desplegable. **Decisiones:** campos originales y portada intactos; links seguros en nueva pestaña preservan sesión. Corregido contenedor de .sr para que el historial no infle altura exterior. **Verificación:** suite nueva recorre diez proyectos, filtros, notas/detalle, destinos y popup simulado, borrador, direct links, 320–1440px/axe y 200%; suites previas y checker 10 páginas pasan. Revisión visual escritorio/móvil confirmada tras corregir altura. **Bloqueos:** ninguno. **Siguiente:** commit/push/PR, Pages y verificación pública. **Commits:** ebc7e43 spec; implementación en esta entrada. No probado en hardware/lector de pantalla real ni funcionamiento interno de apps externas.

## 2026-10-11 · Cierre: personalidad de terminal publicada

**Objetivo:** bienvenida y respuestas propias de una terminal cuidada, disponibles sin espera. **Completado:** PR #8 integrada en 99188bd; Pages 38190394008 success. **Verificación pública:** terminal_personality_check, terminal_polish_check y expedition_check pasan en https://julloa.space; salida síncrona durante animación congelada, conteos/rutas, salidas, pausa/reduced, recuperación, teclado/táctil simulado, 320–1440px/axe, 200%, noJS y enlaces antiguos. CSS/JS públicos coinciden con checkout normalizando CRLF/LF. **Decisiones:** firma JU 560ms, eco 240ms, contenido siempre completo, sin dependencias ni timers. **Bloqueos:** ninguno. **Siguiente:** recoger valoración; no queda implementación pendiente. No probado en dispositivos físicos ni lector de pantalla real. **Commits:** c32817d spec, f9cdf09 implementación, 99188bd merge. Este cierre es documental.

## 2026-10-11 · Personalidad de terminal lista para publicar

**Objetivo:** arranque y respuestas con carácter sin añadir esperas ni dificultad. **Hecho:** rama feat/terminal-personality; firma ASCII JU, bienvenida breve y voz propia, conteos/rutas reales en estado, códigos de salida persistentes, recuperación con ubicación; animación de firma 560ms y feedback 240ms solo en último eco. **Decisiones:** contenido síncrono, sin nuevos paquetes ni timers; pausa/reduced y teclado/pistas existentes. Portada clásica intacta. **Verificación:** personalidad (salida síncrona con animación congelada), suites de consola y refinamiento, 320–1440px/axe, 200%, noJS, checker 10 páginas; revisión visual escritorio/móvil con ajuste de longitud de bienvenida. **Bloqueos:** ninguno. **Siguiente:** commit/push/PR, Pages y pruebas públicas. **Commits:** c32817d especificación; implementación en esta entrada. No probado en hardware móvil ni lector de pantalla real.

## 2026-10-11 · Cierre: consola refinada publicada

**Objetivo:** una terminal cuidada y fácil de recorrer. **Completado:** PR #7 integrada en e629c72; Pages 38189380480 success. **Verificación pública:** terminal_polish_check y expedition_check pasaron en https://julloa.space; guía contextual, coincidencias seleccionables, cd -, edición, recuperación, alineación de lectura, borradores/foco táctil, 200%, 320–1440px/axe, noJS/reduced y compatibilidad de enlaces antiguos. CSS/JS publicados coinciden con el checkout normalizando LF/CRLF. **Decisiones:** prompt y contenido nativos, pistas opcionales, sin nuevas dependencias; portada clásica conservada. **Bloqueos:** ninguno. **Siguiente:** recoger valoración del propietario; no queda implementación pendiente. No probado en hardware móvil ni lector de pantalla físico. **Commits:** 1f6e471 spec, ab3a174 implementación y pruebas, merge e629c72. Este cierre es documental.
## 2026-10-11 · Refinar consola para expertos y visitantes nuevos

**Objetivo:** consola con comportamiento de terminal y orientación clara. **Hecho:** rama feat/terminal-polish; bienvenida compacta, prompt nativo, fichas con ruta/jerarquía/ancho legible, pistas contextuales con propósito y comando, autocompletado seleccionable, cd -, edición de línea, ayuda independiente de carpeta y recuperación visible. Conserva borrador/foco al usar puntero. **Decisiones:** reutilizar consola/DOM/font locales, sin dependencias ni shell remoto; portada y contenido factual intactos. **Verificación:** suites de consola y refinamiento pasan, con 320–1440px/axe, móvil simulado, noJS/reduced, 200%, errores, scroll y teclado; checker 10 páginas. **Bloqueos:** ninguno. **Siguiente:** commit/push/PR, confirmar despliegue y verificar producción. **Commits:** 1f6e471 especificación; implementación en esta entrada.

## 2026-10-11 · Cierre: RPG retirado en producción

**Objetivo:** portafolio clásico y consola como única alternativa. **Completado:** PR #6 integrada en 69d8692, Pages 38188305915 success. Retirados archivos exclusivos del RPG y sus accesos; explorar.html conserva enlaces antiguos mediante redirección y fallback. **Verificación:** suite de consola completa pasó en https://julloa.space, incluidos proyecto conservado, ausencia de mapa en ayuda/completado, no-JS, reduced-motion, axe y 320–1440 px. JS/CSS públicos coinciden con el checkout; motor/audio/preview del juego responden 404. Checker local de 10 páginas y capturas de invitación 320/390/1440 correctos. **Decisiones:** contenido y consola conservados, juego solo recuperable desde Git. **Bloqueos:** ninguno. **Siguiente:** ninguna implementación pendiente; no probado en dispositivo físico. **Commits:** 7fe3da7 retirada, merge 69d8692; este cierre es documental y no cambia el sitio.
## 2026-10-11 · Retirar RPG y conservar consola

**Objetivo:** atender rechazo del RPG y dejar solo la consola como alternativa al portafolio clásico. **Hecho:** rama feat/console-only; invitación de una acción sin imagen RPG, cabecera/ayuda/autocompletado sin acceso al juego, motor/estilos/sprites/fuente/pruebas exclusivos eliminados; ruta antigua compatible con consultas y fallback sin JS. Datos factuales de terminal conservados y nombres de secciones directos. OpenSpec, producto y diseño actualizados. **Decisiones:** archivos compartidos y IDs se conservan; recuperación del juego solo mediante historial Git. **Bloqueos:** ninguno. **Siguiente:** comprobación visual acotada, commit/push/PR/deploy y prueba pública. **Commits:** parte de esta entrega; base ad8bd3c.

## 2026-10-06 · Cierre: música y pueblo vivo publicados

**Objetivo:** hacer presente la música y dar actividad al RPG. **Completado:** PR #5 integrada a main en 8b91c0e; Pages 37549967822 finalizó success. **Verificación pública:** entrada con música y sin sonido, señal RMS real sin clipping, volumen cero, mute/pausa/pestaña oculta, contexto reutilizado y fallo de audio sin bloquear juego; ambos paseantes caminan, Sol conversa, mundo se congela con pausa/diálogo/reduced-motion. Comprobados móvil con enlace a Archivo, control visible, portada clásica y coincidencia exacta de JS/CSS normalizando saltos de línea. **Decisiones:** elección de audio explícita, habitantes ficticios y ambiente con un único reloj; se conserva arte, Jorge, cámara abierta y contenido real. **Bloqueos:** ninguno. **Siguiente:** recoger opinión del propietario; no queda implementación pendiente de esta entrega. **Commits:** e58b727 spec, 9433b82 implementación, 813e3b9 correcciones, d392afd diseño/revisión, merge 8b91c0e. Esta entrada y cierre de tareas solo modifican documentación excluida del sitio.
## 2026-10-06 · Pueblo vivo revisado y listo para publicar

**Objetivo:** música fácil de descubrir y mundo con actividad propia. **Completado:** revisión visual cerrada tras separar saludos/rótulos en horizontal y conservar Puerto en móvil; revisión de código aceptó spawn caminable de Bruno y silencio tras reanudación asíncrona. DESIGN.md y sidecar reconciliados con la implementación. **Verificación:** audio con señal real, mute/pausa/hidden, ambos visitantes y conversación; simulación independiente de tres minutos sin colisiones inválidas, ocho capturas finales y regresiones de navegación/accesibilidad. **Decisiones:** entrada explícita con música o silencio; un reloj de mundo y un contexto de audio, arte existente conservado. **Bloqueos:** ninguno. **Siguiente:** integrar PR #5, confirmar Pages y verificar sonido/recursos publicados. **Commits:** e58b727 especificación, 9433b82 implementación, 813e3b9 correcciones; documentación en este commit. Disposición visual ship limitada al hallazgo y su regresión.
## 2026-10-06 · Hacer audible y habitable el pueblo

**Objetivo:** responder a música imperceptible y mapa sin vida. **Hecho:** rama feat/living-village, OpenSpec, bienvenida con música/silencio, toggle visible, tema original enriquecido con armonía/eco/mar/efectos, dos paseantes animados/conversables y colisiones dinámicas, saludos y ambiente costero ligado al reloj. **Decisiones:** reutilizar arte y Web Audio/Canvas; fotos privadas fuera; cámara, contenido, terminal y portada conservados. **Verificación:** señal RMS real/no clipping/volumen cero, mute/pausa/hidden/fallo, movimiento/reduced y conversación; modelo, rutas, RPG/axe, 200% y checker 10 páginas. **Bloqueos:** revisión visual y de código en curso, ninguno funcional conocido. **Siguiente:** resolver hallazgos, documentar diseño, push/PR/merge/deploy y verificación en dominio. **Commits:** e58b727 especificación; implementación en esta entrada.

## 2026-10-06 · Cámara y navegación publicadas

**Objetivo:** publicar el pueblo con cámara abierta, rótulos legibles y mejor orientación. **Completado:** PR #4 integrada en 30b29a7; Pages 37546842067 success. Producción https://julloa.space verificada: inicio clásico, escala .95 escritorio/.75 móvil, zoom, plano de cinco destinos, caminar al taller y entrar, ficha real de Azimut. JavaScript y CSS publicados coinciden con el checkout normalizando LF/CRLF. **Decisiones:** conservar controles nativos, arte y contenido existentes; rutas visibles también en minimapa; posiciones alternativas de etiquetas. **Revisión:** Impeccable ship limitado a dos ajustes puntuados, ambos resueltos; documentación de diseño actualizada. **Bloqueos:** ninguno. **Siguiente:** ninguna implementación pendiente para esta entrega; recoger opinión del propietario. **Commits:** a8d2384 spec, e38fc2a implementación, 30819c5 correcciones, 535585e documentación, merge 30b29a7. Este cierre cambia solo memoria y especificación excluidas de Jekyll.
## 2026-10-06 · Navegación revisada y lista para publicar

**Objetivo:** finalizar revisión de cámara/etiquetas/plano. **Hecho:** dos hallazgos resueltos: ruta y destino visibles en minimapa móvil; rótulo Puerto reubicado en paisaje evitando controles/personaje. Impeccable verdict ship limitado a esos dos ajustes, sin regresiones materiales observadas. Documenter actualizó DESIGN.md y sidecar desde fuentes finales. **Verificación:** rpg_navigation_check pasa tras correcciones, informe Laws of UX en tests/RPG_NAVIGATION_REVIEW.md. **Decisiones:** mantener geometría, activos y entrada clásica; alternativas de rótulos antes de ocultar. **Bloqueos:** ninguno. **Siguiente:** integrar PR #4, confirmar Pages y verificar assets/ruta real en producción. **Commits:** a8d2384 spec, e38fc2a implementación, 30819c5 correcciones; documentación en este commit.

## 2026-10-06 · Cámara abierta y navegación del pueblo

**Objetivo:** responder al rechazo del encuadre cercano, etiquetas y orientación. **Hecho:** rama feat/rpg-camera-navigation, OpenSpec, cámara amplia con zoom y seguimiento suave, rótulos de tamaño fijo, NPC contextual, plano ilustrado con cinco rutas caminables/cancelables, encuadre horizontal y controles más compactos. **Decisiones:** reutilizar Canvas, arte y geometría; sin dependencias ni nuevas imágenes. Inicio clásico, terminal, contenido real, avatar y audio conservados. **Verificación:** modelo, RPG, audio, nueva navegación/axe 320–1440, zoom 200% y checker 10 páginas pasan. **Bloqueos:** ninguno funcional; revisión visual independiente en curso. **Siguiente:** resolver revisión, actualizar DESIGN/sidecar, push/PR/merge/Pages y verificar producción. **Commits:** a8d2384 especificación; implementación en el commit de esta entrada.

## 2026-10-06 · Refinamiento publicado y verificado

**Objetivo:** publicar el RPG con música y contenido integrado y la terminal guiada, manteniendo inicio clásico. **Hecho:** PR #3 integrada, merge 62fd0b2; GitHub Pages 37543597956 terminó success. Verificación real en https://julloa.space: portada e invitación, cd/cat, límites de Azimut, cambio a formación sin arrastrar proyecto, interior de escuela, cuaderno y música apagada de inicio/activable/silenciable. Hash de salas idéntico; JavaScript idéntico al normalizar LF/CRLF del checkout Windows. **Decisiones:** conservar las tres experiencias y fuentes originales, sonido voluntario, control de movimiento y acceso directo. **Revisión:** ship limitado a dos ajustes visuales puntuados; correcciones de navegación aceptadas 2/2; DESIGN.md y sidecar actualizados. **Bloqueos:** ninguno. **Siguiente:** ninguna implementación pendiente; recoger valoración del propietario sobre lo publicado. **Commits:** 6777ac7 especificación, b1761a4 implementación, 79ab83d correcciones, 505b98e documentación, merge 62fd0b2. Este cierre solo cambia documentación excluida del sitio.

## 2026-10-06 · Cierre de revisión de las experiencias

**Objetivo:** terminar la revisión antes de publicar el refinamiento. **Hecho:** dos correcciones visuales resueltas (sugerencias visibles en móvil, mar animado/pausado/reduced); dos correcciones de navegación aceptadas (proyecto anterior limpio al cambiar contenido y Tab desde carpeta actual). Diseño y sidecar reconciliados por documenter. **Verificación:** suites RPG, audio y consola pasan; comparación de píxeles verifica movimiento/pausa/reduced; raíz/subdirectorio, portada, SEO, responsive, axe y zoom 200% validados. **Decisiones:** conservar portada clásica como entrada, guías de lectura accesibles y música voluntaria. **Bloqueos:** ninguno. **Siguiente:** merge PR #3, comprobar Pages y humo en producción. **Commits:** 6777ac7 especificación, b1761a4 implementación, 79ab83d correcciones; documentación en esta entrada. Revisión visual ship limitada a los dos ajustes puntuados, no aprobación estética universal.

## 2026-10-06 · Mejorar la calidad del mapa y la consola

**Objetivo:** portada clásica predeterminada, RPG con música y lectura integrada, terminal fiel a comandos y guiada. **Hecho:** rama feat/experience-craft, OpenSpec, nueva terminal con archivos/rutas/historial/Tab, cinco interiores ilustrados y cuaderno temático, minimapa, caminos pavimentados, audio original voluntario con volumen y pausa, invitación personal en portada. **Decisiones:** Jekyll/DOM/Canvas/Web Audio nativos; verdad del catálogo conservada; fotografías privadas fuera del sitio; retirado código estático anterior. **Verificación:** consola/colisiones/recorridos/audio, 320–1440, noJS/reduced/axe, portada/responsive/SEO/checker pasan. **Bloqueos:** ninguno conocido; revisión independiente en curso. **Siguiente:** resolver revisión, actualizar diseño, push/merge y confirmar Pages. **Commits:** 6777ac7 especificación; implementación en el commit de esta entrada.

## 2026-10-06 · Cierre: RPG publicado y verificado

**Objetivo:** publicar el mundo caminable y el personaje de Jorge con las proporciones corregidas por el propietario. **Completado:** PR #2 integrado a main en 866ec1e; GitHub Pages 37539630455 finalizó success. Producción https://julloa.space/explorar.html verificada con navegador: entrada a escuela, contenido real del Bootcamp, cuaderno y continuidad a terminal sin errores JS. Hash SHA-256 del PNG de Jorge servido en producción coincide con el recurso corregido local. **Decisiones:** se conserva el pueblo luminoso con cinco interiores y el acceso directo sin jugar; guías ficticios y fotos de referencia no publicadas. **Revisión:** ship de Impeccable limitado a la lista de ajustes; cuatro correcciones resueltas. DESIGN.md y sidecar actualizados para RPG/terminal por separado. **Bloqueos:** ninguno. **Siguiente:** recoger opinión del propietario sobre el recorrido publicado; no hay implementación pendiente de esta entrega. **Commits:** 2c5c580 especificación, f945adb mundo/personaje, 117777a recortes/indicadores, ab294cb documentación; merge 866ec1e. Este cierre solo modifica documentación excluida del sitio.

## 2026-10-06 · Sustituir mapa rechazado por RPG caminable

**Objetivo:** mundo realmente jugable con NPC, interiores y portafolio integrado; protagonista basado en Jorge, corregido a mayor volumen corporal según su indicación. **Hecho:** rama feat/playable-portfolio-world, OpenSpec, Canvas con cámara y colisiones, rutas clic/teclado/táctil, cinco edificios e interiores, diálogos y cuaderno accesible, personaje animado en cuatro direcciones, nueva paleta y Pixelify local. Terminal conserva comandos y comparte los templates reales. **Decisiones:** pueblo costero luminoso; sin motor nuevo ni backend; guías ficticios claramente identificados; todas las evidencias accesibles sin jugar; fotos originales fuera del despliegue. **Verificación:** modelo de rutas/colisiones, recorrido real de los cinco interiores, contenido/terminal, móvil/reduced/noJS/fallo de imagen, axe y regresiones de portada; Jekyll/checker raíz y baseurl. **Revisión:** Impeccable solicitó aislamiento de sprites, rótulo de mesa y pies/sombras; resueltos, más una regresión del indicador de salida también resuelta. Disposición final ship limitada a las correcciones puntuadas. Documentación de la nueva superficie finalizada. **Bloqueos:** ninguno. **Siguiente:** push, merge y confirmar Pages. **Commits:** 2c5c580 especificación; f945adb juego; 117777a correcciones de sprites e indicadores. PR #1 / 1d66380 tuvo deploy exitoso 37535263416, pero el usuario rechazó su mapa; este trabajo lo sustituye.

# Handoff

## 2026-10-06 - Atlas de expedición y terminal (implementación)

**Objetivo:** añadir dos vistas artísticas y conectadas al portafolio, con igual prioridad a contratación y formación/comunidad. **Hecho:** rama feat/atlas-terminal; OpenSpec inicializado y especificación validada; mapa original de cinco destinos con avatar, teclado y cuaderno; terminal con comandos, historial, autocompletado, enlaces y recuperación; selección compartida en URL; trayectoria extraída sin cambiar su contenido; entrada en portada. **Decisiones:** Jekyll/JS nativo, ningún servicio/dependencia de producción nuevos; catálogo y límites reutilizados; territorio ficticio claramente identificado. **Verificado:** nueva suite de interacción y axe, noJS, error de imagen, movimiento reducido, foco y zoom; builds raíz/subdirectorio; Impeccable sin hallazgos mecánicos y dos correcciones de revisión independiente resueltas. **Bloqueos:** ninguno. **Siguiente:** terminar regresión y documentación, subir implementación, integrar y verificar GitHub Pages. **Commits:** f226b59 previo (HTTPS), 69f4174 especificación; implementación en el commit de esta entrada. El despliegue se registra en una entrada de cierre cuando esté confirmado.


## 2026-09-22 - HTTPS de julloa.space resuelto

**Objetivo:** diagnosticar y resolver el certificado pendiente.
**Hecho:** Pages health confirmó apex/www válidos y aptos para HTTPS, sin error CAA; DNS público A/AAAA/CNAME correcto. Aplicado una sola vez el procedimiento oficial de GitHub: retirar y volver a guardar el dominio. El certificado pasó a approved para julloa.space y www.julloa.space, con vencimiento 2026-12-21. Activado https_enforced=true.
**Validación:** curl con validación TLS normal: https://julloa.space devuelve 200; http://julloa.space y https://www.julloa.space devuelven 301 a https://julloa.space/. Los cambios de CNAME creados por GitHub se integraron localmente con pull --ff-only.
**Decidido:** la espera por sí sola no resolvió la emisión; reiniciar provisión destrabó el certificado. No atribuirlo a un fallo de DNS ni prometer seguimiento automático en segundo plano.
**Bloqueantes / pendientes:** ninguno para HTTPS. Search Console sigue pendiente por decisión del propietario. Último despliegue confirmado exitoso; Pages informa built, certificado approved y https_enforced=true. Cierre documental en commit local solicitado por el propietario, sin push solicitado.
**Próxima sesión:** registrar julloa.space en Search Console cuando el propietario lo solicite.
**Commits relevantes:** 0cf573b (Delete CNAME) y d8f5f48 (Create CNAME), generados por Pages y confirmados en remoto. Esta entrada documental queda local.

## 2026-09-22 - Dirección artística de color y movimiento

**Objetivo:** dar al sitio un carácter más artístico mediante color y animaciones.
**Hecho:** globo turquesa/violeta, aro de tintas CSS con giro de 100 s, portada cromática, franja de tintas, fondos arena/lila/salvia, retrato con sombra violeta y contacto verde profundo. Entradas de proyectos/herramientas y microinteracciones de botones integradas con pausa global; foco de teclado inmediato. Nuevo test art_direction_check y reporte de las 30 leyes en tests/UX_ART_REVIEW.md. README y AGENTS actualizados.
**Decidido:** reutilizar CSS, Canvas y observador existentes; conservar texto, orden, DM Sans y mapas originales. Cursos mantiene fondo plano sin ondas. Aro decorativo estático sin JS/reduced-motion y pausado fuera de vista o pestaña oculta.
**Validación:** Jekyll/check_site (8 páginas), SEO, sintaxis JS, browser_check (0 errores/respuestas fallidas/axe), motion_check, responsive_reading_check, map_selector_check y art_direction_check pasan. Capturas revisadas a 390/1440; prueba de reflow 200%. Primer intento de suites simultáneas tuvo fallos transitorios de carga local; las suites completas en serie pasaron. Se corrigió la espera de transición al enfocar por teclado.
**Publicación:** push de d7f9bfa confirmado; GitHub Pages run 35794290581 completado con éxito. art_direction_check pasó contra http://julloa.space (movimiento, pausa, foco, reduced-motion, sin JS, zoom y cuatro anchos).
**Bloqueantes / pendientes:** HTTPS aún sin certificado válido para julloa.space (curl: SEC_E_WRONG_PRINCIPAL; Pages informa https_certificate=null, https_enforced=false). No se midieron Core Web Vitals ni se probó Safari/dispositivo táctil físico.
**Próxima sesión:** conservar esta dirección artística aprobada.
**Commits relevantes:** d7f9bfa (implementación y pruebas); cierre documental posterior.

## 2026-09-22 — Dominio propio julloa.space

**Objetivo:** hostear el portafolio en el dominio comprado en Porkbun sobre GitHub Pages. **Hecho:** `CNAME` con `julloa.space`; `_config.yml` `url` → `https://julloa.space` (canonical/OG/sitemap/JSON-LD/RSS migrados); README del repo y README del perfil de GitHub apuntan al dominio nuevo. Demos de otros repos (`geoidegeoidal.github.io/luz-rm/` etc.) sin cambios: son project pages y conservan su URL. DNS configurado por el propietario en Porkbun (ALIAS apex + CNAME www → geoidegeoidal.github.io) y verificado: apex resuelve a los 4 A de Pages, www en CNAME. `http://julloa.space` sirve el portafolio (server GitHub.com). **Validación:** build Jekyll, `check_site.py`, `seo_check.cjs`; dominio configurado en Pages vía API. **Bloqueantes / pendientes:** certificado HTTPS de Let's Encrypt en provisión («The certificate does not exist yet» al forzar HTTPS; automático, sin acción del propietario) — al estar disponible, activar «Enforce HTTPS» vía API o en Settings → Pages. Search Console con el dominio nuevo (pendiente previo). **Commits relevantes:** 3f933c7.

## 2026-09-22 — Métricas del Bootcamp actualizadas

**Objetivo:** corregir las métricas de Cursos, que decían 3 cohortes y +80 personas. **Hecho:** según el propietario (fuente de verdad): +100 personas que han cursado y 5 cohortes con la quinta en curso, en `index.html` y `propuesta.html`; se conservan 10+ países y 4,9/5 (evidencia publicada del 2026-09-08, sin novedad reportada); fechas y precios siguen fuera del portafolio. AGENTS actualizado. **Validación:** build Jekyll, `check_site.py`, `seo_check.cjs` y `responsive_reading_check.cjs`. **Publicación:** pendiente de autorización. **Commits relevantes:** el de esta entrada.

## 2026-09-22 — Puntuación del post: guión simple

**Objetivo:** reemplazar los guiones largos (—) del artículo por guión simple, por la asociación percibida con texto generado por IA. **Hecho:** 6 líneas del post de la feria ajustadas, sin cambios de contenido. **Validación:** build Jekyll, `check_site.py` y `seo_check.cjs` en verde; grep confirma cero guiones largos en `_posts/`. **Publicación:** commit de esta entrada. **Commits relevantes:** el de esta entrada.

## 2026-09-22 — SEO: rich results, post de autoría y backlinks

**Objetivo:** mejorar el SEO en código y contenido (paso de Search Console quedó pendiente por decisión del propietario). **Hecho:** `BlogPosting` completo en `structured-data.html` (`dateModified`, `image` desde `page.image` con fallback, `publisher` referenciado) — apto para rich result de artículo; nuevo post `_posts/2026-09-22-la-feria-queda-a-quince-minutos.md` sobre el mapa de ferias de ConMapas (isócronas 5/10/15 min, ODEPA, publicación 2026-06-30, ~19,7 mil me gusta inventariados sep 2026), ensayo largo con marco teórico real y sin citas inventadas: Lefebvre (producción del espacio, ritmanálisis, derecho a la ciudad), geografía crítica (Soja/Harvey, quién camina, espacios no registrados), neogeografía (Goodchild/VGI y sombras del dato) y tesis central de la ciudad de los 15 minutos «no esperada» (Moreno/París como contrapunto), tono del propietario (pregunta concreta al abrir, primera persona, límites honestos, cierre con pulso), con imagen, descripción e internos a `/maps.html#conmapas-cotidiano` e Instagram; `seo_check.cjs` generalizado a cualquier ruta `/20xx/` y con el nuevo path. **Backlink GitHub→sitio:** el campo Website del perfil exige scope `user` (no disponible); se creó el repo de perfil `geoidegeoidal/geoidegeoidal` con README (bio pública verbatim + enlace al portafolio), commit c6b2701. **Validación:** build Jekyll, `check_site.py` PASS (8 páginas), `seo_check.cjs` PASS, JSON-LD del post verificado con `image`/`dateModified`/`publisher`. **Bloqueantes / pendientes:** (1) token `google_site_verification` desde Search Console del propietario (decisión: pendiente); (2) backlink LinkedIn→sitio (requiere sesión del propietario); (3) campo Website de GitHub pendiente de `gh auth refresh -h github.com -s user` o edición manual. **Próxima sesión:** los tres pendientes anteriores cuando el propietario aporte token/sesión. **Publicación:** commit 7913e36 a main (post + README + rich results); GitHub Pages run 35786237240 success; post y JSON-LD verificados en producción. **Commits relevantes:** 7913e36.

## 2026-09-22 — README del repositorio (fix masivo)

**Objetivo:** dejar el README visual, estético y comunicativamente correcto. **Hecho:** URL del sitio en vivo y badge de Pages al tope; capturas reales de portada y Mapas (`readme-assets/*.webp`, 55/65 KB, generadas con Playwright/Edge y excluidas de Jekyll); tabla de rutas; suite de verificación completa documentada (9 pruebas); estructura de archivos; paleta con hex en tabla (corregido error «Georgia» → DM Sans para títulos y cuerpo); decisiones/límites (Formspree, curaduría comprimida, `Gemfile.lock`); cierre con contacto y créditos (Serial Position). Sin spoilers del easter egg del arcade. **Validación:** build Jekyll, `check_site.py` PASS, `readme-assets/` y `README.md` fuera de `_site`, badge devuelto 200, página sirve sin respuestas fallidas. **Bloqueantes / pendientes:** ninguno. **Próxima sesión:** ninguna. **Publicación:** README y capturas en commit 7913e36 (ver entrada siguiente). **Commits relevantes:** 7913e36.

## 2026-09-22 — Correcciones UX (Laws of UX) y limpieza

**Objetivo:** abordar los hallazgos táctiles y de enlaces repetidos de la auditoría, más la limpieza mayor de la revisión. **Hecho:** objetivos ≥44×44 px en móvil (`.brand`, `.scroll-cue`, enlaces de tecnologías/fuentes/contacto/social/footer, `.project-index a`, `summary`; `motion-toggle` 36→44 px); `aria-label` con nombre de herramienta/proyecto en los CTAs repetidos (matriz tecnologías, catálogo Código, experimentos); vistas WebP de la galería social (ferias 454→376 KB, vida-cotidiana 395→331 KB, infidelidad-view 437→249 KB) con originales JPG conservados; excluidos de publicación `imagen_jorge.png` (1.7 MB) e `infidelidad-santiago.jpg` (1.2 MB) sin referencia; muerto `.golf-controls` de snake.css; `seo_check.cjs` default `_site` (antes ruta fija de entorno). **Validación:** build Jekyll, check_site, seo_check, arcade_logic, browser_check (axe limpio), motion_check, map_selector_check, research_layout_check, responsive_reading_check y audit-page de la skill laws-of-ux en index/maps/code a 320/390 (FAIL→PASS). **Decidido:** `aria-label` en lugar de texto visible para no alterar la composición de la matriz; nombre de la herramienta sigue visible por Proximidad en cada `li`. Nav global unificado a «Perfil» (era «Bio»), conservando la ruta `/` y el ancla `#bio`. `Gemfile.lock` ignorado (decisión previa: no conservar lock de Windows). Compactación de la matriz de tecnologías en móvil (li 22→14 px, gap 36→24 px, nivel apilado bajo el nombre, descripción `#35464b` AA sobre salvia): sin `details`, el contenido principal queda visible para escaneo. **Bloqueantes / pendientes:** ninguno. **Próxima sesión:** ninguna pendiente; revisar vigencia de cifras antes de futuras ediciones de contenido. **Publicación:** commit 0449de2 a main (GitHub Pages run 35780916036, success); compactación en commit 9821210. **Commits relevantes:** 0449de2, 987a543, 9821210.

## 2026-09-19 — Instalación y suite completa

**Objetivo:** instalar las herramientas faltantes y ejecutar todas las pruebas. **Hecho:** instalados Ruby 3.3.12, Bundler 4.0.21, gemas del proyecto, dependencias npm y Chromium de Playwright. Corregido selector ambiguo del canvas; investigación vuelve a cerrar la cronología; selector ConMapas usa dos columnas en tablet; reduced-motion de propuesta se prueba desde un contexto reducido; monografía archivada produce `SKIP` explícito. **Validación:** builds raíz y `--baseurl /portfolio`, checker, SEO, sintaxis JS, lógica arcade, navegador/axe, movimiento, selector, propuesta, investigación y lectura responsiva pasan. Producción volvió a pasar `browser_check.cjs`. **Decidido:** no conservar el lock generado solo para Windows; servir `_site` con Python durante automatización porque Jekyll no puede desacoplarse en Ruby Windows. **Bloqueantes / pendientes:** ninguno; Jekyll advierte que `base64` y `bigdecimal` dejarán de ser gemas por defecto en Ruby 3.4, sin afectar Ruby 3.3. **Próxima sesión:** abordar los hallazgos táctiles y nombres repetidos de la auditoría UX. **Publicación:** GitHub Pages run 35420019839 completado correctamente. **Commits relevantes:** 1761af2.

## 2026-09-19 — Auditoría Laws of UX

**Objetivo:** auditar el portafolio público con las 30 Laws of UX, respetando la dirección vigente y Ponytail lite. **Hecho:** revisión visual de portada en 1440/390 px tras recorrido real; auditoría de portada, Mapas, Código y Blog en 320/390/1440; prueba existente de seis rutas en 320/390/768/1440. Sin errores JavaScript, respuestas fallidas, overflow ni infracciones axe. **Hallazgos:** objetivos táctiles menores a 44 px en móvil; enlaces repetidos «Ver aplicación» sin destino distinguible; inconsistencia menor Bio/Perfil; densidad alta de Herramientas en móvil. **Decidido:** no modificar interfaz durante la auditoría ni crear una especificación inexistente. **Bloqueantes / pendientes:** Ruby/Bundler no está disponible; `motion_check.cjs` falla porque `locator("canvas")` ahora coincide con globo y arcade. **Próxima sesión:** priorizar correcciones y cambiar el selector de prueba por `.atlas-canvas`. **Commits relevantes:** ninguno.

## 2026-09-11 — Arcade geográfico de tres etapas

Objetivo: reemplazar golf por arcade inspirado en Galaga. Completado: formaciones, ataques en picado, disparos dirigidos en órbita, tres vidas, puntuación, victoria/derrota y controles móvil/teclado. Footer compacto conservado. Validación: Jekyll/checker, lógica de tres etapas/victoria/daño/derrota/pausa, apertura y foco390/1440; captura móvil revisada. Sin bloqueos. Base9b2c082; implementación en commit de esta entrada.

## 2026-09-11 — Compactar footer

Reducidos espacios verticales64/90px a24/20px. Coordenada del minigolf integrada junto a enlaces, retirada franja extra. Verificado build/checker, captura móvil y apertura juego390/1440. Altura final180px móvil y92px escritorio. Basec0cfcf1; publicación autorizada.

## 2026-09-11 — Minigolf oculto

Objetivo: sustituir Snake, rechazado por repetido. Completado: tres campos con obstáculos, rumbo y fuerza accesibles, rebotes, captura de hoyo, siguiente campo y reinicio. Pausa al ocultar pestaña y cierre seguro. Validación: Jekyll/checker, golpe hasta detenerse, reinicio, Escape y foco en390/1440; captura móvil inspeccionada. Sin bloqueos. Base33a1f6a; cambios en commit de esta entrada.


## 2026-09-11 — Snake oculto

Objetivo: sorpresa jugable al final. Completado: coordenada discreta abre Snake territorial Canvas, puntos, colisión, reinicio, pausa, teclas y controles táctiles. Validación: build/checker; abrir, jugar, pausa, colisión, Escape y foco en390/1440; captura móvil revisada. Sin bloqueos. Base30d69bc; cambios en commit de esta entrada.

## 2026-09-11 — Tecnologías visuales y storymap 11S

**Objetivo:** ampliar tecnologías desde LinkedIn y sumar último storymap. **Completado:** 20 entradas en cuatro áreas con nivel textual, indicador visual y enlace a evidencia; HTML/CSS avanzado separado de JavaScript. Integrado storytelling-11s como especial de ConMapas y ficha Código. **Fuentes:** perfil público indexado LinkedIn, proyectos curados y README/repositorio reciente vía GitHub API; demo comprobada en navegador. **Validación:** Jekyll/checker, cuatro anchos 320–1440, axe de secciones nuevas, enlaces, inspección visual escritorio/móvil. **Bloqueo parcial:** lista completa de aptitudes requiere login; usuario confirma sesión en Edge pero CUA informa navegador no disponible. Se pidió pegar lista; no afirmar exhaustividad. **Siguiente:** completar aptitudes faltantes cuando estén accesibles. **Base:** 5d75d76; implementación en commit de esta entrada.


## 2026-09-11 — Volver al diseño anterior sin cursivas

**Objetivo:** recuperar la versión preferida por el propietario, anterior a las reediciones. **Completado:** index restaurado desde 39d7d42, misma portada y orden de e4a3876 con cinco miniaturas. Desactivada monografía por ausencia de edition. Se conservan CSS/JS compartidos actuales, logo, SEO y contenido curado. **Decisión:** esta es la dirección activa; propuesta solo referencia archivada. **Validación:** build Jekyll desde directorio padre, checker, browser_check, motion_check; capturas escritorio/móvil inspeccionadas. **Bloqueos:** ninguno. **Siguiente:** publicar restauración autorizada y continuar sobre esta base. **Base:** 6197b11; cambios en commit de esta entrada.


## 2026-09-11 — Portafolio completo, propuesta editorial

**Objetivo:** sustituir propuesta rechazada que reducía el perfil a un mapa. **Completado:** presentación personal con retrato, globo autónomo y aplicación; cuatro proyectos completos, trabajo institucional, curso, cinco mapas en visor único, perfil, trayectoria con investigación, tecnologías y contacto funcional. Referencia Monopo inspeccionada visualmente en Refero, aplicada a jerarquía, espacio y protagonismo de obra real. CSS independiente y reutilización JS existente; eliminado script del antiguo caso.
**Decisiones:** conservar index para comparar; noindex y sitemap:false. Paleta por función, títulos sin cursivas y sin rótulos numerados. **Validación:** Jekyll/checker; seis anchos, contención, mapas, menú, pausa, reduced-motion, no-JS y axe; capturas móvil/escritorio inspeccionadas y solapamiento LUZ/Azimut corregido. **Bloqueos:** ninguno. **Siguiente:** revisión del propietario antes de promover a index. **Base:** e39f2e8; implementación en commit de esta entrada.


## 2026-09-10 — Propuesta paralela: geografía en el barrio

**Objetivo:** construir una portada y un caso completos para evaluar una dirección más personal, autorizados tras crítica del diseño vigente.
**Completado:** propuesta.html independiente con identidad violeta/naranja/lima, mapa de ferias protagonista; caso con leyenda, vistas guiadas norte/centro/sur, pregunta, decisiones y límites. Continuidad con otras dos cartografías, perfil, enlaces a código/formación/trayectoria y contacto. Enlace para comparar con sitio actual.
**Decisiones:** index intacto; noindex y exclusión sitemap. Reutilizar obra real y no simular cálculo GIS. JS solo para ampliar/centrar la lámina, con controles nativos; sin movimiento continuo ni nuevas dependencias.
**Validación:** tests/propuesta_check.cjs en 320,390,768,1024,1440,1920; teclado, reset, reduced-motion, no-JS y axe a390/1440; capturas de portada/caso/perfil inspeccionadas.
**Bloqueos:** ninguno. **Próximo paso:** valorar la versión paralela con el propietario antes de llevarla a index. **Base:** ec1e45b; implementación en este commit.


## 2026-09-10 — Retirar ondas de Cursos

**Objetivo:** atender rechazo del efecto de Cursos. **Completado:** retirados SVG, animación, espacio decorativo y observación de esa sección; amarillo plano restaurado. **Decisión:** conservar efecto de portada y transición de mapas. **Validación:** build Jekyll y checker. **Bloqueos:** ninguno. **Base:** 15fe43e; publicación autorizada.


## 2026-09-10 — Fondos animados ConMapas

**Objetivo:** dar más color y movimiento a portada y cursos.
**Completado:** recorrido cromático sobre detalle de relieve; ondas SVG verde/naranja en franja superior de cursos, superficies de lectura despejadas; transición cartográfica con escala suave.
**Decisiones:** CSS/SVG nativos, sin dependencias; IntersectionObserver pausa fuera de pantalla. Controles globales y movimiento reducido conservados.
**Validación:** revisión visual escritorio; prueba de animación, pausa, offscreen y reduced-motion; navegador y movimiento, Jekyll/checker.
**Bloqueos:** ninguno. **Próximo paso:** publicación autorizada. **Base:** 5037510; cambios en este commit.


## 2026-09-10 — Investigación integrada en Trayectoria

**Objetivo:** corregir invasión de Herramientas y bloque de investigación aislado.
**Completado:** identificado gap vertical porcentual como causa; investigación pasa a último hito cronológico con fecha, universidad, texto y publicación. Fondo arena interno y encabezado sticky contextual en escritorio amplio, normal en móvil.
**Validación:** inspección visual antes/después y móvil; contención y separación en seis anchos mediante research_layout_check; Jekyll/checker y browser_check aprobados.
**Decisiones:** row-gap fijo, column-gap porcentual; no desplazar con márgenes negativos ni ocultar overflow.
**Bloqueos:** ninguno. **Próximo paso:** publicación autorizada. **Base:** bad59e6; cambios en este commit.


## 2026-09-10 — Lectura secuencial de proyectos

**Objetivo:** resolver confusión del mosaico de proyectos.
**Completado:** cuatro filas independientes, identidad antes de contenido, captura dentro de LUZ, retiro de esquema separado de AutoAtlas, estados visibles y enlaces explícitos. Separación del trabajo institucional.
**Decisiones:** mismo orden visual y DOM; fondo común, sin columnas cruzadas.
**Validación:** Jekyll/checker; filas consecutivas, detalles desplegables y axe a 320/768/1440; inspección visual escritorio y móvil.
**Bloqueos:** ninguno. **Próximo paso:** publicación autorizada. **Base:** 516639f; cambio en commit de esta entrada.


## 2026-09-10 — Inspección visual responsiva

**Objetivo:** revisar lectura y navegación en varios tamaños y ejecutar correcciones.
**Completado:** inspección de capturas a 320, 768, 1024 y 1440 px, portada/secciones y Mapas/Código/Blog. Corregidos recortes del curso y contacto, miniaturas apretadas, encabezado Código sin separación, control flotante sobre contenido y enlaces sociales oscurecidos por selector CSS demasiado amplio. Quitado sangrado innecesario del temario.
**Decisiones:** control de movimiento en flujo bajo cabecera; botones permiten multilínea; grids pueden contraerse.
**Validación:** browser_check, motion_check, Jekyll/checker; nueva regresión de contención en seis anchos 320–1920, axe específico de galería social e inspección de capturas corregidas.
**Bloqueos:** ninguno. **Próximo paso:** publicación autorizada. **Base:** 0665a67; cambios en el commit de esta entrada.


## 2026-09-10 — Fondos para distinguir contenidos

**Objetivo:** reforzar pertenencia y cambios de tema mediante color.
**Completado:** salvia en cartografía y herramientas; violeta en proyectos, con tono interno en AutoAtlas; arena en perfil. Conservados amarillo de cursos, papel de trayectoria y turquesa de contacto.
**Decisiones:** conservar composición y contenido; oscurecer metadatos de AutoAtlas para contraste AA.
**Validación:** Jekyll/checker y axe en las cuatro secciones recoloreadas a 390/1440 px; capturas en outputs/fondos-*.png.
**Bloqueos:** ninguno. **Próximo paso:** publicación autorizada. **Commit base:** 56ba951; cambio en el commit de esta entrada.


## 2026-09-10 — Edición monográfica del portafolio

**Objetivo:** ejecutar el giro visual autorizado tras investigar portafolios de autor; resultado reversible.
**Completado:** portada tipográfica con cartografía propia ampliable por control nativo, globo secundario conservado; ConMapas abre el recorrido; LUZ con captura protagonista, AutoAtlas con proceso explicativo, otros proyectos en columna editorial. Perfil después de obras, cursos y trayectoria conservados, herramientas en filas. Láminas completas con leyendas externas y cinco miniaturas.
**Decisiones:** edición específica de portada mediante front matter y CSS/JS propios, sin framework ni dependencias. No inventar interacción analítica: el control amplía la cartografía original. Copia abreviada de ConMapas sin perder contexto y comunidad fechada.
**Validación:** Jekyll y checker de seis páginas; browser_check completo sin errores, recursos fallidos ni hallazgos axe; motion_check y map_selector_check aprobados. Nueva monograph_check: zoom por teclado, restablecimiento y orden. Revisión visual escritorio/móvil; corregido overflow de tablet causado por aspect-ratio heredado.
**Bloqueos:** ninguno. **Próximos pasos:** valorar esta dirección con el propietario; puede revertirse al tag `respaldo-antes-monografia-20260910` (39d7d42). **Commit:** implementación en el commit de esta entrada; push y deploy autorizados previamente y ratificados por la petición de probar y volver atrás si no gusta.


## 2026-09-09 — Aplicar referencias de movimiento y cartografía

**Objetivo:** incorporar las ideas seleccionadas de Refero con identidad propia.
**Completado:** cinco miniaturas en selector ConMapas, transición de lámina de 480 ms tras decodificar imagen, carga recuperable y protección contra selecciones rápidas. Contexto desplegable en cuatro proyectos; detalle cartográfico detrás del retrato y marco del visor. Corrección de tipografía residual de proyectos.
**Decisiones:** mantener visor único y globo existente; no añadir clips sin material verificado. Las animaciones respetan pausa global y movimiento reducido.
**Validación:** Jekyll, checker, browser_check (24 combinaciones), motion_check y nueva prueba del selector aprobados. Verificados carga fallida, reintento, miniaturas y última selección. Inspección visual escritorio/móvil.
**Bloqueos:** ninguno para estos cambios. **Pendiente opcional:** grabaciones verificadas de aplicaciones para futuros clips. **Commits:** base e4a3876; implementación en el commit de esta entrada. Publicación autorizada.

## 2026-09-09 — Jerarquía visual y tipografía

**Objetivo:** resolver la repetición de cursivas, palabras coloreadas y etiquetas pequeñas señalada por el propietario, usando UI UX Pro Max y referencias de Refero.
**Completado:** títulos directos, tipografía DM Sans, retirada de rótulos numerados redundantes y número gigante de Cursos; índice y selector de mapas sin numeración decorativa; metadatos en caja normal. Aplicado en portada, Mapas, Código y Blog. Conservadas cartografías, logo y comportamiento del globo.
**Decisiones:** jerarquía mediante escala, peso y espacio. Color en superficies y acciones, sin énfasis cromático en titulares. Skill descargada en ../work/skills, fuera del sitio público. Refero Osmo consultado como referencia, no como plantilla.
**Validación:** Jekyll, checker de seis páginas y browser_check en 24 combinaciones página/ancho aprobados; sin errores JS, recursos fallidos ni hallazgos axe. Inspección visual de portada y cursos a 1440 px y portada móvil a 390 px.
**Bloqueos:** ninguno. **Próximos pasos:** publicación autorizada. **Commits:** base 73cbb36; cambios en el commit de esta entrada.

## 2026-09-08 — Logo JU aprobado

**Objetivo:** aplicar la primera propuesta elegida por el propietario.
**Completado:** monograma JU · Meridiano en cabecera compartida y favicon SVG, con versión de URL para renovar caché. Eliminados estilos del globo anterior que alteraban el trazo del monograma.
**Decisiones:** conservar geometría aprobada; cabecera turquesa y favicon amarillo sobre carbón. Sin dependencias nuevas.
**Validación:** Jekyll y checker de seis páginas aprobados. Cabecera renderizada e inspeccionada en Edge a 1280 y 320 px; proporciones y navegación correctas.
**Bloqueos:** ninguno. **Próximos pasos:** verificar y publicar con autorización vigente. **Commits:** base 5d3a209; implementación en el commit de esta entrada.

## 2026-09-08 — Propuestas de identidad, SEO y analítica

**Objetivo:** presentar logos antes de implementar, mejorar descubrimiento en Google y evaluar analítica open source.
**Completado:** tres propuestas SVG con vistas de cabecera y favicon, en ../outputs/propuestas-logo.html/png y logo-a/b/c.svg. SEO: título descriptivo de portada, autor, metadatos sociales, entidades JSON-LD conectadas para perfil/sitio/artículos y noindex en 404; soporte opcional para verificación Search Console.
**Decisiones:** favicon y marca actual conservados hasta elección. No activar rastreadores sin elegir infraestructura; Umami recomendado, Matomo como alternativa. La ubicación del globo sigue separada de cualquier analítica.
**Validación:** Jekyll, checker de seis páginas y validación JSON-LD, referencias de entidades, tipos de página y noindex aprobados. Propuestas renderizadas e inspeccionadas.
**Pendientes:** elegir logo; verificar propiedad en Search Console y enviar sitemap; elegir alojamiento si se implementa Umami. No prometer indexación ni ranking. **Commit base:** 98c8e5e; SEO en el commit de esta entrada.

## 2026-09-08 — Recuperar composición original de ConMapas

**Objetivo:** incorporar más mapas respetando el diseño anterior, tras el rechazo de la galería añadida.
**Completado:** retirada la galería inferior; selector original ampliado a cinco mapas con imagen, contexto y destino individual. Láminas verticales con espacio para evitar que los rótulos tapen su contenido.
**Decisiones:** mantener texto a la izquierda y un único visor a la derecha; no ampliar la sección con otra cuadrícula.
**Validación:** Jekyll y checker aprobados; navegador y movimiento sin errores ni hallazgos axe. Carga y destinos comprobados para las cinco opciones; revisión visual del visor.
**Bloqueos:** ninguno. **Próximos pasos:** publicar con autorización vigente. **Commits:** base fd25cad; implementación en este commit.

## 2026-09-08 — Más cartografías en la portada ConMapas

**Objetivo:** mostrar la variedad del archivo desde la landing para invitar a explorar más mapas.

**Completado:** tres avances con imágenes completas, preguntas y contexto: ferias, micheladas e IPEC. Enlaces individuales a nuevas anclas de maps.html y CTA al archivo completo. Tres columnas en escritorio y una en móvil.

**Decisiones:** reutilizar obras con autoría verificada y conservar sus colores y créditos. Mantener el selector de relieve/memoria como pieza principal.

**Validación:** build Jekyll, checker de seis páginas y navegador en 24 combinaciones de página/ancho; sin errores JS, recursos fallidos ni hallazgos axe. Corregido ajuste del CTA a 320 px.

**Bloqueos:** ninguno. **Próximos pasos:** despliegue autorizado mediante Pages. **Commits:** base 603642b; cambio en el commit de esta entrada.

## 2026-09-08 — Colisión de títulos en Trayectoria

**Objetivo:** evitar que el título sticky de Trayectoria invada «Del satélite a la evidencia» durante el scroll.

**Completado:** nota de investigación ubicada en la columna de la cronología en escritorio y en columna única en móvil. Prueba de regresión con scroll y medición de superposición.

**Decisiones:** conservar el encabezado sticky y separar espacialmente ambos bloques. Esperar el fin de las entradas animadas antes de medir contraste en la prueba.

**Validación:** Jekyll y checker de seis páginas aprobados; prueba de navegador en 24 combinaciones página/ancho sin errores JS, recursos fallidos ni hallazgos axe. La prueba geométrica de los títulos pasa en escritorio.

**Bloqueos:** ninguno. **Próximos pasos:** publicación mediante GitHub Pages, autorizada en la sesión. **Commits:** base 3f65a9f; implementación en el commit que contiene esta entrada.

## 2026-09-08 — Estado WIP para experimentos

**Objetivo:** aclarar que los códigos agrupados fuera de los temas principales todavía no están terminados.

**Completado:** Marraquetómetro, HoloSynth y MR_ROBOT muestran individualmente «Work in Progress». La introducción de la sección ahora los presenta como exploraciones en desarrollo y evita sugerir productos terminados.

**Decisiones:** limitar el cambio a los tres experimentos de «Fuera del recorrido habitual»; conservar los estados verificados del catálogo principal. Usar turquesa oscuro para que la etiqueta pequeña cumpla contraste AA.

**Validación:** builds Jekyll raíz y /portfolio; checker de seis páginas en ambas variantes; 24 combinaciones página/ancho sin errores JavaScript, recursos fallidos ni hallazgos axe A/AA. Regresión que exige exactamente tres etiquetas y revisión visual de la sección en escritorio y móvil.

**Bloqueos:** ninguno. **Próximos pasos:** retirar cada etiqueta solo cuando el propietario considere terminado el proyecto correspondiente.

**Publicación:** commit cbd247636dd7673dd79473745edd9277f7063695 enviado a main. GitHub Pages run 34271321080 terminó con éxito; la comprobación completa aprobó también contra producción.

**Commits relevantes:** base 4cf97c1; cbd2476 (estados WIP publicados). Este cierre documental no modifica el sitio servido.

## 2026-09-08 — Separación entre atlas y pie del hero

**Objetivo:** corregir la superposición visible entre «Cartografía: Natural Earth» y la franja inferior de la portada después de añadir la ubicación.

**Completado:** el pie editorial del atlas sube dentro del espacio óptico del globo y deja libre la franja inferior, sin reducir la cartografía. Se retiró el desplazamiento descendente que se aplicaba desde 1600 px. Añadida una regresión geométrica que exige 16 px de separación mínima en escritorio.

**Decisiones:** conservar tamaño y posición principal del globo; resolver el problema en la leyenda. El ajuste móvil existente se mantiene porque atlas y pie ya participan allí del flujo normal.

**Validación:** Jekyll y checker de seis páginas; 24 combinaciones página/ancho sin errores JavaScript, recursos fallidos ni hallazgos axe A/AA. Estado ubicado medido en 768, 1024, 1100, 1101, 1366, 1440, 1600 y 1920 px: separación mínima 31 px. Revisión visual a 1366 px.

**Bloqueos:** ninguno. **Próximos pasos:** ninguno.

**Publicación:** commit b92f7ee229a192253cb613ca83f3ff8956d8258f enviado a main. GitHub Pages run 34270078026 terminó con éxito.

**Commits relevantes:** base 551d58f; b92f7ee (separación publicada). Este cierre documental no modifica el sitio servido.

## 2026-09-08 — Ubicación voluntaria en el globo

**Objetivo:** retirar el panel de orientación del atlas y permitir que cada visitante se ubique en el globo.

**Completado:** eliminadas las flechas y la acción «Centrar en Chile». Se añadió una única acción editorial «Ubicarme en el globo» que solicita permiso al pulsarla, centra longitud y latitud y sustituye el marcador de Santiago por la posición obtenida. Estados de solicitud, éxito, rechazo, error, navegador incompatible y fallback cubiertos; el globo conserva giro automático, arrastre, pausa global y movimiento reducido.

**Decisiones:** usar exclusivamente la Geolocation API del navegador. Las coordenadas viven solo en memoria: no se solicitan al cargar, no se infieren por IP, no se guardan, no se transmiten y no se muestran como números. Mantener la cartografía operativa cuando el visitante no concede permiso.

**Validación:** builds Jekyll raíz y /portfolio; checker de seis páginas en ambas variantes; prueba de movimiento con ubicación simulada y permiso rechazado; 24 combinaciones página/ancho sin errores JavaScript, recursos fallidos ni hallazgos axe A/AA. Revisión visual del estado inicial y ubicado en escritorio, y de la portada móvil.

**Bloqueos:** ninguno. **Próximos pasos:** ninguno; cualquier analítica territorial de visitantes requeriría una decisión de privacidad y una infraestructura separada.

**Publicación:** commit a961646afbeeb0711f5fc2de470337481fac6512 enviado a main. GitHub Pages run 34269029223 terminó con éxito; la prueba completa de movimiento y geolocalización aprobó también contra producción.

**Commits relevantes:** base 939c92f; a961646 (ubicación en el globo publicada). Este cierre documental no modifica el sitio servido.

## 2026-09-08 — Cursos como práctica profesional y archivo ConMapas unificado

**Objetivo:** dar espacio a la oferta de cursos en la landing y corregir la relación entre ConMapas y las cartografías existentes.

**Completado:** nueva sección Cursos entre proyectos y ConMapas, con el Bootcamp Desarrollo Web Territorial con IA, tres módulos, CTA y evidencia de cohortes. Hero, índice, numeración y contacto actualizados para incluir docencia. maps.html se presenta ahora como Archivo ConMapas; San Cristóbal, Memoria y la selección por alcance se describen como series de una misma práctica editorial.

**Decisiones:** usar una superficie amarilla editorial para distinguir la docencia sin repetir tarjetas. Conservar fechas y precios dinámicos en la landing específica del curso. Mantener ConMapas como proyecto común, no como una categoría separada de esos mapas.

**Validación:** builds Jekyll raíz y /portfolio; checker de seis páginas en ambas variantes; 24 combinaciones página/ancho sin errores JS, recursos fallidos ni hallazgos axe A/AA. Prueba completa de movimiento y fallbacks. Revisión visual de Cursos y Archivo ConMapas en escritorio y móvil.

**Bloqueos:** ninguno. **Próximos pasos:** incorporar futuros cursos en esta misma práctica formativa y actualizar sus métricas solo con evidencia publicada.

**Publicación:** commit 01ebeb1ea008f199352c8962dbf617fced7423c3 enviado a main. GitHub Pages run 34266443248 terminó con éxito; producción mostró Cursos, sus métricas y el Archivo ConMapas unificado.

**Commits relevantes:** base 7f2e3e1; 01ebeb1 (cursos y archivo publicados). Este cierre documental no modifica el sitio servido.

## 2026-09-08 — Perfil profesional y cartografías de ConMapas

**Objetivo:** revisar LinkedIn y recuperar mapas de Instagram para enriquecer el portafolio.

**Completado:** bio con formación y enfoque público; consultoría MINCAP; precisión del logro colectivo de Servel; publicación científica enlazada en trayectoria y Blog; comunidad ConMapas actualizada a cifra aproximada y fechada. Inventario y ranking de las 353 publicaciones propias del perfil. Tres líderes con firma visible de Jorge recuperadas en alta resolución y presentadas con likes, contexto, créditos y enlaces. Informe en ../outputs/revision-linkedin-conmapas.md y ranking completo en ../outputs/conmapas-ranking-publico.csv.

**Decisiones:** acceso a LinkedIn mediante contenido público indexado porque navegador exige registro. Instagram revisado con la sesión iniciada por el propietario. Selección limitada a las tres publicaciones propias con más likes y autoría confirmada; colaboraciones, republicaciones y el mapa de invierno firmado por Eduardo Carvajal quedaron fuera. Mantener MMA y MINCAP vigentes tal como figuran; no inventar cese ni apariciones en medios sin enlaces. Publicación autorizada por la instrucción persistente de commit/push/deploy.

**Validación:** builds Jekyll raíz y /portfolio; checker de seis páginas en ambas variantes; 24 combinaciones página/ancho sin errores JS, recursos fallidos ni hallazgos axe A/AA; prueba completa de movimiento y fallbacks. Revisión visual de la selección a tres columnas en escritorio. Sin cambios de lógica del globo o formulario.

**Bloqueos:** no se dispone de archivos editables ni láminas interiores para construir casos de estudio completos. **Próximos pasos:** añadir metodología y proceso cuando existan esos materiales; verificar enlaces de apariciones en medios y fechas de término de cargos si corresponde.

**Publicación:** commit fc12cce0975b8c6972522fba7ee1018e65a0b273 enviado a main. GitHub Pages run 34264391297 terminó con éxito; la página pública mostró las tres piezas, métricas, imágenes y enlaces esperados.

**Commits relevantes:** base de95ea8; fc12cce (perfil y curaduría publicados). Este cierre documental no modifica el sitio servido.

## 2026-09-08 — Paleta ConMapas aprobada

**Objetivo:** aplicar la propuesta cromática aprobada por el propietario con «hazlo».

**Completado:** colores compartidos, portada, contacto, títulos, controles, globo Canvas, alternativa SVG, favicon y color del navegador actualizados. Conservados el recorrido de lectura y los colores originales de las cartografías.

**Decisiones:** carbón/papel para lectura; turquesa en contacto, amarillo en acciones, violeta editorial y naranja puntual. Enlaces y foco adaptados a superficies oscuras. Se mantiene la autorización previa de commit, push y deploy.

**Validación:** Jekyll y comprobador de seis páginas aprobados; 24 combinaciones de página/ancho sin errores JS, recursos fallidos ni hallazgos axe A/AA. Pruebas de movimiento, teclado, pausa, selector y fallbacks aprobadas. Revisión visual escritorio/móvil.

**Bloqueos:** ninguno. **Próximos pasos:** conservar esta paleta en futuras páginas y desarrollar los casos de estudio propuestos.

**Commits relevantes:** base e56cd5f; consultar el commit de esta entrada para la aplicación cromática.

## 2026-09-07 — Recorrido de lectura y propuesta cromática

**Objetivo:** mejorar lectura y orden lógico; proponer una paleta relacionada con ConMapas.

**Completado:** proyectos antes de cartografía; ConMapas junto a sus obras, separado de IEMA/IDE-MMA; perfil con funciones concretas; introducciones conectadas entre secciones; índice semántico de seis enlaces y numeración coherente. Conservadas todas las anclas previas y añadido #conmapas. Corregida capitalización en metadata de Código.

**Paleta propuesta, no aplicada:** carbón #121B20, papel #F3F0E7, turquesa #06766F, amarillo #D6DE59, violeta #783D9B y naranja #E88D42. Interpretación de las cartografías de relieve/memoria, no marca oficial. Muestra HTML/PNG y usos en ../outputs/paleta-conmapas.*. Contrastes previstos de texto entre 4.81:1 y 15.31:1.

**Validación:** Jekyll y checker de seis páginas; navegador en 24 combinaciones página/ancho sin errores JS, recursos fallidos ni hallazgos axe A/AA. Revisión visual de la nueva sección ConMapas. No cambia la lógica del globo ni formulario.

**Decisiones:** publicar la mejora de lectura con la autorización persistente de commit/push/deploy. Mantener la paleta actual hasta que el propietario decida sobre la propuesta.

**Bloqueos:** ninguno. **Próximos pasos:** decisión del propietario sobre la paleta y casos de estudio ya propuestos.

**Commits relevantes:** base 812f279; consultar git log para el cambio de recorrido.


## 2026-09-07 — Curaduría de los repositorios públicos

**Objetivo:** seleccionar proyectos por impacto entre todos los ámbitos del GitHub del propietario y aplicar la selección al portafolio.

**Completado:** inventario de 27 repositorios, README disponibles, árboles y archivos clave de candidatos; apertura de siete rutas de demos. Cuatro destacados (LUZ·RM, Azimut, AutoAtlas Pro, HuellaRETC); nueve entradas de Código y tres experimentos. Catálogo central en _data/projects.json, captura real LUZ·RM optimizada (99.6 KB), enlaces y notas de alcance. ConMapas, IEMA e IDE-MMA conservados. Retirados dos placeholders sin repo confirmado. Evaluación completa y mejoras por repositorio en ../outputs/curaduria-github.md.

**Decisiones:** no confundir README con validación de producto. AutoAtlas experimental; Azimut puede enviar consultas a servicios externos; HuellaRETC histórico. Marraquetómetro y HoloSynth enlazan al código porque las rutas Pages probadas devolvieron 404. No se modificó ningún repositorio ajeno al portafolio. No se ejecutaron plugins ni pipelines revisados.

**Validación:** Jekyll raíz y checker de 6 páginas aprobados; navegador en 24 combinaciones página/ancho sin errores JS, recursos fallidos ni hallazgos axe A/AA. Revisión visual escritorio/móvil completada. Revisión independiente intentada pero el agente no pudo continuar por límite de uso; revisión final realizada localmente.

**Publicación:** commit 5a11ec64c7152b383aec5dfb859e92289431aff4 enviado a main y desplegado con éxito en run 34084804695. Verificación pública: 4 destacados, 9 proyectos, 3 experimentos y anclas correctas, sin errores JavaScript.

**Bloqueos:** ninguno. **Próximos pasos:** mejoras con mayor retorno: PDF/demo de AutoAtlas, publicación de Marraquetómetro y casos de estudio de LUZ·RM/Azimut.

**Commits relevantes:** base dd06f22; 5a11ec6 (curaduría publicada). Este cierre documental no cambia el sitio servido.


## 2026-09-06 — Atlas editorial y giro real

**Objetivo:** responder al rechazo de la estética repetitiva, variar composición y color, mejorar interacción y hacer que el planeta gire solo. Continúa la autorización de commit, push y deploy.

**Completado:** paleta papel/verde/lima/terracota, títulos serif, perfil como retrato editorial, cartografía completa con selector Relieve/Memoria, proyectos con jerarquías distintas, trayectoria numerada y herramientas en columnas abiertas. Eliminadas tarjetas redondeadas repetidas, brillo de puntero y tilt decorativo. Conservadas rutas, secciones, contenidos profesionales y formulario.

**Decisiones:** giro continuo de unos 84 s/vuelta; reset por arco corto; teclado y arrastre horizontal táctil/ratón. Pausa persistente, movimiento reducido y suspensión fuera de vista siguen activos. Selector oculto sin JS; enlace de colección siempre disponible. La dirección visual actual sustituye Mapbox estricto.

**Validación:** Jekyll real en raíz y /portfolio y comprobador de 6 páginas aprobados. Navegador: 24 combinaciones página/ancho, sin errores JS, recursos fallidos ni hallazgos axe A/AA. Pruebas de giro automático, pausa, arrastre, teclado, suspensión y selector aprobadas. Revisión independiente detectó hover de bajo contraste, reset con vueltas acumuladas y selector inerte sin JS: corregidos. No se envían formularios reales.

**Publicación:** 99ab7081b2a10cd04f7ee3e9dd56809a682f27c6 enviado a main. GitHub Pages run 34067120369 terminó con éxito. Seis páginas públicas, colores nuevos, rotación automática y pausa verificados sin errores JavaScript. Arrastre táctil comprobado con eventos táctiles de Chromium.

**Bloqueos:** ninguno. **Próximos pasos:** continúan pendientes las URLs de repositorios y evidencia editorial de proyectos del propietario.

**Commits relevantes:** base 61c54db; 99ab708 (atlas editorial publicado). Este cierre documental no cambia el sitio servido.


## 2026-09-05 — Experiencia cartográfica animada

**Objetivo:** elevar el impacto visual con animaciones, conservando secciones y completar commit, push y deploy ya autorizados.

**Completado:** nueva portada tipográfica con globo Canvas de geografía real, Chile destacado, arrastre, botones de orientación y SVG alternativo; cartografía original en una sección editorial propia; entradas por scroll, títulos animados, relieve con puntero, progreso de lectura, transiciones y microinteracciones en todas las páginas. Pausa persistente y respeto del movimiento reducido. Sin dependencias de producción nuevas.

**Decisiones:** Natural Earth local y documentado; DPR 1.5 y 30/20 FPS; suspender dibujo fuera de pantalla y en segundo plano. Se corrigió la recuperación de animaciones al volver a la pestaña y se preservó la orientación al pausar. Esta petición reemplaza la anterior decisión de retirar todas las animaciones continuas.

**Validación:** build Jekyll real y comprobación de 6 páginas; 24 combinaciones de página/ancho, axe A/AA sin hallazgos automáticos; prueba específica de animación, pausa, persistencia, teclado, arrastre, reinicio, suspensión y fallbacks aprobada. Revisión independiente completada y hallazgo corregido. Capturas en ../outputs.

**Publicación:** commit 0ea91403bf9d9bd4ae4af5c15fde7d13de781273 enviado a main; GitHub Pages completó build y deploy (run 34007845801). Verificadas seis páginas públicas, carga del atlas, pausa/reanudación y ausencia de errores JavaScript.

**Bloqueos:** ninguno. No se enviaron formularios reales. **Próximos pasos:** las mejoras editoriales de casos de estudio y repositorios siguen pendientes de contenido del propietario.

**Commits relevantes:** base 6157318; 0ea9140 (experiencia animada publicada). Este cierre documental no modifica el sitio servido.


## 2026-09-05 — Publicación autorizada y verificada

**Objetivo:** completar commit, push y deploy, solicitados explícitamente por el propietario al final del rediseño.

**Completado:** commit de implementación 7d64e18871e93599b69e47b3c6c9100f82698a1e, push a origin/main y despliegue GitHub Pages exitoso (run 34006594706). El build remoto reportó built, sin errores. Se verificaron en producción Bio, Mapas, Código, Blog, artículo y 404: contenido nuevo, fondo correcto, imágenes disponibles y sin errores JavaScript. URL pública: https://geoidegeoidal.github.io/.

**Decisiones y entorno:** se conservó Pages legacy desde main, carpeta raíz. El push autenticado requirió una excepción safe.directory para esta ruta, limitada al comando por la diferencia de propietario entre sandbox y usuario; no se modificó la configuración global. El presente cierre documental se registra en un commit posterior, sin cambios en el sitio servido.

**Bloqueos:** ninguno. Formspree solo se probó con respuestas simuladas; no se enviaron mensajes reales.

**Próximos pasos:** desarrollar casos de estudio con evidencia, publicar y enlazar los dos repositorios pendientes, validar vigencia del perfil y añadir CV proporcionado por el propietario. Propuestas y capturas en ../outputs/mejoras-portafolio.md.

**Commits relevantes:** 767a422 (base), 7d64e18 (rediseño publicado); consultar git log para el commit de este cierre documental.


## 2026-09-05 — Rediseño Mapbox del portafolio

**Objetivo:** rediseñar el sitio según la segunda referencia del usuario (Mapbox), conservar las secciones y proponer mejoras profesionales. La referencia Dala anterior fue reemplazada.

**Completado:** Bio, Mapas, Código, Blog y layout de artículos rediseñados; tipografía DM Sans local con licencia; tokens oscuros y CTA azul; navegación adaptable con página activa; contacto accesible desde todas las páginas; galería con dialog nativo, Escape, retorno de foco, fichas y enlaces a originales; formulario progresivo con estados de éxito/error y conservación de datos; repositorios de relleno convertidos en estados explícitos de publicación pendiente; fuentes e imágenes optimizadas; metadatos, favicon, RSS, sitemap, robots y 404; documentación y pruebas reproducibles. Se conservó la información profesional y se restauraron los roles específicos de fundador/responsable/líder. Retirados efectos neón, animaciones continuas y juego oculto.

**Decisiones:** conservar Jekyll y GitHub Pages, sin framework ni dependencias JS de producción; código de test opcional en tests/. Originales PNG intactos, vistas WebP (~87% menos bytes). CTA 19 px/700 para contraste AA. No añadir cifras, capturas de otros sitios, enlaces de repositorios inventados ni CV inexistente. Mapas a tamaño completo en galería; recorte solo en hero.

**Validación:** Jekyll 3.10 y jekyll-feed 0.17 compilaron raíz y baseurl /portfolio. Verificador Python pasó en ambas variantes (6 páginas). Auditoría Playwright/axe: 24 combinaciones página/ancho (320, 390, 768, 1440), sin errores JS, respuestas locales fallidas ni violaciones automáticas WCAG A/AA en 390 y 1440. Probados menú, Escape, visor, retorno del foco, fichas, contacto entre páginas, validación y envíos simulados de Formspree, modo sin JS y movimiento reducido. Revisión independiente detectó contraste móvil y pérdida de autoría; ambos corregidos.

**Entorno:** el equipo se apagó durante la sesión; todos los cambios se recuperaron. Ruby y herramientas temporales viven fuera del repo, en ../work. Faltaba DevKit para instalar extensiones de servidor de Jekyll; se verificó el generador real mediante su API Ruby con dependencias de compilación estática. El sandbox Windows devolvía globs absolutos vacíos: ../work/build-jekyll.rb usa un adaptador de rutas equivalente, exclusivo de las pruebas, sin modificar Jekyll ni el sitio. El flujo estándar bundle install requiere Ruby + DevKit en Windows. No se necesita ese adaptador en GitHub Pages.

**Vista previa:** servidor local del build real en http://127.0.0.1:4174, directorio ../work/jekyll-site. Si se detiene: python -m http.server 4174 --bind 127.0.0.1 --directory ../work/jekyll-site (desde el repo). Capturas y propuestas están en ../outputs.

**Bloqueos:** ninguno para el rediseño local. Recepción real de Formspree no verificada (no se enviaron mensajes). Los repositorios de Análisis de incendios y Spatial SQL Scripts necesitan URLs del propietario. Revisar vigencia de cifras/cargo antes de publicar.

**Próximos pasos propuestos:** aprobación visual por el propietario; desarrollar casos de estudio de EcoMaps e IDE-MMA, enlazar repositorios reproducibles, respaldar el resultado del 50% de SERVEL y añadir CV validado. Ver ../outputs/mejoras-portafolio.md.

**Commits:** base 767a422 (Update maps.html), rama main. Sin commits nuevos, push ni despliegue; cambios locales sin confirmar.
