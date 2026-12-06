# Atlas redesign

Objective: replace the classic home, maps, code, blog and post pages with the "De la tabla al territorio" design prototyped in `../outputs/proto-punto-territorio`, as native Jekyll (Liquid + `_data`), with no build step beyond Jekyll.
Branch: `feat/atlas-redesign` (from `main` at 5ce9421). Delivery: `ask-on-risk`. Push, PR and merge are the owner's decisions.
Checks: `bundle exec jekyll build`, `python tests/check_site.py _site`, `node tests/seo_check.cjs`, rendered review at 1440 px and 375 px.

## Specs

- S1. Integrate the prototype into the Jekyll site on a new branch. Owner's words: "Sí, en una rama" (answer to "¿Lo integro al sitio Jekyll en una rama nueva?").
- S2. Only real content. Course figures stated by the owner on 2026-12-06: "llevamos mas de 120 personas capacitados y 6 cortes en total".
- S3. Owner's rule: "este toipo de detalles deben aplicar a cada parte del sitio".
- S4. Keep the contact form. Owner: "quitaste el formulariode contacto que teniamos".
- S5. Motion with meaning. Owner: "siento que faltan animaciones de entradas a ciertos elementos, o particulas o similares en el sitio."
- S6. ConMapas carousel without a bottom scrollbar. Owner: "debería tener una forma mas elegante que un scroll en la parte inferior para ver las otras".
- S7. Privacy policy using wording already used in Chile. Owner: "ocupa textos que ya ocupen otras personas en chile para esto".
- S10. Owner, 2026-12-06: "no pues, las pruebas deben ser actuales, todo debe quedar ok, absolutamente todo. no quiero trabajos a media". Nothing may stay half-done: current tests, all green, no silently dropped features or copy.
- S8 (assumption). Existing URLs and anchors keep working: `/`, `/maps.html`, `/code.html`, `/blog.html`, post URLs, `/terminal.html`, home anchors `#bio #proyectos #cursos #conmapas #experiencia #tech #contacto`, `/maps.html#conmapas-cotidiano`, `/code.html#<project id>`.
- S9 (assumption). The terminal and `explorar.html` keep their own layout. `propuesta.html` stays as a noindex archive of the previous design; removing it is the owner's decision.

## Tasks

- [x] T1 (S1, S3, S5) inline. Layout `atlas`, styles, scripts, 1:10m detail data, shared includes.
- [x] T2 (S1, S2, S4, S5, S6, S8) inline. Home in Liquid from `_data`.
- [x] T3 (S1, S3, S7, S8) inline. Maps, code, blog, post layout, privacy, 404.
- [x] T4 (S1, S8) inline. Build, site checks, rendered review, docs.

- [x] T5 (S10) inline. Port featured projects, locate control and no-JS globe; restore omitted owner copy.
- [x] T6 (S10) inline. Single trajectory source; current figures in propuesta.html; remove unused classic layout and styles.
- [x] T7 (S10) inline. Replace the seven classic browser suites with atlas_home_check and atlas_pages_check; runner; all ten suites green.
- [x] T8 (S10) inline. README, AGENTS, HANDOFF and screenshots describe the current site.

Route evidence: one understood change already designed and verified in the prototype; no parallel units, so no delegated writer.

## Log

- L1 (2026-12-06, owner): "Sí, en una rama"
- L2 (2026-12-06): Legacy browser suites in `tests/` target the classic home markup and are expected to fail against the new pages; they are not deleted in this change.
- L3 (2026-12-06): Evidence. `bundle exec jekyll build` ok; `python tests/check_site.py _site` PASS 11 pages; `node tests/seo_check.cjs` PASS. Rendered at 1440 px: home film scenes 1 and 4, sections, footer, arcade dialog, maps, code, blog, both posts. Width at 375 px: 356 px content on eight pages after fixes (unbreakable headlines, long links, code blocks).
- L4 (2026-12-06): Found by check_site.py and fixed: inbound anchor `/maps.html#san-cristobal` from propuesta.html. Classic ids restored on maps, home and blog.
- L5 (2026-12-06): Found in rendered review and fixed: class `prog` collided between the course block and the reading bar (renamed to `.readbar`); footer wrapping; snake.css overriding the footer coordinate button.
- L6 (2026-12-06): Not ported from the classic home: "Ubicarme en el globo" geolocation, project images and "Qué permite hacer". Not verified: physical phone, screen reader, a real form submission, legacy browser suites.
- L7 (2026-12-06): Engram mirror pending. `mem_save` rejected the project name as not backed by known context.
- L8 (2026-12-06, owner): "no pues, las pruebas deben ser actuales, todo debe quedar ok, absolutamente todo. no quiero trabajos a media"
- L9 (2026-12-06): Terminal output compared before and after moving the trajectory to data: identical (whitespace-normalised).
- L10 (2026-12-06): `node tests/run_all.cjs`: 10/10 suites pass (check_site, seo, arcade_logic, atlas_home, atlas_pages, expedition, terminal_polish, terminal_personality, terminal_projects, propuesta). axe A/AA clean at 1440 and 375 px on home and seven inner pages.
- L11 (2026-12-06): The expedition suite caught that the terminal invitation had lost the owner's sentence "Si tú tampoco ves las cosas como todo el mundo…". Restored, then the rest of the classic home copy was compared and the omitted pieces restored.
- L12 (2026-12-06): Risk: none of items 1-5. Item 6 no longer applies: the changed pages are covered by the two atlas suites.
- L13 (2026-12-06): Cannot be verified from this environment: a physical phone, a screen reader, and delivery of a real Formspree message.
- L14 (2026-12-06): Engram mirror saved (topic `odd/atlas-redesign/tasks`, observation 3289) once the project was auto-detected; L7 is resolved.
- L15 (2026-12-06): Merged origin/main (ea88405): LUZ·RM article and `article` field in projects. Kept the new pages, ported the «Cómo lo construí» link to home and code, removed the reintroduced browser_check.cjs, added the article to atlas_pages_check and made wide article tables scroll. `node tests/run_all.cjs`: 10/10.
- L16 (2026-12-06, owner): "fusiona el PR". PR #10 merged as 4680770; Pages run 47700480022 success; six browser suites pass against https://julloa.space. Feature closed.
