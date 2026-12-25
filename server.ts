import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { getAliasRedirect, injectSeoIntoHtml, isKnownSeoPath } from './src/config/seo.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TRUSTPILOT_ENTRY_URL = 'https://trustpilot.hypebite.host/';
const ALLOWED_HOSTS = new Set([
  'trustpilot.hypebite.host',
  'trustpilot.com',
  'www.trustpilot.com',
]);
const CACHE_TTL_MS = 5 * 60 * 1000;
const REFRESH_COOLDOWN_MS = 10_000;
const MAX_REDIRECTS = 5;
const FETCH_TIMEOUT_MS = 8000;
const MAX_HTML_BYTES = 2 * 1024 * 1024;

export interface TrustpilotReviewItem {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  publishedAt: string | null;
  reviewUrl: string;
}

export interface TrustpilotApiResponse {
  status: 'ok' | 'unavailable';
  profileUrl: string;
  ratingLabel: string | null;
  trustScore: number | null;
  totalReviews: number | null;
  reviews: TrustpilotReviewItem[];
  fetchedAt: string;
}

let cachedResponse: {
  fetchedAtMs: number;
  expiresAt: number;
  payload: TrustpilotApiResponse;
} | null = null;
let inFlightFetch: Promise<TrustpilotApiResponse> | null = null;

function isAllowedTrustpilotUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    const host = parsed.hostname.toLowerCase();
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(':')) {
      return null;
    }
    if (ALLOWED_HOSTS.has(host) || host.endsWith('.trustpilot.com')) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

async function readBoundedText(
  response: Response,
  maxBytes: number
): Promise<string> {
  if (!response.body) {
    const text = await response.text();
    return text.slice(0, maxBytes);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let totalBytes = 0;
  let result = '';

  try {
    while (totalBytes < maxBytes) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;

      const remaining = maxBytes - totalBytes;
      const chunk =
        value.byteLength > remaining ? value.subarray(0, remaining) : value;
      totalBytes += chunk.byteLength;
      result += decoder.decode(chunk, { stream: true });

      if (totalBytes >= maxBytes) {
        await reader.cancel().catch(() => {});
        break;
      }
    }
    result += decoder.decode();
  } finally {
    reader.releaseLock();
  }

  return result;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/\s+/g, ' ')
    .trim();
}

function getRatingLabel(score: number | null): string | null {
  if (score === null || Number.isNaN(score)) return null;
  if (score >= 4.3) return 'Excellent';
  if (score >= 3.8) return 'Great';
  if (score >= 2.8) return 'Average';
  if (score >= 1.8) return 'Poor';
  return 'Bad';
}

async function fetchAllowlistedHtml(
  initialUrl: string
): Promise<{ finalUrl: string; html: string } | null> {
  let currentUrl = initialUrl;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const safeUrl = isAllowedTrustpilotUrl(currentUrl);
    if (!safeUrl) return null;

    const response = await fetch(safeUrl.toString(), {
      method: 'GET',
      redirect: 'manual',
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; HypebiteReviewsFetcher/1.0; +https://trustpilot.hypebite.host/)',
        Accept: 'text/html,application/xhtml+xml',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });

    if (
      response.status >= 300 &&
      response.status < 400 &&
      response.headers.get('location')
    ) {
      const nextLocation = response.headers.get('location')!;
      currentUrl = new URL(nextLocation, safeUrl).toString();
      continue;
    }

    if (!response.ok) return null;

    const contentLength = Number(response.headers.get('content-length') || 0);
    if (contentLength > MAX_HTML_BYTES) return null;

    const html = await readBoundedText(response, MAX_HTML_BYTES);
    return { finalUrl: safeUrl.toString(), html };
  }

  return null;
}

function parseFromNextData(
  html: string,
  profileUrl: string
): Omit<TrustpilotApiResponse, 'status' | 'fetchedAt'> | null {
  const match = html.match(
    /<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i
  );
  if (!match?.[1]) return null;

  try {
    const parsed = JSON.parse(match[1]) as {
      props?: {
        pageProps?: {
          businessUnit?: {
            trustScore?: number;
            numberOfReviews?: number;
            displayName?: string;
          };
          reviews?: Array<{
            id?: string;
            rating?: number;
            title?: string;
            text?: string;
            dates?: { publishedDate?: string };
            consumer?: { displayName?: string };
          }>;
        };
      };
    };

    const pageProps = parsed?.props?.pageProps;
    if (!pageProps) return null;

    const bu = pageProps.businessUnit;
    const rawReviews = Array.isArray(pageProps.reviews) ? pageProps.reviews : [];

    const reviews: TrustpilotReviewItem[] = rawReviews
      .slice(0, 12)
      .map((rev, idx) => {
        const cleanId =
          typeof rev.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(rev.id)
            ? rev.id
            : `tp-${idx}`;
        const safeReviewUrl =
          typeof rev.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(rev.id)
            ? `https://www.trustpilot.com/reviews/${rev.id}`
            : profileUrl;
        return {
          id: cleanId,
          author: decodeHtmlEntities(rev.consumer?.displayName || 'Customer'),
          rating: Math.max(1, Math.min(5, Math.round(Number(rev.rating) || 5))),
          title: decodeHtmlEntities(rev.title || 'Verified Review'),
          body: decodeHtmlEntities(rev.text || ''),
          publishedAt:
            typeof rev.dates?.publishedDate === 'string'
              ? rev.dates.publishedDate
              : null,
          reviewUrl: isAllowedTrustpilotUrl(safeReviewUrl)
            ? safeReviewUrl
            : TRUSTPILOT_ENTRY_URL,
        };
      })
      .filter((r) => r.body.length > 0 || r.title.length > 0);

    const trustScore =
      typeof bu?.trustScore === 'number' && Number.isFinite(bu.trustScore)
        ? bu.trustScore
        : null;
    const totalReviews =
      typeof bu?.numberOfReviews === 'number' &&
      Number.isFinite(bu.numberOfReviews)
        ? bu.numberOfReviews
        : reviews.length > 0
          ? reviews.length
          : null;

    if (reviews.length === 0 && totalReviews === null) return null;

    return {
      profileUrl,
      ratingLabel: getRatingLabel(trustScore),
      trustScore,
      totalReviews,
      reviews,
    };
  } catch {
    return null;
  }
}

function parseFromJsonLd(
  html: string,
  profileUrl: string
): Omit<TrustpilotApiResponse, 'status' | 'fetchedAt'> | null {
  const regex =
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let trustScore: number | null = null;
  let totalReviews: number | null = null;
  const reviews: TrustpilotReviewItem[] = [];

  let match: RegExpExecArray | null;
  while ((match = regex.exec(html)) !== null) {
    try {
      const json = JSON.parse(match[1]);
      const nodes: Array<Record<string, unknown>> = Array.isArray(json)
        ? json
        : Array.isArray(json?.['@graph'])
          ? json['@graph']
          : [json];

      for (const node of nodes) {
        if (!node || typeof node !== 'object') continue;
        const agg = node.aggregateRating as Record<string, unknown> | undefined;
        if (agg) {
          const val = Number(agg.ratingValue);
          const count = Number(agg.reviewCount);
          if (Number.isFinite(val)) trustScore = val;
          if (Number.isFinite(count)) totalReviews = count;
        }
        if (node['@type'] === 'Review') {
          const authorObj = node.author as Record<string, unknown> | undefined;
          const ratingObj = node.reviewRating as
            | Record<string, unknown>
            | undefined;
          const body = decodeHtmlEntities(String(node.reviewBody || ''));
          const title = decodeHtmlEntities(String(node.headline || 'Review'));
          if (body || title) {
            reviews.push({
              id: `ld-${reviews.length}`,
              author: decodeHtmlEntities(String(authorObj?.name || 'Customer')),
              rating: Math.max(
                1,
                Math.min(5, Math.round(Number(ratingObj?.ratingValue) || 5))
              ),
              title,
              body,
              publishedAt:
                typeof node.datePublished === 'string'
                  ? node.datePublished
                  : null,
              reviewUrl: profileUrl,
            });
          }
        }
      }
    } catch {
    }
  }

  if (reviews.length === 0 && totalReviews === null) return null;

  return {
    profileUrl,
    ratingLabel: getRatingLabel(trustScore),
    trustScore,
    totalReviews,
    reviews: reviews.slice(0, 12),
  };
}

async function fetchLatestTrustpilotData(
  forceRefresh = false
): Promise<TrustpilotApiResponse> {
  const now = Date.now();
  if (cachedResponse) {
    const withinCooldown = now - cachedResponse.fetchedAtMs < REFRESH_COOLDOWN_MS;
    if ((!forceRefresh && cachedResponse.expiresAt > now) || withinCooldown) {
      return cachedResponse.payload;
    }
  }

  if (inFlightFetch) {
    return inFlightFetch;
  }

  inFlightFetch = (async () => {
    const fetchedAt = new Date().toISOString();

    try {
      const result = await fetchAllowlistedHtml(TRUSTPILOT_ENTRY_URL);
      if (result) {
        const parsed =
          parseFromNextData(result.html, TRUSTPILOT_ENTRY_URL) ??
          parseFromJsonLd(result.html, TRUSTPILOT_ENTRY_URL);

        if (parsed) {
          const payload: TrustpilotApiResponse = {
            status: 'ok',
            ...parsed,
            fetchedAt,
          };
          cachedResponse = {
            fetchedAtMs: Date.now(),
            expiresAt: Date.now() + CACHE_TTL_MS,
            payload,
          };
          return payload;
        }
      }
    } catch {
    }

    const unavailable: TrustpilotApiResponse = {
      status: 'unavailable',
      profileUrl: TRUSTPILOT_ENTRY_URL,
      ratingLabel: null,
      trustScore: null,
      totalReviews: null,
      reviews: [],
      fetchedAt,
    };
    cachedResponse = {
      fetchedAtMs: Date.now(),
      expiresAt: Date.now() + 60_000,
      payload: unavailable,
    };
    return unavailable;
  })();

  try {
    return await inFlightFetch;
  } finally {
    inFlightFetch = null;
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.path.startsWith('/assets/optimized/')) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
    next();
  });

  app.get('/api/trustpilot', async (req, res) => {
    const forceRefresh = req.query.refresh === '1';
    const data = await fetchLatestTrustpilotData(forceRefresh);
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.json(data);
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    app.use(
      express.static(path.resolve(__dirname, 'public'), {
        index: false,
        fallthrough: true,
        setHeaders(res, filePath) {
          if (filePath.endsWith('.webmanifest')) {
            res.setHeader('Content-Type', 'application/manifest+json');
          }
          if (
            filePath.endsWith('.ico') ||
            filePath.endsWith('.svg') ||
            filePath.endsWith('.png')
          ) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const rawTemplate = await fs.promises.readFile(indexPath, 'utf-8');
        const seoInjected = injectSeoIntoHtml(rawTemplate, req.path);
        const transformed = await vite.transformIndexHtml(
          req.originalUrl,
          seoInjected
        );
        res
          .status(200)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .send(transformed);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexFile = path.resolve(distDir, 'index.html');
    const cachedDistIndexHtml = fs.existsSync(distIndexFile)
      ? fs.readFileSync(distIndexFile, 'utf-8')
      : null;

    app.use(
      express.static(distDir, {
        index: false,
        redirect: false,
        setHeaders(res, filePath) {
          if (filePath.endsWith('.webmanifest')) {
            res.setHeader('Content-Type', 'application/manifest+json');
          }
          if (
            /[/\\]og-[^/\\]+\.png$/.test(filePath) ||
            /[/\\](favicon|apple-touch-icon|android-chrome)/.test(filePath)
          ) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );

    app.get('*', (req, res) => {
      const aliasTarget = getAliasRedirect(req.path);
      if (aliasTarget && aliasTarget !== req.path) {
        res.redirect(301, aliasTarget);
        return;
      }
      const dist404File = path.resolve(distDir, '404.html');
      const isKnown = isKnownSeoPath(req.path);
      if (!isKnown && fs.existsSync(dist404File)) {
        res
          .status(404)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .sendFile(dist404File);
        return;
      }
      const routeHtmlFile = path.resolve(distDir, req.path.replace(/^\/+/, ''), 'index.html');
      if (isKnown && fs.existsSync(routeHtmlFile)) {
        res
          .status(200)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .sendFile(routeHtmlFile);
        return;
      }
      const template =
        cachedDistIndexHtml ??
        (fs.existsSync(distIndexFile)
          ? fs.readFileSync(distIndexFile, 'utf-8')
          : null);
      if (template) {
        const html = injectSeoIntoHtml(template, isKnown ? req.path : '/__404__');
        res
          .status(isKnown ? 200 : 404)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .send(html);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Hypebite server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
