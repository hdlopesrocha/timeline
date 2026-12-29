import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const reportsPath = resolve(root, 'src/data/reports.json')
const defaultSiteUrl = 'https://hdlopesrocha.github.io/timeline/'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const FEED_TITLE = 'Project Reports — Timeline'
export const FEED_DESCRIPTION =
  'New PDF reports, audits, specifications, handbooks, magazines and research papers from the Vulkan Engine and companion projects.'

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function formatRfc822(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid report date: ${iso}`)
  }
  return `${DAYS[date.getUTCDay()]}, ${pad(date.getUTCDate())} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())} +0000`
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return ''
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${Math.round(bytes / 1024)} KB`
}

function normalizeSiteUrl(siteUrl) {
  return new URL(siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`).href
}

export function loadReports(path = reportsPath) {
  const reports = JSON.parse(readFileSync(path, 'utf8'))
  if (!Array.isArray(reports)) {
    throw new Error(`${path} must contain an array of reports`)
  }
  return reports
}

export function buildRssFeed(options = {}) {
  const reports = options.reports ?? loadReports()
  const siteUrl = normalizeSiteUrl(
    options.siteUrl ?? process.env.TIMELINE_SITE_URL ?? defaultSiteUrl,
  )
  const feedUrl = new URL('feed.xml', siteUrl).href
  const sorted = [...reports].sort((a, b) =>
    String(b.date).localeCompare(String(a.date)) || String(a.id).localeCompare(String(b.id)),
  )
  const latestDate = sorted.length ? formatRfc822(sorted[0].date) : formatRfc822(new Date().toISOString())

  const items = sorted
    .map((report) => {
      const pdfUrl = new URL(String(report.file).replace(/^\/+/, ''), siteUrl).href
      const details = [
        `<p>${escapeXml(report.summary ?? '')}</p>`,
        `<p><em>${escapeXml(report.subtitle ?? '')}</em></p>`,
        `<p><strong>${escapeXml(report.project ?? '')}</strong> · ${escapeXml(report.category ?? '')} · ${escapeXml(report.status ?? '')} · ${Number(report.pages) || 0} pages${formatBytes(report.bytes) ? ` · ${escapeXml(formatBytes(report.bytes))}` : ''}</p>`,
        `<p><a href="${escapeXml(pdfUrl)}">Open PDF</a></p>`,
      ].join('')
      const categories = [report.project, report.category, ...(Array.isArray(report.tags) ? report.tags : [])]
        .filter(Boolean)
        .map((name) => `      <category>${escapeXml(name)}</category>`)
        .join('\n')
      const enclosure = Number.isFinite(report.bytes) && report.bytes > 0
        ? `\n      <enclosure url="${escapeXml(pdfUrl)}" length="${Math.round(report.bytes)}" type="application/pdf" />`
        : ''

      return [
        '    <item>',
        `      <title>${escapeXml(report.title ?? report.id)}</title>`,
        `      <link>${escapeXml(pdfUrl)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(pdfUrl)}</guid>`,
        `      <pubDate>${formatRfc822(report.date)}</pubDate>`,
        `      <description>${escapeXml(details)}</description>`,
        categories,
        enclosure,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(FEED_TITLE)}</title>`,
    `    <link>${escapeXml(siteUrl)}</link>`,
    `    <description>${escapeXml(FEED_DESCRIPTION)}</description>`,
    '    <language>en</language>',
    `    <lastBuildDate>${latestDate}</lastBuildDate>`,
    '    <generator>timeline scripts/rss.mjs</generator>',
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter(Boolean)
    .join('\n')
}

const isCli = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isCli) {
  const outputPath = resolve(process.argv[2] ?? 'dist/feed.xml')
  const xml = buildRssFeed()
  mkdirSync(dirname(outputPath), { recursive: true })
  writeFileSync(outputPath, xml)
  console.log(`Wrote ${outputPath} (${(xml.match(/<item>/g) ?? []).length} items)`)
}
