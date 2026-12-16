import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/content/site';

// https://astro.build/config
export default defineConfig({
  site: site.url,
  integrations: [sitemap()],
});
