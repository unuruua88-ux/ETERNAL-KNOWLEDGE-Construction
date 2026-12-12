import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

const seoJson = readFileSync(new URL('./seo.json', import.meta.url), 'utf8')
JSON.parse(seoJson)

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-seo-json-ld',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace(
            '</head>',
            `    <script type="application/ld+json">${seoJson}</script>\n  </head>`,
          )
        },
      },
    },
  ],
})
