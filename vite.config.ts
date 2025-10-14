import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    global: 'globalThis',
    'process.env': {},
    'Buffer': 'Buffer'
  },
  resolve: {
    alias: {
      'process': 'process/browser',
      'stream': 'stream-browserify',
      'util': 'util',
      'buffer': 'buffer',
      'crypto': 'crypto-browserify',
      'http': 'stream-http',
      'https': 'https-browserify',
      'os': 'os-browserify/browser',
      'url': 'url'
    }
  },
  optimizeDeps: {
    include: [
      'process', 
      'stream', 
      'util', 
      'buffer', 
      'crypto-browserify',
      'stream-http',
      'https-browserify',
      'os-browserify/browser',
      'url'
    ],
    esbuildOptions: {
      define: {
        global: 'globalThis'
      }
    }
  },
  build: {
    rollupOptions: {
      external: ['chrome'],
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          web3: ['ethers', 'web3modal']
        }
      }
    }
  }
});
