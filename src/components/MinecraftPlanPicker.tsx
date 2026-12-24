import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  Puzzle,
  RotateCcw,
  Server,
  Share2,
  SlidersHorizontal,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MINECRAFT_TIERS,
  PLANETARY_PLANS,
  formatInrCurrency,
  type PlanetaryPlanId,
} from '../config/minecraftHosting';
import { useTheme } from '../context/ThemeContext';
import { PlanPickerGaugeSvg } from './games/GameSceneSvg';

type MonthlyTierId = 'budget' | 'standard' | 'premium';
type TierPreference = 'auto' | MonthlyTierId;

type ServerSoftwareId =
  | 'paper'
  | 'vanilla'
  | 'purpur'
  | 'fabric'
  | 'forge'
  | 'velocity';

interface ServerSoftwareOption {
  id: ServerSoftwareId;
  label: string;
  baseRamGb: number;
  perPlayerGb: number;
  perModGb: number;
  supportsMods: boolean;
  supportsPlugins: boolean;
}

interface PresetConfig {
  id: string;
  label: string;
  serverType: ServerSoftwareId;
  gameVersion: string;
  players: number;
  mods: number;
  lightPlugins: number;
  mediumPlugins: number;
  heavyPlugins: number;
}

export interface MinecraftPlanPickerProps {
  reducedMotion: boolean;
  onSelectPlan: (tier: MonthlyTierId, planId: PlanetaryPlanId) => void;
}

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const SERVER_SOFTWARE_OPTIONS: ServerSoftwareOption[] = [
  {
    id: 'paper',
    label: 'Spigot/Paper',
    baseRamGb: 1.8,
    perPlayerGb: 0.1,
    perModGb: 0.03,
    supportsMods: false,
    supportsPlugins: true,
  },
  {
    id: 'vanilla',
    label: 'Vanilla',
    baseRamGb: 1.6,
    perPlayerGb: 0.12,
    perModGb: 0,
    supportsMods: false,
    supportsPlugins: false,
  },
  {
    id: 'purpur',
    label: 'Purpur',
    baseRamGb: 1.9,
    perPlayerGb: 0.1,
    perModGb: 0.03,
    supportsMods: false,
    supportsPlugins: true,
  },
  {
    id: 'fabric',
    label: 'Fabric',
    baseRamGb: 2.1,
    perPlayerGb: 0.11,
    perModGb: 0.042,
    supportsMods: true,
    supportsPlugins: false,
  },
  {
    id: 'forge',
    label: 'Forge/NeoForge',
    baseRamGb: 2.8,
    perPlayerGb: 0.13,
    perModGb: 0.048,
    supportsMods: true,
    supportsPlugins: false,
  },
  {
    id: 'velocity',
    label: 'Velocity Proxy',
    baseRamGb: 0.9,
    perPlayerGb: 0.035,
    perModGb: 0,
    supportsMods: false,
    supportsPlugins: true,
  },
];

const GAME_VERSIONS: { value: string; label: string; overheadGb: number }[] = [
  { value: '1.21.x', label: '1.21.x', overheadGb: 0.4 },
  { value: '1.20.x', label: '1.20.x', overheadGb: 0.35 },
  { value: '1.19.x', label: '1.19.x', overheadGb: 0.25 },
  { value: '1.18.x', label: '1.18.x', overheadGb: 0.2 },
  { value: '1.16.5', label: '1.16.5', overheadGb: 0.1 },
  { value: '1.12.2', label: '1.12.2', overheadGb: 0 },
  { value: '1.8.8', label: '1.8.8', overheadGb: 0 },
];

const QUICK_PRESETS: PresetConfig[] = [
  {
    id: 'survival',
    label: 'Survival',
    serverType: 'paper',
    gameVersion: '1.21.x',
    players: 12,
    mods: 0,
    lightPlugins: 10,
    mediumPlugins: 5,
    heavyPlugins: 0,
  },
  {
    id: 'skyblock',
    label: 'Skyblock',
    serverType: 'purpur',
    gameVersion: '1.21.x',
    players: 20,
    mods: 0,
    lightPlugins: 14,
    mediumPlugins: 8,
    heavyPlugins: 2,
  },
  {
    id: 'light-modpack',
    label: 'Light Modpack',
    serverType: 'fabric',
    gameVersion: '1.21.x',
    players: 10,
    mods: 60,
    lightPlugins: 0,
    mediumPlugins: 0,
    heavyPlugins: 0,
  },
  {
    id: 'heavy-modpack',
    label: 'Heavy Modpack',
    serverType: 'forge',
    gameVersion: '1.20.x',
    players: 15,
    mods: 200,
    lightPlugins: 0,
    mediumPlugins: 0,
    heavyPlugins: 0,
  },
];

const DEFAULT_CONFIG = {
  serverType: 'paper' as ServerSoftwareId,
  gameVersion: '1.21.x',
  players: 12,
  mods: 0,
  lightPlugins: 10,
  mediumPlugins: 5,
  heavyPlugins: 0,
  viewDistance: 10,
  headroomPercent: 15,
  worldGenBuffer: false,
  preferredTier: 'auto' as TierPreference,
};

const TIER_OPTIONS: { id: TierPreference; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'budget', label: 'Budget' },
  { id: 'standard', label: 'Standard' },
  { id: 'premium', label: 'Premium' },
];

const MONTHLY_TIER_IDS: MonthlyTierId[] = ['budget', 'standard', 'premium'];

function getSliderFillBg(
  value: number,
  min: number,
  max: number,
  isLight: boolean
): string {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  const activeColor = isLight ? '#090909' : '#e4e4e7';
  const trackColor = isLight ? '#e4e4e7' : 'rgba(255,255,255,0.12)';
  return `linear-gradient(to right, ${activeColor} 0%, ${activeColor} ${pct}%, ${trackColor} ${pct}%, ${trackColor} 100%)`;
}

export function MinecraftPlanPicker({
  reducedMotion,
  onSelectPlan,
}: MinecraftPlanPickerProps) {
  const { isLight } = useTheme();

  const [serverType, setServerType] = useState<ServerSoftwareId>(
    DEFAULT_CONFIG.serverType
  );
  const [gameVersion, setGameVersion] = useState<string>(
    DEFAULT_CONFIG.gameVersion
  );
  const [players, setPlayers] = useState<number>(DEFAULT_CONFIG.players);
  const [mods, setMods] = useState<number>(DEFAULT_CONFIG.mods);
  const [lightPlugins, setLightPlugins] = useState<number>(
    DEFAULT_CONFIG.lightPlugins
  );
  const [mediumPlugins, setMediumPlugins] = useState<number>(
    DEFAULT_CONFIG.mediumPlugins
  );
  const [heavyPlugins, setHeavyPlugins] = useState<number>(
    DEFAULT_CONFIG.heavyPlugins
  );
  const [viewDistance, setViewDistance] = useState<number>(
    DEFAULT_CONFIG.viewDistance
  );
  const [headroomPercent, setHeadroomPercent] = useState<number>(
    DEFAULT_CONFIG.headroomPercent
  );
  const [worldGenBuffer, setWorldGenBuffer] = useState<boolean>(
    DEFAULT_CONFIG.worldGenBuffer
  );
  const [preferredTier, setPreferredTier] = useState<TierPreference>(
    DEFAULT_CONFIG.preferredTier
  );
  const [activePresetId, setActivePresetId] = useState<string | null>(
    'survival'
  );
  const [pluginsExpanded, setPluginsExpanded] = useState<boolean>(true);
  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);
  const [breakdownOpen, setBreakdownOpen] = useState<boolean>(false);
  const [shareCopied, setShareCopied] = useState<boolean>(false);

  // Hydrate configurator from share link query params if present on homepage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (!params.has('picker')) return;

    const sw = params.get('sw') as ServerSoftwareId | null;
    if (sw && SERVER_SOFTWARE_OPTIONS.some((o) => o.id === sw)) {
      setServerType(sw);
    }
    const ver = params.get('ver');
    if (ver && GAME_VERSIONS.some((v) => v.value === ver)) {
      setGameVersion(ver);
    }
    const num = (key: string, min: number, max: number) => {
      const raw = params.get(key);
      if (raw === null) return null;
      const parsed = Number(raw);
      if (!Number.isFinite(parsed)) return null;
      return Math.max(min, Math.min(max, Math.round(parsed)));
    };
    const p = num('players', 1, 100);
    if (p !== null) setPlayers(p);
    const m = num('mods', 0, 300);
    if (m !== null) setMods(m);
    const lp = num('lp', 0, 80);
    if (lp !== null) setLightPlugins(lp);
    const mp = num('mp', 0, 40);
    if (mp !== null) setMediumPlugins(mp);
    const hp = num('hp', 0, 25);
    if (hp !== null) setHeavyPlugins(hp);
    const vd = num('vd', 4, 24);
    if (vd !== null) setViewDistance(vd);
    const hr = num('hr', 0, 50);
    if (hr !== null) setHeadroomPercent(hr);
    if (params.get('wg') === '1') setWorldGenBuffer(true);
    const tier = params.get('tier') as TierPreference | null;
    if (
      tier &&
      (tier === 'auto' ||
        tier === 'budget' ||
        tier === 'standard' ||
        tier === 'premium')
    ) {
      setPreferredTier(tier);
    }
    setActivePresetId(null);
  }, []);

  const applyPreset = useCallback((preset: PresetConfig) => {
    setServerType(preset.serverType);
    setGameVersion(preset.gameVersion);
    setPlayers(preset.players);
    setMods(preset.mods);
    setLightPlugins(preset.lightPlugins);
    setMediumPlugins(preset.mediumPlugins);
    setHeavyPlugins(preset.heavyPlugins);
    setActivePresetId(preset.id);
  }, []);

  const handleReset = useCallback(() => {
    setServerType(DEFAULT_CONFIG.serverType);
    setGameVersion(DEFAULT_CONFIG.gameVersion);
    setPlayers(DEFAULT_CONFIG.players);
    setMods(DEFAULT_CONFIG.mods);
    setLightPlugins(DEFAULT_CONFIG.lightPlugins);
    setMediumPlugins(DEFAULT_CONFIG.mediumPlugins);
    setHeavyPlugins(DEFAULT_CONFIG.heavyPlugins);
    setViewDistance(DEFAULT_CONFIG.viewDistance);
    setHeadroomPercent(DEFAULT_CONFIG.headroomPercent);
    setWorldGenBuffer(DEFAULT_CONFIG.worldGenBuffer);
    setPreferredTier(DEFAULT_CONFIG.preferredTier);
    setActivePresetId('survival');
  }, []);

  const calculation = useMemo(() => {
    const sw =
      SERVER_SOFTWARE_OPTIONS.find((o) => o.id === serverType) ??
      SERVER_SOFTWARE_OPTIONS[0];
    const ver =
      GAME_VERSIONS.find((v) => v.value === gameVersion) ?? GAME_VERSIONS[0];

    const baseRam = sw.baseRamGb + ver.overheadGb;
    const playerRam = players * sw.perPlayerGb;
    const modRam = mods * (sw.supportsMods ? sw.perModGb : 0.04);
    const lightPluginRam = lightPlugins * 0.03;
    const mediumPluginRam = mediumPlugins * 0.1;
    const heavyPluginRam = heavyPlugins * 0.32;
    const pluginTotalRam = lightPluginRam + mediumPluginRam + heavyPluginRam;

    // Chunk view distance impact relative to default 10 chunks
    const chunkDelta = Math.max(0, viewDistance - 10);
    const viewDistanceRam = chunkDelta * (0.14 + players * 0.008);
    const worldGenRam = worldGenBuffer ? 1.0 : 0;

    const subtotal =
      baseRam +
      playerRam +
      modRam +
      pluginTotalRam +
      viewDistanceRam +
      worldGenRam;
    const headroomRam = subtotal * (headroomPercent / 100);
    const rawTotalGb = subtotal + headroomRam;

    // Snap up to nearest real Hypebite Planetary plan
    let recommendedIndex = PLANETARY_PLANS.findIndex(
      (plan) => plan.ramInGb >= rawTotalGb
    );
    if (recommendedIndex === -1) {
      recommendedIndex = PLANETARY_PLANS.length - 1;
    }

    const recommendedPlan = PLANETARY_PLANS[recommendedIndex];
    const utilizationRatio = Math.min(
      1.15,
      rawTotalGb / recommendedPlan.ramInGb
    );
    const utilizationPct = Math.min(100, Math.round(utilizationRatio * 100));

    let usageLabel: 'Optimal' | 'Balanced' | 'Tight' = 'Optimal';
    let tpsRiskLabel: 'Low' | 'Medium' | 'High' = 'Low';

    if (rawTotalGb > recommendedPlan.ramInGb * 0.96 || heavyPlugins >= 10 || mods >= 180) {
      tpsRiskLabel = rawTotalGb > recommendedPlan.ramInGb ? 'High' : 'Medium';
      usageLabel = rawTotalGb > recommendedPlan.ramInGb ? 'Tight' : 'Balanced';
    } else if (utilizationRatio > 0.85 || viewDistance >= 16 || players >= 45) {
      usageLabel = 'Balanced';
      tpsRiskLabel = 'Medium';
    }

    // Auto-tier selection based on real workload intensity
    let autoTierId: MonthlyTierId = 'budget';
    if (
      mods >= 100 ||
      heavyPlugins >= 6 ||
      players >= 40 ||
      recommendedPlan.ramInGb >= 20
    ) {
      autoTierId = 'premium';
    } else if (
      mods >= 25 ||
      mediumPlugins + heavyPlugins >= 8 ||
      players >= 18 ||
      viewDistance >= 14 ||
      recommendedPlan.ramInGb >= 10
    ) {
      autoTierId = 'standard';
    }

    const effectiveTierId: MonthlyTierId =
      preferredTier === 'auto' ? autoTierId : preferredTier;
    const effectiveTier = MINECRAFT_TIERS[effectiveTierId];

    // Pick 3 consecutive real plans around the recommended plan
    let windowStart = Math.max(0, recommendedIndex - 1);
    if (windowStart + 3 > PLANETARY_PLANS.length) {
      windowStart = PLANETARY_PLANS.length - 3;
    }
    const comparisonPlans = PLANETARY_PLANS.slice(windowStart, windowStart + 3);

    return {
      sw,
      ver,
      baseRam,
      playerRam,
      modRam,
      lightPluginRam,
      mediumPluginRam,
      heavyPluginRam,
      pluginTotalRam,
      viewDistanceRam,
      worldGenRam,
      headroomRam,
      rawTotalGb,
      recommendedPlan,
      recommendedIndex,
      utilizationPct,
      usageLabel,
      tpsRiskLabel,
      autoTierId,
      effectiveTierId,
      effectiveTier,
      comparisonPlans,
      exceedsMax: rawTotalGb > PLANETARY_PLANS[PLANETARY_PLANS.length - 1].ramInGb,
    };
  }, [
    serverType,
    gameVersion,
    players,
    mods,
    lightPlugins,
    mediumPlugins,
    heavyPlugins,
    viewDistance,
    headroomPercent,
    worldGenBuffer,
    preferredTier,
  ]);

  const handleShare = useCallback(async () => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams({
      picker: '1',
      sw: serverType,
      ver: gameVersion,
      players: String(players),
      mods: String(mods),
      lp: String(lightPlugins),
      mp: String(mediumPlugins),
      hp: String(heavyPlugins),
      vd: String(viewDistance),
      hr: String(headroomPercent),
      tier: preferredTier,
    });
    if (worldGenBuffer) params.set('wg', '1');
    const url = `${window.location.origin}/?${params.toString()}#plan-picker`;

    try {
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // Fallback copy via temporary textarea if clipboard permission is restricted
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setShareCopied(true);
        window.setTimeout(() => setShareCopied(false), 2000);
      } finally {
        document.body.removeChild(ta);
      }
    }
  }, [
    serverType,
    gameVersion,
    players,
    mods,
    lightPlugins,
    mediumPlugins,
    heavyPlugins,
    viewDistance,
    headroomPercent,
    worldGenBuffer,
    preferredTier,
  ]);

  // Theme tokens matching Hypebite global Dark/Light system
  const sectionBg = isLight
    ? 'bg-white border-[#e4e4e7] text-[#090909]'
    : 'bg-[#090909] border-white/[0.06] text-white';

  const outerShellClass = isLight
    ? 'border-[#e4e4e7] bg-[#fafafa]'
    : 'border-white/[0.08] bg-[#111111]';

  const panelClass = isLight
    ? 'border-[#e4e4e7] bg-white'
    : 'border-white/[0.08] bg-[#161618]';

  const subtleSurfaceClass = isLight
    ? 'border-[#e4e4e7] bg-[#f4f4f5]'
    : 'border-white/[0.07] bg-[#1d1d20]';

  const mutedTextClass = isLight ? 'text-[#52525b]' : 'text-[#a1a1aa]';
  const faintTextClass = isLight ? 'text-[#71717a]' : 'text-[#71717a]';

  const inputClass = isLight
    ? 'border-[#d4d4d8] bg-white text-[#090909] focus:border-[#090909]'
    : 'border-white/[0.12] bg-[#1d1d20] text-white focus:border-white/60';

  const badgeValueClass = isLight
    ? 'bg-[#f4f4f5] text-[#090909] border border-[#e4e4e7]'
    : 'bg-[#222226] text-white border border-white/[0.08]';

  const thumbVars = isLight
    ? ({
        '--hb-thumb-bg': '#090909',
        '--hb-thumb-border': '#ffffff',
      } as React.CSSProperties)
    : ({
        '--hb-thumb-bg': '#ffffff',
        '--hb-thumb-border': '#090909',
      } as React.CSSProperties);

  const barGradientClass =
    calculation.tpsRiskLabel === 'Low'
      ? 'from-emerald-500 to-emerald-400'
      : calculation.tpsRiskLabel === 'Medium'
        ? 'from-emerald-500 via-amber-400 to-amber-500'
        : 'from-amber-500 to-rose-500';

  const tierAccentRing = (tierId: MonthlyTierId) => {
    if (isLight) {
      return 'border-[#090909] bg-[#f4f4f5] shadow-[0_18px_38px_-22px_rgba(9,9,9,0.28)]';
    }
    if (tierId === 'budget') {
      return 'border-emerald-400/55 bg-emerald-500/[0.08] shadow-[0_20px_48px_-24px_rgba(16,185,129,0.42)]';
    }
    if (tierId === 'standard') {
      return 'border-sky-400/55 bg-sky-500/[0.08] shadow-[0_20px_48px_-24px_rgba(56,189,248,0.42)]';
    }
    return 'border-amber-400/55 bg-amber-500/[0.08] shadow-[0_20px_48px_-24px_rgba(245,184,46,0.42)]';
  };

  return (
    <section
      id="plan-picker"
      aria-labelledby="plan-picker-heading"
      className={`relative z-20 overflow-hidden border-t py-20 transition-colors duration-300 sm:py-24 lg:py-28 ${sectionBg}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            id="plan-picker-heading"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reducedMotion ? 0.14 : 0.45,
              ease: REVEAL_EASE,
            }}
            className="font-display text-[clamp(2rem,4vw,2.9rem)] font-extrabold tracking-tight"
          >
            Minecraft Plan Picker
          </motion.h2>
          <motion.p
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reducedMotion ? 0.14 : 0.42,
              delay: reducedMotion ? 0 : 0.06,
              ease: REVEAL_EASE,
            }}
            className={`mt-3 text-[15.5px] leading-[1.6] sm:text-[16.5px] ${mutedTextClass}`}
          >
            Configure your server workload to find the ideal Hypebite plan and
            monthly pricing in seconds.
          </motion.p>
        </div>

        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: reducedMotion ? 0.16 : 0.48,
            delay: reducedMotion ? 0 : 0.08,
            ease: REVEAL_EASE,
          }}
          className={`mt-10 rounded-[24px] border p-4 sm:p-6 lg:mt-12 lg:p-7 ${outerShellClass}`}
        >
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-6">
            {/* LEFT COLUMN: Controls */}
            <div className="flex flex-col gap-5">
              {/* Quick Presets */}
              <div className={`rounded-2xl border p-4 sm:p-5 ${panelClass}`}>
                <div className="mb-3.5 flex items-center gap-2">
                  <Zap
                    className={`h-4 w-4 ${isLight ? 'text-[#090909]' : 'text-white'}`}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[15px] font-bold tracking-tight">
                    Quick Presets
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {QUICK_PRESETS.map((preset) => {
                    const isActive = activePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => applyPreset(preset)}
                        className={`rounded-xl border px-3.5 py-2.5 text-center text-[13.5px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap ${
                          isActive
                            ? isLight
                              ? 'border-[#090909] bg-[#090909] text-white'
                              : 'border-white bg-white text-[#090909]'
                            : isLight
                              ? 'border-[#e4e4e7] bg-[#fafafa] text-[#090909] hover:border-[#a1a1aa] hover:bg-[#f4f4f5]'
                              : 'border-white/[0.1] bg-[#1c1c1f] text-zinc-200 hover:border-white/25 hover:bg-[#252529]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Server Type & Game Version */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="flex items-center gap-2 text-[14px] font-semibold">
                    <Server
                      className={`h-4 w-4 ${mutedTextClass}`}
                      aria-hidden="true"
                    />
                    Server Type
                  </span>
                  <div className="relative">
                    <select
                      value={serverType}
                      onChange={(e) => {
                        const next = e.target.value as ServerSoftwareId;
                        setServerType(next);
                        setActivePresetId(null);
                      }}
                      className={`h-11 w-full appearance-none rounded-xl border pl-3.5 pr-9 text-[14px] font-medium outline-none transition-colors ${inputClass}`}
                    >
                      {SERVER_SOFTWARE_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 ${mutedTextClass}`}
                      aria-hidden="true"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="flex items-center gap-2 text-[14px] font-semibold">
                    <Layers
                      className={`h-4 w-4 ${mutedTextClass}`}
                      aria-hidden="true"
                    />
                    Game Version
                  </span>
                  <div className="relative">
                    <select
                      value={gameVersion}
                      onChange={(e) => {
                        setGameVersion(e.target.value);
                        setActivePresetId(null);
                      }}
                      className={`h-11 w-full appearance-none rounded-xl border pl-3.5 pr-9 text-[14px] font-medium outline-none transition-colors ${inputClass}`}
                    >
                      {GAME_VERSIONS.map((ver) => (
                        <option key={ver.value} value={ver.value}>
                          {ver.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 ${mutedTextClass}`}
                      aria-hidden="true"
                    />
                  </div>
                </label>
              </div>

              {/* Concurrent Players */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <Users
                    className={`h-4 w-4 ${mutedTextClass}`}
                    aria-hidden="true"
                  />
                  <label
                    htmlFor="picker-players"
                    className="text-[14px] font-semibold"
                  >
                    Concurrent Players
                  </label>
                </div>
                <div className="flex items-center gap-4">
                  <input
                    id="picker-players"
                    type="range"
                    min={1}
                    max={100}
                    step={1}
                    value={players}
                    onChange={(e) => {
                      setPlayers(Number(e.target.value));
                      setActivePresetId(null);
                    }}
                    className="hb-range flex-1"
                    style={{
                      ...thumbVars,
                      background: getSliderFillBg(players, 1, 100, isLight),
                    }}
                  />
                  <output
                    htmlFor="picker-players"
                    className={`min-w-[56px] rounded-xl px-3 py-1.5 text-center font-mono text-[14px] font-bold tabular-nums ${badgeValueClass}`}
                  >
                    {players}
                  </output>
                </div>
              </div>

              {/* How many mods? */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Wrench
                      className={`h-4 w-4 ${mutedTextClass}`}
                      aria-hidden="true"
                    />
                    <label
                      htmlFor="picker-mods"
                      className="text-[14px] font-semibold"
                    >
                      How many mods?
                    </label>
                  </div>
                  {!calculation.sw.supportsMods && mods === 0 && (
                    <span className={`text-[12px] ${faintTextClass}`}>
                      Best with Fabric / Forge
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <input
                    id="picker-mods"
                    type="range"
                    min={0}
                    max={300}
                    step={5}
                    value={mods}
                    onChange={(e) => {
                      const nextMods = Number(e.target.value);
                      setMods(nextMods);
                      setActivePresetId(null);
                    }}
                    className="hb-range flex-1"
                    style={{
                      ...thumbVars,
                      background: getSliderFillBg(mods, 0, 300, isLight),
                    }}
                  />
                  <output
                    htmlFor="picker-mods"
                    className={`min-w-[56px] rounded-xl px-3 py-1.5 text-center font-mono text-[14px] font-bold tabular-nums ${badgeValueClass}`}
                  >
                    {mods}
                  </output>
                </div>
              </div>

              {/* Collapsible Plugin Load */}
              <div className={`rounded-2xl border ${panelClass}`}>
                <button
                  type="button"
                  onClick={() => setPluginsExpanded((prev) => !prev)}
                  aria-expanded={pluginsExpanded}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left sm:px-5"
                >
                  <span className="flex items-center gap-2.5">
                    <Puzzle
                      className={`h-4 w-4 ${isLight ? 'text-[#090909]' : 'text-white'}`}
                      aria-hidden="true"
                    />
                    <span className="font-display text-[15px] font-bold tracking-tight">
                      Plugin Load
                    </span>
                    <span className={`text-[12.5px] font-medium tabular-nums ${faintTextClass}`}>
                      ({lightPlugins + mediumPlugins + heavyPlugins} total)
                    </span>
                  </span>
                  {pluginsExpanded ? (
                    <ChevronUp className={`h-4 w-4 ${mutedTextClass}`} />
                  ) : (
                    <ChevronDown className={`h-4 w-4 ${mutedTextClass}`} />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {pluginsExpanded && (
                    <motion.div
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: reducedMotion ? 0.1 : 0.18 }}
                      className="flex flex-col gap-4 border-t border-inherit px-4 pb-5 pt-4 sm:px-5"
                    >
                      {/* Light Plugins */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="picker-light-plugins"
                          className={`text-[13px] font-medium ${mutedTextClass}`}
                        >
                          Light Plugins
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            id="picker-light-plugins"
                            type="range"
                            min={0}
                            max={80}
                            step={1}
                            value={lightPlugins}
                            onChange={(e) => {
                              setLightPlugins(Number(e.target.value));
                              setActivePresetId(null);
                            }}
                            className="hb-range flex-1"
                            style={{
                              ...thumbVars,
                              background: getSliderFillBg(
                                lightPlugins,
                                0,
                                80,
                                isLight
                              ),
                            }}
                          />
                          <output
                            htmlFor="picker-light-plugins"
                            className={`min-w-[52px] rounded-xl px-2.5 py-1.5 text-center font-mono text-[13.5px] font-bold tabular-nums ${badgeValueClass}`}
                          >
                            {lightPlugins}
                          </output>
                        </div>
                      </div>

                      {/* Medium Plugins */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="picker-medium-plugins"
                          className={`text-[13px] font-medium ${mutedTextClass}`}
                        >
                          Medium Plugins
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            id="picker-medium-plugins"
                            type="range"
                            min={0}
                            max={40}
                            step={1}
                            value={mediumPlugins}
                            onChange={(e) => {
                              setMediumPlugins(Number(e.target.value));
                              setActivePresetId(null);
                            }}
                            className="hb-range flex-1"
                            style={{
                              ...thumbVars,
                              background: getSliderFillBg(
                                mediumPlugins,
                                0,
                                40,
                                isLight
                              ),
                            }}
                          />
                          <output
                            htmlFor="picker-medium-plugins"
                            className={`min-w-[52px] rounded-xl px-2.5 py-1.5 text-center font-mono text-[13.5px] font-bold tabular-nums ${badgeValueClass}`}
                          >
                            {mediumPlugins}
                          </output>
                        </div>
                      </div>

                      {/* Heavy Plugins */}
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="picker-heavy-plugins"
                          className={`text-[13px] font-medium ${mutedTextClass}`}
                        >
                          Heavy Plugins
                        </label>
                        <div className="flex items-center gap-4">
                          <input
                            id="picker-heavy-plugins"
                            type="range"
                            min={0}
                            max={25}
                            step={1}
                            value={heavyPlugins}
                            onChange={(e) => {
                              setHeavyPlugins(Number(e.target.value));
                              setActivePresetId(null);
                            }}
                            className="hb-range flex-1"
                            style={{
                              ...thumbVars,
                              background: getSliderFillBg(
                                heavyPlugins,
                                0,
                                25,
                                isLight
                              ),
                            }}
                          />
                          <output
                            htmlFor="picker-heavy-plugins"
                            className={`min-w-[52px] rounded-xl px-2.5 py-1.5 text-center font-mono text-[13.5px] font-bold tabular-nums ${badgeValueClass}`}
                          >
                            {heavyPlugins}
                          </output>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Advanced Options Drawer */}
              <AnimatePresence initial={false}>
                {advancedOpen && (
                  <motion.div
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: reducedMotion ? 0.1 : 0.18 }}
                    className={`rounded-2xl border p-4 sm:p-5 ${panelClass}`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="picker-view-distance"
                            className={`text-[13px] font-medium ${mutedTextClass}`}
                          >
                            View Distance (chunks)
                          </label>
                          <span className="font-mono text-[12.5px] font-bold tabular-nums">
                            {viewDistance}
                          </span>
                        </div>
                        <input
                          id="picker-view-distance"
                          type="range"
                          min={4}
                          max={24}
                          step={1}
                          value={viewDistance}
                          onChange={(e) => setViewDistance(Number(e.target.value))}
                          className="hb-range w-full"
                          style={{
                            ...thumbVars,
                            background: getSliderFillBg(
                              viewDistance,
                              4,
                              24,
                              isLight
                            ),
                          }}
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="picker-headroom"
                            className={`text-[13px] font-medium ${mutedTextClass}`}
                          >
                            Safety Headroom Buffer
                          </label>
                          <span className="font-mono text-[12.5px] font-bold tabular-nums">
                            {headroomPercent}%
                          </span>
                        </div>
                        <input
                          id="picker-headroom"
                          type="range"
                          min={0}
                          max={50}
                          step={5}
                          value={headroomPercent}
                          onChange={(e) =>
                            setHeadroomPercent(Number(e.target.value))
                          }
                          className="hb-range w-full"
                          style={{
                            ...thumbVars,
                            background: getSliderFillBg(
                              headroomPercent,
                              0,
                              50,
                              isLight
                            ),
                          }}
                        />
                      </div>

                      <label className="flex cursor-pointer items-center justify-between gap-3 pt-1">
                        <div>
                          <span className="block text-[13.5px] font-semibold">
                            Active World Generation Buffer
                          </span>
                          <span className={`block text-[12px] ${faintTextClass}`}>
                            Adds +1 GB for heavy exploration or pre-gen jobs
                          </span>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={worldGenBuffer}
                          onClick={() => setWorldGenBuffer((prev) => !prev)}
                          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
                            worldGenBuffer
                              ? isLight
                                ? 'bg-[#090909]'
                                : 'bg-white'
                              : isLight
                                ? 'bg-[#d4d4d8]'
                                : 'bg-white/20'
                          }`}
                        >
                          <span
                            className={`absolute top-0.5 h-5 w-5 rounded-full transition-transform duration-200 ${
                              worldGenBuffer
                                ? isLight
                                  ? 'translate-x-[22px] bg-white'
                                  : 'translate-x-[22px] bg-[#090909]'
                                : isLight
                                  ? 'translate-x-0.5 bg-white'
                                  : 'translate-x-0.5 bg-zinc-300'
                            }`}
                          />
                        </button>
                      </label>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Utility Row: Show Advanced + Reset */}
              <div className="mt-auto flex items-center justify-around pt-1">
                <button
                  type="button"
                  onClick={() => setAdvancedOpen((prev) => !prev)}
                  aria-expanded={advancedOpen}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                    isLight
                      ? 'text-[#52525b] hover:bg-[#e4e4e7]/70 hover:text-[#090909]'
                      : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  {advancedOpen ? 'Hide Advanced' : 'Show Advanced'}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                    isLight
                      ? 'text-[#52525b] hover:bg-[#e4e4e7]/70 hover:text-[#090909]'
                      : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Recommendation */}
            <div
              className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 ${panelClass}`}
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[20px] font-bold tracking-tight sm:text-[22px]">
                      Our Recommendation
                    </h3>
                    <p className={`mt-1.5 text-[14px] ${mutedTextClass}`}>
                      Calculated RAM:{' '}
                      <span
                        className={`font-mono font-bold tabular-nums ${
                          isLight ? 'text-[#090909]' : 'text-white'
                        }`}
                      >
                        {calculation.recommendedPlan.ramInGb} GB
                      </span>
                      <span className={`ml-2 text-[12.5px] tabular-nums ${faintTextClass}`}>
                        ({calculation.rawTotalGb.toFixed(1)} GB est.)
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <PlanPickerGaugeSvg
                      utilizationPct={calculation.utilizationPct}
                      tpsRiskLabel={calculation.tpsRiskLabel}
                      reducedMotion={reducedMotion}
                      isLight={isLight}
                    />
                    <button
                      type="button"
                      onClick={handleShare}
                      aria-label="Copy shareable configuration link"
                      title={shareCopied ? 'Link copied' : 'Copy share link'}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-[12.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        shareCopied
                          ? isLight
                            ? 'border-emerald-600/40 bg-emerald-50 text-emerald-700'
                            : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                          : isLight
                            ? 'border-[#e4e4e7] bg-[#fafafa] text-[#52525b] hover:border-[#a1a1aa] hover:text-[#090909]'
                            : 'border-white/[0.1] bg-[#1d1d20] text-[#a1a1aa] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {shareCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <Share2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* RAM Usage / TPS Risk Bar */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-[12.5px]">
                    <span className={mutedTextClass}>
                      RAM Usage:{' '}
                      <strong
                        className={`font-semibold ${
                          isLight ? 'text-[#090909]' : 'text-white'
                        }`}
                      >
                        {calculation.usageLabel}
                      </strong>
                    </span>
                    <span className={mutedTextClass}>
                      TPS Risk:{' '}
                      <strong
                        className={`font-semibold ${
                          calculation.tpsRiskLabel === 'Low'
                            ? isLight
                              ? 'text-emerald-700'
                              : 'text-emerald-400'
                            : calculation.tpsRiskLabel === 'Medium'
                              ? isLight
                                ? 'text-amber-700'
                                : 'text-amber-400'
                              : isLight
                                ? 'text-rose-700'
                                : 'text-rose-400'
                        }`}
                      >
                        {calculation.tpsRiskLabel}
                      </strong>
                    </span>
                  </div>
                  <div
                    className={`h-2 w-full overflow-hidden rounded-full ${
                      isLight ? 'bg-[#e4e4e7]' : 'bg-white/[0.1]'
                    }`}
                  >
                    <motion.div
                      initial={false}
                      animate={{ width: `${calculation.utilizationPct}%` }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.35,
                        ease: REVEAL_EASE,
                      }}
                      className={`h-full rounded-full bg-gradient-to-r ${barGradientClass}`}
                    />
                  </div>
                  {calculation.exceedsMax && (
                    <p className={`mt-2 text-[12px] ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>
                      Estimated load exceeds 64 GB — consider splitting across
                      multiple servers or a Velocity proxy network.
                    </p>
                  )}
                </div>

                {/* Preferred Tier Segmented Control */}
                <div className="mt-5">
                  <span className="mb-2 block text-[13px] font-semibold">
                    Preferred Tier
                  </span>
                  <div
                    role="group"
                    aria-label="Preferred hosting tier"
                    className={`grid grid-cols-4 gap-1 rounded-xl border p-1 ${subtleSurfaceClass}`}
                  >
                    {TIER_OPTIONS.map((opt) => {
                      const isActive = preferredTier === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPreferredTier(opt.id)}
                          aria-pressed={isActive}
                          className={`rounded-lg px-2 py-2 text-[12.5px] font-semibold transition-all duration-150 whitespace-nowrap sm:text-[13px] ${
                            isActive
                              ? isLight
                                ? 'bg-[#090909] text-white shadow-sm'
                                : 'bg-white text-[#090909] shadow-sm'
                              : isLight
                                ? 'text-[#52525b] hover:text-[#090909]'
                                : 'text-[#a1a1aa] hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cost Comparison Strip */}
                <div
                  className={`mt-5 rounded-xl border px-4 py-3 text-center ${subtleSurfaceClass}`}
                >
                  <p className="text-[13.5px] font-semibold tabular-nums">
                    {calculation.recommendedPlan.ramInGb} GB Plan Cost
                  </p>
                  <p className={`mt-1 text-[12.5px] tabular-nums ${mutedTextClass}`}>
                    {MONTHLY_TIER_IDS.map((tierId, idx) => {
                      const t = MINECRAFT_TIERS[tierId];
                      const cost =
                        calculation.recommendedPlan.ramInGb * t.pricePerGb;
                      return (
                        <span key={tierId}>
                          {idx > 0 && <span className="mx-1.5 opacity-50">/</span>}
                          <span
                            className={
                              calculation.effectiveTierId === tierId
                                ? isLight
                                  ? 'font-semibold text-[#090909]'
                                  : 'font-semibold text-white'
                                : ''
                            }
                          >
                            {t.shortName}: {formatInrCurrency(cost)}
                          </span>
                        </span>
                      );
                    })}
                  </p>
                </div>

                {/* 3-Card Plan Comparison Grid */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {calculation.comparisonPlans.map((plan) => {
                    const isRecommended =
                      plan.id === calculation.recommendedPlan.id;
                    const price =
                      plan.ramInGb * calculation.effectiveTier.pricePerGb;
                    const perPlayer = price / Math.max(1, players);

                    return (
                      <div
                        key={plan.id}
                        className={`relative flex flex-col items-center rounded-2xl border px-3.5 py-5 text-center transition-all duration-200 ${
                          isRecommended
                            ? tierAccentRing(calculation.effectiveTierId)
                            : isLight
                              ? 'border-[#e4e4e7] bg-[#fafafa]'
                              : 'border-white/[0.08] bg-[#1b1b1e]'
                        }`}
                      >
                        <h4 className="font-display text-[15px] font-extrabold uppercase tracking-wide">
                          {plan.name}
                        </h4>
                        <p className={`mt-0.5 text-[11.5px] ${mutedTextClass}`}>
                          {calculation.effectiveTier.shortName} Tier
                        </p>

                        <div className="mt-4 font-mono tabular-nums">
                          <span className="text-[22px] font-extrabold leading-none">
                            {formatInrCurrency(price)}
                          </span>
                          <span className={`text-[12px] ${mutedTextClass}`}>
                            /mo
                          </span>
                        </div>

                        <p className="mt-1.5 text-[13px] font-semibold tabular-nums">
                          {plan.ramInGb} GB RAM
                        </p>
                        <p className={`mt-0.5 text-[11.5px] tabular-nums ${faintTextClass}`}>
                          ~{formatInrCurrency(perPlayer)}/player
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            onSelectPlan(calculation.effectiveTierId, plan.id)
                          }
                          className={`mt-4 w-full rounded-xl px-3 py-2 text-[12.5px] font-bold transition-all duration-150 whitespace-nowrap ${
                            isRecommended
                              ? isLight
                                ? 'bg-[#090909] text-white hover:bg-[#27272a]'
                                : 'bg-white text-[#090909] hover:bg-zinc-200'
                              : isLight
                                ? 'border border-[#d4d4d8] bg-white text-[#090909] hover:bg-[#f4f4f5]'
                                : 'border border-white/[0.12] bg-white/[0.06] text-white hover:bg-white/[0.12]'
                          }`}
                        >
                          Select Plan
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Calculation Breakdown */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setBreakdownOpen((prev) => !prev)}
                  aria-expanded={breakdownOpen}
                  className={`mx-auto flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                    isLight
                      ? 'text-[#52525b] hover:text-[#090909]'
                      : 'text-[#a1a1aa] hover:text-white'
                  }`}
                >
                  {breakdownOpen
                    ? 'Hide Calculation Breakdown'
                    : 'Show Calculation Breakdown'}
                  {breakdownOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {breakdownOpen && (
                    <motion.div
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: reducedMotion ? 0.1 : 0.18 }}
                      className={`mt-3 rounded-xl border p-4 text-[12.5px] ${subtleSurfaceClass}`}
                    >
                      <dl className="flex flex-col gap-2 tabular-nums">
                        <div className="flex items-center justify-between gap-2">
                          <dt className={mutedTextClass}>
                            Base ({calculation.sw.label}, {calculation.ver.label})
                          </dt>
                          <dd className="font-mono font-semibold">
                            {calculation.baseRam.toFixed(2)} GB
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className={mutedTextClass}>
                            Players ({players} concurrent)
                          </dt>
                          <dd className="font-mono font-semibold">
                            +{calculation.playerRam.toFixed(2)} GB
                          </dd>
                        </div>
                        {mods > 0 && (
                          <div className="flex items-center justify-between gap-2">
                            <dt className={mutedTextClass}>Mods ({mods})</dt>
                            <dd className="font-mono font-semibold">
                              +{calculation.modRam.toFixed(2)} GB
                            </dd>
                          </div>
                        )}
                        {calculation.pluginTotalRam > 0 && (
                          <div className="flex items-center justify-between gap-2">
                            <dt className={mutedTextClass}>
                              Plugins ({lightPlugins}L · {mediumPlugins}M ·{' '}
                              {heavyPlugins}H)
                            </dt>
                            <dd className="font-mono font-semibold">
                              +{calculation.pluginTotalRam.toFixed(2)} GB
                            </dd>
                          </div>
                        )}
                        {calculation.viewDistanceRam > 0 && (
                          <div className="flex items-center justify-between gap-2">
                            <dt className={mutedTextClass}>
                              Extra View Distance ({viewDistance} chunks)
                            </dt>
                            <dd className="font-mono font-semibold">
                              +{calculation.viewDistanceRam.toFixed(2)} GB
                            </dd>
                          </div>
                        )}
                        {calculation.worldGenRam > 0 && (
                          <div className="flex items-center justify-between gap-2">
                            <dt className={mutedTextClass}>
                              World Generation Buffer
                            </dt>
                            <dd className="font-mono font-semibold">
                              +{calculation.worldGenRam.toFixed(2)} GB
                            </dd>
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <dt className={mutedTextClass}>
                            Headroom Buffer ({headroomPercent}%)
                          </dt>
                          <dd className="font-mono font-semibold">
                            +{calculation.headroomRam.toFixed(2)} GB
                          </dd>
                        </div>
                        <div
                          className={`mt-1 flex items-center justify-between gap-2 border-t pt-2 ${
                            isLight ? 'border-[#d4d4d8]' : 'border-white/[0.12]'
                          }`}
                        >
                          <dt className="font-semibold">
                            Estimated / Recommended Plan
                          </dt>
                          <dd className="font-mono font-bold">
                            {calculation.rawTotalGb.toFixed(2)} GB →{' '}
                            {calculation.recommendedPlan.ramInGb} GB (
                            {calculation.recommendedPlan.name})
                          </dd>
                        </div>
                      </dl>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
