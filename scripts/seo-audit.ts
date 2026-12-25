import fs from 'node:fs';
import path from 'node:path';
import { SITE_ORIGIN, getAllCanonicalRoutes } from '../src/config/seo.ts';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const REPORT_DIR = path.join(ROOT_DIR, 'seo-reports');
fs.mkdirSync(REPORT_DIR, { recursive: true });

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

const routes = getAllCanonicalRoutes();
const titles = new Map<string, string>();
const descs = new Map<string, string>();
const errors: string[] = [];
const warnings: string[] = [];
let checkedPages = 0;

for (const route of routes) {
  const filePath = route.path === '/'
    ? path.join(DIST_DIR, 'index.html')
    : path.join(DIST_DIR, route.path.replace(/^\/+/, ''), 'index.html');
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing prerendered HTML: ${route.path}`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  checkedPages += 1;

  const titleM = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleM) errors.push(`Missing <title>: ${route.path}`);
  else {
    const t = titleM[1].trim();
    if (titles.has(t)) errors.push(`Duplicate <title> "${t}" on ${titles.get(t)} and ${route.path}`);
    titles.set(t, route.path);
  }

  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descM || !descM[1].trim()) errors.push(`Missing meta description: ${route.path}`);
  else {
    const d = descM[1].trim();
    if (descs.has(d)) warnings.push(`Duplicate description on ${descs.get(d)} and ${route.path}`);
    descs.set(d, route.path);
  }

  const canonM = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const expectedCanon = route.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route.path}`;
  if (!canonM || canonM[1] !== expectedCanon) {
    errors.push(`Canonical mismatch on ${route.path}: got ${canonM?.[1] ?? 'none'}, expected ${expectedCanon}`);
  }

  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) {
    errors.push(`Public route accidentally noindexed: ${route.path}`);
  }

  if (!/<h1[\s>]/i.test(html)) errors.push(`Missing semantic <h1> in prerendered HTML: ${route.path}`);

  const ldM = html.match(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
  if (!ldM) errors.push(`Missing JSON-LD: ${route.path}`);
  else {
    try { JSON.parse(ldM[1]); } catch (e) { errors.push(`Invalid JSON-LD on ${route.path}: ${(e as Error).message}`); }
  }
}

// Verify /pay is noindex and NOT in sitemap
const payHtml = fs.existsSync(path.join(DIST_DIR, 'pay', 'index.html'))
  ? fs.readFileSync(path.join(DIST_DIR, 'pay', 'index.html'), 'utf8')
  : '';
if (!payHtml || !/noindex/i.test(payHtml)) errors.push('/pay must exist and carry noindex');

const sitemap = fs.existsSync(path.join(DIST_DIR, 'sitemap.xml'))
  ? fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8')
  : '';
if (!sitemap) errors.push('Missing dist/sitemap.xml');
if (sitemap.includes('/pay')) errors.push('sitemap.xml must NEVER contain /pay');
if (sitemap.includes('/404')) errors.push('sitemap.xml must NEVER contain /404');

// Verify 404.html exists & is noindex
const notFoundHtml = fs.existsSync(path.join(DIST_DIR, '404.html'))
  ? fs.readFileSync(path.join(DIST_DIR, '404.html'), 'utf8')
  : '';
if (!notFoundHtml || !/noindex/i.test(notFoundHtml)) errors.push('404.html missing or not noindex');

const robots = fs.existsSync(path.join(ROOT_DIR, 'public', 'robots.txt'))
  ? fs.readFileSync(path.join(ROOT_DIR, 'public', 'robots.txt'), 'utf8')
  : '';
if (!robots.includes('Disallow: /pay')) warnings.push('robots.txt should Disallow: /pay');

// Write HTML report
const reportHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><title>Hypebite SEO Audit Report</title>
<style>body{font-family:system-ui,sans-serif;background:#09090b;color:#f4f4f5;max-width:960px;margin:2rem auto;padding:0 1rem}
.card{display:inline-block;background:#141418;border:1px solid #27272a;border-radius:10px;padding:1rem 1.5rem;margin-right:.75rem;margin-bottom:1rem}
.ok{color:#4ade80}.err{color:#f87171}.warn{color:#facc15}ul{line-height:1.6}</style></head>
<body><h1>Hypebite Marketing Site — Automated SEO Audit</h1>
<p>Generated: ${new Date().toISOString()}</p>
<div><div class="card">Pages Checked: <strong>${checkedPages}</strong></div>
<div class="card">Errors: <strong class="${errors.length ? 'err' : 'ok'}">${errors.length}</strong></div>
<div class="card">Warnings: <strong class="${warnings.length ? 'warn' : 'ok'}">${warnings.length}</strong></div></div>
<h2>Errors (${errors.length})</h2><ul>${errors.length ? errors.map((e) => `<li class="err">${e}</li>`).join('') : '<li class="ok">Zero SEO errors detected.</li>'}</ul>
<h2>Warnings (${warnings.length})</h2><ul>${warnings.length ? warnings.map((w) => `<li class="warn">${w}</li>`).join('') : '<li class="ok">Zero warnings.</li>'}</ul>
</body></html>`;
fs.writeFileSync(path.join(REPORT_DIR, 'seo-audit-report.html'), reportHtml, 'utf8');

console.log(`SEO Audit: ${checkedPages} pages checked | ${errors.length} errors | ${warnings.length} warnings`);
if (errors.length) {
  for (const e of errors) console.error('ERROR:', e);
  process.exit(1);
}
if (warnings.length) {
  for (const w of warnings) console.warn('WARN:', w);
}
console.log(`Report written to ${path.join(REPORT_DIR, 'seo-audit-report.html')}`);
