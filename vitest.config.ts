// Configuration file for Vitest, the testing framework.

import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './vitest-setup.ts',
    dir: './src/__tests__',
    globals: true,
  },
});