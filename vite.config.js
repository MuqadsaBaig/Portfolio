import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitLab Pages serves project sites under /<project>/, so the CI job sets
  // VITE_BASE_PATH. Other hosts keep the root path.
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
});
