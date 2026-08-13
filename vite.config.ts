import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('katex')) return 'katex';
            if (id.includes('@supabase')) return 'supabase';
            if (
              id.includes('react-dom') ||
              id.includes('/react/') ||
              id.includes('lucide-react')
            ) {
              return 'react-vendor';
            }
            return 'vendor';
          }
          if (id.includes('/content/')) return 'content';
          if (id.includes('/lib/viz/') || id.includes('/components/viz/')) return 'viz';
          if (id.includes('/lib/sim/') || id.includes('/components/sim/')) return 'sim';
          return undefined;
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
  server: {
    watch: {
      ignored: ['**/*.pdf', '**/*.PDF'],
    },
  },
});
