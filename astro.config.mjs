import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// User site at the domain root. The project sites (/clv/, /data-engineer/,
// /ocean-explorer/) are separate repositories and are never built here.
export default defineConfig({
  site: 'https://infinalab.github.io',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: {
    // The unified processor is used (instead of the default Sätteri) for the remark/rehype math plugins.
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
