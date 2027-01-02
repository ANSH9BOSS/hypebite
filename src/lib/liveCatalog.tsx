import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { BillingCycle } from '../config/billing';

export interface LivePlanRow {
  plan_id: string;
  product_kind: string;
  tier: string | null;
  ram_gb: string | number | null;
  weekly_paise: number | null;
  monthly_paise: number | null;
  yearly_paise: number | null;
  hourly_rate_per_gb_paise: number | null;
  status?: string;
}

interface LiveCatalogValue {
  loaded: boolean;
  getMinecraftPlanPrice: (
    tierId: string,
    planSlug: string | null,
    ramGb: number,
    cycle: BillingCycle,
    fallbackRupees: number
  ) => number;
  getHourlyRatePerGb: (cpuTier: string, fallbackRupees: number) => number;
  getDiscordBotPlanPrice: (planId: string, cycle: BillingCycle, fallbackRupees: number) => number;
  getGamePlanMonthlyPrice: (planId: string, fallbackRupees: number) => number;
}

const DEFAULT_VALUE: LiveCatalogValue = {
  loaded: false,
  getMinecraftPlanPrice: (_t, _s, _r, _c, fallback) => fallback,
  getHourlyRatePerGb: (_c, fallback) => fallback,
  getDiscordBotPlanPrice: (_p, _c, fallback) => fallback,
  getGamePlanMonthlyPrice: (_p, fallback) => fallback,
};

const LiveCatalogContext = createContext<LiveCatalogValue>(DEFAULT_VALUE);

function paiseToRupees(paise: number): number {
  return Math.round(paise) / 100;
}

export function LiveCatalogProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState<LivePlanRow[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch('/api/catalog/plans', { headers: { Accept: 'application/json' } });
        if (res.ok) {
          const data = (await res.json()) as { items?: LivePlanRow[] };
          if (active && Array.isArray(data.items)) {
            setRows(data.items.filter((i) => !i.status || i.status === 'published'));
            setLoaded(true);
            return;
          }
        }
      } catch {
        // Fallback below for local dev without proxy
      }
      try {
        const res = await fetch('https://billing.hypebite.host/api/catalog/plans', {
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          const data = (await res.json()) as { items?: LivePlanRow[] };
          if (active && Array.isArray(data.items)) {
            setRows(data.items.filter((i) => !i.status || i.status === 'published'));
            setLoaded(true);
          }
        }
      } catch {
        // Silently keep static pricing baseline if unreachable
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo<LiveCatalogValue>(() => {
    const byId = new Map<string, LivePlanRow>();
    for (const r of rows) byId.set(r.plan_id.toLowerCase(), r);

    const pickCyclePaise = (row: LivePlanRow | undefined, cycle: BillingCycle): number | null => {
      if (!row) return null;
      if (cycle === 'weekly' && typeof row.weekly_paise === 'number') return row.weekly_paise;
      if (cycle === 'yearly' && typeof row.yearly_paise === 'number') return row.yearly_paise;
      if (cycle === 'monthly' && typeof row.monthly_paise === 'number') return row.monthly_paise;
      return null;
    };

    const getMinecraftPlanPrice = (
      tierId: string,
      planSlug: string | null,
      ramGb: number,
      cycle: BillingCycle,
      fallbackRupees: number
    ): number => {
      const id = planSlug ? `mc-${tierId}-${planSlug}`.toLowerCase() : '';
      let row = id ? byId.get(id) : undefined;
      if (!row) {
        row = rows.find(
          (r) =>
            r.product_kind === 'minecraft' &&
            r.tier === tierId &&
            Number(r.ram_gb) === ramGb
        );
      }
      const p = pickCyclePaise(row, cycle);
      return p !== null ? paiseToRupees(p) : fallbackRupees;
    };

    const getHourlyRatePerGb = (cpuTier: string, fallbackRupees: number): number => {
      const row = rows.find(
        (r) =>
          r.product_kind === 'hourly-lab' &&
          r.tier === cpuTier &&
          typeof r.hourly_rate_per_gb_paise === 'number' &&
          r.hourly_rate_per_gb_paise > 0
      );
      return row?.hourly_rate_per_gb_paise ? paiseToRupees(row.hourly_rate_per_gb_paise) : fallbackRupees;
    };

    const getDiscordBotPlanPrice = (
      planId: string,
      cycle: BillingCycle,
      fallbackRupees: number
    ): number => {
      const normalized = planId.startsWith('bot-') ? planId : `bot-${planId}`;
      const row = byId.get(planId.toLowerCase()) ?? byId.get(normalized.toLowerCase());
      const p = pickCyclePaise(row, cycle);
      return p !== null ? paiseToRupees(p) : fallbackRupees;
    };

    const getGamePlanMonthlyPrice = (planId: string, fallbackRupees: number): number => {
      const row = byId.get(planId.toLowerCase());
      return typeof row?.monthly_paise === 'number' ? paiseToRupees(row.monthly_paise) : fallbackRupees;
    };

    return {
      loaded,
      getMinecraftPlanPrice,
      getHourlyRatePerGb,
      getDiscordBotPlanPrice,
      getGamePlanMonthlyPrice,
    };
  }, [rows, loaded]);

  return <LiveCatalogContext.Provider value={value}>{children}</LiveCatalogContext.Provider>;
}

export function useLiveCatalog() {
  return useContext(LiveCatalogContext);
}
