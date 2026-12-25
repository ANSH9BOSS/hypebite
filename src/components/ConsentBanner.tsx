import { Cookie, Settings2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  applyConsentPreferences,
  isSensitivePath,
  loadStoredConsent,
} from '../lib/analytics';

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const [adsOn, setAdsOn] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || isSensitivePath(window.location.pathname)) {
      return;
    }
    const stored = loadStoredConsent();
    setAnalyticsOn(stored.analytics_storage === 'granted');
    setAdsOn(stored.ad_storage === 'granted');
    if (!stored.decided) {
      setVisible(true);
    }

    const reopen = () => {
      const latest = loadStoredConsent();
      setAnalyticsOn(latest.analytics_storage === 'granted');
      setAdsOn(latest.ad_storage === 'granted');
      setCustomizing(true);
      setVisible(true);
    };
    window.addEventListener('hypebite:open-consent', reopen);
    return () => window.removeEventListener('hypebite:open-consent', reopen);
  }, []);

  if (!visible) return null;

  const save = (analytics: boolean, advertising: boolean) => {
    applyConsentPreferences({ analytics, advertising });
    setAnalyticsOn(analytics);
    setAdsOn(advertising);
    setCustomizing(false);
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and privacy preferences"
      className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#0e0e11]/95 p-4 text-zinc-100 shadow-2xl backdrop-blur-md sm:left-5 sm:right-auto sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
          <Cookie className="size-4 text-zinc-200" aria-hidden="true" />
          <span>Privacy &amp; Cookies</span>
        </div>
        <button
          type="button"
          onClick={() => save(false, false)}
          aria-label="Reject non-essential cookies and close"
          className="rounded-lg p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
        We use strictly necessary storage for theme and site functionality. Optional analytics (Google Analytics 4 via Tag Manager) stay <strong className="text-zinc-200">off by default</strong> until you opt in. No passwords, emails, or payment data are ever tracked.
      </p>

      {customizing && (
        <div className="mt-3 space-y-2 rounded-xl border border-white/10 bg-black/40 p-3 text-xs">
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span>
              <strong className="text-zinc-200">Strictly necessary</strong>
              <span className="block text-[11px] text-zinc-500">Theme preference &amp; core site stability.</span>
            </span>
            <input type="checkbox" checked disabled className="size-4 accent-white" />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span>
              <strong className="text-zinc-200">Analytics (GA4)</strong>
              <span className="block text-[11px] text-zinc-500">Anonymous page views, calculator usage &amp; product interest.</span>
            </span>
            <input
              type="checkbox"
              checked={analyticsOn}
              onChange={(e) => setAnalyticsOn(e.target.checked)}
              className="size-4 accent-white"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span>
              <strong className="text-zinc-200">Advertising signals</strong>
              <span className="block text-[11px] text-zinc-500">Google Consent Mode ad storage &amp; personalization.</span>
            </span>
            <input
              type="checkbox"
              checked={adsOn}
              onChange={(e) => setAdsOn(e.target.checked)}
              className="size-4 accent-white"
            />
          </label>
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        {customizing ? (
          <button
            type="button"
            onClick={() => save(analyticsOn, adsOn)}
            className="inline-flex min-h-9 items-center rounded-xl bg-white px-4 text-xs font-semibold text-black transition-opacity hover:opacity-90"
          >
            Save preferences
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => save(true, true)}
              className="inline-flex min-h-9 items-center rounded-xl bg-white px-4 text-xs font-semibold text-black transition-opacity hover:opacity-90"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => save(false, false)}
              className="inline-flex min-h-9 items-center rounded-xl border border-white/20 bg-white/[0.04] px-4 text-xs font-medium text-white transition-colors hover:bg-white/[0.1]"
            >
              Reject all
            </button>
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
            >
              <Settings2 className="size-3.5" aria-hidden="true" />
              <span>Customize</span>
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
