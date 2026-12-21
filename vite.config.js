import { execSync } from 'node:child_process'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { render } from './lib/seo.js'

// Dev-server middleware for dynamic robots.txt and sitemap endpoints.
function seoDev() {
  return {
    name: 'seo-dev',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const { pathname } = new URL(req.url, 'http://localhost')
        let kind
        let region
        if (pathname === '/robots.txt') kind = 'robots'
        else if (pathname === '/sitemap.xml') kind = 'index'
        else {
          const match = pathname.match(/^\/([^/]+)\/sitemap\.xml$/)
          if (!match) return next()
          kind = 'region'
          region = match[1]
        }
        const out = render({ kind, region, origin: `http://${req.headers.host}` })
        if (!out) {
          res.statusCode = 404
          return res.end('Not found')
        }
        res.setHeader('Content-Type', out.type)
        res.end(out.body)
      })
    },
  }
}

function readGit(cmd, fallback = 'unknown') {
  try {
    return execSync(cmd, { encoding: 'utf8' }).trim() || fallback
  } catch {
    return fallback
  }
}

// https://vite.dev/config/
const deployedAt = new Date().toISOString()
const buildBranch = readGit('git rev-parse --abbrev-ref HEAD')
const buildCommitId = readGit('git rev-parse --short HEAD').slice(0, 7)
const buildCommitMsg = readGit('git log -1 --pretty=%s')

export default defineConfig({
  plugins: [react(), tailwindcss(), seoDev()],
  define: {
    __DEPLOYED_AT__: JSON.stringify(deployedAt),
    __BUILD_BRANCH__: JSON.stringify(buildBranch),
    __BUILD_COMMIT_ID__: JSON.stringify(buildCommitId),
    __BUILD_COMMIT_MSG__: JSON.stringify(buildCommitMsg),
  },
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('framer-motion') || id.includes('motion-')) return 'motion'
          if (id.includes('lucide-react')) return 'icons'
          if (id.includes('react-hook-form')) return 'forms'
          return 'vendor'
        },
      },
    },
  },
})
