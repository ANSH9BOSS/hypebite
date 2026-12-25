import { ArrowLeft, Calculator, Check, Copy, Download, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';
import { pushEvent } from '../../lib/analytics';
import { Footer } from '../Footer';
import { Header } from '../Header';

interface ToolsPageProps {
  currentPath: string;
  toolSlug?: string | null;
  onNavigate: (path: string) => void;
}

const TOOL_LIST = [
  { slug: 'minecraft-ram-calculator', title: 'Minecraft RAM Calculator', desc: 'Estimate starting RAM for Paper, Fabric, and Forge servers with transparent assumptions.' },
  { slug: 'minecraft-price-calculator', title: 'Minecraft Price Calculator (INR)', desc: 'Compare Budget ₹35/GB, Standard ₹60/GB, and Premium ₹70/GB across cycles.' },
  { slug: 'hourly-cost-calculator', title: 'Hourly Lab Cost Calculator', desc: 'Estimate temporary server cost for 1–128 GB RAM and 1–24 hours.' },
  { slug: 'discord-bot-calculator', title: 'Discord Bot Cost Calculator', desc: 'Pick the right runtime tier for Python or Node.js Discord bots.' },
  { slug: 'motd-generator', title: 'Minecraft MOTD Generator', desc: 'Live preview two-line server MOTD with color codes and copy-ready text.' },
  { slug: 'server-properties-generator', title: 'server.properties Generator', desc: 'Create a tuned, copyable & downloadable Minecraft server.properties file.' },
];

export function ToolsPage({ currentPath, toolSlug, onNavigate }: ToolsPageProps) {
  // RAM calc
  const [loader, setLoader] = useState<'paper' | 'fabric' | 'forge'>('paper');
  const [plugins, setPlugins] = useState(15);
  const [mods, setMods] = useState(0);
  // Price calc
  const [ramGb, setRamGb] = useState(4);
  const [tier, setTier] = useState<'budget' | 'standard' | 'premium'>('budget');
  const [cycle, setCycle] = useState<'weekly' | 'monthly' | 'yearly'>('monthly');
  // Hourly calc
  const [hourlyRam, setHourlyRam] = useState(4);
  const [hours, setHours] = useState(3);
  const [hourlyTier, setHourlyTier] = useState<1 | 2 | 3>(1);
  // Discord calc
  const [botRuntime, setBotRuntime] = useState<'node' | 'python'>('node');
  const [botGuilds, setBotGuilds] = useState(20);
  // MOTD
  const [motd1, setMotd1] = useState('&a&lHypebite SMP &7| &fIndia 1.21');
  const [motd2, setMotd2] = useState('&eSurvival · Lifesteal · Low Ping');
  // server.properties
  const [srvMaxPlayers, setSrvMaxPlayers] = useState(20);
  const [srvViewDist, setSrvViewDist] = useState(8);
  const [srvSimDist, setSrvSimDist] = useState(5);
  const [srvOnlineMode, setSrvOnlineMode] = useState(true);
  const [srvDifficulty, setSrvDifficulty] = useState('normal');
  const [copied, setCopied] = useState(false);

  const ramBase = loader === 'forge' ? 4 : loader === 'fabric' ? 3 : 2;
  const estRamGb = Math.max(2, Math.min(64, Math.ceil(ramBase + plugins * 0.08 + mods * 0.05)));
  const perGb = tier === 'budget' ? 35 : tier === 'standard' ? 60 : 70;
  const monthlyPrice = ramGb * perGb;
  const cyclePrice = cycle === 'weekly' ? monthlyPrice / 4 : cycle === 'yearly' ? monthlyPrice * 12 : monthlyPrice;
  const hourlyCost = hourlyRam * hours * hourlyTier;
  const recommendedBot = botGuilds <= 25 ? { name: 'Starter', price: '₹30/mo' } : botGuilds <= 150 ? { name: 'Coder', price: '₹60/mo' } : botGuilds <= 500 ? { name: 'Developer', price: '₹120/mo' } : { name: 'High', price: '₹240/mo' };
  const propsText = [
    `max-players=${srvMaxPlayers}`,
    `view-distance=${srvViewDist}`,
    `simulation-distance=${srvSimDist}`,
    `online-mode=${srvOnlineMode}`,
    `difficulty=${srvDifficulty}`,
    'network-compression-threshold=256',
    'enable-status=true',
    'spawn-protection=16',
  ].join('\n');

  useEffect(() => {
    if (!toolSlug) return;
    pushEvent('calculator_used', {
      tool_name: toolSlug,
      page_path: `/tools/${toolSlug}`,
    });
  }, [toolSlug]);

  const copyText = (text: string, label = 'output') => {
    void navigator.clipboard?.writeText(text);
    pushEvent('copy_clicked', {
      tool_name: toolSlug || 'tools',
      action_label: label,
      page_path: currentPath,
    });
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const renderMotdLine = (s: string) => s.replace(/&[0-9a-fklmnor]/gi, '');

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Header currentPath={currentPath} onNavigate={onNavigate} onOpenActionModal={() => onNavigate('/minecraft/budget')} />
      <main className="mx-auto max-w-5xl px-5 pb-20 pt-28 space-y-8">
        {toolSlug ? (
          <a href="/tools" onClick={(e) => { e.preventDefault(); onNavigate('/tools'); }} className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
            <ArrowLeft className="size-3.5" /> All free tools
          </a>
        ) : null}

        <header className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
            <Wrench className="size-3.5" /> Free Hosting Tools
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
            {TOOL_LIST.find((t) => t.slug === toolSlug)?.title ?? 'Free Minecraft & Server Calculators'}
          </h1>
          <p className="max-w-2xl text-sm text-zinc-400">
            Zero signup required. Transparent estimates built directly from Hypebite’s INR pricing and real server administration guidelines.
          </p>
        </header>

        {!toolSlug && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_LIST.map((t) => (
              <a key={t.slug} href={`/tools/${t.slug}`} onClick={(e) => { e.preventDefault(); onNavigate(`/tools/${t.slug}`); }} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/30 space-y-2">
                <Calculator className="size-4 text-zinc-200" />
                <h2 className="text-base font-semibold text-white">{t.title}</h2>
                <p className="text-xs text-zinc-400">{t.desc}</p>
              </a>
            ))}
          </div>
        )}

        {toolSlug === 'minecraft-ram-calculator' && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5 text-sm">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Server loader</span><select value={loader} onChange={(e) => setLoader(e.target.value as 'paper' | 'fabric' | 'forge')} className="h-10 w-full rounded-xl border border-white/15 bg-black/50 px-3"><option value="paper">Paper / Spigot</option><option value="fabric">Fabric</option><option value="forge">Forge / NeoForge</option></select></label>
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Plugins ({plugins})</span><input type="range" min={0} max={100} value={plugins} onChange={(e) => setPlugins(Number(e.target.value))} className="w-full" /></label>
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Mods ({mods})</span><input type="range" min={0} max={300} value={mods} onChange={(e) => setMods(Number(e.target.value))} className="w-full" /></label>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-zinc-400">Estimated Starting RAM</p>
                <p className="text-3xl font-bold tabular-nums text-white">{estRamGb} GB</p>
                <p className="mt-1 text-xs text-zinc-400">Budget ₹{estRamGb * 35}/mo · Standard ₹{estRamGb * 60}/mo · Premium ₹{estRamGb * 70}/mo</p>
              </div>
              <a href="/minecraft-hosting" onClick={(e) => { e.preventDefault(); onNavigate('/minecraft-hosting'); }} className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black">View Minecraft Plans</a>
            </div>
            <p className="text-xs text-zinc-500">Transparent assumption: player capacity depends heavily on single-thread CPU speed, view-distance, and plugin efficiency — never RAM alone.</p>
          </section>
        )}

        {toolSlug === 'minecraft-price-calculator' && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5 text-sm">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">RAM (GB)</span><select value={ramGb} onChange={(e) => setRamGb(Number(e.target.value))} className="h-10 w-full rounded-xl border border-white/15 bg-black/50 px-3">{[2,4,6,8,10,12,16,20,24,32,48,64].map((g) => <option key={g} value={g}>{g} GB</option>)}</select></label>
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Tier</span><select value={tier} onChange={(e) => setTier(e.target.value as 'budget' | 'standard' | 'premium')} className="h-10 w-full rounded-xl border border-white/15 bg-black/50 px-3"><option value="budget">Budget (₹35/GB)</option><option value="standard">Standard (₹60/GB)</option><option value="premium">Premium (₹70/GB)</option></select></label>
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Billing Cycle</span><select value={cycle} onChange={(e) => setCycle(e.target.value as 'weekly' | 'monthly' | 'yearly')} className="h-10 w-full rounded-xl border border-white/15 bg-black/50 px-3"><option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select></label>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-zinc-400">Estimated Total ({cycle})</p>
                <p className="text-3xl font-bold tabular-nums text-white">₹{cyclePrice.toLocaleString('en-IN')}</p>
              </div>
              <a href={`/minecraft/${tier}`} onClick={(e) => { e.preventDefault(); onNavigate(`/minecraft/${tier}`); }} className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black">Open {tier} plans</a>
            </div>
          </section>
        )}

        {toolSlug === 'hourly-cost-calculator' && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5 text-sm">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">RAM ({hourlyRam} GB)</span><input type="range" min={1} max={128} value={hourlyRam} onChange={(e) => setHourlyRam(Number(e.target.value))} className="w-full" /></label>
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Hours ({hours}h)</span><input type="range" min={1} max={24} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="w-full" /></label>
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Tier</span><select value={hourlyTier} onChange={(e) => setHourlyTier(Number(e.target.value) as 1 | 2 | 3)} className="h-10 w-full rounded-xl border border-white/15 bg-black/50 px-3"><option value={1}>Budget (₹1/GB/hr)</option><option value={2}>Standard (₹2/GB/hr)</option><option value={3}>Premium (₹3/GB/hr)</option></select></label>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-zinc-400">Total One-Time Hourly Session</p>
                <p className="text-3xl font-bold tabular-nums text-white">₹{hourlyCost.toLocaleString('en-IN')}</p>
              </div>
              <a href="/minecraft/testing" onClick={(e) => { e.preventDefault(); onNavigate('/minecraft/testing'); }} className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black">Launch Hourly Lab</a>
            </div>
          </section>
        )}

        {toolSlug === 'discord-bot-calculator' && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5 text-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Runtime</span><select value={botRuntime} onChange={(e) => setBotRuntime(e.target.value as 'node' | 'python')} className="h-10 w-full rounded-xl border border-white/15 bg-black/50 px-3"><option value="node">Node.js (discord.js)</option><option value="python">Python (discord.py)</option></select></label>
              <label className="space-y-1.5"><span className="text-xs text-zinc-400">Estimated Discord Servers ({botGuilds})</span><input type="range" min={1} max={1000} value={botGuilds} onChange={(e) => setBotGuilds(Number(e.target.value))} className="w-full" /></label>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/40 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-zinc-400">Suggested {botRuntime === 'node' ? 'Node.js' : 'Python'} Tier</p>
                <p className="text-2xl font-bold text-white">{recommendedBot.name} — {recommendedBot.price}</p>
              </div>
              <a href="/discord-bots" onClick={(e) => { e.preventDefault(); onNavigate('/discord-bots'); }} className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black">Browse Bot Plans</a>
            </div>
          </section>
        )}

        {toolSlug === 'motd-generator' && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4 text-sm">
            <input value={motd1} onChange={(e) => setMotd1(e.target.value)} className="h-10 w-full rounded-xl border border-white/15 bg-black/50 px-3 font-mono text-xs" />
            <input value={motd2} onChange={(e) => setMotd2(e.target.value)} className="h-10 w-full rounded-xl border border-white/15 bg-black/50 px-3 font-mono text-xs" />
            <div className="rounded-xl border border-white/15 bg-zinc-950 p-4 font-mono text-sm">
              <p className="text-emerald-400">{renderMotdLine(motd1)}</p>
              <p className="text-amber-300">{renderMotdLine(motd2)}</p>
            </div>
            <button type="button" onClick={() => copyText(`motd=${motd1.replace(/&/g, '\\u00A7')}\\n${motd2.replace(/&/g, '\\u00A7')}`, 'motd')} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black">
              {copied ? <><Check className="size-3.5" /> Copied</> : <><Copy className="size-3.5" /> Copy server.properties MOTD</>}
            </button>
          </section>
        )}

        {toolSlug === 'server-properties-generator' && (
          <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4 text-sm">
            <div className="grid gap-3 sm:grid-cols-4 text-xs">
              <label className="space-y-1"><span className="text-zinc-400">Max Players</span><input type="number" min={1} max={500} value={srvMaxPlayers} onChange={(e) => setSrvMaxPlayers(Number(e.target.value))} className="h-9 w-full rounded-lg border border-white/15 bg-black/50 px-2.5" /></label>
              <label className="space-y-1"><span className="text-zinc-400">View Distance</span><input type="number" min={2} max={16} value={srvViewDist} onChange={(e) => setSrvViewDist(Number(e.target.value))} className="h-9 w-full rounded-lg border border-white/15 bg-black/50 px-2.5" /></label>
              <label className="space-y-1"><span className="text-zinc-400">Simulation Dist</span><input type="number" min={2} max={12} value={srvSimDist} onChange={(e) => setSrvSimDist(Number(e.target.value))} className="h-9 w-full rounded-lg border border-white/15 bg-black/50 px-2.5" /></label>
              <label className="space-y-1"><span className="text-zinc-400">Difficulty</span><select value={srvDifficulty} onChange={(e) => setSrvDifficulty(e.target.value)} className="h-9 w-full rounded-lg border border-white/15 bg-black/50 px-2.5"><option value="peaceful">peaceful</option><option value="easy">easy</option><option value="normal">normal</option><option value="hard">hard</option></select></label>
            </div>
            <label className="flex items-center gap-2 text-xs text-zinc-300"><input type="checkbox" checked={srvOnlineMode} onChange={(e) => setSrvOnlineMode(e.target.checked)} /> online-mode=true (recommended)</label>
            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 font-mono text-xs text-zinc-200"><code>{propsText}</code></pre>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => copyText(propsText, 'server_properties')} className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black">{copied ? <><Check className="size-3.5" /> Copied</> : <><Copy className="size-3.5" /> Copy file</>}</button>
              <button type="button" onClick={() => { pushEvent('config_downloaded', { tool_name: 'server-properties-generator', action_label: 'server.properties', page_path: currentPath }); const blob = new Blob([propsText], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'server.properties'; a.click(); }} className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2 text-xs font-medium text-white"><Download className="size-3.5" /> Download</button>
            </div>
          </section>
        )}
      </main>
      <Footer reducedMotion={false} onSelectService={(id) => onNavigate(id === 'discord-bots' ? '/discord-bots' : id === 'vps' ? '/vps' : '/minecraft-hosting')} onContactSupport={() => onNavigate('/contact')} onNavigate={onNavigate} />
    </div>
  );
}
