import fs from 'node:fs';
import path from 'node:path';
import {
  SITE_ORIGIN,
  getAllCanonicalRoutes,
  injectSeoIntoHtml,
} from '../src/config/seo.ts';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const INDEX_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(INDEX_PATH)) {
  console.error('Error: dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(INDEX_PATH, 'utf8');
const routes = getAllCanonicalRoutes();
const today = new Date().toISOString().slice(0, 10);

for (const route of routes) {
  const renderedHtml = injectSeoIntoHtml(baseHtml, route.path);
  if (route.path === '/') {
    fs.writeFileSync(INDEX_PATH, renderedHtml, 'utf8');
    continue;
  }

  const relativeDir = route.path.replace(/^\/+/, '');
  const outDir = path.join(DIST_DIR, relativeDir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), renderedHtml, 'utf8');
}

// Write static 404.html with noindex SEO metadata
const notFoundHtml = injectSeoIntoHtml(baseHtml, '/__404__');
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

// Auto-generate sitemap.xml from the single source of truth
const sitemapEntries = routes
  .map((route) => {
    const loc =
      route.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route.path}`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(ROOT_DIR, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

console.log(
  `Pre-rendered SEO HTML for ${routes.length} routes + 404.html and generated sitemap.xml.`
);
