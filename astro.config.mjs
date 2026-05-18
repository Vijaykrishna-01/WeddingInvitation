import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? 'https://wedding-invitation-psi-hazel.vercel.app',
  integrations: [tailwind()],
  output: 'static',
});
