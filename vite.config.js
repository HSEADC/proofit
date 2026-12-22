import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, 'src')
const outDir = path.resolve(__dirname, 'docs')

const pages = {
  main: {
    file: 'index.html',
    chunks: ['/javascripts/media.js', '/javascripts/index.js', '/javascripts/podcasts.js']
  },

  notFound: {
    file: '404.html',
    chunks: ['/javascripts/not-found.js']
  },

  finance: {
    file: 'pages/cases/finance.html',
    chunks: ['/javascripts/media.js', '/javascripts/reading.js', '/javascripts/finance.js']
  },

  styleguide: {
    file: 'pages/styleguide.html',
    chunks: ['/javascripts/styleguide.js']
  },

  about: {
    file: 'pages/about.html',
    chunks: ['/javascripts/media.js', '/javascripts/project.js']
  },

  cases: {
    file: 'pages/cases.html',
    chunks: ['/javascripts/media.js', '/javascripts/cases.js']
  },
  charge: {
    file: 'pages/cases/charge.html',
    chunks: ['/javascripts/media.js', '/javascripts/reading.js']
  },
  conversionParadox: {
    file: 'pages/cases/conversion__paradox.html',
    chunks: ['/javascripts/media.js', '/javascripts/reading.js']
  },
  abTest: {
    file: 'pages/dictionary/ab-test.html',
    chunks: ['/javascripts/media.js', '/javascripts/reading.js']
  },
  dictionary: {
    file: 'pages/dictionary.html',
    chunks: ['/javascripts/media.js', '/javascripts/dictionary.js']
  },

  podcasts: {
    file: 'pages/podcasts.html',
    chunks: ['/javascripts/media.js', '/javascripts/podcasts.js']
  },

  vanishingUsers: {
    file: 'pages/cases/vanishing__users.html'
  },

  dictionaryTest1: {
    file: 'pages/dictionary/test__1.html'
  },

  dictionaryTest2: {
    file: 'pages/dictionary/test__2.html'
  },

  podcast1: {
    file: 'pages/podcasts/podcast__1.html'
  },

  podcast2: {
    file: 'pages/podcasts/podcast__2.html'
  }
}

const chunksByFile = Object.fromEntries(
  Object.values(pages).map(({ file, chunks }) => [file, chunks])
)

function missingPages(server) {
  server.middlewares.use(async (req, res, next) => {
    if (!req.headers.accept?.includes('text/html')) return next()
    const pathname = new URL(req.url, 'http://localhost').pathname
    if (pathname === '/' || Object.hasOwn(chunksByFile, pathname.slice(1))) return next()

    try {
      const dev = Boolean(server.transformIndexHtml)
      const html = readFileSync(path.join(dev ? root : outDir, '404.html'), 'utf8')
      const page = dev ? await server.transformIndexHtml('/404.html', html) : html
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(page)
    } catch (error) {
      next(error)
    }
  })
}

function preserveJournal() {
  return {
    name: 'preserve-ai-journal',
    apply: 'build',
    buildStart() {
      const fileName = 'pages/docs/ai-log.md'
      const journal = path.join(outDir, fileName)
      if (existsSync(journal)) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(journal) })
      }
    }
  }
}

function pageChunksPlugin() {
  return {
    name: 'page-chunks',
    configureServer: missingPages,
    configurePreviewServer: missingPages,
    handleHotUpdate({ file, server }) {
      if (path.dirname(file) === path.join(root, 'partials')) {
        server.ws.send({ type: 'full-reload' })
        return []
      }
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const relFile = path
          .relative(root, ctx.filename)
          .split(path.sep)
          .join('/')
        const chunks = chunksByFile[relFile]
        if (!chunks) return html

        const prefix = '../'.repeat(relFile.split('/').length - 1) || './'
        html = html.replace(/<template data-include="([a-z-]+)"><\/template>/g, (_, name) => {
          const file = path.join(root, 'partials', name + '.html')
          ctx.server?.watcher.add(file)
          return readFileSync(file, 'utf8').replaceAll('{{root}}', prefix)
        })

        return {
          html,
          tags: chunks.map((src) => ({
            tag: 'script',
            attrs: { type: 'module', src },
            injectTo: 'body'
          }))
        }
      }
    }
  }
}

export default defineConfig(({ command }) => ({
  root,
  base: command === 'build' ? '' : '',
  plugins: [pageChunksPlugin(), preserveJournal()],
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        Object.entries(pages).map(([name, { file }]) => [
          name,
          path.resolve(root, file)
        ])
      )
    }
  },
  server: {
    open: true
  }
}))
