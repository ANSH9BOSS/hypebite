import fs from 'node:fs';
import path from 'node:path';
import {
  SITE_ORIGIN,
  getAllCanonicalRoutes,
  getSeoForPath,
  injectSeoIntoHtml,
} from '../src/config/seo.ts';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const INDEX_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(INDEX_PATH)) {
  console.error('Error: dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const FALLBACK_NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/minecraft/budget', label: 'Minecraft Hosting' },
  { href: '/games', label: 'All Game Servers' },
  { href: '/discord-bots', label: 'Discord Bot Hosting' },
  { href: '/vps', label: 'VPS Hosting' },
  { href: '/ddos-protection', label: 'DDoS Protection' },
  { href: '/about', label: 'About Us' },
  { href: '/teams', label: 'Our Team' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/sla', label: 'SLA' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-of-service', label: 'Terms of Service' },
  { href: '/billing-policy', label: 'Billing Policy' },
  { href: '/refund-policy', label: 'Refund Policy' },
  { href: '/abuse', label: 'Report Abuse' },
  { href: '/careers', label: 'Join Our Team' },
];

function buildSemanticRootFallback(rawPathname: string): string {
  const seo = getSeoForPath(rawPathname);
  const heading = escapeHtml(
    seo.isHome
      ? 'Hypebite — Minecraft, Game Server & VPS Hosting in India'
      : seo.schemaName || seo.title
  );
  const description = escapeHtml(seo.description);
  const offerHtml =
    seo.serviceOffer && typeof seo.serviceOffer.lowPrice === 'number'
      ? `<p style="margin-top:0.75rem;color:#d9f96e;font-weight:700;">Starting at ₹${seo.serviceOffer.lowPrice} ${escapeHtml(
          seo.serviceOffer.unitText || ''
        )}</p>`
      : '';
  const linksHtml = FALLBACK_NAV_LINKS.map(
    (link) =>
      `<a href="${link.href}" style="color:#a1a1aa;text-decoration:none;font-size:0.875rem;">${escapeHtml(
        link.label
      )}</a>`
  ).join('\n          ');

  return `<div id="root">
      <main style="max-width:72rem;margin:0 auto;padding:6rem 1.5rem 4rem;color:#f8fafc;">
        <h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;line-height:1.1;margin:0;">${heading}</h1>
        <p style="margin-top:1rem;max-width:44rem;color:#a1a1aa;font-size:1.05rem;line-height:1.6;">${description}</p>
        ${offerHtml}
        <nav aria-label="Site links" style="margin-top:2.5rem;display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;">
          ${linksHtml}
        </nav>
      </main>
    </div>`;
}

function renderRouteHtml(html: string, rawPathname: string): string {
  const withSeo = injectSeoIntoHtml(html, rawPathname);
  const fallback = buildSemanticRootFallback(rawPathname);
  return withSeo.replace('<div id="root"></div>', fallback);
}

const baseHtml = fs.readFileSync(INDEX_PATH, 'utf8');
const routes = getAllCanonicalRoutes();
const today = new Date().toISOString().slice(0, 10);

for (const route of routes) {
  const renderedHtml = renderRouteHtml(baseHtml, route.path);
  if (route.path === '/') {
    fs.writeFileSync(INDEX_PATH, renderedHtml, 'utf8');
    continue;
  }

  const relativeDir = route.path.replace(/^\/+/, '');
  const outDir = path.join(DIST_DIR, relativeDir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), renderedHtml, 'utf8');
}

// Write static 404.html with noindex SEO metadata + semantic 404 h1
const notFoundHtml = renderRouteHtml(baseHtml, '/__404__');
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
  `Pre-rendered SEO HTML (with semantic H1 & nav links) for ${routes.length} routes + 404.html and generated sitemap.xml.`
);
