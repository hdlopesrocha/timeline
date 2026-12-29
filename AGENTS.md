# AGENTS.md — timeline

Multi-project PDF report archive and Vue 3 timeline viewer, published to GitHub Pages at <https://hdlopesrocha.github.io/timeline/> from `gh-pages`.

## Mandatory workflow when reports change

Whenever a project adds or updates a report PDF:

1. **Author credit is mandatory in every report PDF**: the title/author block (the document's proper author section, never a footer or bottom-of-page stamp) must show `Henrique Lopes Rocha` and, on a new line below it, `https://hdlopesrocha.github.io/`, with no email address anywhere; PDF metadata (`Author`/`pdfauthor`) must credit `Henrique Lopes Rocha`. Set it in every LaTeX source (`\author{...}` and `\hypersetup{pdfauthor={...}}`) so rebuilds keep it, and verify both the rendered author section and `pdfinfo` metadata for every archived PDF in `reports/`.
2. **Archive every PDF**, including every individual/sub-report PDF and the unified paper, under `reports/` with a dated descriptive filename; never overwrite an old dated edition silently.
3. **Add/update both locales**: English entry in `src/data/reports.json` and European Portuguese entry in `src/i18n/reports.pt.json` with title, subtitle, summary, date, category, status, page count, byte size, file path, source path and tags.
4. **Update `README.md`** project report counts and sources.
5. **Always update the RSS feed**: the feed is generated from `src/data/reports.json` into `dist/feed.xml` at build time by `scripts/rss.mjs`; never hand-edit it or leave a stale feed. Rebuild with `npm run build`, confirm every new/updated report appears in `dist/feed.xml` (newest first, absolute PDF link, valid RSS 2.0), and after deploy confirm the live feed at <https://hdlopesrocha.github.io/timeline/feed.xml> contains it.
6. **Build and verify** (`npm run build`), check the new cards and PDF links locally, then push `main` and confirm the `gh-pages` deployment and live PDFs and RSS feed (`feed.xml`) at <https://hdlopesrocha.github.io/timeline/>.

The timeline is the canonical published archive for investigations and full reports; the web comparison dashboards in sibling projects should only show compact comparison data and link to reports.
