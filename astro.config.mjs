import { defineConfig } from 'astro/config';

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').toLowerCase().split('/');
const githubSite = owner ? `https://${owner}.github.io` : undefined;
const githubBase = owner && repository && repository !== `${owner}.github.io`
  ? `/${repository}`
  : '/';

export default defineConfig({
  site: process.env.SITE_URL || githubSite,
  base: process.env.SITE_BASE || (process.env.SITE_URL ? '/' : githubBase),
  trailingSlash: 'always',
});
