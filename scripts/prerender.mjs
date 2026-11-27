// Post-build prerender: renders every known route to static HTML so crawlers and
// link previews get real content + per-route <head> without running JS.
// The client bundle hydrates the markup (see src/main.tsx).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');
const SITE = 'https://sphereally.com';
const LASTMOD = '2026-11-27';

const { render, routes, preloadAll } = await import(pathToFileURL(serverEntry).href);
await preloadAll();
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('prerender: placeholders missing from dist/index.html');
}

for (const route of routes) {
  const { html, head } = render(route);
  if (!html || !head.includes('<title')) throw new Error(`prerender: empty render for ${route}`);
  const page = template
    .replace('<!--app-head-->', head)
    .replace('<div id="root"></div>', `<div id="root" data-route="${route}">${html}</div>`);
  const outDir = route === '/' ? dist : path.join(dist, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), page);
  // Also /blog.html-style file so hosts that map clean URLs to .html serve it without a slash redirect.
  if (route !== '/') fs.writeFileSync(path.join(dist, `${route.slice(1)}.html`), page);
  console.log(`prerendered ${route}`);
}

// 404 page (served by hosts that support a custom 404.html)
{
  const { html, head } = render('/__not-found__');
  fs.writeFileSync(
    path.join(dist, '404.html'),
    template.replace('<!--app-head-->', head).replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  );
}

const urls = routes
  .map((r) => {
    const loc = r === '/' ? `${SITE}/` : `${SITE}${r}`;
    const priority = r === '/' ? '1.0' : r === '/blog' ? '0.8' : '0.7';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemap);
fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });
console.log(`sitemap.xml: ${routes.length} urls`);
