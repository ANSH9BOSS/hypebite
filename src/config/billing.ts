export type BillingCycle = 'weekly' | 'monthly' | 'yearly';

export interface BillingCycleOption {
  id: BillingCycle;
  label: string;
  shortUnit: string;
  unitLabel: string;
  multiplierFromMonthly: number;
}

export const BILLING_CYCLE_OPTIONS: BillingCycleOption[] = [
  {
    id: 'weekly',
    label: 'Weekly',
    shortUnit: '/wk',
    unitLabel: '/week',
    multiplierFromMonthly: 0.25,
  },
  {
    id: 'monthly',
    label: 'Monthly',
    shortUnit: '/mo',
    unitLabel: '/month',
    multiplierFromMonthly: 1,
  },
  {
    id: 'yearly',
    label: 'Yearly',
    shortUnit: '/yr',
    unitLabel: '/year',
    multiplierFromMonthly: 12,
  },
];

export function getBillingCycleOption(cycle: BillingCycle): BillingCycleOption {
  return (
    BILLING_CYCLE_OPTIONS.find((item) => item.id === cycle) ??
    BILLING_CYCLE_OPTIONS[1]
  );
}

export const BILLING_ORIGIN = 'https://billing.hypebite.host';

export function buildBillingUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BILLING_ORIGIN}${normalized}`;
}

export function calculateCyclePrice(
  monthlyAmount: number,
  cycle: BillingCycle
): number {
  const { multiplierFromMonthly } = getBillingCycleOption(cycle);
  return Math.round(monthlyAmount * multiplierFromMonthly * 100) / 100;
}
