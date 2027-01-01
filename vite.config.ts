import {defineConfig} from 'vite';
// Relative paths, so the site works at a domain root and in a sub folder such as GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [{
    name: 'relative-public-links',
    apply: 'build',
    transformIndexHtml: {order: 'post', handler: html => html.replace(/(="|, )\/(art|proof|reviews|fonts|assets|resume\.pdf|v-contact\.vcf|favicon\.svg)/g, '$1./$2')},
  }],
});
