import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jclweb.dev',
  base: '/',
  integrations: [{
    name: 'design-preview',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({ pattern: '/diseno/', entrypoint: './src/dev/DesignPreview.astro' });
        }
      },
    },
  }],
  vite: {
    plugins: [tailwindcss()],
  },
});
