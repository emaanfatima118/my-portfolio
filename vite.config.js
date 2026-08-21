import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The lazy-loaded three.js hero chunk is intentionally large; it never
    // blocks initial paint (desktop-only, code-split via React.lazy).
    chunkSizeWarningLimit: 1100,
  },
});
