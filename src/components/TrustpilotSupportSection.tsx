import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  RefreshCw,
  Zap,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';

export interface TrustpilotReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  publishedAt: string | null;
  reviewUrl: string;
}

interface TrustpilotPayload {
  status: 'ok' | 'unavailable';
  profileUrl: string;
  ratingLabel: string | null;
  trustScore: number | null;
  totalReviews: number | null;
  reviews: TrustpilotReview[];
  fetchedAt: string;
}

export interface TrustpilotSupportSectionProps {
  reducedMotion: boolean;
  onContactSupport: () => void;
}

const TRUSTPILOT_URL = 'https://trustpilot.hypebite.host/';
const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const TILT_SPRING = { stiffness: 260, damping: 22, mass: 0.55 };

function TrustpilotStarBox({
  filled = true,
  size = 'sm',
}: {
  filled?: boolean;
  size?: 'sm' | 'md';
}) {
  const dim = size === 'md' ? 'h-6 w-6' : 'h-[18px] w-[18px]';
  const iconDim = size === 'md' ? 14 : 11;

  return (
    <span
      className={`inline-flex ${dim} items-center justify-center rounded-[2px]`}
      style={{ backgroundColor: filled ? '#00b67a' : '#2c2f3b' }}
      aria-hidden="true"
    >
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 24 24"
        fill="#ffffff"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2.2l2.92 6.08 6.68.92-4.86 4.68 1.18 6.62L12 17.32 6.08 20.5l1.18-6.62-4.86-4.68 6.68-.92L12 2.2z" />
      </svg>
    </span>
  );
}

function formatRelativeDate(iso: string | null): string {
  if (!iso) return 'Verified review';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Verified review';

  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 3600) {
    const mins = Math.max(1, Math.floor(diffSec / 60));
    return `${mins} ${mins === 1 ? 'minute' : 'minutes'} ago`;
  }
  if (diffSec < 86400) {
    const hrs = Math.floor(diffSec / 3600);
    return `${hrs} ${hrs === 1 ? 'hour' : 'hours'} ago`;
  }
  const days = Math.floor(diffSec / 86400);
  if (days < 30) {
    return `${days} ${days === 1 ? 'day' : 'days'} ago`;
  }
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === 'trustpilot.hypebite.host' ||
      host === 'trustpilot.com' ||
      host.endsWith('.trustpilot.com')
    );
  } catch {
    return false;
  }
}

interface SupportCardProps {
  icon: 'clock' | 'bolt';
  title: string;
  description: string;
  index: number;
  reducedMotion: boolean;
  onAction?: () => void;
}

function SupportCard({
  icon,
  title,
  description,
  index,
  reducedMotion,
  onAction,
}: SupportCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawMouseX = useMotionValue(180);
  const rawMouseY = useMotionValue(70);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const mouseX = useSpring(rawMouseX, { stiffness: 320, damping: 28 });
  const mouseY = useSpring(rawMouseY, { stiffness: 320, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(245, 184, 46, 0.16) 0%, transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    rawMouseX.set(px);
    rawMouseY.set(py);

    const normX = (px / rect.width - 0.5) * 2;
    const normY = (py / rect.height - 0.5) * 2;
    rawRotateY.set(normX * 6);
    rawRotateX.set(-normY * 5.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 36, scale: 0.94, rotateX: 12 }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        reducedMotion
          ? { duration: 0.16 }
          : {
              type: 'spring',
              stiffness: 220,
              damping: 20,
              delay: 0.12 + index * 0.12,
            }
      }
      style={{ perspective: 950 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onClick={onAction}
        role={onAction ? 'button' : undefined}
        tabIndex={onAction ? 0 : undefined}
        onKeyDown={
          onAction
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onAction();
                }
              }
            : undefined
        }
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={reducedMotion ? undefined : { y: isHovered ? -6 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        className={`accent-focus-ring group relative flex h-full flex-col rounded-[12px] border border-white/[0.08] border-t-2 border-t-[#f5b82e] bg-[#181924] px-6 pb-6 pt-9 text-left transition-[border-color,box-shadow] duration-300 ease-out will-change-transform hover:border-[#f5b82e]/45 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.85)] ${
          onAction ? 'cursor-pointer' : ''
        }`}
      >
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[11px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: spotlight }}
          />
        )}

        <motion.div
          style={{ transform: 'translateZ(30px)' }}
          animate={
            reducedMotion
              ? undefined
              : isHovered
                ? icon === 'clock'
                  ? { y: -4, scale: 1.14, rotate: 20 }
                  : { y: -5, scale: 1.18, rotate: [0, -10, 8, 0] }
                : { y: 0, scale: 1, rotate: 0 }
          }
          transition={{
            y: { type: 'spring', stiffness: 360, damping: 18 },
            scale: { type: 'spring', stiffness: 360, damping: 18 },
            rotate: { duration: 0.45, ease: 'easeInOut' },
          }}
          className="pointer-events-none absolute -top-5 left-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#f5b82e] text-[#140e02] shadow-[0_10px_22px_-6px_rgba(245,184,46,0.55)]"
        >
          {icon === 'clock' ? (
            <Clock className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <Zap
              className="h-5 w-5 fill-[#140e02] stroke-[#140e02] stroke-[2]"
              aria-hidden="true"
            />
          )}
        </motion.div>

        <h3
          style={{ transform: 'translateZ(16px)' }}
          className="font-display relative z-10 text-[19px] font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#fef3c7]"
        >
          {title}
        </h3>

        <p
          style={{ transform: 'translateZ(12px)' }}
          className="relative z-10 mt-2 text-[14px] leading-[1.6] text-[#9c9fb1]"
        >
          {description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function TrustpilotSupportSection({
  reducedMotion,
  onContactSupport,
}: TrustpilotSupportSectionProps) {
  const [data, setData] = useState<TrustpilotPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pageOffset, setPageOffset] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1200) setVisibleCount(4);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();
    window.addEventListener('resize', updateCount, { passive: true });
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const fetchReviews = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) setIsRefreshing(true);
    else setIsLoading(true);

    try {
      const endpoint = forceRefresh
        ? '/api/trustpilot?refresh=1'
        : '/api/trustpilot';
      const res = await fetch(endpoint, {
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('Request failed');
      const json = (await res.json()) as TrustpilotPayload;
      setData(json);
      setPageOffset(0);
    } catch {
      setData({
        status: 'unavailable',
        profileUrl: TRUSTPILOT_URL,
        ratingLabel: null,
        trustScore: null,
        totalReviews: null,
        reviews: [],
        fetchedAt: new Date().toISOString(),
      });
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews(false);
  }, [fetchReviews]);

  const reviews = data?.reviews ?? [];
  const hasLiveReviews = data?.status === 'ok' && reviews.length > 0;
  const maxOffset = Math.max(0, reviews.length - visibleCount);
  const clampedOffset = Math.min(pageOffset, maxOffset);
  const visibleReviews = reviews.slice(
    clampedOffset,
    clampedOffset + visibleCount
  );

  const handlePrev = () => {
    setPageOffset((prev) => (prev <= 0 ? maxOffset : prev - 1));
  };

  const handleNext = () => {
    setPageOffset((prev) => (prev >= maxOffset ? 0 : prev + 1));
  };

  const safeProfileUrl =
    data?.profileUrl && isSafeHttpsUrl(data.profileUrl)
      ? data.profileUrl
      : TRUSTPILOT_URL;

  const formattedCount =
    data?.totalReviews && data.totalReviews > 0
      ? data.totalReviews.toLocaleString('en-US')
      : null;

  return (
    <section
      id="reviews-and-support"
      aria-labelledby="reviews-heading"
      className="relative z-20 overflow-hidden border-t border-white/[0.05] bg-[#0b0c0f] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80"
        style={{
          background:
            'radial-gradient(45% 58% at 50% 0%, rgba(0, 182, 122, 0.08) 0%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <motion.h2
            id="reviews-heading"
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.98 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reducedMotion ? 0.16 : 0.52,
              ease: REVEAL_EASE,
            }}
            className="font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold tracking-tight text-white [text-wrap:balance]"
          >
            Backed By{' '}
            <span className="text-[#f5b82e]">
              {formattedCount
                ? `${formattedCount} Positive Reviews`
                : 'Verified Trustpilot Reviews'}
            </span>
          </motion.h2>
        </div>

        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0.18 : 0.55,
            delay: 0.08,
            ease: REVEAL_EASE,
          }}
          className="mt-12 flex flex-col items-stretch gap-6 lg:flex-row lg:items-center lg:gap-5"
        >
          <a
            href={safeProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-focus-ring group flex shrink-0 flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-[#141620]/70 px-6 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#00b67a]/45 hover:bg-[#171a26] lg:w-[210px]"
          >
            <span className="font-display text-xl font-bold text-white">
              {data?.ratingLabel ?? 'Trustpilot'}
            </span>

            <div
              className="mt-2.5 flex items-center gap-1"
              aria-label={
                data?.trustScore
                  ? `TrustScore ${data.trustScore} out of 5`
                  : 'Trustpilot ratings'
              }
            >
              {[1, 2, 3, 4, 5].map((star, idx) => (
                <motion.span
                  key={star}
                  initial={
                    reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5 }
                  }
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 18,
                    delay: reducedMotion ? 0 : 0.18 + idx * 0.055,
                  }}
                >
                  <TrustpilotStarBox
                    size="md"
                    filled={
                      data?.trustScore ? star <= Math.round(data.trustScore) : true
                    }
                  />
                </motion.span>
              ))}
            </div>

            <span className="mt-2.5 text-xs text-[#b5bac8]">
              {formattedCount ? (
                <>
                  Based on{' '}
                  <span className="underline decoration-white/40 underline-offset-2 group-hover:text-white">
                    {formattedCount} reviews
                  </span>
                </>
              ) : (
                <span className="underline decoration-white/40 underline-offset-2 group-hover:text-white">
                  View Hypebite reviews
                </span>
              )}
            </span>

            <div className="mt-3 flex items-center gap-1.5 text-sm font-bold text-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#00b67a"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M12 2.2l2.92 6.08 6.68.92-4.86 4.68 1.18 6.62L12 17.32 6.08 20.5l1.18-6.62-4.86-4.68 6.68-.92L12 2.2z" />
              </svg>
              <span>Trustpilot</span>
            </div>
          </a>

          <div className="flex min-w-0 flex-1 items-center gap-3">
            {hasLiveReviews && reviews.length > visibleCount && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Trustpilot reviews"
                className="accent-focus-ring inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:scale-105 hover:border-[#00b67a]/50 hover:bg-white/10 hover:text-white active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <div className="min-w-0 flex-1">
              {isLoading ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {[0, 1, 2, 3].map((idx) => (
                    <div
                      key={idx}
                      className="h-[156px] animate-pulse rounded-xl border border-white/[0.06] bg-[#141620]/60 p-4"
                    >
                      <div className="h-4 w-24 rounded bg-white/10" />
                      <div className="mt-3 h-3 w-32 rounded bg-white/10" />
                      <div className="mt-3 h-4 w-3/4 rounded bg-white/10" />
                      <div className="mt-2 h-3 w-full rounded bg-white/[0.06]" />
                    </div>
                  ))}
                </div>
              ) : hasLiveReviews ? (
                <>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={clampedOffset}
                      initial={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, x: 18 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        reducedMotion ? { opacity: 0 } : { opacity: 0, x: -18 }
                      }
                      transition={{
                        duration: reducedMotion ? 0.14 : 0.28,
                        ease: REVEAL_EASE,
                      }}
                      className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
                    >
                      {visibleReviews.map((review, idx) => {
                        const safeLink = isSafeHttpsUrl(review.reviewUrl)
                          ? review.reviewUrl
                          : safeProfileUrl;

                        return (
                          <motion.a
                            key={review.id}
                            href={safeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={
                              reducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 16 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: reducedMotion ? 0.14 : 0.32,
                              delay: reducedMotion ? 0 : idx * 0.05,
                              ease: REVEAL_EASE,
                            }}
                            className="accent-focus-ring group relative flex h-full flex-col rounded-xl border border-white/[0.07] bg-[#141620]/75 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#00b67a]/45 hover:bg-[#171a26] hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.85)]"
                          >
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] origin-center scale-x-0 rounded-full bg-[#00b67a] transition-transform duration-300 group-hover:scale-x-100"
                            />

                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <TrustpilotStarBox
                                  key={s}
                                  size="sm"
                                  filled={s <= review.rating}
                                />
                              ))}
                            </div>

                            <p className="mt-2.5 truncate text-xs text-[#9c9fb1]">
                              <span className="font-semibold text-[#e6eaf0]">
                                {review.author}
                              </span>
                              <span>
                                , {formatRelativeDate(review.publishedAt)}
                              </span>
                            </p>

                            <h3 className="mt-1.5 line-clamp-1 text-sm font-bold text-white transition-colors group-hover:text-[#d1fae5]">
                              {review.title}
                            </h3>

                            <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[#b2b7c7]">
                              {review.body}
                            </p>
                          </motion.a>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-3 flex items-center justify-between text-xs text-[#9c9fb1]">
                    <span>Showing latest reviews from Trustpilot</span>
                    <button
                      type="button"
                      onClick={() => fetchReviews(true)}
                      disabled={isRefreshing}
                      className="accent-focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-[#b5bac8] transition-colors hover:text-white disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isRefreshing ? 'Refreshing' : 'Refresh'}</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-start justify-between gap-5 rounded-xl border border-white/[0.08] bg-[#141620]/75 p-6 sm:flex-row sm:items-center">
                  <div className="max-w-xl">
                    <p className="text-sm font-bold text-white">
                      Live Trustpilot feed connected to trustpilot.hypebite.host
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9c9fb1]">
                      Latest customer reviews load directly from Hypebite&apos;s
                      Trustpilot page. Live fetching is currently unavailable in
                      this preview environment—open Trustpilot directly or retry
                      the feed.
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => fetchReviews(true)}
                      disabled={isRefreshing}
                      className="accent-focus-ring inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-white/30 hover:bg-white/10 disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isRefreshing ? 'Checking…' : 'Retry Feed'}</span>
                    </button>

                    <a
                      href={safeProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="accent-focus-ring inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#00b67a] px-4 py-2 text-xs font-bold text-[#041810] transition-all hover:-translate-y-0.5 hover:bg-[#05c989]"
                    >
                      <span>Open Trustpilot</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {hasLiveReviews && reviews.length > visibleCount && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Trustpilot reviews"
                className="accent-focus-ring inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:scale-105 hover:border-[#00b67a]/50 hover:bg-white/10 hover:text-white active:scale-95"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </motion.div>

        <div className="mt-24 sm:mt-28 lg:mt-32">
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reducedMotion ? 0.16 : 0.42,
                ease: REVEAL_EASE,
              }}
              className="text-sm font-bold tracking-[0.06em] text-[#f5b82e]"
            >
              Fast &amp; Dedicated Assistance
            </motion.p>

            <motion.h2
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20, scale: 0.98 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reducedMotion ? 0.16 : 0.5,
                delay: reducedMotion ? 0 : 0.08,
                ease: REVEAL_EASE,
              }}
              className="font-display mt-2.5 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold tracking-tight text-white [text-wrap:balance]"
            >
              And always online support
              <span className="text-[#00b67a]">.</span>
            </motion.h2>

            <motion.p
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: reducedMotion ? 0.16 : 0.45,
                delay: reducedMotion ? 0 : 0.14,
                ease: REVEAL_EASE,
              }}
              className="mt-3 text-base text-[#9c9fb1] sm:text-[17px]"
            >
              Working on your server at 3 AM? We&apos;ve got you covered.
            </motion.p>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-7">
            <SupportCard
              icon="clock"
              title="Available All The Time"
              description="Days, nights, weekends, and even holidays. Our Hypebite team is always here to help."
              index={0}
              reducedMotion={reducedMotion}
              onAction={onContactSupport}
            />

            <SupportCard
              icon="bolt"
              title="24/7 Live Human Support"
              description="Need help with a modpack, bot runtime, or VPS configuration? Reach out anytime and speak directly with a real specialist."
              index={1}
              reducedMotion={reducedMotion}
              onAction={onContactSupport}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
