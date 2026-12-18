import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import viteTsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'
import netlify from '@netlify/vite-plugin-tanstack-start'

const localMvp = process.env.QAFILA_LOCAL_MVP === '1'

const config = defineConfig({
  server: {
    proxy: {
      '/api': {
        target: process.env.QAFILA_API_URL ?? 'http://127.0.0.1:8000',
        changeOrigin: false,
      },
    },
  },
  plugins: [
    viteTsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tailwindcss(),
    netlify({ dev: { edgeFunctions: { enabled: !localMvp } } }),
    tanstackStart(),
    viteReact(),
  ],
})

export default config
