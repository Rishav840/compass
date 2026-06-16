import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://onlinecompasslive.com',

  vite: {
    plugins: [tailwind()],
    server: {
      allowedHosts: ['express-trustable-oversold.ngrok-free.dev'],
    },
  },

  integrations: [react(), sitemap()],
  adapter: cloudflare(),
});