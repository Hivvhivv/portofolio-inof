import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// WhatsApp and LinkedIn only show the preview image when its address is complete.
// Vercel fills this in by itself. Elsewhere, write the site's address here, such as 'https://name.github.io/portfolio'.
const SITE = '';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL,
  site = (SITE || (host ? 'https://' + host : '')).replace(/\/$/, '');

const preview = {
  name: 'link-preview',
  transformIndexHtml() {
    const title = 'Inof Raditia Pratama',
      text =
        'Information Systems student at BINUS University. Step into my study room and look around.',
      og = {
        'og:type': 'website',
        'og:title': title,
        'og:description': text,
        'og:image': (site || '.') + '/og.jpg',
        'og:image:width': '1200',
        'og:image:height': '630',
        'og:image:alt': 'A warm study room with the words: Hi, I’m Inof Raditia Pratama',
        ...(site && { 'og:url': site + '/' }),
      };
    return [
      ...Object.entries(og).map(([property, content]) => ({
        tag: 'meta',
        attrs: { property, content },
        injectTo: 'head',
      })),
      { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' }, injectTo: 'head' },
    ];
  },
};

// Relative base: the build also works from a subfolder, such as GitHub Pages.
export default defineConfig({ base: './', plugins: [react(), preview] });
