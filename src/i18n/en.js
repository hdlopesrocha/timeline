// English UI strings. Report metadata lives in src/data/reports.json and is
// localized through src/i18n/reports.pt.json.
export default {
  meta: {
    title: 'Project Reports — Timeline',
    description:
      'Timeline of PDF reports, audits, specifications, handbooks, magazines and research papers across the Vulkan Engine and companion projects'
  },
  language: {
    label: 'Language',
    switchTo: 'Switch to {language}'
  },
  theme: {
    light: 'light',
    dark: 'dark',
    switchTo: 'Switch to {theme} theme'
  },
  feed: {
    label: 'RSS feed',
    subscribe: 'Subscribe via RSS'
  },
  header: {
    brandText: 'PROJECT ARCHIVE',
    brandDivider: '/',
    brandSub: 'REPORT TIMELINE'
  },
  hero: {
    eyebrow: 'PDF reports & technical investigations',
    title: 'Project Report Timeline',
    lede: 'Technical reports, audits, specifications, handbooks, magazines and research papers from the Vulkan Engine and companion projects, organized chronologically with direct links to the PDFs.'
  },
  stats: {
    documents: 'Documents',
    projects: 'Projects',
    totalPages: 'Total pages',
    latestReport: 'Latest report',
    dateSpan: 'Date span'
  },
  controls: {
    filtersLabel: 'Timeline filters',
    searchLabel: 'Search reports',
    searchPlaceholder: 'Title, tag, topic…',
    clearSearch: 'Clear search',
    project: 'Project',
    category: 'Category',
    order: 'Order',
    newestFirst: 'Newest first',
    oldestFirst: 'Oldest first',
    showing: 'Showing {shown} of {total} documents',
    all: 'All',
    resetFilters: 'reset the filters'
  },
  categories: {
    Handbook: 'Handbook',
    Audit: 'Audit',
    Implementation: 'Implementation',
    Specification: 'Specification',
    Architecture: 'Architecture',
    Research: 'Research',
    Magazine: 'Magazine'
  },
  statuses: {
    Reference: 'Reference',
    Published: 'Published',
    Implemented: 'Implemented',
    Documented: 'Documented',
    Baseline: 'Baseline',
    Verified: 'Verified',
    Measured: 'Measured',
    Audited: 'Audited',
    Planned: 'Planned',
    Analysis: 'Analysis',
    Final: 'Final',
    Research: 'Research',
    Compendium: 'Compendium',
    Snapshot: 'Snapshot',
    'Implemented & measured': 'Implemented & measured',
    'Implemented & verified': 'Implemented & verified',
    'Verified snapshot': 'Verified snapshot',
    Design: 'Design',
    Consolidated: 'Consolidated',
    Validated: 'Validated',
    Current: 'Current',
    Historical: 'Historical',
    Proposed: 'Proposed',
    Analyzed: 'Analyzed'
  },
  timeline: {
    emptyTitle: 'No matching reports',
    emptyBody: 'Try a different search term or'
  },
  card: {
    pages: '{count} pages',
    source: 'Source: {source}',
    openReport: 'Open report',
    tagsLabel: 'Tags'
  },
  footer: {
    archive: 'Multi-project report archive · PDFs are stored locally in',
    sourcesPrefix: "Sources: each project's",
    sourcesMiddle: 'and',
    sourcesSuffix: 'folders, plus Animation Studio worktree reports'
  }
}
