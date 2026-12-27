<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import reports from './data/reports.json'

const search = ref('')
const activeCategory = ref('All')
const activeProject = ref('All')
const sortOrder = ref('newest')
const searchInput = ref(null)
const theme = ref('dark')

const categoryOrder = ['Handbook', 'Audit', 'Implementation', 'Specification', 'Research']

const categories = computed(() => {
  const counts = new Map()
  for (const report of reports) {
    counts.set(report.category, (counts.get(report.category) || 0) + 1)
  }
  return ['All', ...categoryOrder.filter((c) => counts.has(c))].map((name) => ({
    name,
    count: name === 'All' ? reports.length : counts.get(name),
  }))
})

const projects = computed(() => {
  const counts = new Map()
  for (const report of reports) {
    counts.set(report.project, (counts.get(report.project) || 0) + 1)
  }
  const names = [...counts.keys()].sort(
    (a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b),
  )
  return [
    { name: 'All', count: reports.length },
    ...names.map((name) => ({ name, count: counts.get(name) })),
  ]
})

const projectCount = computed(() => new Set(reports.map((report) => report.project)).size)

const totalPages = computed(() => reports.reduce((sum, r) => sum + r.pages, 0))

const dateRange = computed(() => {
  const sorted = [...reports].sort((a, b) => a.date.localeCompare(b.date))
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
    const dayMonth = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    })
    return `${dayMonth.format(first)} – ${dayMonth.format(last)} ${last.getUTCFullYear()}`
  }
  return `${formatFullDate(sorted[0].date)} – ${formatFullDate(sorted[sorted.length - 1].date)}`
})

const latestDate = computed(() => {
  const latest = reports.reduce((a, b) => (a.date > b.date ? a : b))
  return formatFullDate(latest.date)
})

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  const list = reports.filter((report) => {
    if (activeCategory.value !== 'All' && report.category !== activeCategory.value) return false
    if (activeProject.value !== 'All' && report.project !== activeProject.value) return false
    if (!query) return true
    const haystack = [
      report.project,
      report.title,
      report.subtitle,
      report.summary,
      report.status,
      report.category,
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
  return {
    day: String(d.getUTCDate()).padStart(2, '0'),
    month: new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' }).format(d),
    weekday: new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'UTC' }).format(d),
  }
}

function formatMonthYear(iso) {
  return new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(iso),
  )
}

function formatFullDate(iso) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso))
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
          <span class="brand-text">PROJECT ARCHIVE</span>
          <span class="brand-divider">/</span>
          <span class="brand-sub">REPORT TIMELINE</span>
        </div>
        <button class="theme-toggle" type="button" @click="toggleTheme" :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`">
          <span v-if="theme === 'dark'">☀</span>
          <span v-else>☾</span>
        </button>
      </div>

      <div class="hero-copy">
        <p class="eyebrow">PDF reports &amp; technical investigations</p>
        <h1>Project Report Timeline</h1>
        <p class="lede">
          Technical reports, audits, specifications, handbooks and research papers from the Vulkan Engine
          and companion projects, organized chronologically with direct links to the PDFs.
        </p>
      </div>

      <dl class="stats">
        <div class="stat">
          <dt>Documents</dt>
          <dd>{{ reports.length }}</dd>
        </div>
        <div class="stat">
          <dt>Projects</dt>
          <dd>{{ projectCount }}</dd>
        </div>
        <div class="stat">
          <dt>Total pages</dt>
          <dd>{{ totalPages.toLocaleString('en-US') }}</dd>
        </div>
        <div class="stat">
          <dt>Latest report</dt>
          <dd>{{ latestDate }}</dd>
        </div>
        <div class="stat">
          <dt>Date span</dt>
          <dd>{{ dateRange }}</dd>
        </div>
      </dl>
    </header>

    <main class="content">
      <aside class="controls" aria-label="Timeline filters">
        <div class="control-block">
          <label class="control-label" for="report-search">Search reports</label>
          <div class="search-field">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input
              id="report-search"
              ref="searchInput"
              v-model="search"
              type="search"
              placeholder="Title, tag, topic…"
              autocomplete="off"
            />
            <button v-if="search" class="clear-search" type="button" aria-label="Clear search" @click="search = ''">×</button>
            <kbd v-else>/</kbd>
          </div>
        </div>

        <div class="control-block">
          <span class="control-label" id="project-filter-label">Project</span>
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
              <span class="project-name">{{ project.name }}</span>
              <span class="chip-count">{{ project.count }}</span>
            </button>
          </div>
        </div>

        <div class="control-block">
          <span class="control-label" id="category-filter-label">Category</span>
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
              <span>{{ category.name }}</span>
              <span class="chip-count">{{ category.count }}</span>
            </button>
          </div>
        </div>

        <div class="control-block">
          <span class="control-label">Order</span>
          <div class="sort-toggle" role="group" aria-label="Sort order">
            <button type="button" :class="{ active: sortOrder === 'newest' }" @click="sortOrder = 'newest'">Newest first</button>
            <button type="button" :class="{ active: sortOrder === 'oldest' }" @click="sortOrder = 'oldest'">Oldest first</button>
          </div>
        </div>

        <div class="control-note">
          <span class="note-dot" aria-hidden="true"></span>
          Showing {{ filtered.length }} of {{ reports.length }} documents
        </div>
      </aside>

      <section class="timeline" aria-live="polite">
        <div v-if="!grouped.length" class="empty-state">
          <p class="empty-title">No matching reports</p>
          <p>Try a different search term or <button type="button" class="inline-link" @click="resetFilters">reset the filters</button>.</p>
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
                <span class="badge category-badge">{{ report.category }}</span>
                <span class="badge status-badge">{{ report.status }}</span>
                <time class="report-time" :datetime="report.date">{{ formatTime(report.date) }} UTC</time>
              </div>

              <h2 class="card-title">
                <a :href="report.file" target="_blank" rel="noopener">{{ report.title }}</a>
              </h2>
              <p class="card-subtitle">{{ report.subtitle }}</p>
              <p class="card-summary">{{ report.summary }}</p>

              <ul class="tag-list" aria-label="Tags">
                <li v-for="tag in report.tags" :key="tag">{{ tag }}</li>
              </ul>

              <footer class="card-footer">
                <div class="file-meta">
                  <span>{{ report.pages }} pages</span>
                  <span>{{ formatBytes(report.bytes) }}</span>
                  <span class="source-path" :title="`Source: ${report.source}`">{{ report.source }}</span>
                </div>
                <a class="pdf-link" :href="report.file" target="_blank" rel="noopener">
                  <span class="pdf-icon" aria-hidden="true">PDF</span>
                  Open report
                  <span aria-hidden="true">↗</span>
                </a>
              </footer>
            </article>
          </div>
        </section>
      </section>
    </main>

    <footer class="page-footer">
      <p>Multi-project report archive · PDFs are stored locally in <code>~/timeline/reports/</code></p>
      <p>Sources: each project's <code>docs/</code> and <code>logs/</code> folders, plus Animation Studio worktree reports</p>
    </footer>
  </div>
</template>
