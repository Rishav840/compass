import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwind()],
    server: {
      allowedHosts: ['express-trustable-oversold.ngrok-free.dev'],
    },
  },
  integrations: [react()],
});