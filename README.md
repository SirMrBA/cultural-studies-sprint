# Cultural Studies Sprint
An independent English-language study companion for Introduction to Cultural Studies (U.S.), winter 2026/27.

[Open the study site](https://sirmrba.github.io/cultural-studies-sprint/)

- Two routes organised around the scheduled written tests on 8 December 2026 and 2 February 2027.
- Eleven units with reading references, 18 concept checks, 61 active-recall cards with a review pile, four close-reading exercises and printable revision sheets.
- [Four reading summaries](https://sirmrba.github.io/cultural-studies-sprint/#readings) cover Saussure (via Hall), Hall, Barthes and Anderson. Each includes its course source and a worked comparison.
- Four original mock papers. Each has six single-choice questions and two analytical writing tasks. Objective answers are scored automatically. Written answers have worked examples and three separately markable criteria each.
- Optional 25-minute practice timer, saved drafts, a mistake notebook and offline access after a successful first load.
- Scores and drafts stay in the current browser. No accounts, analytics or external runtime dependencies.

The dates come from the supplied course plan. Study blocks follow its session order. Paper structures, time limits, rubrics and examples are independent practice choices. Course documents and private material are excluded. Reading references appear in each unit and under Sources & scope.

## Development
Run `python3 -m http.server 8000` from this directory. Open localhost:8000. Run `node verify.mjs` to validate the curriculum and paper banks. The site deploys directly from the root of main to GitHub Pages. Increment the cache version in sw.js when changing assets.
