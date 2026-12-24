# territorio

Objective: replace the paneles design with proposal 1, "Del dato al territorio", chosen by the owner out of ten, on the Jekyll site.
Branch: `feat/del-dato-al-territorio` from `origin/main`, in its own worktree. Delivery: ask-on-risk; no push, PR or merge without the owner asking.
Runner: `bundle exec jekyll build && node tests/run_all.cjs`.

## Specs

- S1 Approval: "también me gusta la 1 [...] Pero aplausos", "Sí, pásala". Reference: `outputs/diez-propuestas/1.html`.
- S2 Additions: "te falto agregar mi bootcamp, y podrías mejorar un poco las herramientas que domino, añadir mi github".
- S3 Reading: "no me gusta el tipo de letra, siento que las secciones no se dividen bien y hay mucho texto al mismo tiempo"; "que se vea ordenado, no saturado de cosas, pero que no pierda el sentido estético y artístico". One column of text, never two paragraphs side by side.
- S4 Favicon: "no actualizaste el logo del favicon".
- S5 Standing rules: nothing dropped, no work left half done, every suite current and green, real content only.
- S6 Old addresses and former home anchors keep working. Article, project and map URLs do not change.
- S7 The terminal, the hidden arcade, the JU logo, the Mistral quote and the Formspree form stay.

## Tasks

- [x] T1 (S1, S2) Data, dots engine and home. Inline.
- [x] T2 (S3, S6, S7) Inner pages, profile page, navigation and redirects. Inline.
- [x] T3 (S4) Favicon and social image. Inline.
- [x] T4 (S5) Suites. Inline.
- [x] T5 (S5) Documentation and README captures. Inline.

## Log

- L1 (2026-12-23) Owner: "Sí, pásala" (after "¿Paso esta versión a tu sitio real, en una rama aparte?").
- L2 (2026-12-23) Not touched: main checkout (`feat/home-order`, owner's uncommitted edits) and worktree `paneles` (`feat/reading-path`, set aside).
- L3 (2026-12-23) The rewritten tests found two defects: the population was written as 6,2 million and it is 6.260.194; on laptop screens the work cards were taller than the screen, so their text and buttons were always covered. The second fix was incomplete, see L8.
- L4 (2026-12-23) Also fixed after looking at captures: navigation over the portrait's hair at 1366x650, commune names cut on phones, text leaving over the dots on phones. Stray lines in the still maps came from the GPU flags of the capture browser, not from the data; the stills were taken again without them.
- L5 (2026-12-23) Text comparison with the published build: what is gone is the two calls of the former cover ("Necesito un geógrafo", "Quiero aprender") with their descriptions, and the date of the November edition, already over.
- L6 (2026-12-23) Risk: item 3 (home anchors and shared layout change). Requested by the owner and covered by redirects and tests.
- L7 (2026-12-23) Not verified: physical phone, screen reader, a real form submission.
- L8 (2026-12-23) Independent verification of 78bde8b found four blockers, all fixed: work cards whole for only one wheel notch (now 60vh of scroll each), closing text over the portrait on phones, `/#terminal` lost, and a motion suite that passed with the dots frozen. Also fixed: commune names on a phone lying down, turning the phone losing the place, no fallback without GSAP, focused links under the menu button, portrait under the navigation without JavaScript, and three lost qualifiers in the copy. The strengthened suite was checked against a healthy copy (passes) and four broken ones (each fails for its own reason).
- L9 (2026-12-23) Known and left: if `territorio.json` fails, the bootcamp viewer stays on its first session; its text is complete.
- L10 (2026-12-24) Owner: "en la vista movil no me gusta que hayas dejado algunas comunas, quizás era mejor poner las letras mas pequeñas". Small screens now name the 34 communes, 9 to 13 px, in one column or two when the screen is short; the bars use the room above the text and are denser. The wide drawing is unchanged. Risk: none.
