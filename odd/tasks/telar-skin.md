# telar-skin

Objective: bring the owner-approved mockup (`outputs/propuesta-cruce`) to the Jekyll site as a skin over the existing content.
Branch: `feat/telar` (on top of `feat/logo-lime`). Delivery: ask-on-risk. Runner: `bundle exec jekyll build && node tests/run_all.cjs`.

## Specs

- S1 Visual direction, owner's words: "quiero lo justo de cada uno" (colour and weave of the first proposal, tech of the second); "un poco, solo un poco mas sobrio, mas retro futurista, mas cybersyn".
- S2 Focus: "no parece mi portafolio, agregas elementos que la verdad no suman ... parece un museo y se pierde el foco de el portafolio que es mostrarme". No concept explainers, sky charts, tickers or decorative widgets.
- S3 Trajectory shows periods, not points: "pareciera que solo estuve en esa fecha". No inner scroll: "tiene un scroll que rompe toda la estética del sitio".
- S4 Motion: "faltan animaciones en el sitio todo se ve muy estático". Reduced motion and the stored pause preference still apply.
- S5 Quote: "…con una modestia servicial a contar la tierra que les sostiene…", Gabriela Mistral, «Contadores de patrias», La Nación (Buenos Aires), 27 April 1941. Owner: "Sí, este".
- S6 Hero: the projection film is replaced (owner chose "Reemplazarla"); "Ubicarme en el globo" is retired with it and the privacy policy says so no longer.
- S7 Archivo is self-hosted (owner chose "Sí, descárgala"); no third-party requests.
- S8 Standing rule: all content and features other than S6 are kept; every suite is current and green ("no quiero trabajos a media").

## Tasks

- [x] T1 (S1, S6, S7) Tokens, Archivo, hero with the woven map, bands, frames. Inline. Commit 82d2e79.
- [x] T2 (S3, S4, S5) Quote with the strip of Chile, trajectory knots, entrances. Inline. Commit 82d2e79.
- [x] T3 (S6, S8) Privacy policy (82d2e79), docs and README captures (docs commit). Inline.
- [x] T4 (S8) Suites updated: home, pages, expedition, helpers. Inline. Commit 82d2e79.

## Log

- L1 (2026-12-10) Owner: "llévala al repositorio en una rama".
- L2 (2026-12-10) Route: inline for every task; one understood change, no parallel units. The ConMapas carousel is kept instead of the mockup grid because it is an owner-requested, tested feature (assumption, to confirm).
- L3 (2026-12-10) Evidence: build ok; `node tests/run_all.cjs` 9/9; rendered at 1440 and 375 px (home, maps, code, blog). Not verified: physical phone, screen reader, a real form submission.
- L4 (2026-12-10) Risk: item 3 (the home hero contract changed: `.film`, `#locate`, `#lg-*` are gone); requested by the owner. Item 5 does not apply: no deploy.
