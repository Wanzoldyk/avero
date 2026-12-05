import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['avero.svg'],
      manifest: {
        name: 'AVERO — AI Motion Studio',
        short_name: 'AVERO',
        description: 'Studio untuk membuat video edukasi 2D Motion Graphics.',
        theme_color: '#090b12',
        background_color: '#090b12',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/avero.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      }
    })
  ]
})
