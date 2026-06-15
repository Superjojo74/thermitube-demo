import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Pour un domaine custom (ex. ma-prime-serre.fr) :
//   site: 'https://ma-prime-serre.fr', base: '/'
export default defineConfig({
  site: 'https://superjojo74.github.io',
  base: '/thermitube-demo',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
