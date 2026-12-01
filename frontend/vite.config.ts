import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-router')) return 'react-vendor'
            if (id.includes('antd') || id.includes('@ant-design')) return 'antd-vendor'
            if (id.includes('@tanstack') || id.includes('axios')) return 'query-vendor'
            if (id.includes('codemirror') || id.includes('@uiw')) return 'editor-vendor'
            return 'vendor'
          }
        },
      },
    },
  },
})
