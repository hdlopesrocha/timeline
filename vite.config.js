import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createReadStream, cpSync, existsSync, statSync } from 'node:fs'
import { extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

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

export default defineConfig({
  base: './',
  plugins: [
    vue(),
    serveReports(),
    {
      name: 'timeline-copy-reports',
      closeBundle() {
        const target = resolve(root, 'dist/reports')
        if (existsSync(reportsDir)) cpSync(reportsDir, target, { recursive: true })
      },
    },
  ],
})
