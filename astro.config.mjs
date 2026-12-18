// @ts-check
import { defineConfig } from 'astro/config';

// Deployed as a GitHub Pages project site:
// https://tariq-assistant.github.io/ebi-united/
// When a custom domain is attached, set SITE_URL and BASE_PATH env vars
// (see README) — nothing else in the code needs to change.
const SITE = process.env.SITE_URL ?? 'https://tariq-assistant.github.io';
const BASE = process.env.BASE_PATH ?? '/ebi-united';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  devToolbar: { enabled: false },
});
