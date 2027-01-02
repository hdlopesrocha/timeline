# Project Reports — Timeline

Local archive and Vue 3 timeline viewer for every PDF report, audit, specification,
handbook edition, magazine and research paper produced across the projects in `~`.

## Layout

- `reports/` — organized copies of the PDF reports. Filenames are prefixed with
  the report date; no original files were moved or modified.
- `src/data/reports.json` — timeline manifest: project, title, subtitle, summary,
  date, category, status, page count, size, tag list, local PDF path and original
  source path.
- `src/App.vue` — Vue 3 timeline UI with search, project filters, category
  filters, ordering and direct links to each PDF.
- `scripts/rss.mjs` — RSS 2.0 feed generator. `vite build` emits `dist/feed.xml`
  automatically from `src/data/reports.json` (newest first, all reports), and
  the dev server serves `/feed.xml`; `npm run feed` writes `dist/feed.xml`
  on demand. Set `TIMELINE_SITE_URL` to override the default
  `https://hdlopesrocha.github.io/timeline/` base URL.

## Projects included

| Project | Reports | Sources |
| --- | --- | --- |
| Vulkan Engine | 249 | `vulkan-engine/logs/**`, `vulkan-engine/docs/**`, Animation Studio worktree, `Documents/octree_pt.pdf`, and Dec 30–31 chunk-residency, camera-prioritized Morton/progressive SDF (Tasks A–H), Morton-coherent ray batching Phase 0 (M1), CPU feasibility prototype (M2), CPU optimization (M3), CPU refinement (M4), Gate C closure refinement (M5) payload-gather/quiet-host Gate C closure (M6) and bounded GPU tile-local prototype (M7), memory/geology Tasks 27–29 runtime closure, botanical material integration and Tasks 32B–32D, human anatomy audit, reconstructions and final skeletal integration (skull + deep validation, shoulder girdle, upper limbs/hands, lower limbs/feet, revised pelvic girdle, thoracic cage, vertebral column, complete skeleton integration, digestive validation, cardiopulmonary, etc.), speech engine runtime closure, stadium material fidelity, Vehicle Lab closure (including illustrated Maximum-capture edition), Vehicle Lab Phase 13 audit/specification and completion (automotive PBR/clearcoat/glazing, studio, parametric creator, responsive UI), European Civilizations labs closure, Clothes Lab runtime validation closure, revised stadium material reports, football stadium architectural material fidelity audit + pitch grass addendum and architectural material implementation (STADIUM-MAT-03), Moon-to-Earth planetary coordinate/camera navigation foundation (Task 01), character anatomy persistence and migration foundation (Human Anatomy Task 02), Wildlife anatomy/biomechanics baseline audit with 13-species Maximum captures (Task 01), persistent Moon octree/navigable lunar surface (Task 02), persistent global Earth representation and camera-driven terrain (Task 03), Earth atmosphere/volumetric clouds/continuous entry (Task 04), Vehicle Lab Phase 14 automotive body design reconstruction, human population reference profiles and deterministic variation (Human Anatomy Task 03), advanced dermatological pigmentation and skin colour model (Human Anatomy Task 04), Wildlife Task 02 material/numerical correctness foundation, Wildlife Task 03 species-specific anatomy schema/builders, Wildlife Task 04 hierarchical articulation and species gaits, Wildlife Task 05 terrain-conforming locomotion and limb-chain contact, Moon distance representation architecture audit and handbook editions (including Task G worktree snapshot and 1 Jan 650 pp integrated edition) |
| Road Copilot | 21 | `road-copilot/docs/*.pdf` |
| Neural SDF | 14 | `neural-sdf/build/tex/*.pdf`, `neural-sdf/docs/neural_sdf_earth_intelligence_report.pdf` |
| Terrain SDF Learning | 7 | `Desktop/terrain-sdf-learning-reports/*.pdf` (early project editions + complete collection) |
| PDF Reader | 5 | `readme/docs/*.pdf` |
| Infinity Edge | 3 | `infinity-edge-web/docs/*.pdf` |
| SDF Compression | 58 | `sdf-compression/docs/report/technical_report.pdf` (2026-12-22 188 pp edition + 2026-12-27 213 pp update + 2026-12-30 219 pp update + 2026-12-30 220 pp basis-lab update + XDF GPU runtime update + 2026-12-30 231 pp Adaptive Compression 2.0 update + 2026-12-30 234 pp Certified Geometry & Topology Preservation update + 2026-12-30 238 pp Hierarchical Shape Intelligence & Structural Compression update + 2026-12-30 242 pp Multi-Resolution SDF Intelligence update + 2026-12-30 245 pp Neural Structural Evolution update + 2026-12-30 250 pp Universal SDF Representation Compiler update + 2026-12-30 256 pp SDF Runtime Scheduler & Execution Planner update + 2026-12-30 262 pp Autonomous SDF Research & Compression Intelligence update + 2026-12-30 268 pp Universal Geometric Representation Discovery update + 2026-12-30 271 pp Universal Geometry Compiler update + 2026-12-30 275 pp Information-Theoretic Limit update + 2026-12-30 277 pp Procedural Geometry Discovery update + 2026-12-30 280 pp Geometry Evolution update + 2026-12-31 15 pp Matched GPU Rendering Benchmark report + 2026-12-31 284 pp Matched GPU Rendering update) and 39 individual report PDFs under `sdf-compression/docs/report/` and `sdf-compression/docs/` including Matched-Cost GPU Rendering Benchmark, Universal Geometry Evolution and Self-Improving Representations, Universal Procedural Geometry Discovery and Synthesis, Geometry Compression at the Information-Theoretic Limit, Universal Geometry Compiler and Representation Interoperability, Universal Geometric Representation Discovery, Autonomous SDF Research & Compression Intelligence, SDF Runtime Scheduler & Execution Planner, Neural Structural Evolution, Universal SDF Representation Compiler, Multi-Resolution SDF Intelligence & Adaptive Cross-Scale Compression, Hierarchical Shape Intelligence & Structural Compression, Certified Geometry & Topology Preservation, Adaptive Compression 2.0 (including the post-covering-correction revised edition), the XDF GPU Runtime Revolution, Local SDF Mathematical Basis Frontier and Mathematical Basis Benchmark Laboratory reports |
| Soccer 3D | 1 | `soccer-3d/specs.fr.pdf` |
| Web Gource | 1 | `web-gource/docs/webxr_6dof_locomotion.pdf` |
| Nostr Pub | 1 | `nostr-pub/docs/testnet-proof/report.md` (live Bitcoin testnet4 marketplace proof PDF archived as `reports/2026-12-30_nostr_pub_bitcoin_testnet_marketplace_proof.pdf`) |
| Vibe Sessions | 3 | `vibe-sessions/reference/microdose-vr-rendering-report/*.pdf` and `vibe-sessions/editions/01-the-effects-issue/{en,pt}/magazine.pdf` (issue 01 English and European Portuguese editions) |

Categories: `Handbook`, `Audit`, `Implementation`, `Specification`, `Architecture`, `Research`, `Magazine`.
Project and category filters combine with search and ordering; site duplicates
under `site/public/docs`, `dist`, and `web/public` are not copied twice.

The interface and report cards can be viewed in English, European Portuguese
(pre-AO90 orthography) or French using the flag switch in the header; the choice
is stored locally and mirrored in the URL hash (`#en` / `#pt` / `#fr`). Report
metadata translations live in `src/i18n/reports.pt.json` and
`src/i18n/reports.fr.json`.

## Subscribe via RSS

The live feed is available at
<https://hdlopesrocha.github.io/timeline/feed.xml> and is advertised in the
page head for feed-reader autodiscovery. Every report appears as an RSS item
with its absolute PDF link, publication date, summary, categories/tags and PDF
enclosure, ordered newest first. The feed is regenerated from
`src/data/reports.json` on every build, so adding a report automatically
notifies subscribers.

## Run

```sh
cd ~/timeline
npm install
npm run dev      # http://localhost:5173
```

Production build (copies `reports/` into `dist/reports/`):

```sh
npm run build
npm run preview  # http://localhost:4173
```

The built `dist/` is self-contained and can also be served by any static file
server, for example:

```sh
cd ~/timeline/dist && python3 -m http.server 8000
```

## Publish

Pushing `main` runs `.github/workflows/pages.yml`, which builds `dist/`
(including `reports/`) and force-pushes it to the `gh-pages` branch. GitHub
Pages serves the archive at <https://hdlopesrocha.github.io/timeline/>.

## Adding a report

1. Copy the PDF into `reports/` with a dated descriptive filename.
2. Add an entry to `src/data/reports.json` with `id`, `project`, `title`,
   `subtitle`, `summary`, `date` (ISO UTC), `category`, `status`, `pages`,
   `bytes`, `file`, `source` and `tags`.
3. If the project or category is new, add its color variables in `src/style.css`
   and (for categories) its name to `categoryOrder` in `src/App.vue`.
4. Rebuild or restart the dev server. The build regenerates `dist/feed.xml`
   from `reports.json`; verify the new report appears in the feed.
