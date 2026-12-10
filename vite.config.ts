import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'TontineChain',
        short_name: 'TontineChain',
        description: 'Tontines sécurisées par blockchain au Bénin',
        theme_color: '#F5A623',
        background_color: '#F5F2EB',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  server: {
    port: 5173,
    // Autorise les hôtes de prévisualisation derrière proxy (*.e2b.app)
    allowedHosts: ['.e2b.app'],
  },
});
