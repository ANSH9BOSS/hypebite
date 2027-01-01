import { useEffect } from 'react';
import { ArrowRight, Check, Cpu, Shield, Timer, Zap } from 'lucide-react';
import { trackViewItemList } from '../../lib/analytics';
import { Footer } from '../Footer';
import { Header } from '../Header';

interface PageProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const TIERS = [
  {
    name: 'Budget',
    price: '₹35/GB/mo',
    hourly: '₹1/GB/hr',
    to: '/minecraft/budget',
    accent: '#f5c842',
    bestFor: 'Friends SMPs, vanilla/Paper survival, small starter servers.',
    examples: '2 GB ₹70 · 4 GB ₹140 · 8 GB ₹280',
  },
  {
    name: 'Standard',
    price: '₹60/GB/mo',
    hourly: '₹2/GB/hr',
    to: '/minecraft/standard',
    accent: '#22d3ee',
    bestFor: 'Growing SMPs, Lifesteal networks, plugins, and light Fabric modpacks.',
    examples: '2 GB ₹120 · 4 GB ₹240 · 8 GB ₹480',
  },
  {
    name: 'Premium',
    price: '₹70/GB/mo',
    hourly: '₹3/GB/hr',
    to: '/minecraft/premium',
    accent: '#c084fc',
    bestFor: 'Heavy Forge/NeoForge modpacks, high-TPS public servers, and creators.',
    examples: '2 GB ₹140 · 4 GB ₹280 · 8 GB ₹560',
  },
  {
    name: 'Hourly Testing Lab',
    price: 'From ₹1/GB/hr',
    hourly: '1–24 hrs',
    to: '/minecraft/testing',
    accent: '#2dd4bf',
    bestFor: 'Testing plugins, modpacks, or configs temporarily before committing monthly.',
    examples: 'Custom RAM 1–128 GB · Budget/Standard/Premium',
  },
];

export function MinecraftHubPage({ currentPath, onNavigate }: PageProps) {
  useEffect(() => {
    trackViewItemList('Minecraft Hosting Tiers', [
      { item_id: 'mc-budget-pluto', item_name: 'Budget Pluto (2 GB)', item_category: 'Minecraft Hosting', item_variant: 'Budget', price: 70 },
      { item_id: 'mc-budget-triton', item_name: 'Budget Triton (4 GB)', item_category: 'Minecraft Hosting', item_variant: 'Budget', price: 140 },
      { item_id: 'mc-standard-pluto', item_name: 'Standard Pluto (2 GB)', item_category: 'Minecraft Hosting', item_variant: 'Standard', price: 120 },
      { item_id: 'mc-standard-triton', item_name: 'Standard Triton (4 GB)', item_category: 'Minecraft Hosting', item_variant: 'Standard', price: 240 },
      { item_id: 'mc-premium-pluto', item_name: 'Premium Pluto (2 GB)', item_category: 'Minecraft Hosting', item_variant: 'Premium', price: 140 },
      { item_id: 'mc-premium-triton', item_name: 'Premium Triton (4 GB)', item_category: 'Minecraft Hosting', item_variant: 'Premium', price: 280 },
      { item_id: 'mc-hourly-lab', item_name: 'Hourly Testing Lab (1 GB/hr)', item_category: 'Minecraft Hosting', item_variant: 'Hourly', price: 1 },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Header currentPath={currentPath} onNavigate={onNavigate} onOpenActionModal={() => onNavigate('/minecraft/budget')} />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 space-y-12">
        <header className="max-w-3xl space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-zinc-400">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="hover:text-white">Home</a>
            <span className="mx-2">/</span>
            <span className="text-zinc-200">Minecraft Hosting</span>
          </nav>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl">
            Minecraft Server Hosting India
          </h1>
          <p className="text-base leading-relaxed text-zinc-400">
            Compare low-latency NVMe Minecraft hosting across Delhi, Mumbai, and Noida. Every tier includes built-in DDoS protection, Paper/Fabric/Forge/Bedrock crossplay support, and transparent INR billing.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((tier) => (
            <article key={tier.name} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: tier.accent }}>{tier.name}</p>
              <p className="text-2xl font-bold tabular-nums">{tier.price}</p>
              <p className="text-xs text-zinc-400">{tier.bestFor}</p>
              <p className="text-[11px] font-mono text-zinc-300">{tier.examples}</p>
              <a
                href={tier.to}
                onClick={(e) => { e.preventDefault(); onNavigate(tier.to); }}
                className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-white hover:opacity-80"
              >
                Explore {tier.name} <ArrowRight className="size-4" />
              </a>
            </article>
          ))}
        </section>

        <section className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-white/10 bg-white/[0.04] text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-5 py-3.5">RAM</th>
                <th className="px-5 py-3.5">Budget (₹35/GB)</th>
                <th className="px-5 py-3.5">Standard (₹60/GB)</th>
                <th className="px-5 py-3.5">Premium (₹70/GB)</th>
                <th className="px-5 py-3.5">Hourly Lab</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 tabular-nums">
              {[2, 4, 6, 8, 12, 16, 32, 64].map((gb) => (
                <tr key={gb}>
                  <td className="px-5 py-3 font-semibold">{gb} GB</td>
                  <td className="px-5 py-3">₹{gb * 35}/mo</td>
                  <td className="px-5 py-3">₹{gb * 60}/mo</td>
                  <td className="px-5 py-3">₹{gb * 70}/mo</td>
                  <td className="px-5 py-3 text-zinc-400">₹{gb}/hr – ₹{gb * 3}/hr</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          {[
            { icon: Cpu, title: 'Java, Bedrock & Modded', text: 'Paper, Spigot, Purpur, Fabric, Forge, and GeyserMC crossplay.' },
            { icon: Shield, title: 'DDoS Protection', text: 'Network-level mitigation included on all India nodes.' },
            { icon: Zap, title: 'Instant Setup', text: 'Automatic deployment to Delhi, Mumbai, or Noida.' },
            { icon: Timer, title: 'Hourly Testing Lab', text: 'Test plugins safely from ₹1/GB/hr before scaling up.' },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-2">
              <f.icon className="size-5 text-zinc-200" />
              <h2 className="font-semibold">{f.title}</h2>
              <p className="text-xs text-zinc-400">{f.text}</p>
            </div>
          ))}
        </section>

        <section className="flex flex-wrap gap-3">
          <a href="/tools/minecraft-ram-calculator" onClick={(e) => { e.preventDefault(); onNavigate('/tools/minecraft-ram-calculator'); }} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium hover:bg-white/[0.08]">
            <Check className="size-4" /> Estimate RAM Needed
          </a>
          <a href="/tools/minecraft-price-calculator" onClick={(e) => { e.preventDefault(); onNavigate('/tools/minecraft-price-calculator'); }} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium hover:bg-white/[0.08]">
            Price Calculator
          </a>
          <a href="/blog" onClick={(e) => { e.preventDefault(); onNavigate('/blog'); }} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium hover:bg-white/[0.08]">
            Minecraft Guides
          </a>
        </section>
      </main>
      <Footer reducedMotion={false} onSelectService={(id) => onNavigate(id === 'discord-bots' ? '/discord-bots' : id === 'vps' ? '/vps' : '/minecraft-hosting')} onContactSupport={() => onNavigate('/contact')} onNavigate={onNavigate} />
    </div>
  );
}
