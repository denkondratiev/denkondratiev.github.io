import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site (denkondratiev.github.io) is served from the domain root.
export default defineConfig({
  base: '/',
  plugins: [react()],
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
  },
});
