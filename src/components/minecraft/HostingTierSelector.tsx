import {
  MINECRAFT_TIER_LIST,
  type MinecraftTierId,
} from '../../config/minecraftHosting';
import { HostingTierCard } from './HostingTierCard';
import { useTierTheme } from './TierThemeProvider';

export interface HostingTierSelectorProps {
  onSelectTier: (tierId: MinecraftTierId) => void;
}

export function HostingTierSelector({
  onSelectTier,
}: HostingTierSelectorProps) {
  const { tier, billingCycle, reducedMotion } = useTierTheme();

  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display flex items-center gap-3 text-[19px] font-bold tracking-tight text-white sm:text-[21px]">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13.5px] font-bold ring-1"
            style={{
              backgroundColor: 'var(--mc-accent-surface)',
              color: 'var(--mc-accent-bright)',
              borderColor: 'var(--mc-accent-border)',
            }}
          >
            1.
          </span>
          <span>Choose Your Hosting Tier</span>
        </h2>
        <span className="text-xs font-medium text-[#8d94a6]">
          Switch anytime — your RAM selection stays active
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Minecraft hosting tiers"
        className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3"
      >
        {MINECRAFT_TIER_LIST.map((tierOption) => (
          <HostingTierCard
            key={tierOption.id}
            tierConfig={tierOption}
            billingCycle={billingCycle}
            isActive={tierOption.id === tier.id}
            reducedMotion={reducedMotion}
            onSelect={() => onSelectTier(tierOption.id)}
          />
        ))}
      </div>
    </div>
  );
}
