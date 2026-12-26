import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sansiddho.github.io',
  output: 'static',
  // The site is one page. These keep old links to the separate pages working.
  redirects: {
    '/research': '/#research',
    '/teaching': '/#teaching',
    '/cv': '/files/Sansiddho_Maity_CV.pdf',
  },
});
