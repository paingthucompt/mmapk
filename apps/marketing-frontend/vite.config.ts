import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@docs': '../../docs',
    },
  },
  server: {
    port: 5175,
    fs: {
      allow: ['..', '../../docs'],
    },
  },
});
