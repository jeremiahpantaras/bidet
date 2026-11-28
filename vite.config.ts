import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Link previews (iMessage, Messenger, etc.) need an absolute image URL.
 * On Vercel the production domain is available at build time; locally we fall back to a relative path.
 */
function shareImage(): Plugin {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  const origin = host ? `https://${host}` : ''
  return {
    name: 'share-image',
    transformIndexHtml: (html) => html.replaceAll('%SITE_ORIGIN%', origin),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), shareImage()],
})
