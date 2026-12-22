# paneles

Objective: replace the telar design and its structure with the owner-approved merge of proposals 3 (Paneles) and 5 (Dos caminos), on the Jekyll site.
Branch: `feat/paneles` from `origin/main`, in its own worktree. Delivery: ask-on-risk; no push, PR or merge without the owner asking.
Runner: `bundle exec jekyll build && node tests/run_all.cjs`.

## Specs

- S1 Approval: "me gusta mucho la 3 y la 5", "Sí, fusiónalas", "Sí, impleméntalo". Reference: `outputs/seis-propuestas/fusion` (30 pages).
- S2 Origin of the change: "no me convence el diseño ni su estructura". Structure changes too: five panels (Jorge, Trabajo, ConMapas, Cursos, Contacto), one URL per page, project, map and article.
- S3 Calm interiors: "que no satura?", "Sí, cálmalas". Colour lives in the strip, the page heading and the main button; interiors are cream; six text sizes; maps never sit on red. The cover keeps full colour.
- S4 Books: "tenemos unos libros a la venta incluyelos donde dicto clases igual". The Recetario sits in Cursos next to the bootcamp.
- S5 Followers and posts: "conmapas tienene mas seguidores, vamos en 25.5K ... post que quieras agregar al sitio". The profile showed 25,6 mil on 2026-12-22. Six posts added.
- S6 Standing rules: nothing dropped, no work left half done, every suite current and green. Real content only.
- S7 Old addresses keep working: `/maps.html`, `/code.html`, `/blog.html` and the old home anchors lead to the matching new page. Article URLs do not change.
- S8 The terminal, the hidden arcade, the JU logo and the Formspree form stay.

## Tasks

- [x] T1 (S5, S7) Data and images: conmapas, books, panels, project fields. Inline.
- [x] T2 (S1-S5, S8) Layouts, styles and pages. Inline.
- [x] T3 (S7) Old addresses, privacy, 404, terminal links, sitemap, structured data. Inline.
- [x] T4 (S6) Suites. Inline.
- [x] T5 (S6) Documentation and README captures. Inline.

## Log

- L1 (2026-12-22) Owner: "Sí, impleméntalo" (after "¿Lo implemento en el sitio real, en una rama aparte?").
- L2 (2026-12-22) The main checkout (`feat/home-order`) holds uncommitted owner changes that reorder the telar home. They are left untouched; this work replaces that home.
- L3 (2026-12-22) Owner copy missing from the prototype and restored here: terminal invitation, full profile text, tool levels and uses, map methods, research entry in Bitácora, Mistral quote, experiment details.
- L4 (2026-12-22) HuellaRETC period corrected from 2021–2024 to 2014–2025: its README and the application say so.
- L5 (2026-12-22) Risk: item 3 (public addresses and home anchors change). Requested by the owner and covered by redirects and tests.
- L6 (2026-12-22) Text comparison of the published build against the new one: what is gone is telar labels (section numbers, "Lámina 01", split headlines, word counts), the retired features (dot map, cursor coordinates, clock, carousel, "Pausar movimiento") and stale figures (19,5 mil followers, likes of September, "353 piezas", "Programa abierto"). No external link was lost.
- L7 (2026-12-22) Observed: nine suites pass; `pages_check` failed once because it measured a heading before the font loaded (reproduced by delaying the font). It now waits for the font; three later runs pass. Build with `--baseurl /portfolio`: PASS, 37 pages.
- L8 (2026-12-22) Not verified: physical phone, screen reader, a real form submission. Receipt-driven development is off (global), so no native review.
- L9 (2026-12-22) Independent verification: no blockers. Fixed: arcade dialog off centre (the margin reset removed `margin:auto`), redirect tests that read their expectation from `_data` (now literal), hash changes on an open home, `#conmapas-cotidiano`, share tags on old addresses, cover on phones lying down, zarapito alt text, credit as signed on each plate, dated captures. Limit kept and documented: without JavaScript, fragments of retired anchors cannot be redirected.
