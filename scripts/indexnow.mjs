import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const STATE_PATH = path.join(ROOT_DIR, '.indexnow-state.json');

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const INDEXNOW_KEY = (process.env.INDEXNOW_KEY || 'fd9796d042dd428c8e952fa2e0bf512a').trim();
const PROBE_URL = process.env.INDEXNOW_CANONICAL_PROBE || 'https://hypebite.host/';
const EXCLUDED_PATHS = new Set(['/pay', '/404', '/__404__']);
const MAX_BATCH_SIZE = 10_000;
const MAX_RETRIES = 3;

const modeArg = process.argv.find((a) => a.startsWith('--mode='));
const MODE = (modeArg ? modeArg.split('=')[1] : 'status').toLowerCase();

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function isPreviewOrLocalHost(hostname) {
  const h = hostname.toLowerCase();
  return (
    h === 'localhost' ||
    h === '127.0.0.1' ||
    h.endsWith('.vercel.app') ||
    h.endsWith('.local') ||
    h.startsWith('billing.') ||
    h.startsWith('panel.') ||
    h.startsWith('status.')
  );
}

function isAllowedPublicPath(pathname) {
  if (!pathname || !pathname.startsWith('/')) return false;
  if (EXCLUDED_PATHS.has(pathname)) return false;
  if (pathname.startsWith('/api/')) return false;
  if (pathname.startsWith('/pay/') || pathname === '/pay') return false;
  if (pathname.startsWith('/admin') || pathname.startsWith('/dashboard') || pathname.startsWith('/auth')) return false;
  return true;
}

async function resolveCanonicalHost() {
  const override = process.env.INDEXNOW_HOST?.trim();
  if (override) {
    if (isPreviewOrLocalHost(override)) {
      throw new Error(`Refusing preview/non-marketing host: ${override}`);
    }
    return override.toLowerCase();
  }
  const res = await fetch(PROBE_URL, {
    method: 'GET',
    redirect: 'follow',
    signal: AbortSignal.timeout(10_000),
    headers: { 'User-Agent': 'HypebiteIndexNow/1.0' },
  });
  const finalUrl = new URL(res.url);
  if (finalUrl.protocol !== 'https:' || isPreviewOrLocalHost(finalUrl.hostname)) {
    throw new Error(`Unexpected canonical host resolved: ${finalUrl.toString()}`);
  }
  return finalUrl.hostname.toLowerCase();
}

async function verifyKeyFile(host) {
  const keyLocation = `https://${host}/${INDEXNOW_KEY}.txt`;
  const res = await fetch(keyLocation, {
    method: 'GET',
    redirect: 'manual',
    signal: AbortSignal.timeout(10_000),
    headers: { 'User-Agent': 'HypebiteIndexNow/1.0' },
  });
  const body = (await res.text()).trim();
  const contentType = res.headers.get('content-type') || '';
  if (res.status !== 200) {
    throw new Error(`Key file check failed (${res.status}) at ${keyLocation}`);
  }
  if (body !== INDEXNOW_KEY) {
    throw new Error(`Key file mismatch at ${keyLocation} (length=${body.length})`);
  }
  return { keyLocation, status: res.status, contentType };
}

function readSitemapUrls(canonicalHost) {
  const distMap = path.join(DIST_DIR, 'sitemap.xml');
  const pubMap = path.join(PUBLIC_DIR, 'sitemap.xml');
  const sitemapPath = fs.existsSync(distMap) ? distMap : pubMap;
  if (!fs.existsSync(sitemapPath)) {
    throw new Error('sitemap.xml not found in dist/ or public/. Run npm run build first.');
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  const unique = new Map();
  for (const m of matches) {
    const raw = m[1].trim();
    let parsed;
    try {
      parsed = new URL(raw);
    } catch {
      continue;
    }
    const cleanPath = parsed.pathname === '/' ? '/' : parsed.pathname.replace(/\/+$/, '');
    if (!isAllowedPublicPath(cleanPath)) continue;
    const finalUrl = `https://${canonicalHost}${cleanPath}`;
    unique.set(finalUrl, cleanPath);
  }
  return { sitemapPath, entries: [...unique.entries()].map(([url, pathname]) => ({ url, pathname })) };
}

function computeRouteHash(pathname) {
  const rel = pathname === '/' ? 'index.html' : path.join(pathname.replace(/^\/+/, ''), 'index.html');
  const filePath = path.join(DIST_DIR, rel);
  if (!fs.existsSync(filePath)) return null;
  const html = fs.readFileSync(filePath, 'utf8')
    .replace(/\s+/g, ' ')
    .replace(/"dateModified":"[^"]*"/g, '"dateModified":""')
    .trim();
  return crypto.createHash('sha256').update(html).digest('hex');
}

function loadState() {
  if (!fs.existsSync(STATE_PATH)) {
    return { lastHost: null, lastSubmittedAt: null, lastHttpStatus: null, lastSubmittedCount: 0, hashes: {} };
  }
  try {
    return JSON.parse(fs.readFileSync(STATE_PATH, 'utf8'));
  } catch {
    return { lastHost: null, lastSubmittedAt: null, lastHttpStatus: null, lastSubmittedCount: 0, hashes: {} };
  }
}

function saveState(state) {
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + '\n', 'utf8');
}

function computeDiff(entries, prevHashes) {
  const currentHashes = {};
  const added = [];
  const modified = [];
  const unchanged = [];
  const deleted = [];

  const currentUrlSet = new Set();
  for (const { url, pathname } of entries) {
    currentUrlSet.add(url);
    const hash = computeRouteHash(pathname) || crypto.createHash('sha256').update(url).digest('hex');
    currentHashes[url] = hash;
    if (!(url in prevHashes)) {
      added.push(url);
    } else if (prevHashes[url] !== hash) {
      modified.push(url);
    } else {
      unchanged.push(url);
    }
  }
  for (const oldUrl of Object.keys(prevHashes || {})) {
    if (!currentUrlSet.has(oldUrl)) {
      deleted.push(oldUrl);
    }
  }
  return { currentHashes, added, modified, unchanged, deleted, changed: [...added, ...modified, ...deleted] };
}

function describeStatus(code) {
  switch (code) {
    case 200: return '200 OK — Submission received and validated.';
    case 202: return '202 Accepted — Received; key verification pending.';
    case 400: return '400 Bad Request — Invalid request format.';
    case 403: return '403 Forbidden — Invalid key or key file mismatch.';
    case 422: return '422 Unprocessable Entity — Host or URL list mismatch.';
    case 429: return '429 Too Many Requests — Rate limited by IndexNow.';
    default: return `${code} — ${code >= 500 ? 'Temporary server error.' : 'Unexpected response.'}`;
  }
}

async function submitBatch(host, keyLocation, urlList) {
  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList,
  };
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(INDEXNOW_ENDPOINT, {
        method: 'POST',
        signal: AbortSignal.timeout(15_000),
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'User-Agent': 'HypebiteIndexNow/1.0',
        },
        body: JSON.stringify(payload),
      });
      const text = await res.text().catch(() => '');
      console.log(`[indexnow] Attempt ${attempt}/${MAX_RETRIES}: ${describeStatus(res.status)}${text ? ` (${text.slice(0, 200)})` : ''}`);
      if (res.status === 200 || res.status === 202) {
        return { ok: true, status: res.status };
      }
      if (res.status === 400 || res.status === 403 || res.status === 422) {
        return { ok: false, status: res.status };
      }
      if (res.status === 429 || res.status >= 500) {
        if (attempt < MAX_RETRIES) {
          const delayMs = 2000 * Math.pow(2, attempt - 1);
          console.log(`[indexnow] Retrying in ${delayMs}ms...`);
          await sleep(delayMs);
          continue;
        }
        return { ok: false, status: res.status };
      }
      return { ok: false, status: res.status };
    } catch (err) {
      console.error(`[indexnow] Network error on attempt ${attempt}/${MAX_RETRIES}: ${err.message}`);
      if (attempt < MAX_RETRIES) {
        const delayMs = 2000 * Math.pow(2, attempt - 1);
        await sleep(delayMs);
        continue;
      }
      return { ok: false, status: 0 };
    }
  }
  return { ok: false, status: 0 };
}

async function main() {
  if (process.env.VERCEL_ENV === 'preview') {
    console.log('[indexnow] Skipping on preview deployment (VERCEL_ENV=preview).');
    return;
  }

  const host = await resolveCanonicalHost();
  const state = loadState();
  const { sitemapPath, entries } = readSitemapUrls(host);
  const diff = computeDiff(entries, state.hashes || {});

  if (MODE === 'status') {
    console.log(JSON.stringify({
      canonicalHost: host,
      keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`,
      sitemapPath: path.relative(ROOT_DIR, sitemapPath),
      totalUrls: entries.length,
      added: diff.added.length,
      modified: diff.modified.length,
      deleted: diff.deleted.length,
      unchanged: diff.unchanged.length,
      lastSubmittedAt: state.lastSubmittedAt,
      lastHttpStatus: state.lastHttpStatus,
      lastSubmittedCount: state.lastSubmittedCount,
    }, null, 2));
    return;
  }

  if (MODE === 'verify') {
    const check = await verifyKeyFile(host);
    console.log(`[indexnow] VERIFIED key file: ${check.keyLocation} (HTTP ${check.status}, Content-Type: ${check.contentType})`);
    console.log(`[indexnow] Canonical host confirmed: ${host} (${entries.length} valid sitemap URLs)`);
    return;
  }

  const targetUrls = MODE === 'submit' ? entries.map((e) => e.url) : diff.changed;

  if (MODE === 'dry-run') {
    console.log(JSON.stringify({
      mode: 'dry-run',
      host,
      key: INDEXNOW_KEY,
      keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`,
      sitemapUrls: entries.length,
      wouldSubmitChanged: diff.changed.length,
      added: diff.added.length,
      modified: diff.modified.length,
      deleted: diff.deleted.length,
      sampleUrls: (diff.changed.length ? diff.changed : entries.map((e) => e.url)).slice(0, 10),
    }, null, 2));
    return;
  }

  if (MODE !== 'submit' && MODE !== 'changed') {
    throw new Error(`Unknown mode "${MODE}". Use verify | submit | changed | status | dry-run.`);
  }

  if (targetUrls.length === 0) {
    console.log('[indexnow] No new, modified, or deleted URLs detected. Skipping submission.');
    return;
  }

  const check = await verifyKeyFile(host);
  console.log(`[indexnow] Key verified at ${check.keyLocation} (HTTP ${check.status}). Submitting ${targetUrls.length} URL(s)...`);

  let lastStatus = 0;
  let allOk = true;
  for (let i = 0; i < targetUrls.length; i += MAX_BATCH_SIZE) {
    const batch = targetUrls.slice(i, i + MAX_BATCH_SIZE);
    const res = await submitBatch(host, check.keyLocation, batch);
    lastStatus = res.status;
    if (!res.ok) {
      allOk = false;
      break;
    }
  }

  if (!allOk) {
    console.error(`[indexnow] Submission failed (last HTTP status: ${lastStatus}). State NOT updated.`);
    process.exit(1);
  }

  saveState({
    lastHost: host,
    lastSubmittedAt: new Date().toISOString(),
    lastHttpStatus: lastStatus,
    lastSubmittedCount: targetUrls.length,
    hashes: diff.currentHashes,
  });
  console.log(`[indexnow] Done! Submitted ${targetUrls.length} URL(s) (HTTP ${lastStatus}). Persistent state updated.`);
}

main().catch((err) => {
  console.error(`[indexnow] ERROR: ${err.message}`);
  process.exit(1);
});
