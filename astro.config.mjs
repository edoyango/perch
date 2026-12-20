// @ts-check
import { defineConfig } from 'astro/config';

/*
 * Where the site is served from.
 * While the site lives on GitHub Pages as a project site it is served at
 * https://edoyango.github.io/perch/. When the custom domain is connected,
 * set SITE_URL to the domain (e.g. 'https://www.example.com.au'), set
 * BASE_PATH to '/', and add public/CNAME. See README → "Custom domain".
 */
const SITE_URL = 'https://edoyango.github.io';
const BASE_PATH = '/perch';

/** Routes that exist only on the local dev server (never built for production). */
const devOnlyRoutes = {
  name: 'perch-dev-only-routes',
  hooks: {
    /** @param {{ command: string, injectRoute: (route: { pattern: string, entrypoint: string }) => void }} options */
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev') {
        injectRoute({ pattern: '/palette', entrypoint: './src/dev/palette.astro' });
      }
    },
  },
};

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  integrations: [devOnlyRoutes],
});
