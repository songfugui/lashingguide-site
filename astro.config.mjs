import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

function remarkHeadingIds() {
  return (tree) => {
    const visit = (node) => {
      if (node.type === 'heading' && Array.isArray(node.children) && node.children.length > 0) {
        const last = node.children[node.children.length - 1];
        if (last && last.type === 'text' && typeof last.value === 'string') {
          const match = last.value.match(/\s*\{#([a-zA-Z0-9_-]+)\}\s*$/);
          if (match) {
            last.value = last.value.slice(0, match.index).replace(/\s+$/, '');
            node.data = node.data || {};
            node.data.hProperties = { ...(node.data.hProperties || {}), id: match[1] };
          }
        }
      }
      if (Array.isArray(node.children)) {
        node.children.forEach(visit);
      }
    };
    visit(tree);
  };
}

export default defineConfig({
  site: 'https://lashingguide.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/es/'),
    }),
  ],
  markdown: {
    remarkPlugins: [remarkHeadingIds],
  },
  build: {
    format: 'directory',
  },
});
