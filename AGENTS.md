# AGENTS.md — timeline

Multi-project PDF report archive and Vue 3 timeline viewer, published to GitHub Pages at <https://hdlopesrocha.github.io/timeline/> from `gh-pages`.

## Mandatory workflow when reports change

Whenever a project adds or updates a report PDF:

1. **Archive every PDF**, including every individual/sub-report PDF and the unified paper, under `reports/` with a dated descriptive filename; never overwrite an old dated edition silently.
2. **Add/update both locales**: English entry in `src/data/reports.json` and European Portuguese entry in `src/i18n/reports.pt.json` with title, subtitle, summary, date, category, status, page count, byte size, file path, source path and tags.
3. **Update `README.md`** project report counts and sources.
4. **Build and verify** (`npm run build`), check the new cards and PDF links locally, then push `main` and confirm the `gh-pages` deployment and live PDFs at <https://hdlopesrocha.github.io/timeline/>.

The timeline is the canonical published archive for investigations and full reports; the web comparison dashboards in sibling projects should only show compact comparison data and link to reports.
