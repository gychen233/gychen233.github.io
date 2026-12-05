import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeMathjax from 'rehype-mathjax/svg';

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').toLowerCase().split('/');
const githubSite = owner ? `https://${owner}.github.io` : undefined;
const githubBase = owner && repository && repository !== `${owner}.github.io`
  ? `/${repository}`
  : '/';

export default defineConfig({
  site: process.env.SITE_URL || githubSite,
  base: process.env.SITE_BASE || (process.env.SITE_URL ? '/' : githubBase),
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeMathjax, { tex: { tags: 'ams' } }]],
    }),
    shikiConfig: { theme: 'github-light' },
  },
});
