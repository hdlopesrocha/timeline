// Chaînes de l’interface en français. Le contenu des rapports vit dans
// src/data/reports.json et est localisé via src/i18n/reports.fr.json.
export default {
  meta: {
    title: 'Rapports de projets — Chronologie',
    description:
      'Chronologie des rapports PDF, audits, spécifications, manuels, magazines et articles de recherche du Vulkan Engine et des projets associés'
  },
  language: {
    label: 'Langue',
    switchTo: 'Passer en {language}'
  },
  theme: {
    light: 'clair',
    dark: 'sombre',
    switchTo: 'Passer au thème {theme}'
  },
  feed: {
    label: 'Flux RSS',
    subscribe: 'S’abonner par RSS'
  },
  header: {
    brandText: 'ARCHIVES DES PROJETS',
    brandDivider: '/',
    brandSub: 'CHRONOLOGIE DES RAPPORTS'
  },
  hero: {
    eyebrow: 'rapports PDF et enquêtes techniques',
    title: 'Chronologie des rapports de projets',
    lede: 'Rapports techniques, audits, spécifications, manuels, magazines et articles de recherche du Vulkan Engine et des projets associés, organisés chronologiquement avec des liens directs vers les PDF.'
  },
  stats: {
    documents: 'Documents',
    projects: 'Projets',
    totalPages: 'Total des pages',
    latestReport: 'Dernier rapport',
    dateSpan: 'Période'
  },
  controls: {
    filtersLabel: 'Filtres de la chronologie',
    searchLabel: 'Rechercher des rapports',
    searchPlaceholder: 'Titre, étiquette, sujet…',
    clearSearch: 'Effacer la recherche',
    project: 'Projet',
    category: 'Catégorie',
    order: 'Ordre',
    newestFirst: 'Plus récents d’abord',
    oldestFirst: 'Plus anciens d’abord',
    showing: 'Affichage de {shown} sur {total} documents',
    all: 'Tous',
    resetFilters: 'réinitialiser les filtres'
  },
  categories: {
    Handbook: 'Manuel',
    Audit: 'Audit',
    Implementation: 'Implémentation',
    Specification: 'Spécification',
    Architecture: 'Architecture',
    Research: 'Recherche',
    Magazine: 'Magazine'
  },
  statuses: {
    Reference: 'Référence',
    Published: 'Publié',
    Implemented: 'Implémenté',
    Documented: 'Documenté',
    Baseline: 'Base',
    Verified: 'Vérifié',
    Measured: 'Mesuré',
    Audited: 'Audité',
    Planned: 'Planifié',
    Analysis: 'Analyse',
    Final: 'Final',
    Research: 'Recherche',
    Compendium: 'Compendium',
    Snapshot: 'Instantané',
    'Implemented & measured': 'Implémenté et mesuré',
    'Implemented & verified': 'Implémenté et vérifié',
    'Verified snapshot': 'Instantané vérifié',
    Design: 'Conception',
    Consolidated: 'Consolidé',
    Validated: 'Validé',
    Current: 'Actuel',
    Historical: 'Historique',
    Proposed: 'Proposé',
    Analyzed: 'Analysé',
    'Implemented · JVM tested · hardware-unverified':
      'Implémenté · testé sur JVM · non vérifié sur matériel'
  },
  timeline: {
    emptyTitle: 'Aucun rapport correspondant',
    emptyBody: 'Essayez un autre terme de recherche ou'
  },
  card: {
    pages: '{count} pages',
    source: 'Source : {source}',
    openReport: 'Ouvrir le rapport',
    tagsLabel: 'Étiquettes'
  },
  footer: {
    archive: 'Archives de rapports multi-projets · les PDF sont stockés localement dans',
    sourcesPrefix: 'Sources : les dossiers',
    sourcesMiddle: 'et',
    sourcesSuffix: 'de chaque projet, plus les rapports de la worktree Animation Studio'
  }
}
