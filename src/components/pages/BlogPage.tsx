import { ArrowLeft, ArrowRight, BookOpen, Check, Clock, Copy, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { pushEvent } from '../../lib/analytics';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { BLOG_ARTICLES, getBlogArticleBySlug } from '../../config/blogArticles';
import { Footer } from '../Footer';
import { Header } from '../Header';

interface BlogPageProps {
  currentPath: string;
  slug?: string | null;
  onNavigate: (path: string) => void;
}

export function BlogPage({ currentPath, slug, onNavigate }: BlogPageProps) {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 250);
  const [category, setCategory] = useState<string>('All');
  const [page, setPage] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    const p = Number(new URLSearchParams(window.location.search).get('page') || 1);
    return Number.isFinite(p) && p >= 1 ? Math.floor(p) : 1;
  });
  const [pageSize, setPageSize] = useState<number>(10);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const article = slug ? getBlogArticleBySlug(slug) : undefined;
  useEffect(() => {
    if (!article) return;
    pushEvent('blog_engaged', {
      action_label: article.slug,
      page_path: `/blog/${article.slug}`,
    });
  }, [article]);
  const categories = ['All', 'Minecraft', 'Discord Bots', 'VPS & Infra', 'Domains & Tools'];
  const filtered = BLOG_ARTICLES.filter((a) => {
    const matchCat = category === 'All' || a.category === category;
    const ql = debouncedQuery.trim().toLowerCase();
    const matchQ = !ql || `${a.title} ${a.description} ${a.category}`.toLowerCase().includes(ql);
    return matchCat && matchQ;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedArticles = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setPage(clamped);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (clamped === 1) url.searchParams.delete('page');
      else url.searchParams.set('page', String(clamped));
      window.history.replaceState({}, '', `${url.pathname}${url.search}`);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Header currentPath={currentPath} onNavigate={onNavigate} onOpenActionModal={() => onNavigate('/minecraft/budget')} />
      <main className="mx-auto max-w-5xl px-5 pb-20 pt-28 space-y-8">
        {slug && article ? (
          <>
            <nav aria-label="Breadcrumb" className="text-xs text-zinc-400">
              <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="hover:text-white">Home</a>
              <span className="mx-2">/</span>
              <a href="/blog" onClick={(e) => { e.preventDefault(); onNavigate('/blog'); }} className="hover:text-white">Blog</a>
              <span className="mx-2">/</span>
              <span className="text-zinc-200">{article.title}</span>
            </nav>

            <a href="/blog" onClick={(e) => { e.preventDefault(); onNavigate('/blog'); }} className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
              <ArrowLeft className="size-3.5" /> All guides
            </a>

            <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-10 space-y-6">
              <header className="space-y-3 border-b border-white/10 pb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                  {article.category}
                </span>
                <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
                  {article.title}
                </h1>
                <p className="text-sm text-zinc-400">{article.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
                  <span>By {article.author}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> {article.readingMinutes} min read</span>
                  <span>Updated {article.updatedAt}</span>
                </div>
              </header>

              <nav aria-label="Table of contents" className="rounded-xl border border-white/10 bg-black/30 p-4 text-xs space-y-1.5">
                <p className="font-semibold uppercase tracking-wider text-zinc-400">On this page</p>
                <ul className="space-y-1 text-zinc-300">
                  {article.sections.map((s, i) => (
                    <li key={i}><a href={`#sec-${i}`} className="hover:underline">{s.heading}</a></li>
                  ))}
                </ul>
              </nav>

              {article.sections.map((s, i) => (
                <section id={`sec-${i}`} key={i} className="space-y-2.5">
                  <h2 className="text-xl font-semibold text-white">{s.heading}</h2>
                  <p className="text-sm leading-relaxed text-zinc-300">{s.body}</p>
                  {s.bullets && (
                    <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-300">
                      {s.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                    </ul>
                  )}
                  {s.code && (
                    <div className="relative rounded-xl border border-white/10 bg-black/50 p-4">
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard?.writeText(s.code || '');
                          pushEvent('copy_clicked', {
                            action_label: `${article.slug}:code_${i}`,
                            page_path: currentPath,
                          });
                          setCopiedIdx(i);
                          setTimeout(() => setCopiedIdx(null), 1500);
                        }}
                        className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/15 px-2 py-1 text-[10px] text-zinc-300 hover:bg-white/10"
                      >
                        {copiedIdx === i ? <><Check className="size-3" /> Copied</> : <><Copy className="size-3" /> Copy</>}
                      </button>
                      <pre className="overflow-x-auto pr-16 font-mono text-xs text-zinc-200"><code>{s.code}</code></pre>
                    </div>
                  )}
                </section>
              ))}

              <div className="border-t border-white/10 pt-6">
                <a
                  href={article.relatedCta.to}
                  onClick={(e) => { e.preventDefault(); onNavigate(article.relatedCta.to); }}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90"
                >
                  {article.relatedCta.label} <ArrowRight className="size-4" />
                </a>
              </div>
            </article>
          </>
        ) : (
          <>
            <header className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                <BookOpen className="size-3.5" /> Guides &amp; Blog
              </span>
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight">
                Hypebite Technical Guides
              </h1>
              <p className="max-w-2xl text-sm text-zinc-400">
                Practical tutorials for Minecraft SMP owners, modded communities, Discord bot developers, and VPS admins in India.
              </p>
            </header>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="pointer-events-none absolute left-3 top-3 size-4 text-zinc-500" />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (page !== 1) goToPage(1);
                  }}
                  placeholder="Search guides…"
                  className="h-10 w-full rounded-xl border border-white/15 bg-white/[0.03] pl-9 pr-3 text-sm text-white placeholder:text-zinc-500"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => { setCategory(cat); goToPage(1); }}
                    className={`rounded-full border px-3 py-1.5 text-xs ${category === cat ? 'border-white/60 bg-white/15 text-white' : 'border-white/10 text-zinc-400 hover:text-white'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pagedArticles.map((a) => (
                <a
                  key={a.slug}
                  href={`/blog/${a.slug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/blog/${a.slug}`); }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/30 space-y-2"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">{a.category} · {a.readingMinutes} min</span>
                  <h2 className="text-base font-semibold text-white">{a.title}</h2>
                  <p className="text-xs text-zinc-400 line-clamp-3">{a.description}</p>
                </a>
              ))}
            </div>

            {filtered.length === 0 ? (
              <p className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-zinc-400">
                No guides matched &ldquo;{debouncedQuery}&rdquo;. Try another keyword or category.
              </p>
            ) : (
              <nav aria-label="Blog pagination" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-zinc-400">
                <div className="flex items-center gap-3">
                  <span className="tabular-nums">
                    {(safePage - 1) * pageSize + 1}–{Math.min(filtered.length, safePage * pageSize)} of {filtered.length} guides
                  </span>
                  <select
                    aria-label="Guides per page"
                    value={pageSize}
                    onChange={(e) => { setPageSize(Number(e.target.value)); goToPage(1); }}
                    className="h-7 rounded-lg border border-white/15 bg-black/50 px-2 text-xs text-white"
                  >
                    {[10, 20, 50, 100].map((n) => (
                      <option key={n} value={n}>{n} / page</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={safePage > 1 ? `/blog${safePage - 1 > 1 ? `?page=${safePage - 1}` : ''}` : '/blog'}
                    rel="prev"
                    aria-disabled={safePage <= 1}
                    onClick={(e) => { e.preventDefault(); if (safePage > 1) goToPage(safePage - 1); }}
                    className={`rounded-lg border px-3 py-1.5 font-medium ${safePage <= 1 ? 'pointer-events-none border-white/10 text-zinc-600' : 'border-white/20 text-white hover:bg-white/10'}`}
                  >
                    Prev
                  </a>
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
                    <a
                      key={p}
                      href={p === 1 ? '/blog' : `/blog?page=${p}`}
                      aria-current={p === safePage ? 'page' : undefined}
                      onClick={(e) => { e.preventDefault(); goToPage(p); }}
                      className={`rounded-lg border px-2.5 py-1.5 font-medium tabular-nums ${p === safePage ? 'border-white bg-white text-black' : 'border-white/15 text-zinc-300 hover:bg-white/10'}`}
                    >
                      {p}
                    </a>
                  ))}
                  <a
                    href={safePage < totalPages ? `/blog?page=${safePage + 1}` : `/blog?page=${totalPages}`}
                    rel="next"
                    aria-disabled={safePage >= totalPages}
                    onClick={(e) => { e.preventDefault(); if (safePage < totalPages) goToPage(safePage + 1); }}
                    className={`rounded-lg border px-3 py-1.5 font-medium ${safePage >= totalPages ? 'pointer-events-none border-white/10 text-zinc-600' : 'border-white/20 text-white hover:bg-white/10'}`}
                  >
                    Next
                  </a>
                </div>
              </nav>
            )}
          </>
        )}
      </main>
      <Footer reducedMotion={false} onSelectService={(id) => onNavigate(id === 'discord-bots' ? '/discord-bots' : id === 'vps' ? '/vps' : '/minecraft-hosting')} onContactSupport={() => onNavigate('/contact')} onNavigate={onNavigate} />
    </div>
  );
}
