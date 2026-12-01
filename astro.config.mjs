import { defineConfig } from 'astro/config';

const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const owner = process.env.GITHUB_REPOSITORY?.split('/')[0] ?? '';
const isGithubPages = process.env.GITHUB_ACTIONS === 'true';

const site = process.env.SITE_URL || (owner ? `https://${owner}.github.io` : 'http://localhost:4321');
const base = process.env.SITE_URL ? '' : (isGithubPages && repo ? `/${repo}` : '');

/**
 * Links naar eigen pagina's in de lopende tekst van /content (bijv. `[Alphacursus](/alphacursus/)`)
 * krijgen de `base` ervoor, net als href() in de code, zodat ze ook onder een submap werken.
 */
function rehypeBaseLinks() {
  const prefix = base.replace(/\/+$/, '');
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const target = node.properties?.href;
      if (prefix && typeof target === 'string' && target.startsWith('/') && !target.startsWith('//')) {
        node.properties.href = `${prefix}${target}`;
      }
    }
    node.children?.forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site,
  base,
  markdown: {
    rehypePlugins: [rehypeBaseLinks],
  },
});
