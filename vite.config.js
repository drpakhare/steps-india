import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: ['icon-192.png', 'icon-512.png'],

      workbox: {
        globDirectory: 'dist',
        globPatterns: ['**/*.{js,css,html,ico,png}'],
        navigateFallback: '/index.html'
      },

      manifest: {
        name: 'STEPS-India Health Promotion',
        short_name: 'STEPS-India',
        description: 'Health promotion assistant for CHW/HCW',
        theme_color: '#0D47A1',
        background_color: '#FAFBFD',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
})
