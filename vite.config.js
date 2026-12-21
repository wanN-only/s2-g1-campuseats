import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
// PWA (v1.1): manifest + service worker. The app shell (HTML, JS, CSS, icons)
// is precached, so every route opens offline. Each member adds their own
// caching route to runtimeCaching below, with a comment line
// "Feature: <name> · owner <matric>".
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'CampusEats · s2-g1-campuseats',
        short_name: 'CampusEats',
        description: 'Order food from IIUM campus shops.',
        start_url: '/',
        display: 'standalone',
        background_color: '#f7f8fa',
        theme_color: '#00685e',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: '/index.html', // app shell for every route
        runtimeCaching: [
          // each member adds their own block here, with the comment line
          // Feature: favorites: owner 2419091
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/favorites'),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'favorites-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24,
              },
            },
          },
        ],
      },
    }),
  ],
})
