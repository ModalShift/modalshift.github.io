import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://modalshift.github.io',
  i18n: { defaultLocale: 'en', locales: ['en', 'fr', 'de', 'it'], routing: { prefixDefaultLocale: false } },
  vite: { build: { sourcemap: false } },
});
