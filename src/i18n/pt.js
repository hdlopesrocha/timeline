// Strings da interface em português de Portugal, com ortografia pré-AO90.
// O conteúdo dos relatórios está em src/data/reports.json e é localizado
// através de src/i18n/reports.pt.json.
export default {
  meta: {
    title: 'Relatórios de Projectos — Cronologia',
    description:
      'Cronologia de relatórios PDF, auditorias, especificações, manuais, revistas e artigos de investigação do Vulkan Engine e projectos associados'
  },
  language: {
    label: 'Idioma',
    switchTo: 'Mudar para {language}'
  },
  theme: {
    light: 'claro',
    dark: 'escuro',
    switchTo: 'Mudar para o tema {theme}'
  },
  feed: {
    label: 'Feed RSS',
    subscribe: 'Subscrever por RSS'
  },
  header: {
    brandText: 'ARQUIVO DE PROJECTOS',
    brandDivider: '/',
    brandSub: 'CRONOLOGIA DE RELATÓRIOS'
  },
  hero: {
    eyebrow: 'relatórios PDF e investigações técnicas',
    title: 'Cronologia de Relatórios de Projectos',
    lede: 'Relatórios técnicos, auditorias, especificações, manuais, revistas e artigos de investigação do Vulkan Engine e projectos associados, organizados cronologicamente com ligações directas aos PDFs.'
  },
  stats: {
    documents: 'Documentos',
    projects: 'Projectos',
    totalPages: 'Total de páginas',
    latestReport: 'Relatório mais recente',
    dateSpan: 'Período'
  },
  controls: {
    filtersLabel: 'Filtros da cronologia',
    searchLabel: 'Pesquisar relatórios',
    searchPlaceholder: 'Título, etiqueta, tema…',
    clearSearch: 'Limpar pesquisa',
    project: 'Projecto',
    category: 'Categoria',
    order: 'Ordem',
    newestFirst: 'Mais recentes primeiro',
    oldestFirst: 'Mais antigos primeiro',
    showing: 'A mostrar {shown} de {total} documentos',
    all: 'Todos',
    resetFilters: 'repor os filtros'
  },
  categories: {
    Handbook: 'Manual',
    Audit: 'Auditoria',
    Implementation: 'Implementação',
    Specification: 'Especificação',
    Architecture: 'Arquitectura',
    Research: 'Investigação',
    Magazine: 'Revista'
  },
  statuses: {
    Reference: 'Referência',
    Published: 'Publicado',
    Implemented: 'Implementado',
    Documented: 'Documentado',
    Baseline: 'Base',
    Verified: 'Verificado',
    Measured: 'Medido',
    Audited: 'Auditado',
    Planned: 'Planeado',
    Analysis: 'Análise',
    Final: 'Final',
    Research: 'Investigação',
    Compendium: 'Compêndio',
    Snapshot: 'Instantâneo',
    'Implemented & measured': 'Implementado e medido',
    'Implemented & verified': 'Implementado e verificado',
    'Verified snapshot': 'Instantâneo verificado',
    Design: 'Desenho',
    Consolidated: 'Consolidado',
    Validated: 'Validado',
    Current: 'Actual',
    Historical: 'Histórico',
    Proposed: 'Proposto',
    Analyzed: 'Analisado'
  },
  timeline: {
    emptyTitle: 'Nenhum relatório encontrado',
    emptyBody: 'Tente outro termo de pesquisa ou'
  },
  card: {
    pages: '{count} páginas',
    source: 'Fonte: {source}',
    openReport: 'Abrir relatório',
    tagsLabel: 'Etiquetas'
  },
  footer: {
    archive: 'Arquivo de relatórios multi-projecto · PDFs guardados localmente em',
    sourcesPrefix: 'Fontes: pastas',
    sourcesMiddle: 'e',
    sourcesSuffix: 'de cada projecto, mais relatórios da worktree Animation Studio'
  }
}
