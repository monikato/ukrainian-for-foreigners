import { defineConfig } from 'astro/config';

// Replace with the real domain once it is bought: used for canonical and hreflang links.
export default defineConfig({
  site: 'https://ukrainian-for-foreigners.example',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
