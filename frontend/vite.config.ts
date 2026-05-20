import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target:      'http://localhost:3000',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        index:     resolve(__dirname, 'index.html'),
        employees: resolve(__dirname, 'employees.html'),
        managers:  resolve(__dirname, 'managers.html'),
        search:    resolve(__dirname, 'search.html')
      }
    }
  }
});
