# Атырау облыстық әдістемелік орталығы

Білім беру порталы және жаңалықтар мен көрсеткіштерді басқару панелі.

Сайт Sites платформасында жұмыс істейді: деректер D1-де, суреттер R2-де сақталады. Басқару панелі үшін Sites жүйесінің кіруі және ADMIN_EMAIL құпия параметрі қажет. Деректер мен құпия параметрлер бұл репозиторийде сақталмайды. Басқа ортаға орнату үшін хостинг және кіру жүйесін қайта баптау қажет.

## GitHub Pages portal

The GitHub Pages deployment serves the root `index.html`. Its assets are
`portal.css`, `portal-data.js` (Kazakh/Russian/English editorial examples), and
`portal.js` (hash routing, language selection, search, filters and downloads).
The Next/Sites application and its database routes are unchanged.

Routes use `#/kk/method/lesson` (also `ru` and `en`), so direct links and refreshes
work under the `/sitoobl/` GitHub Pages prefix without server rewrites.
All local school records, metrics and materials are explicitly illustrative.
Replace examples with approved content before using them for official reporting.
Downloads are UTF-8 text templates; Print / PDF uses the browser print dialog.
The existing remote content feed remains optional: validated statistics and news
with full bodies can be shown; original news is labelled as untranslated source
content. The static portal works if that service is unavailable.

Local check: serve the repository with `python -m http.server 8765`.
Smoke checks: install `jsdom` in a temporary tools directory, then run
`NODE_PATH=/path/to/tools/node_modules node tests/portal-smoke.cjs`.
No build step or new runtime dependencies are required for GitHub Pages.
