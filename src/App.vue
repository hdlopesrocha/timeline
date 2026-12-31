<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import rawReports from './data/reports.json'
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import { t, locale, localizeReport, localizeCategory } from './i18n'

const search = ref('')
const activeCategory = ref('All')
const activeProject = ref('All')
const sortOrder = ref('newest')
const searchInput = ref(null)
const theme = ref('dark')

const categoryOrder = ['Handbook', 'Audit', 'Implementation', 'Specification', 'Architecture', 'Research', 'Magazine']
const feedHref = `${import.meta.env.BASE_URL}feed.xml`

const reports = computed(() => rawReports.map(localizeReport))

const WEEKDAYS = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  pt: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  fr: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
}
const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  pt: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  fr: ['Janv', 'Févr', 'Mars', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc']
}
const languageKey = computed(() => (['pt', 'fr'].includes(locale.value) ? locale.value : 'en'))
const numberLocale = computed(() => {
  if (locale.value === 'pt') return 'pt-PT'
  if (locale.value === 'fr') return 'fr-FR'
  return 'en-US'
})

const categories = computed(() => {
  const counts = new Map()
  for (const report of reports.value) {
    counts.set(report.category, (counts.get(report.category) || 0) + 1)
  }
  return ['All', ...categoryOrder.filter((c) => counts.has(c))].map((name) => ({
    name,
    label: name === 'All' ? t('controls.all') : localizeCategory(name),
    count: name === 'All' ? reports.value.length : counts.get(name),
  }))
})

const projects = computed(() => {
  const counts = new Map()
  for (const report of reports.value) {
    counts.set(report.project, (counts.get(report.project) || 0) + 1)
  }
  const names = [...counts.keys()].sort(
    (a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b),
  )
  return [
    { name: 'All', count: reports.value.length },
    ...names.map((name) => ({ name, count: counts.get(name) })),
  ]
})

const projectCount = computed(() => new Set(reports.value.map((report) => report.project)).size)

const totalPages = computed(() => reports.value.reduce((sum, r) => sum + r.pages, 0))

const dateRange = computed(() => {
  const sorted = [...reports.value].sort((a, b) => a.date.localeCompare(b.date))
  if (!sorted.length) return '—'
  const first = new Date(sorted[0].date)
  const last = new Date(sorted[sorted.length - 1].date)
  const sameMonth =
    first.getUTCFullYear() === last.getUTCFullYear() && first.getUTCMonth() === last.getUTCMonth()
  if (sameMonth) {
    const monthYear = formatMonthYear(sorted[sorted.length - 1].date)
    return `${first.getUTCDate()} – ${last.getUTCDate()} ${monthYear}`
  }
  if (first.getUTCFullYear() === last.getUTCFullYear()) {
    const lang = languageKey.value
    const firstDayMonth = `${first.getUTCDate()} ${MONTHS[lang][first.getUTCMonth()]}`
    const lastDayMonth = `${last.getUTCDate()} ${MONTHS[lang][last.getUTCMonth()]}`
    return `${firstDayMonth} – ${lastDayMonth} ${last.getUTCFullYear()}`
  }
  return `${formatFullDate(sorted[0].date)} – ${formatFullDate(sorted[sorted.length - 1].date)}`
})

const latestDate = computed(() => {
  const latest = reports.value.reduce((a, b) => (a.date > b.date ? a : b))
  return formatFullDate(latest.date)
})

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  const list = reports.value.filter((report) => {
    if (activeCategory.value !== 'All' && report.category !== activeCategory.value) return false
    if (activeProject.value !== 'All' && report.project !== activeProject.value) return false
    if (!query) return true
    const haystack = [
      report.project,
      report.title,
      report.subtitle,
      report.summary,
      report.status,
      report.statusLabel,
      report.category,
      report.categoryLabel,
      report.source,
      ...report.tags,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(query)
  })
  return list.sort((a, b) =>
    sortOrder.value === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
  )
})

const grouped = computed(() => {
  const groups = []
  const byDay = new Map()
  for (const report of filtered.value) {
    const day = report.date.slice(0, 10)
    if (!byDay.has(day)) {
      const group = { day, items: [] }
      byDay.set(day, group)
      groups.push(group)
    }
    byDay.get(day).items.push(report)
  }
  return groups
})

function formatDay(day) {
  const d = new Date(`${day}T00:00:00Z`)
  const lang = languageKey.value
  return {
    day: String(d.getUTCDate()).padStart(2, '0'),
    month: MONTHS[lang][d.getUTCMonth()],
    weekday: WEEKDAYS[lang][d.getUTCDay()],
  }
}

function formatMonthYear(iso) {
  const d = new Date(iso)
  return `${MONTHS[languageKey.value][d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

function formatFullDate(iso) {
  const d = new Date(iso)
  return `${d.getUTCDate()} ${MONTHS[languageKey.value][d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

function formatTime(iso) {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(new Date(iso))
}

function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${Math.round(bytes / 1024)} KB`
}

function categoryClass(category) {
  return `cat-${category.toLowerCase()}`
}

function projectClass(project) {
  return `proj-${project.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

function resetFilters() {
  search.value = ''
  activeCategory.value = 'All'
  activeProject.value = 'All'
}

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  try {
    localStorage.setItem('timeline-theme', theme.value)
  } catch {
    /* ignore unavailable storage */
  }
}

function onKeydown(event) {
  if (event.key === '/' && document.activeElement !== searchInput.value) {
    event.preventDefault()
    searchInput.value?.focus()
  }
}

onMounted(() => {
  try {
    const stored = localStorage.getItem('timeline-theme')
    if (stored === 'light' || stored === 'dark') theme.value = stored
  } catch {
    /* ignore unavailable storage */
  }
  document.documentElement.dataset.theme = theme.value
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="app-shell">
    <header class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-top">
        <div class="brand">
          <span class="brand-mark" aria-hidden="true"></span>
          <span class="brand-text">{{ t('header.brandText') }}</span>
          <span class="brand-divider">{{ t('header.brandDivider') }}</span>
          <span class="brand-sub">{{ t('header.brandSub') }}</span>
        </div>
        <div class="hero-tools">
          <LanguageSwitcher />
          <a
            class="rss-link"
            :href="feedHref"
            target="_blank"
            rel="noopener"
            :aria-label="t('feed.subscribe')"
            :title="t('feed.subscribe')"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
              <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19 7.38 20 6.18 20C5 20 4 19 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1Z" />
            </svg>
            <span>{{ t('feed.label') }}</span>
          </a>
          <button
            class="theme-toggle"
            type="button"
            @click="toggleTheme"
            :aria-label="t('theme.switchTo', { theme: t(theme === 'dark' ? 'theme.light' : 'theme.dark') })"
          >
            <span v-if="theme === 'dark'">☀</span>
            <span v-else>☾</span>
          </button>
        </div>
      </div>

      <div class="hero-copy">
        <p class="eyebrow">{{ t('hero.eyebrow') }}</p>
        <h1>{{ t('hero.title') }}</h1>
        <p class="lede">{{ t('hero.lede') }}</p>
      </div>

      <dl class="stats">
        <div class="stat">
          <dt>{{ t('stats.documents') }}</dt>
          <dd>{{ reports.length }}</dd>
        </div>
        <div class="stat">
          <dt>{{ t('stats.projects') }}</dt>
          <dd>{{ projectCount }}</dd>
        </div>
        <div class="stat">
          <dt>{{ t('stats.totalPages') }}</dt>
          <dd>{{ totalPages.toLocaleString(numberLocale) }}</dd>
        </div>
        <div class="stat">
          <dt>{{ t('stats.latestReport') }}</dt>
          <dd>{{ latestDate }}</dd>
        </div>
        <div class="stat">
          <dt>{{ t('stats.dateSpan') }}</dt>
          <dd>{{ dateRange }}</dd>
        </div>
      </dl>
    </header>

    <main class="content">
      <aside class="controls" :aria-label="t('controls.filtersLabel')">
        <div class="control-block">
          <label class="control-label" for="report-search">{{ t('controls.searchLabel') }}</label>
          <div class="search-field">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input
              id="report-search"
              ref="searchInput"
              v-model="search"
              type="search"
              :placeholder="t('controls.searchPlaceholder')"
              autocomplete="off"
            />
            <button v-if="search" class="clear-search" type="button" :aria-label="t('controls.clearSearch')" @click="search = ''">×</button>
            <kbd v-else>/</kbd>
          </div>
        </div>

        <div class="control-block">
          <span class="control-label" id="project-filter-label">{{ t('controls.project') }}</span>
          <div class="project-list" role="group" aria-labelledby="project-filter-label">
            <button
              v-for="project in projects"
              :key="project.name"
              type="button"
              class="project-pill"
              :class="[projectClass(project.name), { active: activeProject === project.name }]"
              :aria-pressed="activeProject === project.name"
              @click="activeProject = project.name"
            >
              <span class="chip-dot" aria-hidden="true"></span>
              <span class="project-name">{{ project.name === 'All' ? t('controls.all') : project.name }}</span>
              <span class="chip-count">{{ project.count }}</span>
            </button>
          </div>
        </div>

        <div class="control-block">
          <span class="control-label" id="category-filter-label">{{ t('controls.category') }}</span>
          <div class="category-list" role="group" aria-labelledby="category-filter-label">
            <button
              v-for="category in categories"
              :key="category.name"
              type="button"
              class="category-chip"
              :class="[categoryClass(category.name), { active: activeCategory === category.name }]"
              :aria-pressed="activeCategory === category.name"
              @click="activeCategory = category.name"
            >
              <span class="chip-dot" aria-hidden="true"></span>
              <span>{{ category.label }}</span>
              <span class="chip-count">{{ category.count }}</span>
            </button>
          </div>
        </div>

        <div class="control-block">
          <span class="control-label">{{ t('controls.order') }}</span>
          <div class="sort-toggle" role="group" :aria-label="t('controls.order')">
            <button type="button" :class="{ active: sortOrder === 'newest' }" @click="sortOrder = 'newest'">{{ t('controls.newestFirst') }}</button>
            <button type="button" :class="{ active: sortOrder === 'oldest' }" @click="sortOrder = 'oldest'">{{ t('controls.oldestFirst') }}</button>
          </div>
        </div>

        <div class="control-note">
          <span class="note-dot" aria-hidden="true"></span>
          {{ t('controls.showing', { shown: filtered.length, total: reports.length }) }}
        </div>
      </aside>

      <section class="timeline" aria-live="polite">
        <div v-if="!grouped.length" class="empty-state">
          <p class="empty-title">{{ t('timeline.emptyTitle') }}</p>
          <p>{{ t('timeline.emptyBody') }} <button type="button" class="inline-link" @click="resetFilters">{{ t('controls.resetFilters') }}</button>.</p>
        </div>

        <section v-for="group in grouped" :key="group.day" class="day-group">
          <div class="day-rail">
            <div class="day-marker">
              <span class="day-weekday">{{ formatDay(group.day).weekday }}</span>
              <span class="day-number">{{ formatDay(group.day).day }}</span>
              <span class="day-month">{{ formatDay(group.day).month }}</span>
            </div>
          </div>

          <div class="day-entries">
            <article
              v-for="report in group.items"
              :key="report.id"
              class="report-card"
              :class="categoryClass(report.category)"
            >
              <div class="card-topline">
                <span class="badge project-badge" :class="projectClass(report.project)">{{ report.project }}</span>
                <span class="badge category-badge">{{ report.categoryLabel }}</span>
                <span class="badge status-badge">{{ report.statusLabel }}</span>
                <time class="report-time" :datetime="report.date">{{ formatTime(report.date) }} UTC</time>
              </div>

              <h2 class="card-title">
                <a :href="report.file" target="_blank" rel="noopener">{{ report.title }}</a>
              </h2>
              <p class="card-subtitle">{{ report.subtitle }}</p>
              <p class="card-summary">{{ report.summary }}</p>

              <ul class="tag-list" :aria-label="t('card.tagsLabel')">
                <li v-for="tag in report.tags" :key="tag">{{ tag }}</li>
              </ul>

              <footer class="card-footer">
                <div class="file-meta">
                  <span>{{ t('card.pages', { count: report.pages }) }}</span>
                  <span>{{ formatBytes(report.bytes) }}</span>
                  <span class="source-path" :title="t('card.source', { source: report.source })">{{ report.source }}</span>
                </div>
                <a class="pdf-link" :href="report.file" target="_blank" rel="noopener">
                  <span class="pdf-icon" aria-hidden="true">PDF</span>
                  {{ t('card.openReport') }}
                  <span aria-hidden="true">↗</span>
                </a>
              </footer>
            </article>
          </div>
        </section>
      </section>
    </main>

    <footer class="page-footer">
      <p>{{ t('footer.archive') }} <code>~/timeline/reports/</code></p>
      <p>{{ t('footer.sourcesPrefix') }} <code>docs/</code> {{ t('footer.sourcesMiddle') }} <code>logs/</code> {{ t('footer.sourcesSuffix') }}</p>
    </footer>
  </div>
</template>
