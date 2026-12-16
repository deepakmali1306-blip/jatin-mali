// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Keep in sync with `site.url` in src/data/site.ts
  site: 'https://deepak-mali-portfolio.netlify.app',
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    // Keep module paths exactly as given instead of resolving them to their
    // "real" location. Needed when the project folder is reached through a
    // redirected path (e.g. an app-virtualized AppData folder on Windows).
    resolve: { preserveSymlinks: true },
  },
});
