import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Serves api/ask.js during `npm run dev`, so no Vercel CLI is needed locally.
function devApi() {
  return {
    name: 'dev-api',
    configureServer(server) {
      server.middlewares.use('/api/ask', async (req, res) => {
        try {
          const chunks = []
          for await (const c of req) chunks.push(c)
          const request = new Request('http://localhost/api/ask', {
            method: req.method,
            headers: { 'content-type': 'application/json', 'x-forwarded-for': req.socket.remoteAddress || 'local' },
            body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
          })
          const { POST } = await server.ssrLoadModule('/api/ask.js')
          const response = await POST(request)
          res.statusCode = response.status
          response.headers.forEach((v, k) => res.setHeader(k, v))
          if (!response.body) return res.end()
          const reader = response.body.getReader()
          for (;;) {
            const { done, value } = await reader.read()
            if (done) break
            res.write(value)
          }
          res.end()
        } catch (err) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: String(err) }))
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
})
