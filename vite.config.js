import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createReadStream, cpSync, existsSync, statSync } from 'node:fs'
import { extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildRssFeed } from './scripts/rss.mjs'

const root = fileURLToPath(new URL('.', import.meta.url))
const reportsDir = resolve(root, 'reports')

function serveReports() {
  return {
    name: 'timeline-serve-reports',
    configureServer(server) {
      server.middlewares.use('/reports', (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next()
        const pathname = decodeURIComponent((req.url || '/').split('?')[0])
        const filePath = resolve(reportsDir, `.${pathname}`)
        if (!filePath.startsWith(reportsDir + '/') || !existsSync(filePath) || !statSync(filePath).isFile()) {
          return next()
        }
        const ext = extname(filePath).toLowerCase()
        if (ext === '.pdf') res.setHeader('Content-Type', 'application/pdf')
        res.setHeader('Content-Length', statSync(filePath).size)
        res.setHeader('Cache-Control', 'no-cache')
        if (req.method === 'HEAD') return res.end()
        createReadStream(filePath).pipe(res)
      })
    },
  }
}

function rssFeed() {
  return {
    name: 'timeline-rss-feed',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = decodeURIComponent((req.url || '/').split('?')[0])
        if (pathname !== '/feed.xml' || (req.method !== 'GET' && req.method !== 'HEAD')) {
          return next()
        }
        const xml = buildRssFeed()
        res.statusCode = 200
        res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
        res.setHeader('Cache-Control', 'no-cache')
        res.setHeader('Content-Length', Buffer.byteLength(xml))
        if (req.method === 'HEAD') return res.end()
        res.end(xml)
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'feed.xml', source: buildRssFeed() })
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [
    vue(),
    serveReports(),
    rssFeed(),
    {
      name: 'timeline-copy-reports',
      closeBundle() {
        const target = resolve(root, 'dist/reports')
        if (existsSync(reportsDir)) cpSync(reportsDir, target, { recursive: true })
      },
    },
  ],
})
