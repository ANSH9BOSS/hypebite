import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

declare global {
  interface Window {
    Cashfree?: (opts: { mode: 'sandbox' | 'production' }) => {
      checkout: (opts: {
        paymentSessionId: string;
        redirectTarget?: '_self' | '_blank' | '_top' | '_modal';
      }) => Promise<{ error?: { message?: string }; redirect?: boolean; paymentDetails?: unknown }>;
    };
  }
}

interface ExchangePayload {
  invoiceNumber: string;
  invoiceStatus: string;
  productName: string;
  planName: string;
  specs: string[];
  billingDuration: string;
  subtotalPaise: number;
  discountPaise: number;
  couponCode: string | null;
  amountDuePaise: number;
  currency: string;
  orderId: string;
  paymentSessionId: string | null;
  environment: 'sandbox' | 'production';
  expiresAt: string;
  returnToBillingUrl: string;
  statusToken: string;
}

interface StatusPayload {
  orderId: string;
  invoiceStatus: string;
  paymentStatus: string;
  environment: 'sandbox' | 'production';
  returnToBillingUrl: string;
  invoiceNumber?: string;
  amountDuePaise?: number;
  currency?: string;
}

const DEFAULT_BILLING_URL = 'https://billing.hypebite.host/invoices';
const STATUS_TOKEN_PREFIX = 'hb_cf_status_';

function formatInr(paise: number): string {
  const rupees = Math.round(paise) / 100;
  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function loadCashfreeSdk(): Promise<void> {
  if (typeof window !== 'undefined' && typeof window.Cashfree === 'function') {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://sdk.cashfree.com/js/v3/cashfree.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Could not load Cashfree SDK.')), {
        once: true,
      });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load Cashfree checkout SDK.'));
    document.head.appendChild(script);
  });
}

function safeBillingUrl(raw: string | undefined): string {
  if (!raw) return DEFAULT_BILLING_URL;
  try {
    const u = new URL(raw);
    if (u.origin === 'https://billing.hypebite.host') return u.toString();
  } catch {
    // Fallback safely
  }
  return DEFAULT_BILLING_URL;
}

export function PayPage() {
  const [phase, setPhase] = useState<'loading' | 'ready' | 'launching' | 'status' | 'error'>(
    'loading'
  );
  const [checkout, setCheckout] = useState<ExchangePayload | null>(null);
  const [statusData, setStatusData] = useState<StatusPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const initRanRef = useRef(false);

  const checkOrderStatus = useCallback(async (orderId: string) => {
    setCheckingStatus(true);
    setError(null);
    try {
      let statusToken: string | undefined;
      try {
        statusToken = window.sessionStorage.getItem(`${STATUS_TOKEN_PREFIX}${orderId}`) ?? undefined;
      } catch {
        // Ignore restricted sessionStorage
      }
      const res = await fetch('/api/payments/checkout/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          orderId,
          ...(statusToken ? { statusToken } : {}),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as Partial<StatusPayload> & {
        error?: string;
      };
      if (!res.ok || !data.orderId) {
        setError(data.error ?? 'Could not verify payment status right now.');
        setPhase('error');
        return null;
      }
      const payload = data as StatusPayload;
      setStatusData(payload);
      setPhase('status');
      return payload;
    } catch {
      setError('Network error while checking payment status. Please try again.');
      setPhase('error');
      return null;
    } finally {
      setCheckingStatus(false);
    }
  }, []);

  useEffect(() => {
    if (initRanRef.current) return;
    initRanRef.current = true;

    document.title = 'Secure Checkout — HypeBite Hosting';

    // Mode 1: Fresh handoff token delivered via URL fragment (#<token>) — never sent in HTTP requests/logs
    const rawHash = window.location.hash.startsWith('#') ? window.location.hash.slice(1).trim() : '';
    const sp = new URLSearchParams(window.location.search);
    const returnOrderId = sp.get('order_id')?.trim() ?? '';

    if (rawHash.length >= 32) {
      // Immediately clear token from address bar & browser history
      window.history.replaceState({}, '', '/pay');
      void (async () => {
        try {
          const res = await fetch('/api/payments/checkout/exchange', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ token: rawHash }),
          });
          const data = (await res.json().catch(() => ({}))) as Partial<ExchangePayload> & {
            error?: string;
          };
          if (!res.ok || !data.orderId || !data.invoiceNumber) {
            setError(
              data.error ??
                'This checkout link has expired or was already used. Return to billing and click Pay Now again.'
            );
            setPhase('error');
            return;
          }
          const payload = data as ExchangePayload;
          try {
            window.sessionStorage.setItem(
              `${STATUS_TOKEN_PREFIX}${payload.orderId}`,
              payload.statusToken
            );
          } catch {
            // Non-fatal
          }
          setCheckout(payload);
          setPhase('ready');
        } catch {
          setError('Unable to reach the payment server. Please return to billing and try again.');
          setPhase('error');
        }
      })();
      return;
    }

    // Mode 2: Return from Cashfree checkout (?order_id=...) — ALWAYS verified server-side
    if (returnOrderId) {
      void (async () => {
        const first = await checkOrderStatus(returnOrderId);
        // If webhook is slightly delayed, retry briefly up to 3 times
        if (first && first.invoiceStatus === 'awaiting_payment' && first.paymentStatus !== 'failed' && first.paymentStatus !== 'user_dropped') {
          for (const delayMs of [2500, 4000, 6000]) {
            await new Promise((r) => window.setTimeout(r, delayMs));
            const next = await checkOrderStatus(returnOrderId);
            if (!next || next.invoiceStatus === 'paid' || next.paymentStatus === 'failed' || next.paymentStatus === 'user_dropped') {
              break;
            }
          }
        }
      })();
      return;
    }

    setError('No active checkout session found. Start payment from your invoice on billing.hypebite.host.');
    setPhase('error');
  }, [checkOrderStatus]);

  const handlePayNow = async () => {
    if (!checkout?.paymentSessionId) {
      setError('Payment session is unavailable. Please return to billing and retry.');
      return;
    }
    setPhase('launching');
    setError(null);
    try {
      await loadCashfreeSdk();
      if (typeof window.Cashfree !== 'function') {
        throw new Error('Cashfree SDK did not initialize.');
      }
      const cf = window.Cashfree({ mode: checkout.environment });
      const result = await cf.checkout({
        paymentSessionId: checkout.paymentSessionId,
        redirectTarget: '_self',
      });
      if (result?.error?.message) {
        setError(result.error.message);
        setPhase('ready');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not launch Cashfree checkout.');
      setPhase('ready');
    }
  };

  const billingUrl = safeBillingUrl(checkout?.returnToBillingUrl ?? statusData?.returnToBillingUrl);

  return (
    <div className="min-h-screen bg-[#090909] text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0d0d10]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <a href="https://www.hypebite.host" className="flex items-center gap-2.5">
            <img
              src="/assets/optimized/hypebite-logo.webp"
              alt="HypeBite Hosting"
              className="h-8 w-8 rounded-lg object-contain"
            />
            <span className="text-sm font-semibold tracking-tight text-white">HypeBite Hosting</span>
          </a>
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Lock className="size-3.5 text-zinc-300" aria-hidden="true" />
            <span>Secure Checkout</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 shadow-2xl sm:p-8">
          {phase === 'loading' && (
            <div className="flex flex-col items-center py-12 text-center">
              <Loader2 className="size-8 animate-spin text-zinc-300" aria-hidden="true" />
              <p className="mt-4 text-sm font-medium text-white">Preparing secure checkout…</p>
              <p className="mt-1 text-xs text-zinc-400">
                Verifying your invoice directly with HypeBite Billing.
              </p>
            </div>
          )}

          {phase === 'error' && (
            <div className="space-y-5 text-center py-6">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-red-400">
                <AlertCircle className="size-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h1 className="text-xl font-semibold text-white">Checkout unavailable</h1>
                <p className="text-sm leading-relaxed text-zinc-400">{error}</p>
              </div>
              <a
                href={billingUrl}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Return to billing</span>
              </a>
            </div>
          )}

          {(phase === 'ready' || phase === 'launching') && checkout && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                    Invoice {checkout.invoiceNumber}
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
                    {checkout.planName}
                  </h1>
                  <p className="mt-1 text-xs text-zinc-400">
                    {checkout.productName} · {checkout.billingDuration}
                  </p>
                </div>
                {checkout.environment === 'sandbox' && (
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                    Sandbox Test Mode
                  </span>
                )}
              </div>

              {checkout.specs.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {checkout.specs.map((spec, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              )}

              {/* Authoritative breakdown */}
              <dl className="space-y-2.5 rounded-xl border border-white/10 bg-black/30 p-4 text-sm">
                <div className="flex items-center justify-between text-zinc-300">
                  <dt>Original amount</dt>
                  <dd className="font-mono tabular-nums">{formatInr(checkout.subtotalPaise)}</dd>
                </div>
                {checkout.discountPaise > 0 && (
                  <div className="flex items-center justify-between text-emerald-400">
                    <dt>Coupon discount{checkout.couponCode ? ` (${checkout.couponCode})` : ''}</dt>
                    <dd className="font-mono tabular-nums">-{formatInr(checkout.discountPaise)}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between border-t border-white/10 pt-3 text-white">
                  <dt className="text-sm font-medium">Final payable amount</dt>
                  <dd className="font-mono text-2xl font-semibold tabular-nums">
                    {formatInr(checkout.amountDuePaise)}
                  </dd>
                </div>
              </dl>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                >
                  {error}
                </div>
              )}

              {checkout.invoiceStatus === 'paid' ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                  This invoice is already paid. No further payment is required.
                </div>
              ) : (
                <button
                  type="button"
                  disabled={phase === 'launching' || !checkout.paymentSessionId}
                  onClick={() => void handlePayNow()}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {phase === 'launching' ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      <span>Opening Cashfree Checkout…</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="size-4" aria-hidden="true" />
                      <span>Pay {formatInr(checkout.amountDuePaise)} Securely</span>
                    </>
                  )}
                </button>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-zinc-400">
                <a
                  href={billingUrl}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  <span>Return to billing</span>
                </a>
                <span className="text-[11px]">Powered by Cashfree Payments · INR (₹)</span>
              </div>
            </div>
          )}

          {phase === 'status' && statusData && (
            <div className="space-y-6 text-center py-4">
              {statusData.invoiceStatus === 'paid' ? (
                <>
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="size-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h1 className="text-2xl font-semibold text-white">Payment Verified</h1>
                    <p className="text-sm text-zinc-400">
                      {statusData.invoiceNumber
                        ? `Invoice ${statusData.invoiceNumber} is now Paid.`
                        : 'Your payment has been confirmed.'}{' '}
                      Your receipt and confirmation alerts are on the way.
                    </p>
                  </div>
                </>
              ) : statusData.paymentStatus === 'failed' ? (
                <>
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-red-500/35 bg-red-500/10 text-red-400">
                    <AlertCircle className="size-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h1 className="text-2xl font-semibold text-white">Payment Failed</h1>
                    <p className="text-sm text-zinc-400">
                      Your payment attempt did not succeed. Return to your invoice to try again.
                    </p>
                  </div>
                </>
              ) : statusData.paymentStatus === 'user_dropped' ? (
                <>
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-amber-400/35 bg-amber-400/10 text-amber-300">
                    <AlertCircle className="size-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h1 className="text-2xl font-semibold text-white">Payment Cancelled</h1>
                    <p className="text-sm text-zinc-400">
                      Checkout was closed before payment completed. Return to your invoice to retry anytime.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200">
                    <Clock className="size-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h1 className="text-2xl font-semibold text-white">Payment Pending</h1>
                    <p className="text-sm text-zinc-400">
                      We are waiting for Cashfree to confirm this payment. Never rely on the browser screen alone — check again in a moment.
                    </p>
                  </div>
                </>
              )}

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-xs text-zinc-400 font-mono">
                Order: {statusData.orderId}
                {typeof statusData.amountDuePaise === 'number' && (
                  <span className="ml-3 text-white">{formatInr(statusData.amountDuePaise)}</span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {statusData.invoiceStatus !== 'paid' && (
                  <button
                    type="button"
                    disabled={checkingStatus}
                    onClick={() => void checkOrderStatus(statusData.orderId)}
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-medium text-white hover:bg-white/10 disabled:opacity-50"
                  >
                    <RefreshCw className={`size-4 ${checkingStatus ? 'animate-spin' : ''}`} aria-hidden="true" />
                    <span>Check status</span>
                  </button>
                )}
                <a
                  href={billingUrl}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-black transition-opacity hover:opacity-90"
                >
                  <span>Return to billing</span>
                </a>
              </div>
            </div>
          )}
        </div>
        <p className="mt-6 text-center text-[11px] text-zinc-500">
          Card, UPI, and banking details are entered exclusively inside Cashfree&apos;s hosted checkout.{' '}
          <a href="https://billing.hypebite.host/refund-policy" className="underline hover:text-zinc-300">
            Refund Policy
          </a>{' '}
          ·{' '}
          <a href="https://billing.hypebite.host/terms" className="underline hover:text-zinc-300">
            Terms
          </a>
        </p>
      </main>
    </div>
  );
}
