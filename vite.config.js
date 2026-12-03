import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        // Cache-friendly split: the framework, the 12-language string
        // table and the video list change on very different cadences
        // than the app code, so each gets its own hashed chunk and a
        // returning visitor only re-downloads what actually changed.
        // (data/articles|docs|message are dynamic-imported in App.vue
        // and become on-demand chunks automatically.)
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor'
          if (id.includes('/src/i18n.js')) return 'i18n'
          if (id.includes('/src/data/videos.js')) return 'data-videos'
          return undefined
        }
      }
    }
  },
  server: {
    port: 5180, host: true,
    // Dev only: forward API calls to the overseas backend running locally.
    proxy: { '/api': 'http://localhost:3100' }
  },
  preview: { port: 5180, host: true }
})
