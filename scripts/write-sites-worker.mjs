import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const serverDirectory = fileURLToPath(new URL('../dist/server/', import.meta.url))
const workerPath = fileURLToPath(new URL('../dist/server/index.js', import.meta.url))

const worker = `const hasFileExtension = (pathname) => /\\.[^/]+$/.test(pathname)

export default {
  async fetch(request, environment) {
    const assets = environment.ASSETS
    if (!assets?.fetch) {
      return new Response('Static asset binding unavailable.', { status: 503 })
    }

    const response = await assets.fetch(request)
    if (response.status !== 404 || hasFileExtension(new URL(request.url).pathname)) {
      return response
    }

    const fallbackUrl = new URL('/index.html', request.url)
    return assets.fetch(new Request(fallbackUrl, request))
  },
}
`

await mkdir(serverDirectory, { recursive: true })
await writeFile(workerPath, worker, 'utf8')
