import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '')

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'og-meta',
        transformIndexHtml(html) {
          if (!siteUrl) {
            return html.replace(/[ \t]*<!-- og:start -->[\s\S]*?<!-- og:end -->\r?\n?/, '')
          }
          return html
            .replaceAll('__OG_URL__', `${siteUrl}/`)
            .replaceAll('__OG_IMAGE__', `${siteUrl}/og-image.png`)
        },
      },
    ],
  }
})