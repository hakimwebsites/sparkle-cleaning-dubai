import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Local development plus the hosted preview's e2b.app hostname. Do not use
// `allowedHosts: true`, which would allow arbitrary Host headers.
const allowedHosts = ['localhost', '127.0.0.1', '.e2b.app'];

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts,
  },
});
